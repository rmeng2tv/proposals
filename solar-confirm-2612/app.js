// 고객 확인 페이지. 내용은 링크의 # 뒤 열쇠로 풀고, 답은 이 기기(localStorage)에만 둔다. 보내기는 고객이 직접 한다.
(function () {
  'use strict';
  var STORE = 'solar-confirm-2612';
  var CALC = '../solar-calc-2612/?embed=1';
  var $ = function (id) { return document.getElementById(id); };
  var data, key, part = 1, answers = {}, blobs = {};
  try { answers = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { answers = {}; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function bytes(b64) {
    var s = atob(b64.replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(s, function (c) { return c.charCodeAt(0); });
  }
  function unlock(name) {
    // 견본을 고쳐 올리면 바로 보이게, 저장된 파일을 쓰기 전에 새 파일이 있는지 서버에 묻는다
    return fetch(name, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('network');
      return r.arrayBuffer();
    }).then(function (buf) {
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, key, buf.slice(12));
    });
  }
  function get(no) { return answers[no] || (answers[no] = {}); }
  function answered(no) {
    var a = answers[no];
    return !!a && !!((a.pick && a.pick.length) || (a.memo && a.memo.trim()) || a.calc || (a.rows && Object.keys(a.rows).length));
  }
  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(answers));
      $('cf-saved').textContent = '이 기기에 저장했습니다';
    } catch (e) { $('cf-saved').textContent = '저장이 막힌 브라우저입니다. 닫기 전에 보내 주세요'; }
    count();
  }
  function must() { return data.parts[0].items.concat(data.parts[1].items); }
  function count() {
    var all = must();
    $('cf-count').textContent = all.length + '개 중 ' + all.filter(function (q) { return answered(q.no); }).length + '개 답함';
    document.querySelectorAll('#cf-tabs button').forEach(function (b, i) {
      var items = data.parts[i].items, done = items.filter(function (q) { return answered(q.no); }).length;
      b.querySelector('small').textContent = i < 2 ? done + ' / ' + items.length : i === 2 ? (answers.same ? '확인함' : '다른 것만') : '있는 것만';
    });
  }

  function options(name, list, multi, chosen, change) {
    var box = el('div', 'cf-opts');
    list.forEach(function (text) {
      var label = el('label'), input = el('input');
      input.type = 'checkbox';   // 하나만 고르는 질문도 다시 눌러 취소할 수 있게 체크 칸을 쓴다
      input.name = name;
      input.checked = chosen.indexOf(text) >= 0;
      input.addEventListener('change', function () {
        if (!multi && input.checked) box.querySelectorAll('input').forEach(function (o) { if (o !== input) o.checked = false; });
        change(list.filter(function (t, i) { return box.querySelectorAll('input')[i].checked; }));
        save();
      });
      label.append(input, el('span', '', text));
      box.append(label);
    });
    return box;
  }
  function memo(no, hint, label) {
    var t = el('textarea');
    t.rows = 1;
    t.placeholder = hint || '직접 쓰기';
    t.setAttribute('aria-label', label);
    t.value = get(no).memo || '';
    var fit = function () { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
    t.addEventListener('input', function () { get(no).memo = t.value; fit(); save(); });
    requestAnimationFrame(fit);
    return t;
  }
  function viewName(code) { return code[0] === 'g' ? '일반형' : 'VIP형 ' + code.slice(1) + '쪽'; }

  function question(q) {
    var box = el('div', 'cf-q'), set = el('fieldset'), legend = el('legend');
    legend.append(el('span', 'cf-no', q.no), q.q);
    set.append(legend);
    if (q.html) { var body = el('div', 'cf-body'); body.innerHTML = q.html; body.querySelectorAll('a').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; }); set.append(body); }
    (q.view || []).forEach(function (code) {
      var b = el('button', 'cf-link', '견본 ' + viewName(code) + ' 보기');
      b.type = 'button'; b.dataset.view = code; set.append(b);
    });
    if (q.type === 'calc') {
      var open = el('button', 'cf-btn cf-btn--line cf-open', '수익 계산기 열기');
      open.type = 'button'; open.dataset.calc = '';
      set.append(open);
      if (get(q.no).calc) set.append(el('div', 'cf-pickd', get(q.no).calc));
    } else if (q.type === 'matrix') {
      q.rows.forEach(function (row) {
        var r = el('div', 'cf-row'), rows = get(q.no).rows || {};
        r.append(el('b', '', row), options(q.no + row, q.options, false, rows[row] ? [rows[row]] : [], function (v) {
          var a = get(q.no); a.rows = a.rows || {};
          if (v[0]) a.rows[row] = v[0]; else delete a.rows[row];
        }));
        set.append(r);
      });
    } else if (q.options) {
      set.append(options(q.no, q.options, q.multi, get(q.no).pick || [], function (v) { get(q.no).pick = v; }));
    }
    set.append(memo(q.no, q.hint, q.no + ' 직접 쓰기'));
    box.append(set);
    return box;
  }

  var LEAD = {
    1: '견본의 노란 표시 번호가 아래 번호입니다. 가장 먼저 부탁드립니다.',
    2: '모르시는 것은 비워 두셔도 됩니다. 2-10부터는 홈페이지에 넣을 내용입니다. 화면은 완성한 뒤 따로 보여 드리겠습니다.',
    3: '저희가 먼저 이렇게 넣어 두었습니다. 다른 것만 적어 주세요. 나중에도 바꿀 수 있습니다.',
    4: '가지고 계신 것만 눌러 주세요. 개인정보가 있을 수 있으니 파일은 메일이나 카톡으로 보내 주세요.'
  };
  function render(scroll) {
    var p = data.parts[part - 1], main = $('cf-main'), section = '';
    main.textContent = '';
    main.append(el('h2', '', p.title), el('p', 'cf-lead', LEAD[part]));
    if (part === 3) {
      var same = el('div', 'cf-same');
      same.append(el('b', '', '아래 내용이 모두 맞나요?'), options('same', ['모두 맞습니다', '적은 것 말고는 맞습니다'], false, answers.same ? [answers.same] : [], function (v) { if (v[0]) answers.same = v[0]; else delete answers.same; }));
      main.append(same);
    }
    p.items.forEach(function (q) {
      if (q.section && q.section !== section) { section = q.section; main.append(el('h3', '', section)); }
      if (part < 3) { main.append(question(q)); return; }
      var item = el('div', 'cf-item'), line = el('p');
      item.append(line);
      if (part === 3) {
        line.innerHTML = q.html;
        line.prepend(el('b', 'cf-no', q.no));
        var b = el('button', 'cf-link', '다릅니다'); b.type = 'button';
        var open = function () { b.replaceWith(memo(q.no, q.other, q.no + ' 다른 내용')); };
        b.addEventListener('click', function () { open(); item.querySelector('textarea').focus(); });
        item.append(b);
        if (answered(q.no)) open();
      } else {
        line.append(el('b', '', q.q));
        item.append(options(q.no, ['있습니다', '없습니다'], false, get(q.no).pick || [], function (v) { get(q.no).pick = v; }));
      }
      main.append(item);
    });
    var next = el('button', 'cf-btn cf-next', part < 4 ? '다음: ' + data.parts[part].title.split(':')[0] : '답변 보내기');
    next.type = 'button';
    next.addEventListener('click', function () { if (part < 4) go(part + 1); else openSend(); });
    main.append(next);
    document.querySelectorAll('#cf-tabs button').forEach(function (b, i) { if (i === part - 1) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    count();
    if (scroll) window.scrollTo(0, $('cf-tabs').offsetTop);
  }
  function go(n) { part = n; render(true); }

  // 견본: 쪽마다 풀어서 그림으로 보여 준다 (카카오톡 안 브라우저는 PDF 를 못 여는 경우가 있다)
  function openView(code) {
    var kind = code[0], first = Number(code.slice(1)), box = $('cf-pages');
    $('cf-viewer-title').textContent = kind === 'g' ? '견적서 일반형' : '견적서 VIP형';
    box.textContent = '';
    var target;
    for (var i = 1; i <= data.pages[kind]; i++) {
      var f = el('figure'), img = el('img'), cap = el('figcaption', '', i + ' / ' + data.pages[kind]);
      img.alt = $('cf-viewer-title').textContent + ' ' + i + '쪽';
      img.width = 1240; img.height = 1754; img.style.height = 'auto';
      f.append(img, cap); box.append(f);
      if (i === first) target = f;
      load(kind + i, img, cap);
    }
    $('cf-viewer').showModal();
    box.scrollTop = target.offsetTop - box.offsetTop - 12;
  }
  function load(name, img, cap) {
    if (blobs[name]) { img.src = blobs[name]; return; }
    unlock(name + '.bin').then(function (buf) {
      blobs[name] = URL.createObjectURL(new Blob([buf], { type: 'image/webp' }));
      img.src = blobs[name];
    }).catch(function () { cap.textContent = '불러오지 못했습니다. 닫았다가 다시 열어 주세요.'; });
  }

  // 계산기: 같은 주소 아래에 있어 고른 값을 직접 읽는다. 다시 열면 지난번에 고른 값으로 돌려놓는다
  function calcNo() { return data.parts[0].items.filter(function (q) { return q.type === 'calc'; })[0].no; }
  function openCalc() {
    var frame = $('cf-calc-frame');
    if (!frame.src) {
      frame.addEventListener('load', function () {
        var saved = get(calcNo()).inputs;
        if (!saved) return;
        frame.contentDocument.querySelectorAll('input, textarea').forEach(function (n, i) {
          if (saved[i] === undefined) return;
          if (n.type === 'radio') n.checked = saved[i]; else n.value = saved[i];
        });
        frame.contentDocument.getElementById('cd-memo').dispatchEvent(new Event('input'));
      });
      frame.src = CALC;
    }
    $('cf-calc-memo').value = get(calcNo()).memo || '';
    $('cf-calc').showModal();
  }
  // 계산기 창의 메모는 1-8 의 "직접 쓰기" 칸과 같은 값이다. 단추를 누르지 않고 닫아도 남는다
  $('cf-calc-memo').addEventListener('input', function () {
    var t = document.querySelector('[aria-label="' + calcNo() + ' 직접 쓰기"]');
    if (t) { t.value = this.value; t.dispatchEvent(new Event('input')); }
    else { get(calcNo()).memo = this.value; save(); }
  });
  $('cf-calc-use').addEventListener('click', function () {
    var doc = $('cf-calc-frame').contentDocument, sum = doc && doc.getElementById('cd-summary');
    if (!sum) return;
    var a = get(calcNo());
    a.calc = sum.textContent.split('\n').slice(1).join('\n');
    a.inputs = Array.from(doc.querySelectorAll('input, textarea'), function (n) { return n.type === 'radio' ? n.checked : n.value; });
    save();
    $('cf-calc').close();
    if (part !== 1) part = 1;
    render();
    document.querySelector('.cf-pickd').scrollIntoView({ block: 'center' });
  });

  function result() {
    var now = new Date(), out = ['[원솔라 확인 답변] ' + now.toLocaleString('ko-KR', { dateStyle: 'long', timeStyle: 'short' })], left = [];
    data.parts.forEach(function (p) {
      var lines = [];
      if (p.no === 3 && answers.same) lines.push(answers.same);
      p.items.forEach(function (q) {
        var a = answers[q.no];
        if (!answered(q.no)) { if (p.no < 3) left.push(q.no); return; }
        var bits = [];
        if (a.pick && a.pick.length) bits.push(a.pick.join(', '));
        if (a.calc) bits.push('\n' + a.calc);
        if (a.rows) Object.keys(a.rows).forEach(function (r) { bits.push('\n- ' + r + ': ' + a.rows[r]); });
        if (a.memo && a.memo.trim()) bits.push((bits.length ? '\n' : '') + a.memo.trim());
        lines.push(p.no === 3 ? q.no + ' 다름: ' + bits.join('') : q.no + ' ' + q.q + (q.said ? '\n(' + q.said + ')' : '') + '\n→ ' + bits.join('').trim());
      });
      if (lines.length) out.push('', p.no + '부 ' + p.title.split(':')[0], lines.join('\n\n'));
    });
    if (left.length) out.push('', '아직 답하지 않음: ' + left.join(', '));
    return { text: out.join('\n'), left: left.length };
  }
  function openSend() {
    var r = result();
    $('cf-text').textContent = r.text;
    $('cf-send-note').textContent = (r.left ? '아직 ' + r.left + '개가 비어 있습니다. 지금까지 답하신 것만 먼저 보내셔도 됩니다. ' : '') + '아래 내용이 저희에게 전달되도록 카톡이나 메일로 보내 주세요.';
    $('cf-msg').textContent = '';
    $('cf-share').hidden = !navigator.share;
    $('cf-copy').className = navigator.share ? 'cf-btn cf-btn--line' : 'cf-btn';
    $('cf-send-box').showModal();
  }
  function copied() { $('cf-msg').textContent = '복사했습니다. 카톡 대화창에 붙여 넣어 보내 주세요.'; }
  function copyOld() {
    var range = document.createRange(), sel = getSelection(), ok = false;
    range.selectNodeContents($('cf-text')); sel.removeAllRanges(); sel.addRange(range);
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    if (ok) copied(); else $('cf-msg').textContent = '복사가 막힌 브라우저입니다. 위 글을 길게 눌러 복사해 주세요.';
  }
  $('cf-copy').addEventListener('click', function () {
    var text = $('cf-text').textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(copied, copyOld); else copyOld();
  });
  $('cf-share').addEventListener('click', function () {
    navigator.share({ title: '원솔라 확인 답변', text: $('cf-text').textContent }).then(function () { $('cf-msg').textContent = '보내셨다면 닫으셔도 됩니다.'; }, function (e) {
      if (e.name !== 'AbortError') $('cf-msg').textContent = '바로 보내기가 안 됩니다. "답변 복사하기"를 눌러 주세요.';
    });
  });
  $('cf-send').addEventListener('click', openSend);
  document.addEventListener('click', function (event) {
    var t = event.target.closest('[data-view], [data-calc], [data-close]');
    if (!t) return;
    if (t.dataset.view) openView(t.dataset.view);
    else if (t.dataset.calc !== undefined) openCalc();
    else t.closest('dialog').close();
  });

  function fail(text) { $('cf-intro').textContent = text; }
  var hash = location.hash.slice(1);
  if (!/^[\w-]{22}$/.test(hash)) { fail('링크가 중간에 잘렸습니다. 받으신 링크를 처음부터 끝까지 다시 눌러 주세요.'); return; }
  if (!window.crypto || !crypto.subtle || !window.HTMLDialogElement) { fail('이 브라우저에서는 열리지 않습니다. 크롬이나 사파리에서 열어 주세요.'); return; }
  crypto.subtle.importKey('raw', bytes(hash), 'AES-GCM', false, ['decrypt']).then(function (k) { key = k; return unlock('data.bin'); }).then(function (buf) {
    data = JSON.parse(new TextDecoder().decode(buf));
    $('cf-intro').textContent = '이사님, 견본을 보시고 눌러서 답해 주세요. 나눠서 하셔도 이어집니다. 다 하신 뒤 "보내기"를 눌러 주셔야 저희가 받습니다.';
    data.parts.forEach(function (p) {
      var b = el('button', '', p.title.split(':')[0].replace(' 확인', '')); b.type = 'button';
      b.append(el('small')); b.addEventListener('click', function () { go(p.no); });
      $('cf-tabs').append(b);
    });
    ['cf-samples', 'cf-tabs', 'cf-bar'].forEach(function (id) { $(id).hidden = false; });
    render();
  }).catch(function (e) { fail(e.message === 'network' || e instanceof TypeError ? '불러오지 못했습니다. 인터넷 연결을 확인하고 새로 고쳐 주세요.' : '링크가 맞지 않습니다. 받으신 링크를 다시 눌러 주세요.'); });
})();

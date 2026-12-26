// 고객 확인 페이지. 내용은 링크의 # 뒤 열쇠로 푼다. 답은 store.js 가 이 기기와 서버에 자동으로 저장하고, 고객은 마지막에 최종 제출만 누른다.
(function () {
  'use strict';
  var CALC = '../solar-calc-2612/?embed=1';
  var $ = function (id) { return document.getElementById(id); };
  // 주소: #열쇠 = 질문 화면, #열쇠&v8 = VIP형 견본 8쪽, #열쇠&calc = 계산기. 견본과 계산기는 새 창에서 열린다.
  // &test 를 붙이면 시험용이다. 답이 고객 것과 따로 저장된다
  var here = parse(), hash = here.list, solo = kindOf(hash[1]), SLUG = slugOf() + (here.test ? '-test' : '');
  var data, PAGE = {}, key, part = 1, answers = {}, blobs = {}, opened = 0, told = '', saved = {}, submitted = {};
  var store = window.confirmStore(SLUG, status, sync, function (state) { submitted = state; status(); });
  reread();

  // 이름표는 주소의 폴더 이름이다 (회차마다 폴더가 다르다). 폴더 없이 여는 로컬 시험은 1차 이름표를 쓴다
  function slugOf() { var m = /\/(solar-confirm-[a-z0-9-]+)\/(?:index\.html)?$/.exec(location.pathname); return m ? m[1] : 'solar-confirm-2612'; }
  function kindOf(code) { return code === 'calc' ? 'calc' : /^[gv]\d+$/.test(code || '') ? 'view' : ''; }
  function parse() {
    var bits = location.hash.slice(1).split('&'), test = bits.indexOf('test') > 0;
    return { list: bits.filter(function (b) { return b !== 'test'; }), home: bits[0] + (test ? '&test' : ''), test: test };
  }
  // 다른 창이나 기기에서 답이 바뀌었을 때만 true
  function reread() {
    var next = store.changed();
    if (next) answers = next;
    return !!next;
  }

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
    answers = store.commit(answers);
    if (!solo) count();
  }
  function time(at) { return at.toLocaleString('ko-KR', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }
  function status(kind, at) {
    if (kind) saved = { kind: kind, at: at };
    var after = submitted.submitted_at && (submitted.changed_after_submit ? '제출한 뒤 고치셨습니다. 최종 제출을 다시 눌러 주세요' : time(new Date(submitted.submitted_at)) + ' 제출하셨습니다');
    $('cf-saved').textContent = saved.kind === 'offline' ? '아직 서버에 저장되지 않았습니다. 연결되면 다시 저장합니다'
      : saved.kind === 'saving' ? '저장하는 중입니다'
      : told || after || (saved.at ? time(saved.at) + ' 저장했습니다' : '답은 자동으로 저장됩니다');
  }
  function must() { return data.parts[0].items.concat(data.parts[1].items); }
  function count() {
    var all = must();
    $('cf-count').textContent = all.length + '개 중 ' + all.filter(function (q) { return answered(q.no); }).length + '개 답함';
    document.querySelectorAll('#cf-tabs button').forEach(function (b, i) {
      var items = data.parts[i].items, done = items.filter(function (q) { return answered(q.no); }).length;
      b.querySelector('small').textContent = i < 2 ? (done === items.length ? '모두 답함' : done + ' / ' + items.length) : i === 2 ? (answers.same ? '확인함' : '다른 것만') : '있는 것만';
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
  // 쓰는 만큼 칸이 늘어난다. 계산기 창의 칸은 CSS 의 max-height 까지만 커진다
  function grow(t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; }
  function memo(no, hint, label) {
    var t = el('textarea');
    t.rows = 1;
    t.placeholder = hint || '직접 쓰기';
    t.setAttribute('aria-label', label);
    t.value = get(no).memo || '';
    t.addEventListener('input', function () { get(no).memo = t.value; grow(t); save(); });
    requestAnimationFrame(function () { grow(t); });
    return t;
  }
  function viewName(code) { return code[0] === 'g' ? '일반형' : 'VIP형 ' + code.slice(1) + '쪽'; }

  function question(q) {
    var box = el('div', 'cf-q'), set = el('fieldset'), legend = el('legend');
    legend.append(el('span', 'cf-no', q.no), q.q);
    set.append(legend);
    if (q.html) { var body = el('div', 'cf-body'); body.innerHTML = q.html; body.querySelectorAll('a').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; }); set.append(body); }
    (q.view || []).forEach(function (code) {
      set.append(link(el('a', 'cf-link', '견본 ' + viewName(code) + ' 보기'), code));
    });
    if (q.type === 'calc') {
      set.append(link(el('a', 'cf-btn cf-btn--line cf-open', '수익 계산기 열기'), 'calc'));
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
    main.append(el('h2', '', p.title), el('p', 'cf-lead', (PAGE.lead || {})[part] || LEAD[part]));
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
        item.append(options(q.no, PAGE.have || ['있습니다', '없습니다'], false, get(q.no).pick || [], function (v) { get(q.no).pick = v; }));
      }
      main.append(item);
    });
    var next = el('button', 'cf-btn cf-next', part < 4 ? '다음: ' + data.parts[part].title.split(':')[0] : '최종 제출');
    next.type = 'button';
    next.addEventListener('click', function () { if (part < 4) go(part + 1); else openSend(); });
    main.append(next);
    document.querySelectorAll('#cf-tabs button').forEach(function (b, i) { if (i === part - 1) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    count();
    if (scroll) window.scrollTo(0, $('cf-guide').offsetTop);
  }
  function go(n) { part = n; render(true); }

  // 견본과 계산기는 새 창으로 연다. 견본을 보면서 질문 화면에 바로 적을 수 있다
  function link(a, code) {
    a.href = '#' + here.home + '&' + code;
    a.target = code === 'calc' ? 'cf-calc' : 'cf-sample';   // 이름이 같으면 이미 연 창을 다시 쓴다
    a.title = '새 창으로 열립니다';
    a.dataset.open = code;
    return a;
  }
  function openWindow(event, a) {
    // 새 창을 못 여는 앱(카톡 안 브라우저 등)에서는 같은 화면이 바뀐다. 돌아왔을 때 보던 자리로 가게 적어 둔다
    try { sessionStorage.setItem(SLUG, JSON.stringify({ part: part, top: window.scrollY })); } catch (e) { /* 자리만 못 기억한다 */ }
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    // 뒤의 숫자는 같은 쪽을 다시 눌러도 그 쪽으로 가게 하려고 붙인다
    var win = window.open(a.href + (a.dataset.open === 'calc' ? '' : '&' + (++opened)), a.target);
    if (win) { event.preventDefault(); win.focus(); }
  }
  function place() {
    try {
      var p = JSON.parse(sessionStorage.getItem(SLUG));
      sessionStorage.removeItem(SLUG);
      return p && p.part >= 1 && p.part <= data.parts.length ? p : null;
    } catch (e) { return null; }
  }
  // 창을 닫는다. 닫히지 않는 브라우저에서는 이 화면을 질문 화면으로 바꾼다
  function leave() {
    window.close();
    setTimeout(function () { if (!window.closed) location.hash = here.home; }, 300);
  }
  // 다른 창에서 답이 바뀌면 이 화면에도 보인다
  function sync() {
    if (!data) return;
    var before = JSON.stringify(get(calcNo()).calc);
    if (!reread()) return;
    if (solo) { if (document.activeElement !== side()) fillSide(); return; }
    var picked = JSON.stringify(get(calcNo()).calc) !== before, top = window.scrollY;
    var on = document.activeElement && document.activeElement.getAttribute('aria-label');
    if (picked) part = 1;
    render();
    if (picked && document.querySelector('.cf-pickd')) { document.querySelector('.cf-pickd').scrollIntoView({ block: 'center' }); return; }
    window.scrollTo(0, top);
    var again = on && document.querySelector('textarea[aria-label="' + on + '"]');
    if (again) again.focus({ preventScroll: true });
  }

  // 새 창의 메모 칸: 견본은 1-1, 계산기는 1-8 의 "직접 쓰기" 칸과 같은 값이다. 쓰는 대로 저장된다
  function side() { return $(solo === 'calc' ? 'cf-calc-memo' : 'cf-view-memo'); }
  function sideNo() { return solo === 'calc' ? calcNo() : data.parts[0].items[0].no; }
  function fillSide() { side().value = get(sideNo()).memo || ''; grow(side()); }
  function sideInput() {
    reread();
    get(sideNo()).memo = this.value;
    grow(this);
    save();
  }
  $('cf-calc-memo').addEventListener('input', sideInput);
  $('cf-view-memo').addEventListener('input', sideInput);
  // 화면 가운데에 있는 쪽을 "VIP형 8쪽: " 처럼 메모 끝에 넣는다
  $('cf-view-page').addEventListener('click', function () {
    var box = $('cf-pages'), t = side(), middle = window.innerHeight / 2, n = 1;
    Array.from(box.children).forEach(function (f, i) { if (f.getBoundingClientRect().top < middle) n = i + 1; });
    t.value = (t.value.trim() ? t.value.replace(/\s+$/, '') + '\n' : '') + viewName(box.dataset.kind + n) + ': ';
    t.dispatchEvent(new Event('input'));
    t.focus();
    t.setSelectionRange(t.value.length, t.value.length);
    t.scrollTop = t.scrollHeight;
  });

  // 견본: 쪽마다 풀어서 그림으로 보여 준다 (카카오톡 안 브라우저는 PDF 를 못 여는 경우가 있다)
  function showView(code) {
    var kind = code[0], first = Number(code.slice(1)), box = $('cf-pages');
    var name = kind === 'g' ? '견적서 일반형' : '견적서 VIP형';
    if (box.dataset.kind !== kind) {
      box.dataset.kind = kind;
      box.textContent = '';
      for (var i = 1; i <= data.pages[kind]; i++) {
        var f = el('figure'), img = el('img'), cap = el('figcaption', '', i + ' / ' + data.pages[kind]);
        img.alt = name + ' ' + i + '쪽';
        img.width = 1240; img.height = 1754; img.style.height = 'auto';
        f.append(img, cap); box.append(f);
        load(kind + i, img, cap);
      }
    }
    $('cf-viewer-title').textContent = name + ' 견본';
    document.title = name + ' 견본';
    $('cf-viewer').hidden = false;
    if (document.activeElement !== side()) fillSide();
    if (first > 1 && box.children[first - 1]) box.children[first - 1].scrollIntoView(); else window.scrollTo(0, 0);
  }
  function load(name, img, cap) {
    if (blobs[name]) { img.src = blobs[name]; return; }
    unlock(name + '.bin').then(function (buf) {
      blobs[name] = URL.createObjectURL(new Blob([buf], { type: 'image/webp' }));
      img.src = blobs[name];
    }).catch(function () { cap.textContent = '불러오지 못했습니다. 이 창을 새로 고쳐 주세요.'; });
  }

  // 계산기: 같은 주소 아래에 있어 고른 값을 직접 읽는다. 다시 열면 지난번에 고른 값으로 돌려놓는다
  function calcNo() { return data.parts[0].items.filter(function (q) { return q.type === 'calc'; })[0].no; }
  function showCalc() {
    var frame = $('cf-calc-frame');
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
    document.title = '수익 계산기';
    $('cf-calc').hidden = false;
    fillSide();
    window.addEventListener('resize', function () { grow(side()); });
  }
  $('cf-calc-use').addEventListener('click', function () {
    var doc = $('cf-calc-frame').contentDocument, sum = doc && doc.getElementById('cd-summary');
    if (!sum) return;
    reread();
    var a = get(calcNo());
    a.calc = sum.textContent.split('\n').slice(1).join('\n');
    a.inputs = Array.from(doc.querySelectorAll('input, textarea'), function (n) { return n.type === 'radio' ? n.checked : n.value; });
    save();
    leave();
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
    return { text: out.join('\n'), left: left.length, sign: out.slice(1).join('\n') };
  }
  function openSend() {
    var r = result();
    $('cf-text').textContent = r.text;
    $('cf-send-note').textContent = r.left ? '아직 ' + r.left + '개가 비어 있습니다. 지금까지 답하신 것만 먼저 제출하시고, 나중에 더 답해서 다시 제출하셔도 됩니다.' : '1부와 2부를 모두 답하셨습니다. 제출하신 뒤에도 고쳐서 다시 제출하실 수 있습니다.';
    $('cf-msg').textContent = '';
    $('cf-submit').hidden = $('cf-submit').disabled = false;
    $('cf-copy').hidden = true;
    $('cf-send-box').showModal();
  }
  $('cf-submit').addEventListener('click', function () {
    var b = this, r = result();
    b.disabled = true;
    $('cf-text').textContent = r.text;
    $('cf-msg').textContent = '제출하는 중입니다.';
    store.submit(r.text, r.left, r.sign).then(function () {
      b.hidden = true;
      $('cf-copy').hidden = true;
      $('cf-send-note').textContent = '';
      $('cf-msg').textContent = '제출했습니다. 감사합니다. 고치실 것이 있으면 답을 바꾸고 다시 제출해 주세요.';
      told = '';
      status();
    }, function () {
      b.disabled = false;
      $('cf-copy').hidden = false;
      $('cf-msg').textContent = '제출하지 못했습니다. 잠시 뒤 다시 눌러 주세요. 계속 안 되면 답변을 복사해 메일로 보내 주세요.';
    });
  });
  $('cf-save').addEventListener('click', function () {
    var b = this;
    b.disabled = true;
    store.flush().then(function () {
      told = '저장했습니다. 나중에 같은 링크로 이어서 하실 수 있습니다';
      setTimeout(function () { told = ''; status(); }, 6000);
    }, function () { /* 못 올린 까닭은 status 가 보여 준다 */ }).then(function () { b.disabled = false; status(); });
  });
  function copied() { $('cf-msg').textContent = '복사했습니다. 메일이나 카톡에 붙여 넣어 보내 주세요.'; }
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
  $('cf-send').addEventListener('click', openSend);
  document.addEventListener('click', function (event) {
    var t = event.target.closest('[data-open], [data-close], [data-leave]');
    if (!t) return;
    if (t.dataset.open) openWindow(event, t);
    else if (t.dataset.leave !== undefined) leave();
    else t.closest('dialog').close();
  });
  window.addEventListener('storage', sync);
  window.addEventListener('focus', sync);
  window.addEventListener('pageshow', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('hashchange', function () {
    var now = parse();
    if (data && solo === 'view' && now.home === here.home && kindOf(now.list[1]) === 'view') showView(now.list[1]);
    else location.reload();
  });

  function fail(text) { $('cf-intro').textContent = text; }
  if (!/^[\w-]{22}$/.test(hash[0])) { fail('링크가 중간에 잘렸습니다. 받으신 링크를 처음부터 끝까지 다시 눌러 주세요.'); return; }
  if (!window.crypto || !crypto.subtle || !window.HTMLDialogElement) { fail('이 브라우저에서는 열리지 않습니다. 크롬이나 사파리에서 열어 주세요.'); return; }
  crypto.subtle.importKey('raw', bytes(hash[0]), 'AES-GCM', false, ['decrypt']).then(function (k) { key = k; return unlock('data.bin'); }).then(function (buf) {
    data = JSON.parse(new TextDecoder().decode(buf));
    PAGE = data.page || {};
    store.start(hash[0]);
    if (solo) {
      document.body.classList.add('cf-solo');
      history.scrollRestoration = 'manual';   // 새로 고쳐도 누른 쪽에서 시작한다
      if (solo === 'view') showView(hash[1]); else showCalc();
      return;
    }
    document.querySelectorAll('#cf-samples [data-open]').forEach(function (a) { link(a, a.dataset.open); });
    $('cf-intro').textContent = PAGE.intro || '이사님, 견본을 보시고 눌러서 답해 주세요. 답은 자동으로 저장되니 나눠서 하셔도 됩니다. 다 하신 뒤 "최종 제출"을 눌러 주세요.';
    $('cf-test').hidden = !here.test;
    data.parts.forEach(function (p) {
      var b = el('button'); b.type = 'button';
      b.append(el('i', '', p.no), el('span', '', p.title.split(':')[0].replace(' 확인', '')), el('small')); b.addEventListener('click', function () { go(p.no); });
      $('cf-tabs').append(b);
    });
    ['cf-guide', 'cf-tabs', 'cf-bar'].forEach(function (id) { $(id).hidden = false; });
    $('cf-samples').hidden = !Object.keys(data.pages).length;   // 견본이 없는 회차는 견본 단추를 내보내지 않는다
    var back = place();
    if (back) part = back.part;
    render();
    if (back) window.scrollTo(0, back.top);
  }).catch(function (e) { fail(e.message === 'network' || e instanceof TypeError ? '불러오지 못했습니다. 인터넷 연결을 확인하고 새로 고쳐 주세요.' : '링크가 맞지 않습니다. 받으신 링크를 다시 눌러 주세요.'); });
})();

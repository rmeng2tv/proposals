// 답 저장소. 쓰는 대로 이 기기에 먼저 적고, 바뀐 질문만 서버(~/dev/confirm-api)로 올린다.
// 서버에 아직 못 올린 질문은 "보낼 것" 목록에 남아 있다가 연결되면 다시 올라간다.
(function () {
  'use strict';
  var API = location.hostname === 'localhost' ? 'http://localhost:8790' : 'https://confirm-api.rmeng2tv.workers.dev';

  // onStatus('saving' | 'saved' | 'offline', 시각), onAnswers(): 다른 창·기기의 답이 들어왔을 때, onState(제출 상태)
  window.confirmStore = function (slug, onStatus, onAnswers, onState) {
    var ANSWERS = 'confirm:' + slug, UNSENT = ANSWERS + ':unsent';
    var known = '{}', token = '', memory = {}, timer = 0, wait = 5000, busy = null, pulledAt = 0, met = false, lastSubmit = null;

    // 저장이 막힌 브라우저에서는 창이 열려 있는 동안만 기억한다 (서버에는 그대로 올라간다)
    function read(name) {
      try { var raw = localStorage.getItem(name); if (raw !== null) return raw; } catch (e) { /* 아래 값을 쓴다 */ }
      return memory[name] || '{}';
    }
    function write(name, value) {
      var raw = JSON.stringify(value);
      memory[name] = raw;
      try { localStorage.setItem(name, raw); } catch (e) { /* memory 로 충분하다 */ }
      return raw;
    }
    // 빈 답({})과 없는 답은 같은 것으로 본다
    function same(a, b) {
      var text = function (v) { var s = JSON.stringify(v === undefined ? null : v); return s === '{}' ? 'null' : s; };
      return text(a) === text(b);
    }

    // 다른 창이 바꾼 답이 있으면 돌려준다. 없으면 null
    function changed() {
      var raw = read(ANSWERS);
      if (raw === known) return null;
      known = raw;
      return JSON.parse(raw);
    }
    // 내가 바꾼 질문만 골라 최신 답에 얹는다. 창이 여럿이어도 서로의 답을 지우지 않는다
    function commit(mine) {
      var base = JSON.parse(known), all = JSON.parse(read(ANSWERS)), unsent = JSON.parse(read(UNSENT)), touched = false;
      Object.keys(Object.assign({}, base, mine)).forEach(function (no) {
        if (same(mine[no], base[no])) return;
        if (mine[no] === undefined) delete all[no]; else all[no] = mine[no];
        unsent[no] = Date.now();
        touched = true;
      });
      if (!touched) return mine;
      known = write(ANSWERS, all);
      write(UNSENT, unsent);
      onStatus('saving');
      later(800);
      return JSON.parse(known);
    }

    function later(ms) { clearTimeout(timer); timer = setTimeout(function () { flush().catch(function () { /* 상태는 flush 가 알린다 */ }); }, ms); }
    function call(path, method, body, keepalive) {
      var stop = new AbortController(), t = setTimeout(function () { stop.abort(); }, 12000);
      return fetch(API + '/v1/reviews/' + slug + path, {
        method: method, keepalive: !!keepalive, signal: stop.signal,
        headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined
      }).then(function (r) {
        if (!r.ok) throw new Error('server ' + r.status);
        return r.json();
      }).finally(function () { clearTimeout(t); });
    }
    // 서버의 답을 받아 적는다. 아직 못 올린 질문은 건드리지 않는다
    function merge(res) {
      var all = JSON.parse(read(ANSWERS)), unsent = JSON.parse(read(UNSENT)), moved = false, missing = false;
      Object.keys(res.answers).forEach(function (no) {
        if (no in unsent || same(res.answers[no], all[no])) return;
        if (res.answers[no] === null) delete all[no]; else all[no] = res.answers[no];
        moved = true;
      });
      Object.keys(all).forEach(function (no) {
        if (no in res.answers || no in unsent || same(all[no], null)) return;
        unsent[no] = Date.now();   // 서버에 없는 답은 다시 올린다
        missing = true;
      });
      if (missing) { write(UNSENT, unsent); later(100); }
      met = true;
      onState(res);
      if (moved) { write(ANSWERS, all); onAnswers(); }
    }
    function send(keepalive) {
      var sent = JSON.parse(read(UNSENT)), all = JSON.parse(read(ANSWERS)), list = Object.keys(sent);
      if (!list.length) return met ? Promise.resolve() : pull();   // 처음에 서버를 못 만났으면 지금 받아 온다
      return call('/answers', 'PUT', { answers: list.map(function (no) { return { no: no, value: all[no] === undefined ? null : all[no], age: Date.now() - sent[no] }; }) }, keepalive).then(function (res) {
        var unsent = JSON.parse(read(UNSENT));
        list.forEach(function (no) { if (unsent[no] === sent[no]) delete unsent[no]; });   // 올리는 사이에 또 고친 것은 남긴다
        write(UNSENT, unsent);
        merge(res);
      });
    }
    function flush() {
      if (!token) return Promise.reject(new Error('not ready'));
      if (busy) return busy.then(flush, flush);
      clearTimeout(timer);
      busy = send().then(function () {
        busy = null; wait = 5000;
        if (Object.keys(JSON.parse(read(UNSENT))).length) later(300); else onStatus('saved', new Date());
      }, function (e) {
        busy = null;
        onStatus('offline');
        later(wait); wait = Math.min(wait * 2, 60000);
        throw e;
      });
      return busy;
    }
    function pull() {
      pulledAt = Date.now();
      return call('', 'GET').then(merge);
    }
    // 최종 제출: 남은 답을 모두 올린 뒤 한 번 기록한다. 같은 내용을 다시 눌러도 번호가 같아 한 번만 남는다
    function submit(text, blank, sign) {
      if (!lastSubmit || lastSubmit.sign !== sign) lastSubmit = { sign: sign, id: Array.from(crypto.getRandomValues(new Uint8Array(16)), function (n) { return n.toString(16).padStart(2, '0'); }).join('') };
      return flush().then(function () { return call('/submissions', 'POST', { request_id: lastSubmit.id, text: text, blank: blank }); }).then(function (res) { merge(res); return res; });
    }
    function start(key) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode('confirm-api:' + key)).then(function (buf) {
        token = btoa(String.fromCharCode.apply(null, new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        return pull();
      }).then(function () { if (read(UNSENT) !== '{}') later(0); }, function () { onStatus('offline'); later(wait); });
    }

    window.addEventListener('storage', function (e) { if (e.key === UNSENT && e.newValue !== '{}') later(1500); });   // 막 닫힌 창이 못 올린 답을 대신 올린다
    window.addEventListener('online', function () { later(0); });
    window.addEventListener('pagehide', function () { if (token) send(true).catch(function () { /* 다음에 열 때 올라간다 */ }); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && token && Date.now() - pulledAt > 15000) pull().catch(function () { /* 다음 저장 때 맞춘다 */ });
    });
    return { start: start, changed: changed, commit: commit, flush: flush, submit: submit };
  };
})();

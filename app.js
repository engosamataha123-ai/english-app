/* إنجليزي كل يوم — app logic (offline, no server) */
(function () {
  'use strict';

  var KEY = 'eng_v1';
  var LESSONS = window.LESSONS || [];
  var PLACEMENT = window.PLACEMENT || [];
  var ORDER = ['beginner', 'intermediate', 'advanced'];
  var LEVELS = {
    beginner: { name: 'مبتدئ', note: 'جمل قصيرة وأساسيات الكلام اليومي.' },
    intermediate: { name: 'متوسط', note: 'مواقف كاملة وحوارات أطول.' },
    advanced: { name: 'متقدم', note: 'لغة الشغل والمواقف الصعبة.' }
  };
  var INTERVALS = [1, 3, 7, 16, 35, 70];
  var DAY = 86400000;

  /* ---------- state ---------- */
  function fresh() {
    return {
      v: 1, placed: false, level: null, placementScore: 0,
      lessons: {}, srs: {}, streak: { count: 0, last: null },
      settings: { theme: 'auto', rate: 0.9 }
    };
  }
  function load() {
    var s = fresh();
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return s;
      var o = JSON.parse(raw) || {};
      s.placed = !!o.placed;
      s.level = o.level || null;
      s.placementScore = o.placementScore || 0;
      s.lessons = o.lessons || {};
      s.srs = o.srs || {};
      s.streak = { count: (o.streak && o.streak.count) || 0, last: (o.streak && o.streak.last) || null };
      s.settings = { theme: (o.settings && o.settings.theme) || 'auto', rate: (o.settings && o.settings.rate) || 0.9 };
    } catch (e) { /* keep defaults */ }
    return s;
  }
  var state = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { }
  }

  /* ---------- utils ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function dayKey(ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function icon(name, size) {
    var s = size || 20;
    var paths = {
      back: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
      moon: '<path d="M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10z"/>',
      speaker: '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/><path d="M18.5 7a7 7 0 0 1 0 10"/>',
      play: '<path d="M8 5l11 7-11 7V5z"/>',
      flame: '<path d="M12 3s4.5 4.2 4.5 8.2A4.5 4.5 0 0 1 12 16a4.5 4.5 0 0 1-4.5-4.8c0-1.5.7-2.9 1.4-3.8C9.6 6.4 12 3 12 3z"/><path d="M12 21v-2"/>',
      check: '<path d="M4 12.5 9 18 20 6"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
      bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3z"/>'
    };
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
  }
  /* Latin snippets inside Arabic text must stay LTR islands */
  function fmt(s) {
    return esc(s).replace(/«([^»]*)»/g, function (m, inner) {
      return /[A-Za-z]/.test(inner) ? '<bdi dir="ltr">«' + inner + '»</bdi>' : m;
    });
  }
  function dirAttr(s) {
    var latin = /[A-Za-z]/.test(s), arabic = /[\u0600-\u06FF]/.test(s);
    return (latin && !arabic) ? ' dir="ltr" class="en-only"' : '';
  }
  function num(t) { return '<span dir="ltr">' + t + '</span>'; }
  /* display order for a question's options: the correct one lands anywhere */
  function shuffledOrder(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function isRight(q, idx) {
    if (idx === q.answer) return true;
    return !!(q.accept && q.accept.indexOf(idx) >= 0);
  }
  function orderFor(store, key, n) {
    if (!store[key]) store[key] = shuffledOrder(n);
    return store[key];
  }
  function byId(id) {
    for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return LESSONS[i];
    return null;
  }
  function trackLessons(level) {
    return LESSONS.filter(function (l) { return l.level === level; });
  }
  function doneCount(level) {
    return trackLessons(level).filter(function (l) { return state.lessons[l.id]; }).length;
  }
  function nextLesson(level) {
    var list = trackLessons(level);
    for (var i = 0; i < list.length; i++) if (!state.lessons[list[i].id]) return list[i];
    return list[list.length - 1] || null;
  }
  function allWords() {
    var out = [];
    LESSONS.forEach(function (l) {
      l.words.forEach(function (w) {
        out.push({ key: l.id + '|' + w.en, en: w.en, ar: w.ar, lessonId: l.id });
      });
    });
    return out;
  }
  var WORDS = allWords();
  function dueWords() {
    var now = Date.now(), out = [];
    Object.keys(state.srs).forEach(function (k) {
      var it = state.srs[k];
      if (it && it.due <= now) out.push(it);
    });
    out.sort(function (a, b) { return a.due - b.due; });
    return out;
  }

  /* ---------- theme ---------- */
  function resolvedTheme() {
    if (state.settings.theme === 'light' || state.settings.theme === 'dark') return state.settings.theme;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', resolvedTheme());
  }
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onScheme = function () { if (state.settings.theme === 'auto') { applyTheme(); render(); } };
    if (mq.addEventListener) mq.addEventListener('change', onScheme);
    else if (mq.addListener) mq.addListener(onScheme);
  }

  /* ---------- speech ---------- */
  var voices = [];
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    voices = window.speechSynthesis.getVoices() || [];
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  function pickVoice() {
    if (!voices.length) loadVoices();
    var en = voices.filter(function (v) { return /^en/i.test(v.lang || ''); });
    var us = en.filter(function (v) { return /en[-_]US/i.test(v.lang); });
    var gb = en.filter(function (v) { return /en[-_]GB/i.test(v.lang); });
    return us[0] || en[0] || gb[0] || null;
  }
  window.__speakLog = window.__speakLog || [];
  function speak(text) {
    if (!('speechSynthesis' in window)) {
      toast('الصوت مش مدعوم على الجهاز ده');
      return;
    }
    try { window.speechSynthesis.cancel(); } catch (e) { }
    var u = new SpeechSynthesisUtterance(text);
    var v = pickVoice();
    u.lang = (v && v.lang) || 'en-US';
    if (v) u.voice = v;
    u.rate = state.settings.rate || 0.9;
    u.pitch = 1;
    window.__speakLog.push({ text: text, lang: u.lang, voice: v ? v.name : null, at: Date.now() });
    window.speechSynthesis.speak(u);
    if (!v) toast('مفيش صوت إنجليزي على الجهاز، جرّب على الموبايل');
  }
  function speakAll(texts) {
    if (!('speechSynthesis' in window)) { toast('الصوت مش مدعوم على الجهاز ده'); return; }
    try { window.speechSynthesis.cancel(); } catch (e) { }
    var v = pickVoice();
    texts.forEach(function (text) {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = (v && v.lang) || 'en-US';
      if (v) u.voice = v;
      u.rate = state.settings.rate || 0.9;
      window.__speakLog.push({ text: text, lang: u.lang, voice: v ? v.name : null, at: Date.now(), queued: true });
      window.speechSynthesis.speak(u);
    });
  }

  /* ---------- toast ---------- */
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2400);
  }

  /* ---------- progress ---------- */
  function touchStreak() {
    var today = dayKey(Date.now());
    if (state.streak.last === today) return;
    var y = dayKey(Date.now() - DAY);
    state.streak.count = (state.streak.last === y) ? (state.streak.count + 1) : 1;
    state.streak.last = today;
  }
  function streakNow() {
    if (!state.streak.last) return 0;
    var today = dayKey(Date.now()), y = dayKey(Date.now() - DAY);
    if (state.streak.last === today || state.streak.last === y) return state.streak.count;
    return 0; /* a day was missed: the run is over */
  }
  function addToReview(lesson) {
    var now = Date.now();
    lesson.words.forEach(function (w) {
      var k = lesson.id + '|' + w.en;
      if (!state.srs[k]) {
        state.srs[k] = { en: w.en, ar: w.ar, lessonId: lesson.id, due: now + DAY, interval: 1, reps: 0 };
      }
    });
  }

  /* ---------- router ---------- */
  var app = document.getElementById('app');
  var run = null;

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }
  window.addEventListener('hashchange', function () { run = null; render(); window.scrollTo(0, 0); });

  function route() {
    var h = (location.hash || '#/').replace(/^#/, '');
    if (!h || h === '/') return { name: 'home' };
    var parts = h.split('/').filter(Boolean);
    if (parts[0] === 'test') return { name: 'test' };
    if (parts[0] === 'lesson' && parts[1]) return { name: 'lesson', id: parts[1] };
    if (parts[0] === 'review') return { name: 'review' };
    if (parts[0] === 'settings') return { name: 'settings' };
    return { name: 'home' };
  }

  /* ---------- chrome ---------- */
  function topBar(r) {
    var back = r.name !== 'home'
      ? '<button class="icon-btn" data-act="back" aria-label="رجوع">' + icon('back') + '</button>'
      : '';
    var streakDays = streakNow();
    var streak = streakDays
      ? '<span class="pill" title="أيام متواصلة">' + icon('flame', 15) + ' ' + streakDays + '</span>'
      : '';
    var themeIcon = resolvedTheme() === 'dark' ? icon('sun') : icon('moon');
    return '' +
      '<div class="top"><div class="top-in">' +
      back +
      '<div class="brand">إنجليزي كل يوم<small>تعلّم في ٥ دقايق</small></div>' +
      '<div class="spacer"></div>' +
      streak +
      '<button class="icon-btn" data-act="theme" aria-label="الوضع الليلي">' + themeIcon + '</button>' +
      '</div></div>';
  }

  /* ---------- home ---------- */
  function viewHome() {
    var due = dueWords().length;
    var total = LESSONS.length;
    var done = Object.keys(state.lessons).length;
    var out = '<div class="wrap">';

    if (!state.placed) {
      out += '<div class="card hero">' +
        '<div class="kicker">أهلاً بيك</div>' +
        '<h1>تعلّم إنجليزي كل يوم في ٥ دقايق</h1>' +
        '<p class="muted">دروس قصيرة من الحياة اليومية، تنطق وتسمع، ومعاها مراجعة بترجع لك في الوقت المناسب.</p>' +
        '<p class="muted small">أول حاجة: اختبار قصير (١٠ أسئلة) يحدد مستواك.</p>' +
        '<button class="btn btn-primary" data-act="go" data-to="#/test">ابدأ اختبار المستوى</button>' +
        '</div>';
    } else {
      var lv = LEVELS[state.level] || LEVELS.beginner;
      var nl = nextLesson(state.level);
      var dc = doneCount(state.level), tl = trackLessons(state.level).length;
      var allDone = !!(nl && state.lessons[nl.id]);
      out += '<div class="card hero">' +
        '<div class="meta"><span class="pill">مستواك: ' + lv.name + '</span></div>' +
        '<h1>' + (allDone ? 'خلصت دروس المستوى ده' : 'درس النهارده: ' + esc(nl ? nl.title : '')) + '</h1>' +
        '<p class="muted">' + (allDone ? 'تقدر تراجع أي درس من تحت، أو تبدأ دروس المستوى اللي بعده من القائمة.' : esc(nl ? nl.goal : '')) + '</p>' +
        '<div class="progress-top"><div class="bar"><i style="width:' + Math.round(dc / tl * 100) + '%"></i></div>' +
        '<span>' + num(dc + ' / ' + tl) + '</span></div>' +
        (nl ? '<button class="btn btn-primary" data-act="go" data-to="#/lesson/' + nl.id + '">' + (allDone ? 'راجع آخر درس' : 'ابدأ الدرس') + '</button>' : '') +
        '</div>';
    }

    out += '<div class="stat-row">' +
      '<div class="stat"><b>' + done + '</b><span>درس مكتمل</span></div>' +
      '<div class="stat"><b>' + due + '</b><span>كلمة للمراجعة</span></div>' +
      '<div class="stat"><b>' + streakNow() + '</b><span>يوم متواصل</span></div>' +
      '</div>';

    out += '<div class="card">' +
      '<h2>مراجعة سريعة</h2>' +
      '<p class="muted small">' + (due ? 'عندك ' + due + ' كلمة مستنية تراجعها.' : 'مفيش كلمات مستحقة دلوقتي. الكلمات بترجع لك على فترات متباعدة.') + '</p>' +
      '<button class="btn' + (due ? ' btn-primary' : '') + '" data-act="go" data-to="#/review"' + (due ? '' : ' disabled') + '>ابدأ المراجعة</button>' +
      '</div>';

    ORDER.forEach(function (level) {
      var list = trackLessons(level);
      var lv = LEVELS[level];
      out += '<div class="section-title"><h2>' + lv.name + '</h2><span class="count">' + doneCount(level) + '/' + list.length + '</span></div>';
      out += '<div class="list">';
      list.forEach(function (l, i) {
        var isDone = !!state.lessons[l.id];
        out += '<button class="row' + (isDone ? ' done' : '') + '" data-act="go" data-to="#/lesson/' + l.id + '">' +
          '<span class="num">' + (isDone ? '✓' : (i + 1)) + '</span>' +
          '<span class="t"><b>' + esc(l.title) + '</b><span>' + esc(l.situation) + ' · ' + esc(l.goal) + '</span></span>' +
          '</button>';
      });
      out += '</div>';
    });

    out += '<div class="section-title"><h2>إعدادات</h2></div>' +
      '<button class="row" data-act="go" data-to="#/settings"><span class="num">' + icon('gear', 18) + '</span><span class="t"><b>الإعدادات</b><span>الوضع الليلي، سرعة الصوت، إعادة الاختبار</span></span></button>';
    out += '</div>';
    return out;
  }

  /* ---------- placement test ---------- */
  function viewTest() {
    if (!run || run.kind !== 'test') run = { kind: 'test', i: 0, answers: [], picked: null, orders: {} };
    var i = run.i;
    if (i >= PLACEMENT.length) return testResult();
    var q = PLACEMENT[i];
    var out = '<div class="wrap">' +
      '<div class="progress-top"><div class="bar"><i style="width:' + Math.round(i / PLACEMENT.length * 100) + '%"></i></div>' +
      '<span>' + num((i + 1) + ' / ' + PLACEMENT.length) + '</span></div>' +
      '<div class="card">' +
      '<p class="muted small">اختَر المعنى أو الكلمة الصح. مش لازم تعرف كل حاجة، ده بس لمعرفة نقطة البداية.</p>' +
      '<div class="q"' + dirAttr(q.q) + '>' + fmt(q.q) + '</div>' +
      '<div class="opts">';
    var order = orderFor(run.orders, 'p' + i, q.options.length);
    order.forEach(function (idx) {
      var op = q.options[idx];
      var cls = 'opt' + (run.picked === idx ? (idx === q.answer ? ' correct' : ' wrong') : (run.picked !== null && idx === q.answer ? ' correct' : ''));
      var ltr = /[a-zA-Z]/.test(op) ? ' ltr' : '';
      out += '<button class="' + cls + ltr + '" data-act="test-answer" data-i="' + idx + '"' + (run.picked !== null ? ' disabled' : '') + '>' + esc(op) + '</button>';
    });
    out += '</div></div></div>';
    return out;
  }

  function testResult() {
    var score = run.answers.filter(function (a, i) { return isRight(PLACEMENT[i], a); }).length;
    var level = score <= 4 ? 'beginner' : (score <= 7 ? 'intermediate' : 'advanced');
    var lv = LEVELS[level];
    state.placed = true;
    state.level = level;
    state.placementScore = score;
    save();
    return '<div class="wrap">' +
      '<div class="card hero center">' +
      '<div class="kicker">نتيجة الاختبار</div>' +
      '<div class="result-big">' + num(score + ' / ' + PLACEMENT.length) + '</div>' +
      '<h1>مستواك: ' + lv.name + '</h1>' +
      '<p class="muted">' + lv.note + '</p>' +
      '<p class="muted small">تقدر تعيد الاختبار من الإعدادات في أي وقت.</p>' +
      '<button class="btn btn-primary" data-act="finish-test">ابدأ التعلّم</button>' +
      '</div></div>';
  }

  /* ---------- lesson ---------- */
  function viewLesson(id) {
    var lesson = byId(id);
    if (!lesson) return '<div class="wrap"><div class="card"><p>الدرس مش موجود.</p></div></div>';
    if (!run || run.kind !== 'lesson' || run.id !== id) run = { kind: 'lesson', id: id, step: 0, qi: 0, right: 0, picked: null, orders: {} };

    var head = '<div class="lesson-head">' +
      '<div class="meta"><span class="pill">' + LEVELS[lesson.level].name + '</span><span class="chip">' + esc(lesson.situation) + '</span></div>' +
      '<h1>' + esc(lesson.title) + '</h1>' +
      '<p class="muted">' + esc(lesson.goal) + '</p>' +
      '</div>';

    if (run.step === 0) return '<div class="wrap">' + head + dialogueBlock(lesson) + '<button class="btn btn-primary" data-act="lesson-next">التالي: الكلمات</button></div>';
    if (run.step === 1) return '<div class="wrap">' + head + wordsBlock(lesson) + '<button class="btn btn-primary" data-act="lesson-next">التالي: اختبار سريع</button></div>';
    if (run.step === 2) return '<div class="wrap">' + head + checkBlock(lesson) + '</div>';
    return lessonResult(lesson);
  }

  function dialogueBlock(lesson) {
    var out = '<div class="section-title"><h2>الحوار</h2><span class="count">اسمع وكرّر</span></div>';
    lesson.dialogue.forEach(function (l) {
      out += '<div class="line">' +
        '<div class="en">' + esc(l.en) + '</div>' +
        '<div class="ar">' + esc(l.ar) + '</div>' +
        '<div class="tools"><button class="say" data-act="say" data-say="' + esc(l.en) + '">' + icon('speaker', 18) + ' اسمع</button></div>' +
        '</div>';
    });
    out += '<button class="btn" data-act="say-all">' + icon('play', 18) + ' اسمع الحوار كله</button>';
    if (lesson.tip) out += '<div class="note" style="margin-top:14px">' + icon('bulb', 17) + ' ' + fmt(lesson.tip) + '</div>';
    return out;
  }

  function wordsBlock(lesson) {
    var out = '<div class="section-title"><h2>الكلمات المهمة</h2><span class="count">' + lesson.words.length + ' كلمات</span></div>';
    lesson.words.forEach(function (w) {
      out += '<div class="word"><span class="en">' + esc(w.en) + '</span>' +
        '<button class="say" data-act="say" data-say="' + esc(w.en) + '" aria-label="اسمع">' + icon('speaker', 18) + '</button>' +
        '<span class="ar">' + esc(w.ar) + '</span></div>';
    });
    return out;
  }

  function checkBlock(lesson) {
    var q = lesson.check[run.qi];
    var total = lesson.check.length;
    var out = '<div class="progress-top"><div class="bar"><i style="width:' + Math.round(run.qi / total * 100) + '%"></i></div><span>' + num((run.qi + 1) + ' / ' + total) + '</span></div>' +
      '<div class="card"><div class="q"' + dirAttr(q.q) + '>' + fmt(q.q) + '</div><div class="opts">';
    var order = orderFor(run.orders, 'c' + run.qi, q.options.length);
    order.forEach(function (idx) {
      var op = q.options[idx];
      var cls = 'opt';
      if (run.picked !== null) {
        if (isRight(q, idx)) cls += ' correct';
        else if (idx === run.picked) cls += ' wrong';
      }
      var ltr = /[a-zA-Z]/.test(op) && !/[\u0600-\u06FF]/.test(op) ? ' ltr' : '';
      out += '<button class="' + cls + ltr + '" data-act="check-answer" data-i="' + idx + '"' + (run.picked !== null ? ' disabled' : '') + '>' + esc(op) + '</button>';
    });
    out += '</div>';
    if (run.picked !== null) {
      var ok = isRight(q, run.picked);
      out += '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' + (ok ? 'صح ✓' : 'الاختيار الصح: ' + esc(q.options[q.answer])) + '</div>' +
        '<button class="btn btn-primary" style="margin-top:12px" data-act="check-next">' + (run.qi + 1 < total ? 'السؤال اللي بعده' : 'خلص الدرس') + '</button>';
    }
    out += '</div>';
    return out;
  }

  function lessonResult(lesson) {
    var total = lesson.check.length;
    if (run.passed === false) {
      return '<div class="wrap"><div class="card hero center">' +
        '<div class="kicker">محتاج إعادة</div>' +
        '<div class="result-big">' + num(run.right + ' / ' + total) + '</div>' +
        '<h1>الدرس مش محسوب كامل</h1>' +
        '<p class="muted">محتاج إجابتين صح على الأقل من ٣. الدرس مش هيتحسب، والكلمات مش هتتضاف للمراجعة لحد ما تعدّيه.</p>' +
        '<div class="btn-row">' +
        '<button class="btn" data-act="back">رجوع للرئيسية</button>' +
        '<button class="btn btn-primary" data-act="retry-lesson">أعد الدرس</button>' +
        '</div>' +
        '</div></div>';
    }
    var msg = run.right === total ? 'ممتاز! كل الإجابات صح.' : 'تم الدرس. راجعه تاني بعدين عشان تثبت.';
    var next = nextLesson(lesson.level);
    var out = '<div class="wrap"><div class="card hero center">' +
      '<div class="kicker">خلص الدرس</div>' +
      '<div class="result-big">' + num(run.right + ' / ' + total) + '</div>' +
      '<h1>' + esc(lesson.title) + '</h1>' +
      '<p class="muted">' + msg + '</p>' +
      '<p class="muted small">الكلمات اتضافت للمراجعة، وهترجع لك على فترات متباعدة.</p>' +
      '<div class="btn-row">' +
      '<button class="btn" data-act="say-all">' + icon('speaker', 18) + ' اسمع تاني</button>' +
      '<button class="btn btn-primary" data-act="back">رجوع للرئيسية</button>' +
      '</div>' +
      (next && next.id !== lesson.id && !state.lessons[next.id] ? '<button class="btn btn-ghost" style="margin-top:10px" data-act="go" data-to="#/lesson/' + next.id + '">الدرس اللي بعده: ' + esc(next.title) + '</button>' : '') +
      '</div></div>';
    return out;
  }

  /* ---------- review ---------- */
  function viewReview() {
    if (!run || run.kind !== 'review') {
      var due = dueWords().slice(0, 10);
      run = { kind: 'review', queue: due, i: 0, right: 0, picked: null, done: false };
    }
    if (!run.queue.length) {
      var nextDue = null;
      Object.keys(state.srs).forEach(function (k) {
        var d = state.srs[k].due;
        if (!nextDue || d < nextDue) nextDue = d;
      });
      return '<div class="wrap"><div class="card center">' +
        '<div class="result-big">' + icon('check', 56) + '</div>' +
        '<h1>مفيش مراجعة دلوقتي</h1>' +
        '<p class="muted">' + (nextDue ? 'أقرب كلمة هترجع لك ' + new Date(nextDue).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }) + '.' : 'خلّص درس الأول، وبعدها الكلمات هتبدأ ترجع لك للمراجعة.') + '</p>' +
        '<button class="btn btn-primary" data-act="back">رجوع للرئيسية</button>' +
        '</div></div>';
    }
    if (run.done) {
      return '<div class="wrap"><div class="card hero center">' +
        '<div class="result-big">' + num(run.right + ' / ' + run.queue.length) + '</div>' +
        '<h1>خلصت المراجعة</h1>' +
        '<p class="muted">الكلمات اللي عرفتّها هترجع بعد وقت أطول، واللي غلطت فيها هترجع قريب.</p>' +
        '<button class="btn btn-primary" data-act="back">رجوع للرئيسية</button>' +
        '</div></div>';
    }
    var item = run.queue[run.i];
    var opts = run.opts && run.optsItem === item.en ? run.opts : reviewOptions(item);
    run.opts = opts; run.optsItem = item.en;
    var out = '<div class="wrap">' +
      '<div class="progress-top"><div class="bar"><i style="width:' + Math.round(run.i / run.queue.length * 100) + '%"></i></div>' +
      '<span>' + num((run.i + 1) + ' / ' + run.queue.length) + '</span></div>' +
      '<div class="card">' +
      '<p class="muted small">إيه معنى الكلمة دي؟</p>' +
      '<div class="q"><span class="en">' + esc(item.en) + '</span></div>' +
      '<div class="tools" style="margin-bottom:14px"><button class="say" data-act="say" data-say="' + esc(item.en) + '">' + icon('speaker', 18) + ' اسمع</button></div>' +
      '<div class="opts">';
    opts.forEach(function (o, idx) {
      var cls = 'opt';
      if (run.picked !== null) {
        if (o.correct) cls += ' correct';
        else if (run.picked === idx) cls += ' wrong';
      }
      out += '<button class="' + cls + '" data-act="review-answer" data-i="' + idx + '"' + (run.picked !== null ? ' disabled' : '') + '>' + esc(o.text) + '</button>';
    });
    out += '</div>';
    if (run.picked !== null) {
      out += '<button class="btn btn-primary" style="margin-top:12px" data-act="review-next">' + (run.i + 1 < run.queue.length ? 'الكلمة اللي بعدها' : 'خلص المراجعة') + '</button>';
    }
    out += '</div></div>';
    return out;
  }

  function reviewOptions(item) {
    var pool = WORDS.filter(function (w) {
      /* never offer a word that means the same thing, is the same English word,
         or comes from the same lesson as the one being asked */
      return w.ar !== item.ar &&
        String(w.en).toLowerCase() !== String(item.en).toLowerCase() &&
        w.lessonId !== item.lessonId;
    });
    var picks = [], seen = {};
    seen[item.ar] = 1;
    while (picks.length < 3 && pool.length) {
      var idx = Math.floor(Math.random() * pool.length);
      var w = pool.splice(idx, 1)[0];
      if (seen[w.ar]) continue;
      seen[w.ar] = 1;
      picks.push({ text: w.ar, correct: false });
    }
    picks.splice(Math.floor(Math.random() * (picks.length + 1)), 0, { text: item.ar, correct: true });
    return picks;
  }

  /* ---------- settings ---------- */
  function viewSettings() {
    var t = state.settings.theme;
    var r = state.settings.rate;
    var out = '<div class="wrap">' +
      '<div class="card">' +
      '<div class="setting"><div class="t"><b>المظهر</b><span>تلقائي زي إعداد الموبايل، أو فاتح، أو غامق</span></div>' +
      '<div class="seg">' +
      '<button class="' + (t === 'auto' ? 'on' : '') + '" data-act="theme-set" data-v="auto">تلقائي</button>' +
      '<button class="' + (t === 'light' ? 'on' : '') + '" data-act="theme-set" data-v="light">فاتح</button>' +
      '<button class="' + (t === 'dark' ? 'on' : '') + '" data-act="theme-set" data-v="dark">غامق</button>' +
      '</div></div>' +
      '<div class="setting"><div class="t"><b>سرعة النطق</b><span>سرعة الصوت الإنجليزي</span></div>' +
      '<div class="seg">' +
      '<button class="' + (r < 0.85 ? 'on' : '') + '" data-act="rate-set" data-v="0.75">بطيء</button>' +
      '<button class="' + (r >= 0.85 && r < 1 ? 'on' : '') + '" data-act="rate-set" data-v="0.9">عادي</button>' +
      '<button class="' + (r >= 1 ? 'on' : '') + '" data-act="rate-set" data-v="1">سريع</button>' +
      '</div></div>' +
      '</div>' +
      '<div class="card">' +
      '<h2>مستواك</h2>' +
      '<p class="muted small">' + (state.placed ? 'مستواك الحالي: ' + LEVELS[state.level].name + ' (نتيجة الاختبار ' + state.placementScore + '/10)' : 'لسه معملتش اختبار المستوى.') + '</p>' +
      '<p class="muted small">المستوى بيحدد الدرس المقترح في الرئيسية بس. كل دروس المستويات التلاتة مفتوحة من قائمة الرئيسية، وإعادة الاختبار هي الطريقة الوحيدة لتغيير المستوى.</p>' +
      '<button class="btn" data-act="go" data-to="#/test">' + (state.placed ? 'أعد اختبار المستوى' : 'اعمل اختبار المستوى') + '</button>' +
      '<button class="btn btn-ghost" style="margin-top:10px" data-act="reset">امسح التقدم كله</button>' +
      '</div>' +
      '<div class="card">' +
      '<h2>عن التطبيق</h2>' +
      '<p class="muted small">التطبيق فيه ثلاثون درساً قصيراً في مواقف الحياة اليومية، عشرة دروس لكل مستوى. شغال بدون إنترنت بعد أول فتح، ومفيش حسابات ولا سيرفر: كل تقدمك محفوظ على جهازك بس.</p>' +
      '<p class="muted small">النطق بيشتغل بصوت الجهاز الإنجليزي (speech synthesis). لو مفيش صوت، جرّب من متصفح تاني أو من الموبايل.</p>' +
      '</div></div>';
    return out;
  }

  /* ---------- render ---------- */
  function render() {
    var r = route();
    applyTheme();
    var body = '';
    if (r.name === 'home') body = viewHome();
    else if (r.name === 'test') body = viewTest();
    else if (r.name === 'lesson') body = viewLesson(r.id);
    else if (r.name === 'review') body = viewReview();
    else if (r.name === 'settings') body = viewSettings();
    app.innerHTML = topBar(r) + body;
    document.title = r.name === 'home' ? 'إنجليزي كل يوم' : 'إنجليزي كل يوم — ' + (r.name === 'test' ? 'اختبار المستوى' : r.name === 'review' ? 'مراجعة' : r.name === 'settings' ? 'إعدادات' : 'درس');
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');

    if (act === 'go') { go(t.getAttribute('data-to')); return; }
    if (act === 'back') { go('#/'); return; }

    if (act === 'theme') {
      state.settings.theme = resolvedTheme() === 'dark' ? 'light' : 'dark';
      save(); render(); return;
    }
    if (act === 'theme-set') {
      state.settings.theme = t.getAttribute('data-v'); save(); render(); return;
    }
    if (act === 'rate-set') {
      state.settings.rate = parseFloat(t.getAttribute('data-v')); save(); render(); return;
    }
    if (act === 'say') { speak(t.getAttribute('data-say')); return; }
    if (act === 'say-all') {
      var rr = route();
      var lesson = rr.name === 'lesson' ? byId(rr.id) : (run && run.lastLesson);
      if (lesson) speakAll(lesson.dialogue.map(function (l) { return l.en; }));
      return;
    }

    if (act === 'test-answer') {
      if (run.picked !== null) return;
      var i = parseInt(t.getAttribute('data-i'), 10);
      run.picked = i;
      run.answers[run.i] = i;
      render();
      setTimeout(function () {
        if (!run || run.kind !== 'test') return;
        run.i += 1; run.picked = null; render();
      }, 420);
      return;
    }
    if (act === 'finish-test') { go('#/'); return; }

    if (act === 'lesson-next') { run.step += 1; run.qi = 0; run.picked = null; render(); return; }
    if (act === 'retry-lesson') {
      run = { kind: 'lesson', id: run.id, step: 0, qi: 0, right: 0, picked: null, orders: {} };
      render(); return;
    }
    if (act === 'check-answer') {
      if (run.picked !== null) return;
      var ci = parseInt(t.getAttribute('data-i'), 10);
      var lesson2 = byId(run.id);
      run.picked = ci;
      if (isRight(lesson2.check[run.qi], ci)) run.right += 1;
      render();
      return;
    }
    if (act === 'check-next') {
      var l2 = byId(run.id);
      if (run.qi + 1 < l2.check.length) { run.qi += 1; run.picked = null; render(); }
      else {
        var need = l2.check.length >= 3 ? 2 : l2.check.length;
        run.passed = run.right >= need;
        if (run.passed) {
          state.lessons[l2.id] = { at: Date.now(), right: run.right, total: l2.check.length };
          addToReview(l2);
          touchStreak();
        }
        save();
        run.lastLesson = l2;
        run.step = 3;
        render();
      }
      return;
    }

    if (act === 'review-answer') {
      if (run.picked !== null) return;
      var ri = parseInt(t.getAttribute('data-i'), 10);
      var item = run.queue[run.i];
      var correctIdx = 0;
      (run.opts || []).forEach(function (o, idx) { if (o.correct) correctIdx = idx; });
      run.picked = ri;
      var key = item.lessonId + '|' + item.en;
      var rec = state.srs[key] || item;
      if (ri === correctIdx) {
        run.right += 1;
        rec.reps = (rec.reps || 0) + 1;
        rec.interval = INTERVALS[Math.min(rec.reps, INTERVALS.length - 1)];
        rec.due = Date.now() + rec.interval * DAY;
      } else {
        rec.reps = 0;
        rec.interval = 1;
        rec.due = Date.now() + DAY;
      }
      state.srs[key] = rec;
      save();
      render();
      return;
    }
    if (act === 'review-next') {
      if (run.i + 1 < run.queue.length) { run.i += 1; run.picked = null; run.opts = null; run.optsItem = null; render(); }
      else { run.done = true; touchStreak(); save(); render(); }
      return;
    }

    if (act === 'reset') {
      if (window.confirm('هل تمسح كل التقدم؟ مش هينفع ترجعه.')) {
        state = fresh(); save(); go('#/'); render();
      }
      return;
    }
  });

  /* ---------- boot ---------- */
  applyTheme();
  render();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { });
    });
  }
  window.__app = {
    state: function () { return state; },
    due: function () { return dueWords().length; },
    speakLog: function () { return window.__speakLog; },
    version: 1
  };
})();

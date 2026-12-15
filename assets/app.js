/* ============================================================
   IMUP Study — app engine
   ============================================================ */
(function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const pool = IMUP.pool || {};
  const sets = IMUP.sets || [];
  const analysis = IMUP.analysis || {};
  const LETTER = ['A', 'B', 'C', 'D', 'E', 'F'];

  const TOPICS = ['Eritrosit','Leukosit','Imunologi','Transfusi','Hati','Otot','Pankreas','Asam-Basa','Ginjal','Urinalisis','Efusi','Sitologi'];
  const TOPIC_COLOR = {
    'Eritrosit':'#F274A6','Leukosit':'#9A7BE8','Imunologi':'#5AA9DF','Transfusi':'#E8658C',
    'Hati':'#F2A65A','Otot':'#2FA772','Pankreas':'#B98A00','Asam-Basa':'#7C6CE0',
    'Ginjal':'#4AA3C7','Urinalisis':'#D977A8','Efusi':'#8A9BE8','Sitologi':'#C77FB5'
  };

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b class="key">$1</b>');

  const state = {
    view: 'home',
    filterSrc: 'semua',
    filterYear: 'semua',
    materialTopics: [],
    materialYears: [],
    setupSet: null,
    setupTopics: new Set(),
    mode: 'latihan',
    count: 20,
    shuffle: true,
    timer: false,
    quizSet: null,
    quizLabel: '',
    questions: [],
    answers: {},
    revealed: {},
    bookmarks: [],
    idx: 0,
    started: 0,
    limit: 0,
    timerId: null,
    reviewOnly: null
  };

  /* ---------------- storage ---------------- */
  const HISTORY_KEY = 'imup-history-v1';
  function loadHistory(){
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch(e){ return []; }
  }
  function saveHistory(entry){
    const h = loadHistory();
    h.unshift(entry);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, 12)));
  }

  /* ---------------- bookmarks ---------------- */
  const BOOKMARK_KEY = 'imup-bookmarks-v1';
  function loadBookmarks(){
    try {
      const arr = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '[]');
      return Array.isArray(arr) ? arr.filter(id => pool[id]) : [];
    } catch(e){ return []; }
  }
  function saveBookmarks(){
    try { localStorage.setItem(BOOKMARK_KEY, JSON.stringify(state.bookmarks)); } catch(e){}
  }
  function hasBookmark(id){ return state.bookmarks.includes(id); }
  function updateBookmarkBadge(){
    const n = state.bookmarks.length;
    const top = $('#bookmarkCount');
    if (top){ top.textContent = n; top.classList.toggle('zero', n === 0); }
    const bank = $('#bookmarkCountBank');
    if (bank) bank.textContent = n;
    const label = $('#bookmarkCountLabel');
    if (label) label.textContent = `${n} soal tersimpan`;
  }
  function toggleBookmark(id){
    if (!pool[id]) return false;
    const at = state.bookmarks.indexOf(id);
    if (at >= 0) state.bookmarks.splice(at, 1);
    else state.bookmarks.unshift(id);
    saveBookmarks();
    updateBookmarkBadge();
    return at < 0;
  }
  function syncBookmarkButtons(id, on){
    $$('[data-bm]').forEach(btn => {
      if (btn.dataset.bm !== id) return;
      btn.classList.toggle('active', on);
      const label = btn.querySelector('.bm-label');
      if (label) label.textContent = btn.dataset.bmremove !== undefined
        ? 'Hapus'
        : (on ? 'Dibookmark' : 'Bookmark');
    });
  }
  function bookmarkCopyText(q){
    const lines = [`Soal IMUP — ${q.t}`, '', String(q.q).replace(/\*\*/g, '')];
    q.o.forEach((o, i) => lines.push(`${LETTER[i] || (i + 1)}. ${String(o).replace(/\*\*/g, '')}`));
    lines.push('', 'Kunci sengaja tidak disertakan — biar bisa didiskusikan dulu.', 'Dari Bank Soal IMUP Patklin');
    return lines.join('\n');
  }
  function copyText(text){
    return new Promise(resolve => {
      const fallback = () => {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-1000px';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(ta);
          resolve(ok);
        } catch(e){ resolve(false); }
      };
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(() => resolve(true)).catch(fallback);
      } else fallback();
    });
  }

  /* ---------------- helpers ---------------- */
  function setQuestions(set){
    const out = [];
    const missing = [];
    set.ids.forEach(id => {
      if (pool[id]) out.push(Object.assign({ id }, pool[id]));
      else missing.push(id);
    });
    if (missing.length) console.warn('Soal tidak ditemukan di pool:', missing);
    return out;
  }
  function correctArr(q){ return Array.isArray(q.a) ? q.a.slice() : [q.a]; }
  function isCorrect(q, ans){
    if (ans == null) return false;
    if (q.m) {
      if (!Array.isArray(ans)) return false;
      return ans.length === q.a.length && q.a.every(i => ans.includes(i));
    }
    return ans === q.a;
  }
  function shuffle(a){
    const x = a.slice();
    for (let i = x.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  }
  /* Balanced option order: keeps question content identical, but spreads the
     correct answer across A–E so it never stands out by position. */
  function hashStr(s){
    let h = 2166136261;
    for (let i = 0; i < s.length; i++){
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function seededRandom(seed){
    let s = seed >>> 0;
    return function(){
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seededShuffle(arr, rand){
    const x = arr.slice();
    for (let i = x.length - 1; i > 0; i--){
      const j = Math.floor(rand() * (i + 1));
      [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  }
  function balanceOptionOrder(){
    const counters = {};
    Object.keys(pool).sort().forEach(id => {
      const q = pool[id];
      if (!q || !Array.isArray(q.o) || q.o.length < 2) return;
      const n = q.o.length;
      const oldO = q.o.slice();
      const oldW = Array.isArray(q.w) ? q.w.slice() : null;
      const rand = seededRandom(hashStr(id));
      let perm;
      if (q.m && Array.isArray(q.a)){
        perm = seededShuffle(Array.from({ length: n }, (_, i) => i), rand);
      } else {
        counters[n] = counters[n] || 0;
        const target = counters[n] % n;
        counters[n]++;
        const rest = seededShuffle(
          Array.from({ length: n }, (_, i) => i).filter(i => i !== q.a), rand
        );
        perm = new Array(n);
        perm[target] = q.a;
        let k = 0;
        for (let j = 0; j < n; j++) if (j !== target) perm[j] = rest[k++];
      }
      q.o = perm.map(oldIdx => oldO[oldIdx]);
      if (oldW) q.w = perm.map(oldIdx => oldW[oldIdx] == null ? '' : oldW[oldIdx]);
      if (q.m && Array.isArray(q.a)){
        q.a = q.a.map(oldIdx => perm.indexOf(oldIdx)).sort((a, b) => a - b);
      } else {
        q.a = perm.indexOf(q.a);
      }
    });
  }
  function fmtTime(sec){
    sec = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(sec / 60)).padStart(2,'0');
    const s = String(sec % 60).padStart(2,'0');
    return m + ':' + s;
  }
  function sourceLabel(s){
    if (s === 'utama') return 'Sumber utama';
    if (s === 'tambahan') return 'Sumber tambahan';
    if (s === 'custom') return 'Pilihan materi';
    return 'Prediksi 2026';
  }
  function topicIcon(t){
    return { 'Eritrosit':'i-heart','Leukosit':'i-flask','Imunologi':'i-brain','Transfusi':'i-heart',
      'Hati':'i-flask','Otot':'i-bolt','Pankreas':'i-flask','Asam-Basa':'i-chart',
      'Ginjal':'i-flask','Urinalisis':'i-flask','Efusi':'i-book','Sitologi':'i-book' }[t] || 'i-book';
  }

  /* ---------------- routing ---------------- */
  const views = ['home','bank','setup','quiz','result','review','bookmarks','rangkuman','analysis'];
  function show(view){
    state.view = view;
    views.forEach(v => {
      const el = $('#view-' + v);
      if (el) el.classList.toggle('active', v === view);
    });
    $$('.nav-link').forEach(b => {
      const target = b.dataset.go;
      b.classList.toggle('active', target === view || (view === 'setup' && target === 'bank') || (view === 'quiz' && target === 'bank'));
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- home ---------------- */
  function renderHome(){
    const totalInstances = sets.reduce((n,s) => n + s.ids.length, 0);
    const years = [...new Set(sets.map(s => s.year))];
    $('#heroStats').innerHTML = [
      { n: String(Object.keys(pool).length), l: 'soal unik' },
      { n: String(sets.length), l: 'set soal' },
      { n: years.length, l: 'tahun ujian' },
      { n: '7', l: 'blok materi' }
    ].map(x => `<div class="hstat"><strong>${x.n}</strong><span>${x.l}</span></div>`).join('');

    const picks = ['2025','prediksi-2026','kasus-2026','2024-uas'];
    $('#homeSets').innerHTML = picks.map(id => {
      const s = sets.find(x => x.id === id);
      return s ? setCard(s) : '';
    }).join('');

    // hot topics from 2023-2025
    const recentIds = ['2023','2024-uas','2024-uts','2025'];
    const counts = {};
    recentIds.forEach(id => {
      const s = sets.find(x => x.id === id);
      if (!s) return;
      setQuestions(s).forEach(q => { counts[q.t] = (counts[q.t] || 0) + 1; });
    });
    const hot = Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0,5);
    $('#hotTopics').innerHTML = hot.map(([t,n]) =>
      `<li><span class="dot-count">${n}</span><span>${esc(t)}</span><span>${n} soal</span></li>`
    ).join('');

    const hist = loadHistory().slice(0,4);
    $('#recentHistory').innerHTML = hist.length
      ? hist.map(h => `<div class="history-item"><b>${esc(h.label)}</b><span>${h.pct}% · ${h.mode}</span></div>`).join('')
      : '<div class="empty-note">Belum ada riwayat. Mulai satu set dulu, ya 💗</div>';
  }

  function setCard(s){
    const n = s.ids.length;
    return `<button class="set-card ${s.src === 'prediksi' ? 'pred' : ''}" data-set="${s.id}">
      <div class="set-top">
        <span class="set-year">${s.year}</span>
        <span class="set-flag ${s.src === 'prediksi' ? 'pred' : ''}">${sourceLabel(s.src)}</span>
      </div>
      <span class="set-title">${esc(s.title)}</span>
      <span class="set-desc">${esc(s.desc)}</span>
      <span class="set-foot"><b>${n} soal</b><span>Buka set →</span></span>
    </button>`;
  }

  /* ---------------- bank ---------------- */
  function renderBank(){
    const srcs = [
      ['semua','Semua'],
      ['utama','Sumber utama'],
      ['tambahan','Sumber tambahan'],
      ['prediksi','Prediksi 2026']
    ];
    $('#sourceFilter').innerHTML = srcs.map(([v,l]) =>
      `<button class="chip ${state.filterSrc === v ? 'active' : ''}" data-src="${v}">${l}</button>`
    ).join('');

    const years = [...new Set(sets.map(s => s.year))].sort((a,b) => a-b);
    $('#yearFilter').innerHTML = [['semua','Semua tahun']].concat(years.map(y => [String(y), String(y)]))
      .map(([v,l]) => `<button class="chip ${state.filterYear === v ? 'active' : ''}" data-year="${v}">${l}</button>`)
      .join('');

    const list = sets.filter(s =>
      (state.filterSrc === 'semua' || s.src === state.filterSrc) &&
      (state.filterYear === 'semua' || String(s.year) === state.filterYear)
    );
    $('#bankSets').innerHTML = list.length
      ? list.map(setCard).join('')
      : '<div class="empty-note">Tidak ada set untuk filter ini.</div>';

    renderMaterialPicker();
  }

  /* ---------------- setup ---------------- */
  function setupQuestions(){
    const qs = setQuestions(state.setupSet);
    return qs.filter(q => state.setupTopics.has(q.t));
  }

  function updateSetupCounts(){
    const qs = setupQuestions();
    const total = qs.length;
    const sel = $('#countSelect');
    $('#startBtn').disabled = total === 0;
    sel.disabled = total === 0;
    if (!total){
      sel.innerHTML = '<option>0 soal</option>';
    } else {
      const opts = [10,20,30,40,50,100].filter(n => n < total);
      opts.push(total);
      const uniq = [...new Set(opts)].filter(n => n >= Math.min(10, total));
      if (!uniq.length) uniq.push(total);
      const chosen = uniq.includes(state.count) ? state.count : uniq[0];
      state.count = chosen;
      sel.innerHTML = uniq.map(n =>
        `<option value="${n}" ${n === chosen ? 'selected' : ''}>${n} soal${n === total ? ' (semua)' : ''}</option>`
      ).join('');
    }
    const avail = $('#setupAvail');
    if (avail){
      avail.textContent = total
        ? `${total} soal tersedia dari materi terpilih${state.setupSet.note ? ' · ' + state.setupSet.note : ''}`
        : 'Tidak ada soal pada pilihan ini. Aktifkan minimal satu materi.';
    }
  }

  function renderSetup(){
    const s = state.setupSet;
    if (!s) return;
    const qs = setQuestions(s);
    const topics = {};
    qs.forEach(q => { topics[q.t] = (topics[q.t] || 0) + 1; });
    state.setupTopics = new Set([...state.setupTopics].filter(t => topics[t]));
    const chips = Object.entries(topics).sort((a,b) => b[1]-a[1])
      .map(([t,n]) => `<button type="button" class="chip topic ${state.setupTopics.has(t) ? 'active' : ''}" data-setup-topic="${esc(t)}">${esc(t)} · ${n}</button>`)
      .join('');

    $('#setupHead').innerHTML = `
      <span class="pill-label"><svg class="ic"><use href="#${s.src === 'prediksi' || s.src === 'custom' ? 'i-spark' : 'i-book'}"/></svg> ${sourceLabel(s.src)}</span>
      <h2>${esc(s.title)}</h2>
      <p>${esc(s.desc)}</p>
      <p class="small muted" id="setupAvail"></p>`;

    $('#setupTopics').innerHTML = chips || '<span class="small muted">Tidak ada materi pada set ini.</span>';
    $('#setupTopicNote').textContent = state.setupTopics.size
      ? `${state.setupTopics.size} materi dipilih. Klik materi untuk melepas atau menambah.`
      : 'Belum ada materi dipilih — pilih minimal satu untuk mulai.';

    const mode = ['latihan', 'ujian', 'review'].includes(state.mode) ? state.mode : 'latihan';
    state.mode = mode;
    $$('.mode-card').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    updateSetupCounts();
  }

  function openSetup(setId){
    const s = sets.find(x => x.id === setId);
    if (!s) return;
    state.setupSet = s;
    const qs = setQuestions(s);
    state.setupTopics = new Set(qs.map(q => q.t));
    state.count = Math.min(20, qs.length);
    state.mode = 'latihan';
    renderSetup();
    show('setup');
  }

  /* -------- latihan per materi (lintas tahun) -------- */
  function materialItems(){
    const yearSet = state.materialYears.length ? new Set(state.materialYears.map(String)) : null;
    const map = new Map();
    sets.forEach(s => {
      if (yearSet && !yearSet.has(String(s.year))) return;
      s.ids.forEach(id => {
        if (!pool[id] || map.has(id)) return;
        map.set(id, { id, q: pool[id] });
      });
    });
    return [...map.values()];
  }

  function renderMaterialPicker(){
    const items = materialItems();
    const counts = {};
    items.forEach(({ q }) => { counts[q.t] = (counts[q.t] || 0) + 1; });
    state.materialTopics = state.materialTopics.filter(t => counts[t]);

    const ordered = TOPICS.concat(Object.keys(counts).filter(t => !TOPICS.includes(t)));
    $('#materialChips').innerHTML = ordered.map(t => {
      const n = counts[t] || 0;
      return `<button type="button" class="chip topic ${state.materialTopics.includes(t) ? 'active' : ''}" data-mt="${esc(t)}" ${n ? '' : 'disabled'}>${esc(t)} · ${n}</button>`;
    }).join('');

    const years = [...new Set(sets.map(s => s.year))].sort((a,b) => a-b);
    $('#materialYears').innerHTML = [
      `<button type="button" class="chip ${state.materialYears.length === 0 ? 'active' : ''}" data-my="semua">Semua tahun</button>`
    ].concat(years.map(y =>
      `<button type="button" class="chip ${state.materialYears.includes(String(y)) ? 'active' : ''}" data-my="${y}">${y}</button>`
    )).join('');

    const total = state.materialTopics.reduce((n,t) => n + counts[t], 0);
    const yearTxt = state.materialYears.length
      ? state.materialYears.slice().sort().join(', ')
      : 'semua tahun';
    $('#materialSummary').innerHTML = total
      ? `<b>${total} soal</b> siap · ${esc(state.materialTopics.join(' + '))} · ${esc(yearTxt)}`
      : 'Pilih minimal satu materi untuk mulai.';
    $('#materialStartBtn').disabled = total === 0;
  }

  function openMaterialSetup(){
    if (!state.materialTopics.length) return;
    const items = materialItems();
    const topics = new Set(state.materialTopics);
    const ids = items.filter(({ q }) => topics.has(q.t)).map(({ id }) => id);
    if (!ids.length) return;
    const years = state.materialYears.length
      ? state.materialYears.slice().sort()
      : [...new Set(sets.map(s => s.year))].sort((a,b) => a-b);
    const title = state.materialTopics.length <= 2
      ? 'Fokus ' + state.materialTopics.join(' + ')
      : `Fokus ${state.materialTopics.length} materi`;
    state.setupSet = {
      id: 'custom', year: null, label: 'Per materi', src: 'custom',
      title,
      desc: `${ids.length} soal pilihan: ${state.materialTopics.join(', ')}. Tahun: ${years.join(', ')}.`,
      ids
    };
    state.setupTopics = new Set(state.materialTopics.filter(t =>
      ids.some(id => pool[id] && pool[id].t === t)
    ));
    state.count = Math.min(20, ids.length);
    state.mode = 'latihan';
    renderSetup();
    show('setup');
  }

  /* ---------------- quiz ---------------- */
  function startQuiz(ids, label, opts){
    opts = opts || {};
    const questions = ids.map(id => pool[id] ? Object.assign({ id }, pool[id]) : null).filter(Boolean);
    if (!questions.length) return;
    state.quizSet = opts.set || null;
    state.quizLabel = label;
    state.questions = opts.shuffle === false ? questions : shuffle(questions);
    state.answers = {};
    state.revealed = {};
    state.idx = 0;
    state.mode = opts.mode || 'latihan';
    state.started = Date.now();
    state.limit = (opts.timer && state.mode !== 'review') ? state.questions.length * 60 : 0;
    if (state.timerId) clearInterval(state.timerId);
    if (state.limit){
      state.timerId = setInterval(tick, 1000);
    }
    $('#quizModeChip').textContent = state.mode === 'ujian'
      ? 'Mode Ujian'
      : state.mode === 'review' ? 'Mode Review' : 'Mode Latihan';
    $('#quizSetName').textContent = label;
    show('quiz');
    renderQuestion();
  }

  function tick(){
    const elapsed = Math.floor((Date.now() - state.started) / 1000);
    const left = state.limit - elapsed;
    $('#quizClock').innerHTML = `<svg class="ic"><use href="#i-clock"/></svg> ${fmtTime(left)}`;
    if (left <= 0){
      clearInterval(state.timerId);
      finishQuiz();
    }
  }

  function bookmarkButton(id, remove){
    const on = hasBookmark(id);
    return `<button type="button" class="btn ghost small bookmark-btn ${on ? 'active' : ''}" data-bm="${esc(id)}"${remove ? ' data-bmremove="1"' : ''}>
      <svg class="ic"><use href="#i-flag"/></svg> <span class="bm-label">${remove ? 'Hapus' : (on ? 'Dibookmark' : 'Bookmark')}</span>
    </button>`;
  }

  function materiBadge(q){
    return q && q.materi ? '<span class="chip materi">Dari materi</span>' : '';
  }

  function renderQuestion(){
    const q = state.questions[state.idx];
    if (!q) return;
    const total = state.questions.length;
    const ans = state.answers[state.idx];
    const review = state.mode === 'review';
    const revealed = !!state.revealed[state.idx];
    const opened = revealed || review;
    const corr = correctArr(q);
    const selected = q.m ? (Array.isArray(ans) ? ans : []) : (ans == null ? [] : [ans]);

    $('#qCounter').textContent = `Soal ${state.idx + 1} / ${total}`;
    $('#qTopic').textContent = q.t;
    $('#qMateri').classList.toggle('hidden', !q.materi);
    $('#qText').innerHTML = bold(q.q).replace(/\n/g,'<br>');
    $('#progressBar').style.width = ((state.idx + 1) / total * 100) + '%';

    $('#qOptions').innerHTML = q.o.map((opt, i) => {
      let cls = 'opt';
      if (selected.includes(i)) cls += ' selected';
      if (opened){
        if (corr.includes(i)) cls += ' correct';
        else if (selected.includes(i)) cls += ' wrong';
      }
      const why = opened && q.w && q.w[i] ? `<span class="why">${esc(q.w[i])}</span>` : '';
      return `<button class="${cls}" data-opt="${i}" ${opened && !review ? 'disabled' : ''}>
        <span class="ltr">${LETTER[i] || (i+1)}</span>
        <span>${esc(opt)}${why}</span>
      </button>`;
    }).join('');

    const exp = $('#qExplain');
    if (opened){
      exp.classList.remove('hidden');
      exp.innerHTML = `<h4><svg class="ic"><use href="#i-spark"/></svg> Kunci: ${corr.map(i => LETTER[i]).join(', ')}</h4>
        <p>${bold(q.e)}</p>
        ${q.m ? '<p class="tag-note">Soal asli boleh lebih dari satu jawaban — jawaban benar harus lengkap.</p>' : ''}
        ${q.pred ? '<p class="tag-note">Soal prediksi 2026 · disusun dari pola UAS 2023–2025 dan materi gabungan.</p>' : ''}`;
    } else {
      exp.classList.add('hidden');
      exp.innerHTML = '';
    }

    // actions
    const hasAnswer = q.m ? (Array.isArray(ans) && ans.length > 0) : ans != null;
    $('#confirmBtn').classList.toggle('hidden', state.mode !== 'latihan' || opened);
    $('#confirmBtn').disabled = !hasAnswer;
    const last = state.idx === total - 1;
    $('#nextBtn').classList.toggle('hidden', review ? last : (!(state.mode === 'ujian' || opened) || last));
    $('#submitBtn').classList.toggle('hidden', review ? false : (!last || !(state.mode === 'ujian' || opened)));
    $('#submitBtn').textContent = review ? 'Selesai review' : 'Kumpulkan jawaban';
    $('#prevBtn').disabled = state.idx === 0;
    const marked = hasBookmark(q.id);
    $('#flagBtn').classList.toggle('active', marked);
    $('#flagBtn').innerHTML = `<svg class="ic"><use href="#i-flag"/></svg> ${marked ? 'Dibookmark' : 'Bookmark'}`;

    const answered = Object.keys(state.answers).filter(k => {
      const a = state.answers[k];
      return qAtIndex(k).m ? (Array.isArray(a) && a.length) : a != null;
    }).length;
    $('#quizProgressText').textContent = review
      ? `${state.idx + 1}/${total} dilihat`
      : `${answered}/${total} terjawab`;
    $('#navAnswered').textContent = review ? `${total} soal review` : `${answered} terjawab`;
    $('#navNote').textContent = review
      ? 'Mode review: kunci & pembahasan terbuka. Klik opsi untuk menandai jawabanmu.'
      : state.mode === 'latihan'
        ? (revealed ? 'Pembahasan sudah terbuka. Lanjut ke soal berikutnya.' : 'Pilih jawaban, lalu konfirmasi untuk melihat pembahasan.')
        : 'Mode ujian: jawaban & pembahasan baru terbuka di akhir.';

    $('#navGrid').innerHTML = state.questions.map((qq, i) => {
      const a = state.answers[i];
      const done = qq.m ? (Array.isArray(a) && a.length > 0) : a != null;
      let cls = 'nav-dot';
      if (done) cls += ' done';
      if (hasBookmark(qq.id)) cls += ' flag';
      if (i === state.idx) cls += ' current';
      return `<button class="${cls}" data-nav="${i}">${i+1}</button>`;
    }).join('');

    if (state.limit){
      const left = state.limit - Math.floor((Date.now() - state.started)/1000);
      $('#quizClock').innerHTML = `<svg class="ic"><use href="#i-clock"/></svg> ${fmtTime(left)}`;
    } else {
      const el = Math.floor((Date.now() - state.started)/1000);
      $('#quizClock').innerHTML = `<svg class="ic"><use href="#i-clock"/></svg> ${fmtTime(el)}`;
    }
  }

  function qAtIndex(k){ return state.questions[Number(k)]; }

  function chooseOption(i){
    const q = state.questions[state.idx];
    if (state.revealed[state.idx]) return;
    if (q.m){
      const cur = Array.isArray(state.answers[state.idx]) ? state.answers[state.idx].slice() : [];
      const pos = cur.indexOf(i);
      if (pos >= 0) cur.splice(pos,1); else cur.push(i);
      state.answers[state.idx] = cur.sort((a,b) => a-b);
    } else {
      state.answers[state.idx] = i;
    }
    renderQuestion();
  }

  function confirmAnswer(){
    const q = state.questions[state.idx];
    const ans = state.answers[state.idx];
    const ok = q.m ? (Array.isArray(ans) && ans.length) : ans != null;
    if (!ok) return;
    state.revealed[state.idx] = true;
    renderQuestion();
  }

  function nextQuestion(){
    if (state.idx < state.questions.length - 1){
      state.idx++;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function exitReview(){
    if (state.timerId) clearInterval(state.timerId);
    state.timerId = null;
    renderBank();
    show('bank');
  }

  /* ---------------- result ---------------- */
  function finishQuiz(){
    if (state.timerId) clearInterval(state.timerId);
    const total = state.questions.length;
    let correct = 0;
    const rows = [];
    state.questions.forEach((q, i) => {
      const ans = state.answers[i];
      const ok = isCorrect(q, ans);
      if (ok) correct++;
      rows.push({ q, ok, ans });
    });
    const pct = total ? Math.round(correct / total * 100) : 0;
    const elapsed = Math.floor((Date.now() - state.started) / 1000);

    state.lastResult = { rows, correct, total, pct, elapsed };
    saveHistory({
      label: state.quizLabel,
      mode: state.mode === 'ujian' ? 'Ujian' : 'Latihan',
      pct, total, correct,
      date: Date.now()
    });

    $('#scoreRing').style.setProperty('--p', pct);
    $('#scorePct').textContent = pct + '%';
    $('#scoreFrac').textContent = `${correct}/${total}`;

    let title, sub, badge;
    if (pct >= 85){ title = 'Kamu sudah kuat 💪'; sub = 'Pertahankan. Sekarang fokus ke topik yang paling lemah dan ulangi soal yang salah.'; badge = 'Luar biasa'; }
    else if (pct >= 70){ title = 'Bagus, tinggal dipoles'; sub = 'Dasar kamu sudah terbentuk. Perbaiki topik dengan bar terendah, lalu ulangi.'; badge = 'Hampir siap'; }
    else if (pct >= 50){ title = 'Setengah jalan'; sub = 'Jangan hafal jawaban. Baca ulang pembahasan tiap soal yang salah, lalu kerjakan lagi.'; badge = 'Perlu latihan'; }
    else { title = 'Belum apa-apa, wajar kok'; sub = 'Mulai dari topik terlemah. Baca pembahasan, lalu ulangi set ini mode Latihan.'; badge = 'Mulai dari dasar'; }
    $('#resultTitle').textContent = title;
    $('#resultSub').textContent = sub;
    $('#resultBadge').innerHTML = `<svg class="ic"><use href="#i-spark"/></svg> ${badge}`;

    const flagged = state.questions.filter(q => hasBookmark(q.id)).length;
    $('#resultStats').innerHTML = `
      <div class="stat ok"><strong>${correct}</strong><span>benar</span></div>
      <div class="stat bad"><strong>${total - correct}</strong><span>salah</span></div>
      <div class="stat flag"><strong>${flagged}</strong><span>bookmark</span></div>
      <div class="stat"><strong>${fmtTime(elapsed)}</strong><span>waktu</span></div>`;

    // topic breakdown
    const byTopic = {};
    rows.forEach(r => {
      const t = r.q.t;
      byTopic[t] = byTopic[t] || { n:0, ok:0 };
      byTopic[t].n++;
      if (r.ok) byTopic[t].ok++;
    });
    $('#topicBreak').innerHTML = Object.entries(byTopic)
      .sort((a,b) => (a[1].ok/a[1].n) - (b[1].ok/b[1].n))
      .map(([t,d]) => {
        const p = Math.round(d.ok/d.n*100);
        const cls = p < 60 ? 'low' : p < 80 ? 'mid' : '';
        return `<div class="tb-row">
          <div class="tb-top"><span>${esc(t)}</span><span>${d.ok}/${d.n} · ${p}%</span></div>
          <div class="tb-bar"><div class="tb-fill ${cls}" style="width:${p}%"></div></div>
        </div>`;
      }).join('') || '<div class="empty-note">Tidak ada data topik.</div>';

    // narrative
    const weak = Object.entries(byTopic).filter(([,d]) => d.ok/d.n < 0.6)
      .sort((a,b) => (a[1].ok/a[1].n) - (b[1].ok/b[1].n)).map(([t]) => t);
    const strong = Object.entries(byTopic).filter(([,d]) => d.ok/d.n >= 0.8).map(([t]) => t);
    const texts = [];
    texts.push(`<p><b>Skor ${pct}%</b> dari ${total} soal. ${pct >= 70 ? 'Kamu sudah di jalur yang benar.' : 'Masih ada ruang untuk naik, dan itu normal.'}</p>`);
    if (strong.length) texts.push(`<p>Topik yang sudah kuat: <b>${strong.map(esc).join(', ')}</b>. Pertahankan dengan review singkat.</p>`);
    if (weak.length) texts.push(`<p>Prioritas berikutnya: <b>${weak.map(esc).join(', ')}</b>. Baca ulang pembahasan di topik ini, lalu ulangi soal yang salah.</p>`);
    else texts.push('<p>Semua topik di atas 60%. Sekarang naikkan akurasi dengan mengulang soal yang salah.</p>');
    if (flagged) texts.push(`<p>Kamu punya <b>${flagged} soal dibookmark</b> dari sesi ini. Buka halaman <b>Bookmark</b> untuk mengeceknya lagi atau mendiskusikannya dengan teman.</p>`);
    if (state.mode === 'ujian') texts.push('<p>Ini mode ujian: pembahasan lengkap baru terbuka di review. Baca pelan-pelan, lalu ulangi.</p>');
    $('#resultAnalysis').innerHTML = texts.join('');

    const wrong = rows.filter(r => !r.ok);
    $('#wrongList').innerHTML = wrong.length ? wrong.map(r => {
      return `<button class="wrong-item" data-review="${r.q.id}">
        <span class="num">✕</span>
        <span>${esc(r.q.q.length > 110 ? r.q.q.slice(0,110) + '…' : r.q.q)}
          <small>${esc(r.q.t)} · jawabanmu: ${answerText(r.q, r.ans)}</small>
        </span>
        <svg class="ic arrow"><use href="#i-arrow"/></svg>
      </button>`;
    }).join('') : '<div class="empty-note">Tidak ada soal salah. Kerja bagus! 🎉</div>';

    $('#retryWrongBtn').disabled = wrong.length === 0;
    show('result');
  }

  function answerText(q, ans){
    if (ans == null || (Array.isArray(ans) && !ans.length)) return 'kosong';
    const arr = Array.isArray(ans) ? ans : [ans];
    return arr.map(i => LETTER[i]).join(', ');
  }

  /* ---------------- review ---------------- */
  function renderReview(onlyId){
    const rows = state.lastResult ? state.lastResult.rows : [];
    let list = rows;
    if (onlyId) list = rows.filter(r => r.q.id === onlyId);
    $('#reviewTitle').textContent = onlyId ? 'Pembahasan soal' : 'Semua pembahasan';
    $('#reviewSub').textContent = onlyId
      ? 'Fokus ke satu soal ini. Baca alasan tiap opsi, bukan hanya kunci.'
      : 'Jawaban benar ditandai hijau. Jawabanmu yang salah ditandai merah muda.';

    $('#reviewList').innerHTML = list.map(r => {
      const q = r.q;
      const corr = correctArr(q);
      const sel = Array.isArray(r.ans) ? r.ans : (r.ans == null ? [] : [r.ans]);
      const opts = q.o.map((o,i) => {
        let cls = 'opt';
        if (corr.includes(i)) cls += ' correct';
        else if (sel.includes(i)) cls += ' wrong';
        return `<div class="${cls}"><span class="ltr">${LETTER[i]}</span>
          <span>${esc(o)}${q.w && q.w[i] ? `<span class="why">${esc(q.w[i])}</span>` : ''}</span></div>`;
      }).join('');
      return `<article class="review-item card">
        <div class="q-head">
          <span class="q-counter">${r.ok ? '✓ Benar' : '✕ Salah'}</span>
          <div class="q-head-right">
            ${materiBadge(q)}
            <span class="chip topic">${esc(q.t)}</span>
            ${bookmarkButton(q.id)}
          </div>
        </div>
        <div class="q-text">${bold(q.q).replace(/\n/g,'<br>')}</div>
        <div class="options">${opts}</div>
        <div class="explain">
          <h4><svg class="ic"><use href="#i-spark"/></svg> Inti pembahasan</h4>
          <p>${bold(q.e)}</p>
          <p class="tag-note">Jawabanmu: <b>${answerText(q, r.ans)}</b> · Kunci: <b>${correctArr(q).map(i => LETTER[i]).join(', ')}</b></p>
        </div>
      </article>`;
    }).join('') || '<div class="empty-note">Belum ada pembahasan.</div>';

    show('review');
    if (onlyId){
      const el = $('#reviewList').firstElementChild;
      if (el) el.scrollIntoView({ behavior:'smooth', block:'start' });
    }
  }

  /* ---------------- bookmarks ---------------- */
  function renderBookmarks(){
    const ids = state.bookmarks.filter(id => pool[id]);
    updateBookmarkBadge();
    $('#bookmarkQuizBtn').disabled = ids.length === 0;
    $('#bookmarkClearBtn').disabled = ids.length === 0;
    $('#bookmarkSub').textContent = ids.length
      ? `${ids.length} soal kamu simpan. Kunci dan pembahasan langsung ditampilkan supaya bisa kamu cek atau diskusikan dengan teman.`
      : 'Simpan soal saat mengerjakan, lalu cek lagi kapan saja. Kunci dan pembahasan langsung ditampilkan.';

    $('#bookmarkList').innerHTML = ids.length ? ids.map((id, idx) => {
      const q = pool[id];
      const corr = correctArr(q);
      const key = corr.map(i => LETTER[i]).join(', ');
      const opts = q.o.map((o,i) =>
        `<div class="opt static${corr.includes(i) ? ' correct' : ''}"><span class="ltr">${LETTER[i] || (i+1)}</span><span>${esc(o)}</span></div>`
      ).join('');
      const whys = (q.w || []).map((w,i) =>
        `<li class="${corr.includes(i) ? 'ok' : ''}"><b>${LETTER[i] || (i+1)}.</b> ${esc(w)}</li>`
      ).join('');
      return `<article class="review-item card bookmark-item" data-bmcard="${esc(id)}">
        <div class="q-head">
          <span class="q-counter">Bookmark ${idx + 1}</span>
          <div class="q-head-right">
            ${materiBadge(q)}
            <span class="chip topic">${esc(q.t)}</span>
            ${bookmarkButton(id, true)}
          </div>
        </div>
        <div class="q-text">${bold(q.q).replace(/\n/g,'<br>')}</div>
        <div class="options">${opts}</div>
        <div class="explain" data-bmexp="${esc(id)}">
          <h4><svg class="ic"><use href="#i-spark"/></svg> Kunci: ${key}</h4>
          <p>${bold(q.e)}</p>
          ${q.m ? '<p class="tag-note">Soal ini punya lebih dari satu jawaban benar.</p>' : ''}
          ${whys ? `<ul class="bm-why">${whys}</ul>` : ''}
        </div>
        <div class="bm-foot">
          <button type="button" class="btn ghost small" data-bmcopy="${esc(id)}">
            <svg class="ic"><use href="#i-copy"/></svg> <span class="cp-label">Salin soal</span>
          </button>
          <span class="bm-hint">Kunci &amp; pembahasan langsung ditampilkan. Tombol salin hanya mengirim soal tanpa kunci.</span>
        </div>
      </article>`;
    }).join('') : `<div class="empty-note">
      Belum ada bookmark. Saat mengerjakan soal, klik <b>Bookmark</b> di kartu soal atau di review.
      Soal yang kamu ragu akan muncul di sini. 💗
      <div style="margin-top:12px"><button class="btn primary small" data-go="bank">Pilih soal dulu</button></div>
    </div>`;
  }

  function openBookmarkSetup(){
    const ids = state.bookmarks.filter(id => pool[id]);
    if (!ids.length) return;
    const qs = ids.map(id => Object.assign({ id }, pool[id]));
    state.setupSet = {
      id: 'bookmarks', year: null, label: 'Bookmark', src: 'custom',
      title: 'Bookmark soal',
      desc: `${qs.length} soal yang kamu simpan. Pilih mode lalu kerjakan ulang.`,
      ids
    };
    state.setupTopics = new Set(qs.map(q => q.t));
    state.count = Math.min(20, qs.length);
    state.mode = 'latihan';
    renderSetup();
    show('setup');
  }

  /* ---------------- rangkuman ---------------- */
  function sumTable(head, rows){
    return `<div class="sum-table-wrap"><table class="sum-table">
      <thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  }

  const SUM_JUMP = [
    ['anemia','Tipe anemia','i-heart'],
    ['asam-basa','Asam-basa & alkalosis','i-flask'],
    ['leukogram','Leukogram','i-brain'],
    ['hati','Hati & empedu','i-chart'],
    ['ginjal','Ginjal & urin','i-flask'],
    ['pankreas','Pankreas & otot','i-bolt'],
    ['transfusi','Transfusi','i-heart']
  ];

  function renderRangkuman(){
    $('#sumJump').innerHTML = SUM_JUMP.map(([id,label,icon]) =>
      `<button class="sum-chip" data-sum="${id}"><svg class="ic"><use href="#${icon}"/></svg>${label}</button>`
    ).join('');

    const anemia = `
      <p class="sum-lead">Urutannya selalu: <b>1)</b> anemia atau hemokonsentrasi? → <b>2)</b> regeneratif atau tidak? → <b>3)</b> bentuk eritrositnya apa?</p>
      <div class="sum-steps">
        <div class="sum-step"><span class="step-n">1</span><div><b>Cek PCV + protein total</b><p>PCV rendah = anemia. PCV tinggi <i>plus</i> TP tinggi = hemokonsentrasi karena dehidrasi, bukan polisitemia.</p></div></div>
        <div class="sum-step"><span class="step-n">2</span><div><b>Regeneratif?</b><p>Retikulosit naik + polikromasia = sumsum tulang aktif. Penyebab utama: <b>perdarahan</b> atau <b>hemolisis</b>.</p></div></div>
        <div class="sum-step"><span class="step-n">3</span><div><b>Lihat MCV &amp; MCHC</b><p>Mikrositik–hipokromik, normositik–normokromik, atau makrositik. Ini yang menentukan tebakan penyebab.</p></div></div>
      </div>

      <div class="sum-two">
        <div class="sum-mini regen"><h4>Anemia regeneratif</h4><ul>
          <li>Retikulosit ↑, polikromasia, anisositosis</li>
          <li>nRBC bisa ikut muncul</li>
          <li>Penyebab: perdarahan atau hemolisis (AIHA, Heinz body, parasit)</li>
          <li>Retikulosit baru naik <b>3–5 hari</b> setelah perdarahan akut</li>
        </ul></div>
        <div class="sum-mini nonregen"><h4>Anemia non-regeneratif</h4><ul>
          <li>Retikulosit normal atau rendah</li>
          <li>Penyebab: penyakit kronis, CKD (EPO ↓), hipotiroid, gangguan sumsum (FeLV, infiltrasi, mielofibrosis)</li>
          <li>Kuda normalnya <b>tidak</b> melepas retikulosit → anemia kuda selalu non-regeneratif</li>
        </ul></div>
      </div>

      <h4 class="sum-h">Bentuk eritrosit → tebakan penyebab</h4>
      ${sumTable(['MCV','MCHC','Pola','Contoh penyebab'],[
        ['↓','↓','<b>Mikrositik hipokromik</b>','Defisiensi besi, perdarahan kronis, portosystemic shunt. Sering disertai trombositosis.'],
        ['Normal','Normal','<b>Normositik normokromik</b>','Perdarahan akut tahap awal, penyakit kronis/inflamasi, CKD, gangguan sumsum tulang.'],
        ['↑','Normal / ↓','<b>Makrositik</b>','Anemia regeneratif (retikulosit besar), FeLV, defisiensi B12/folat, makrositosis poodle.']
      ])}

      <h4 class="sum-h">Pola yang sering muncul di soal</h4>
      ${sumTable(['Temuan','Artinya'], [
        ['Sferosit + autoaglutinasi + ikterus','<b>AIHA</b> (anemia hemolitik imunomediated)'],
        ['Heinz body','Hemolisis oksidatif: bawang, parasetamol, seng — khas kucing'],
        ['Basophilic stippling mencolok','Intoksikasi <b>timbal</b>'],
        ['nRBC + neutrofil toksik + trombosit raksasa','Kerusakan / infiltrasi sumsum tulang (leukoerythroblastic)'],
        ['Mikrositik hipokromik + trombositosis','<b>Defisiensi besi</b> akibat perdarahan kronis'],
        ['12 jam pasca perdarahan: PCV masih normal, TP sudah turun','Perdarahan akut — PCV baru turun setelah cairan masuk kembali'],
        ['Normositik non-regen + ureum/kreatinin tinggi','<b>CKD</b>: produksi eritropoietin menurun'],
        ['Makrositik non-regen + nRBC','FeLV atau gangguan sumsum tulang']
      ])}

      <div class="sum-callout warn"><b>Jebakan yang sering keluar:</b> MCHC &gt; 40 g/dL hampir selalu <b>artefak</b> (lipemia atau hemolisis in vitro). Corrected retikulosit = retik % × (PCV pasien ÷ PCV normal). Rouleaux vs aglutinasi dibedakan dengan <b>saline dispersion</b>. Retikulosit kucing: <i>aggregate</i> = regenerasi aktif, <i>punctate</i> bisa bertahan berminggu-minggu.</div>
    `;

    const asamBasa = `
      <p class="sum-lead">Kuncinya: <b>pH</b> menentukan asidosis/alkalosis, lalu bandingkan <b>HCO3</b> dan <b>PaCO2</b>. Yang berubah <b>searah pH</b> = kelainan primer; yang <b>berlawanan</b> = kompensasi.</p>
      <div class="ab-grid">
        <div class="ab-card acid"><h4>Asidosis metabolik</h4>
          <div class="ab-vals"><span>pH ↓</span><span>HCO3 ↓</span><span>PaCO2 ↓ kompensasi</span></div>
          <p>Diare (kehilangan HCO3), laktat, keton (DKA), uremia, toksin.</p>
        </div>
        <div class="ab-card alk"><h4>Alkalosis metabolik</h4>
          <div class="ab-vals"><span>pH ↑</span><span>HCO3 ↑</span><span>PaCO2 ↑ kompensasi</span></div>
          <p>Muntah, diuretik loop, hipokalemia, hipokloremia.</p>
        </div>
        <div class="ab-card acid"><h4>Asidosis respiratorik</h4>
          <div class="ab-vals"><span>pH ↓</span><span>PaCO2 ↑</span><span>HCO3 ↑ kompensasi</span></div>
          <p>Hipoventilasi: sedasi/anestesi, obstruksi jalan napas, efusi pleura, penyakit neuromuskular.</p>
        </div>
        <div class="ab-card alk"><h4>Alkalosis respiratorik</h4>
          <div class="ab-vals"><span>pH ↑</span><span>PaCO2 ↓</span><span>HCO3 ↓ kompensasi</span></div>
          <p>Hiperventilasi: nyeri, stres, panas, hipoksia, ventilasi mekanik.</p>
        </div>
      </div>

      <div class="sum-callout"><b>Fokus alkalosis:</b> muntah membuang <b>H+ dan Cl−</b> → alkalosis metabolik <b>hipokloremik</b>; K+ juga ikut hilang → hipokalemik. Diuretik loop melakukan hal yang sama. Kalau pH tinggi + <b>HCO3 tinggi</b> = metabolik; kalau pH tinggi + <b>PaCO2 rendah</b> = respiratorik.</div>

      <h4 class="sum-h">Anion gap &amp; kompensasi</h4>
      <div class="sum-two">
        <div class="sum-mini"><h4>AG = Na − (Cl + HCO3)</h4><ul>
          <li><b>High AG</b>: laktat, keton (DKA), uremia, toksin (etilen glikol, salisilat)</li>
          <li><b>Normal AG</b>: diare (HCO3 hilang, Cl naik), renal tubular acidosis, dilusi NaCl 0,9%</li>
          <li>AG 20 mmol/L dengan HCO3 rendah = asidosis metabolik high-AG</li>
        </ul></div>
        <div class="sum-mini"><h4>Rumus cepat</h4><ul>
          <li>Winter: <b>PaCO2 harapan = 1,5 × HCO3 + 8 ± 2</b></li>
          <li><b>BE negatif</b> = defisit basa / asidosis metabolik</li>
          <li><b>BE positif</b> = kelebihan basa / alkalosis metabolik</li>
          <li>Asidosis → K+ keluar sel → hiperkalemia; alkalosis → K+ masuk sel → hipokalemia</li>
        </ul></div>
      </div>

      <h4 class="sum-h">Cara cepat menebak dari cerita soal</h4>
      ${sumTable(['Petunjuk di soal','Jawaban'], [
        ['Diare kronis, HCO3 rendah, Cl tinggi','Asidosis metabolik <b>normal AG</b>'],
        ['Muntah berulang','Alkalosis metabolik <b>hipokloremik</b>'],
        ['DKA, uremia, laktat, AG tinggi','Asidosis metabolik <b>high AG</b>'],
        ['Sedasi, obstruksi napas, PaCO2 tinggi','Asidosis <b>respiratorik</b>'],
        ['Nyeri, stres, panas, hipoksia, PaCO2 rendah','Alkalosis <b>respiratorik</b>'],
        ['pH normal, HCO3 dan PaCO2 sama-sama sangat rendah','Gangguan <b>campuran</b> (asidosis metabolik + alkalosis respiratorik)']
      ])}
    `;

    const leukogram = `
      <p class="sum-lead">Leukogram bukan cuma “leukosit naik”. Lihat <b>sel mana</b> yang naik/turun dan <b>ada left shift atau tidak</b>.</p>
      ${sumTable(['Pola','Arti'], [
        ['Neutrofilia + left shift + neutrofil toksik','Inflamasi / infeksi <b>bakteri akut</b>'],
        ['Band &gt; segmen (left shift degeneratif)','Kebutuhan neutrofil melebihi kapasitas sumsum → <b>prognosis buruk</b>'],
        ['Neutrofilia + limfopenia + eosinopenia + monositosis','<b>Stress leukogram</b> (kortisol / hiperadrenokortisisme)'],
        ['Neutrofilia ringan yang hilang 20–30 menit','<b>Pseudoneutrofilia</b> karena epinefrin (takut saat sampling)'],
        ['Eosinofilia','Parasit, alergi, hipoadrenokortisisme'],
        ['Limfositosis','Eksitasi (kucing), leukemia, inflamasi kronis'],
        ['Pansitopenia','Gangguan sumsum tulang: FeLV, toksin, infiltrasi neoplasia']
      ])}
    `;

    const hati = `
      <p class="sum-lead">Bedakan <b>enzim bocor</b> (kerusakan hepatosit) vs <b>enzim kolestasis</b> (empedu tersumbat/induksi).</p>
      ${sumTable(['Enzim / tes','Arti praktis'], [
        ['ALT, SDH','Kebocoran hepatosit. SDH lebih spesifik hati daripada ALT.'],
        ['AST','Hati <b>dan otot</b> → kalau naik, cek CK untuk memastikan asal otot.'],
        ['ALP, GGT','Kolestasis / induksi enzim. ALP juga dari tulang dan plasenta.'],
        ['Albumin, glukosa, BUN','Turun = fungsi sintesis hati menurun (kronis / PSS).'],
        ['NH3 / asam empedu','Ensefalopati hepatik dan portosystemic shunt.'],
        ['Bilirubin indirect dominan, tanpa bilirubinuria','Ikterus <b>prehepatik</b> (hemolisis).'],
        ['Bilirubin direct + bilirubinuria','Ikterus <b>posthepatik</b> (obstruksi) atau hepatik.'],
        ['ALT naik sendirian','Belum tentu hati — bisa otot; cek CK dan AST.']
      ])}
      <div class="sum-callout"><b>Ingat:</b> kucing sering menunjukkan ALP tinggi tanpa obstruksi jelas; sedangkan anjing dengan PSS bisa punya ALP tinggi, BUN rendah, dan asam empedu puasa tinggi.</div>
    `;

    const ginjal = `
      <p class="sum-lead">Tiga kotak: <b>prerenal</b> (kurang perfusi), <b>renal</b> (ginjal rusak), <b>postrenal</b> (obstruksi/ruptur).</p>
      ${sumTable(['Pola','Petunjuk kunci'], [
        ['<b>Prerenal</b>','BUN &amp; kreatinin naik, urine pekat (USG tinggi), FE Na rendah, membaik setelah cairan.'],
        ['<b>Renal</b>','Isosthenuria (USG 1,008–1,012), cast, tidak membaik dengan cairan.'],
        ['<b>Postrenal</b>','Anuria/stranguria, kandung kemih penuh, ruptur → uroabdomen.'],
        ['SDMA','Naik lebih awal dari kreatinin dan tidak tergantung massa otot.'],
        ['UPC','Menilai proteinuria glomerular; proteinuria persisten perlu diukur UPC.'],
        ['Urinalisis','pH, USG, dipstick, sedimen: kristal, cast, RBC, WBC, bakteri.']
      ])}
      <div class="sum-callout warn"><b>Jebakan:</b> BUN tinggi belum tentu ginjal — bisa dehidrasi atau perdarahan saluran cerna. Kreatinin lebih stabil untuk fungsi ginjal, tetapi baru naik setelah kehilangan fungsi cukup besar.</div>
    `;

    const pankreas = `
      <p class="sum-lead">Pankreas: enzim darah tidak selalu spesifik. Otot: <b>CK</b> adalah penanda utamanya.</p>
      <div class="sum-two">
        <div class="sum-mini"><h4>Pankreas</h4><ul>
          <li><b>PLI</b> (cPLI/fPLI) paling spesifik untuk pankreatitis.</li>
          <li>Amylase/lipase kurang spesifik, terutama pada kucing.</li>
          <li><b>TLI rendah</b> = exocrine pancreatic insufficiency (EPI).</li>
          <li>Cobalamin (B12) sering rendah pada EPI/pankreatitis kronis.</li>
          <li>Pankreatitis berat → hipokalsemia karena <b>saponifikasi</b> lemak.</li>
          <li>Anak anjing puasa lama → hipoglikemia karena cadangan glikogen terbatas.</li>
        </ul></div>
        <div class="sum-mini"><h4>Otot</h4><ul>
          <li><b>CK</b> paling tinggi dan paling spesifik untuk kerusakan otot.</li>
          <li>AST juga dari otot; LDH tidak spesifik.</li>
          <li>Rhabdomyolysis → CK ribuan, myoglobinuria, bisa memicu AKI.</li>
          <li>Trauma/aktivitas berat → CK naik dalam beberapa jam.</li>
          <li>Myoglobinuria membuat urin gelap, dipstick darah positif tanpa eritrosit.</li>
        </ul></div>
      </div>
    `;

    const transfusi = `
      <p class="sum-lead">Pilih produk berdasarkan <b>apa yang kurang</b>: eritrosit, plasma, faktor pembekuan, atau trombosit.</p>
      ${sumTable(['Produk','Dosis &amp; indikasi'], [
        ['Whole blood','10–20 mL/kg. Butuh eritrosit <b>dan</b> plasma sekaligus (perdarahan masif).'],
        ['Packed RBC (PRBC)','5–10 mL/kg. Anemia dengan tanda hipoksia; PCV saja bukan patokan tunggal.'],
        ['Fresh frozen plasma (FFP)','10–15 mL/kg. Koagulopati, defisiensi faktor, hipoproteinemia berat.'],
        ['Cryoprecipitate','Sumber vWF, fibrinogen, dan faktor VIII.'],
        ['Platelet concentrate','Trombositopenia berat dengan perdarahan aktif.'],
        ['Crossmatch','Penting pada transfusi berulang; anjing: DEA 1.1, kucing: golongan A/B.']
      ])}
      <div class="sum-callout"><b>Indikasi transfusi eritrosit:</b> bukan angka PCV saja, tapi <b>tanda klinis hipoksia</b> (takikardia, letargi, dispnea) — biasanya PCV &lt; 18–20%.</div>
    `;

    const sections = [
      { id:'anemia', tone:'pink', icon:'i-heart', open:true, title:'Tipe anemia', sub:'Regeneratif vs non-regeneratif, lalu mikrositik / normositik / makrositik.', body:anemia },
      { id:'asam-basa', tone:'blue', icon:'i-flask', open:true, title:'Asam-basa & tipe alkalosis', sub:'4 kuadran, anion gap, kompensasi, dan jebakan muntah vs diare.', body:asamBasa },
      { id:'leukogram', tone:'lilac', icon:'i-brain', open:false, title:'Leukogram', sub:'Stress leukogram, left shift, pseudoneutrofilia.', body:leukogram },
      { id:'hati', tone:'yellow', icon:'i-chart', open:false, title:'Hati & empedu', sub:'ALT vs ALP, bilirubin direct/indirect, PSS.', body:hati },
      { id:'ginjal', tone:'blue', icon:'i-flask', open:false, title:'Ginjal & urin', sub:'Prerenal vs renal vs postrenal, SDMA, UPC.', body:ginjal },
      { id:'pankreas', tone:'mint', icon:'i-bolt', open:false, title:'Pankreas & otot', sub:'PLI, TLI, cobalamin, CK, rhabdomyolysis.', body:pankreas },
      { id:'transfusi', tone:'pink', icon:'i-heart', open:false, title:'Transfusi', sub:'Whole blood, PRBC, FFP, cryoprecipitate, platelet.', body:transfusi }
    ];

    $('#rangkumanBody').innerHTML = sections.map(s => `
      <details class="sum-card tone-${s.tone}" id="sum-${s.id}" ${s.open ? 'open' : ''}>
        <summary>
          <span class="sum-icon"><svg class="ic"><use href="#${s.icon}"/></svg></span>
          <span class="sum-title"><b>${s.title}</b><span>${s.sub}</span></span>
        </summary>
        <div class="sum-inner">${s.body}</div>
      </details>
    `).join('');
  }

  /* ---------------- analysis ---------------- */
  function renderAnalysis(){
    $('#insightGrid').innerHTML = (analysis.insights || []).map(x =>
      `<div class="insight"><svg class="ic"><use href="#${x.icon}"/></svg>
        <strong>${esc(x.title)}</strong><p>${esc(x.text)}</p></div>`
    ).join('');

    const cols = sets.filter(s => s.src !== 'tambahan');
    const data = {};
    TOPICS.forEach(t => data[t] = {});
    cols.forEach(s => {
      setQuestions(s).forEach(q => {
        data[q.t] = data[q.t] || {};
        data[q.t][s.id] = (data[q.t][s.id] || 0) + 1;
      });
    });
    const activeTopics = TOPICS.filter(t => cols.some(s => (data[t] || {})[s.id]));
    let html = `<thead><tr><th>Topik</th>${cols.map(s => `<th>${s.year}${s.id === '2024-uts' ? ' UTS' : s.id === '2024-uas' ? ' UAS' : ''}</th>`).join('')}<th>Total</th></tr></thead><tbody>`;
    activeTopics.forEach(t => {
      let total = 0;
      const cells = cols.map(s => {
        const n = (data[t] || {})[s.id] || 0;
        total += n;
        return `<td class="${n === 0 ? 'zero' : n >= 6 ? 'hot' : ''}">${n || '·'}</td>`;
      }).join('');
      html += `<tr><td>${esc(t)}</td>${cells}<td>${total}</td></tr>`;
    });
    html += `<tr class="total"><td>Total soal</td>${cols.map(s => `<td>${s.ids.length}</td>`).join('')}<td>${cols.reduce((n,s) => n + s.ids.length, 0)}</td></tr>`;
    html += '</tbody>';
    $('#topicMatrix').innerHTML = html;

    const predSet = sets.find(s => s.id === 'prediksi-2026');
    const pc = {};
    if (predSet) setQuestions(predSet).forEach(q => pc[q.t] = (pc[q.t] || 0) + 1);
    const max = Math.max(...Object.values(pc), 1);
    $('#predChart').innerHTML = Object.entries(pc).sort((a,b) => b[1]-a[1]).map(([t,n]) =>
      `<div class="pc-row"><span class="lbl">${esc(t)}</span>
        <div class="pc-bar"><div class="pc-fill" style="width:${n/max*100}%"></div></div>
        <span class="n">${n}</span></div>`
    ).join('');

    $('#legacyList').innerHTML = (analysis.legacy || []).map(x =>
      `<li><span>${esc(x.q)} → <b>${esc(x.a)}</b></span><span class="tag">${esc(x.n)}</span></li>`
    ).join('');

    $('#studyPlan').innerHTML = (analysis.plan || []).map(x =>
      `<li><span class="plan-day">${esc(x.d).replace('Hari ', 'H<br>')}</span>
        <span><b>${esc(x.t)}</b><span>${esc(x.s)}</span></span></li>`
    ).join('');

    $('#trapGrid').innerHTML = (analysis.traps || []).map(x =>
      `<div class="trap"><b>${esc(x.t)}</b>${esc(x.d)}</div>`
    ).join('');
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go){
      const v = go.dataset.go;
      if (v === 'home'){ renderHome(); }
      if (v === 'bank'){ renderBank(); }
      if (v === 'bookmarks'){ renderBookmarks(); }
      if (v === 'rangkuman'){ renderRangkuman(); }
      if (v === 'analysis'){ renderAnalysis(); }
      show(v);
      return;
    }
    const sumBtn = e.target.closest('[data-sum]');
    if (sumBtn){
      const card = document.getElementById('sum-' + sumBtn.dataset.sum);
      if (card){ card.open = true; card.scrollIntoView({ behavior:'smooth', block:'start' }); }
      return;
    }
    const setBtn = e.target.closest('[data-set]');
    if (setBtn){ openSetup(setBtn.dataset.set); return; }

    const srcBtn = e.target.closest('[data-src]');
    if (srcBtn){ state.filterSrc = srcBtn.dataset.src; renderBank(); return; }

    const yrBtn = e.target.closest('[data-year]');
    if (yrBtn){ state.filterYear = yrBtn.dataset.year; renderBank(); return; }

    const matTopic = e.target.closest('[data-mt]');
    if (matTopic){
      const t = matTopic.dataset.mt;
      state.materialTopics = state.materialTopics.includes(t)
        ? state.materialTopics.filter(x => x !== t)
        : state.materialTopics.concat(t);
      renderMaterialPicker();
      return;
    }

    const matYear = e.target.closest('[data-my]');
    if (matYear){
      const y = matYear.dataset.my;
      if (y === 'semua') state.materialYears = [];
      else state.materialYears = state.materialYears.includes(y)
        ? state.materialYears.filter(x => x !== y)
        : state.materialYears.concat(y);
      renderMaterialPicker();
      return;
    }

    const setupTopic = e.target.closest('[data-setup-topic]');
    if (setupTopic && $('#view-setup').classList.contains('active')){
      const t = setupTopic.dataset.setupTopic;
      if (state.setupTopics.has(t)) state.setupTopics.delete(t);
      else state.setupTopics.add(t);
      renderSetup();
      return;
    }

    const modeBtn = e.target.closest('[data-mode]');
    if (modeBtn){
      state.mode = modeBtn.dataset.mode;
      $$('.mode-card').forEach(b => b.classList.toggle('active', b === modeBtn));
      return;
    }

    const bmBtn = e.target.closest('[data-bm]');
    if (bmBtn){
      const id = bmBtn.dataset.bm;
      const on = toggleBookmark(id);
      if (state.view === 'bookmarks') renderBookmarks();
      else if (state.view === 'quiz') renderQuestion();
      else syncBookmarkButtons(id, on);
      return;
    }

    const bmCopy = e.target.closest('[data-bmcopy]');
    if (bmCopy){
      const q = pool[bmCopy.dataset.bmcopy];
      if (!q) return;
      const label = bmCopy.querySelector('.cp-label');
      copyText(bookmarkCopyText(q)).then(ok => {
        if (!label) return;
        label.textContent = ok ? 'Tersalin!' : 'Gagal menyalin';
        clearTimeout(bmCopy._cpTimer);
        bmCopy._cpTimer = setTimeout(() => { label.textContent = 'Salin soal'; }, 2000);
      });
      return;
    }

    const opt = e.target.closest('[data-opt]');
    if (opt && $('#view-quiz').classList.contains('active')){ chooseOption(Number(opt.dataset.opt)); return; }

    const nav = e.target.closest('[data-nav]');
    if (nav){ state.idx = Number(nav.dataset.nav); renderQuestion(); return; }

    const rev = e.target.closest('[data-review]');
    if (rev){ renderReview(rev.dataset.review); return; }
  });

  $('#startBtn').addEventListener('click', () => {
    if (!state.setupSet) return;
    const qs = setupQuestions();
    if (!qs.length) return;
    const n = Math.min(Number($('#countSelect').value) || qs.length, qs.length);
    state.shuffle = $('#shuffleToggle').checked;
    state.timer = $('#timerToggle').checked;
    let ids = qs.map(q => q.id);
    if (state.shuffle) ids = shuffle(ids);
    ids = ids.slice(0, n);
    startQuiz(ids, state.setupSet.title, { mode: state.mode, timer: state.timer, set: state.setupSet.id, shuffle: false });
  });

  $('#materialStartBtn').addEventListener('click', openMaterialSetup);

  $('#confirmBtn').addEventListener('click', confirmAnswer);
  $('#nextBtn').addEventListener('click', nextQuestion);
  $('#submitBtn').addEventListener('click', () => {
    if (state.mode === 'review'){ exitReview(); return; }
    finishQuiz();
  });
  $('#prevBtn').addEventListener('click', () => {
    if (state.idx > 0){ state.idx--; renderQuestion(); }
  });
  $('#flagBtn').addEventListener('click', () => {
    const q = state.questions[state.idx];
    if (!q) return;
    toggleBookmark(q.id);
    renderQuestion();
  });
  $('#bookmarkQuizBtn').addEventListener('click', openBookmarkSetup);
  $('#bookmarkClearBtn').addEventListener('click', () => {
    if (!state.bookmarks.length) return;
    if (!confirm('Hapus semua bookmark? Tindakan ini tidak bisa dibatalkan.')) return;
    state.bookmarks = [];
    saveBookmarks();
    renderBookmarks();
  });
  $('#quitBtn').addEventListener('click', () => {
    if (state.timerId) clearInterval(state.timerId);
    if (confirm('Keluar dari sesi ini? Jawaban yang belum dikumpulkan akan hilang.')){
      renderBank(); show('bank');
    } else if (state.limit){
      state.timerId = setInterval(tick, 1000);
    }
  });
  $('#reviewAllBtn').addEventListener('click', () => renderReview(null));
  $('#reviewBack').addEventListener('click', () => { if (state.lastResult) show('result'); else show('bank'); });
  $('#retryWrongBtn').addEventListener('click', () => {
    if (!state.lastResult) return;
    const ids = state.lastResult.rows.filter(r => !r.ok).map(r => r.q.id);
    if (!ids.length) return;
    startQuiz(ids, 'Ulangi soal salah', { mode:'latihan', timer:false, shuffle:false });
  });

  /* ---------------- keyboard shortcuts ---------------- */
  function primaryAction(){
    const confirmBtn = $('#confirmBtn');
    if (!confirmBtn.classList.contains('hidden') && !confirmBtn.disabled){ confirmAnswer(); return; }
    const nextBtn = $('#nextBtn');
    if (!nextBtn.classList.contains('hidden')){ nextQuestion(); return; }
    const submitBtn = $('#submitBtn');
    if (!submitBtn.classList.contains('hidden')) submitBtn.click();
  }

  document.addEventListener('keydown', (e) => {
    if (state.view !== 'quiz') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target;
    const tag = el && el.tagName ? el.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (el && el.isContentEditable)) return;
    const q = state.questions[state.idx];
    if (!q) return;

    if (e.key === 'Enter'){
      const focusedBtn = el && el.closest ? el.closest('button') : null;
      if (focusedBtn && !focusedBtn.classList.contains('opt')) return; // biarkan tombol asli bekerja
      e.preventDefault();
      primaryAction();
      return;
    }

    if (e.key === 'ArrowRight'){
      e.preventDefault();
      if (state.idx < state.questions.length - 1){ state.idx++; renderQuestion(); }
      return;
    }
    if (e.key === 'ArrowLeft'){
      e.preventDefault();
      if (state.idx > 0){ state.idx--; renderQuestion(); }
      return;
    }
    if (e.key === '?'){
      e.preventDefault();
      const panel = $('#kbdPanel');
      if (panel) panel.open = !panel.open;
      return;
    }

    const key = e.key.toLowerCase();
    if (key === 'f'){
      e.preventDefault();
      toggleBookmark(q.id);
      renderQuestion();
      return;
    }

    let optIdx = -1;
    if (/^[a-f]$/.test(key)) optIdx = LETTER.indexOf(key.toUpperCase());
    else if (/^[1-6]$/.test(key)) optIdx = Number(key) - 1;
    if (optIdx >= 0 && optIdx < q.o.length){
      e.preventDefault();
      if (state.revealed[state.idx] && state.mode !== 'review') return;
      chooseOption(optIdx);
    }
  });

  /* ---------------- boot ---------------- */
  state.bookmarks = loadBookmarks();
  balanceOptionOrder();
  renderHome();
  renderBank();
  updateBookmarkBadge();
  show('home');
})();

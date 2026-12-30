/* ==========================================================================
   Lord Murugan — Vetri Vel 3D Web Planner JS
   Signature Feature: Cute 3D Lord Murugan flying on Peacock on every action!
   ========================================================================== */

const STORAGE_KEY = 'lord_murugan_3d_planner_v1';

const BLESSINGS = [
  'Vetri Vel! Murugan blessing ✨',
  'Mayil Vaahanan approved! 🦚',
  'Om Saravana Bhava! 🔱',
  'Grace & strength unlocked! 🪔',
  'Vel shines on your path! ✨'
];

const MOOD_CONFIG = {
  Tired:    { color: 'linear-gradient(145deg, #6d7b8c, #3b4b5c)', glow: '#6d7b8c', mouth: 'sad' },
  Okay:     { color: 'linear-gradient(145deg, #d4a678, #9e6b40)', glow: '#d4a678', mouth: 'flat' },
  Peaceful: { color: 'linear-gradient(145deg, #32b5a7, #0b5d56)', glow: '#28a99b', mouth: '' },
  Blessed:  { color: 'linear-gradient(145deg, #ffe184, #cc232c)', glow: '#e0a924', mouth: '' }
};

const DEFAULT_STATE = {
  xp: 300,
  feathersOn: true,
  water: 5,
  sleepMinutes: 465,
  mood: 'Peaceful',
  habits: [
    { id: 1, name: 'Morning Vel mantra & gratitude', done: true, streak: 12 },
    { id: 2, name: 'Light a diya & breathe calmly', done: true, streak: 9 },
    { id: 3, name: 'Drink 2L of water', done: true, streak: 7 },
    { id: 4, name: 'Focused study or work (1 hr)', done: false, streak: 5 },
    { id: 5, name: 'Read 15 pages before sleep', done: false, streak: 11 }
  ],
  heatmap: {},
  todos: [
    { id: 1, text: 'Buy jasmine flowers & lamp oil', done: false },
    { id: 2, text: 'Organize workspace calmly', done: true }
  ],
  journal: 'Feeling blessed, focused, and calm today. Vetri Vel Muruganukku Arogara!',
  goals: [
    {
      id: 1,
      title: 'Arupadai Veedu & Peace Goals',
      steps: [
        { text: 'Plan a sunrise temple visit', done: true },
        { text: 'Practice 10 mins daily stillness', done: true },
        { text: 'Complete 21-day habit streak', done: false }
      ]
    },
    {
      id: 2,
      title: 'Skill & Growth Journey 2027',
      steps: [
        { text: 'Set clear weekly priorities', done: true },
        { text: 'Finish 2 learning projects', done: false },
        { text: 'Celebrate milestones with family', done: false }
      ]
    }
  ],
  books: [
    { id: 1, title: 'Thiruppugazh Stories', author: 'Traditional', pages: 220, read: 140, color: '#8f131b' },
    { id: 2, title: 'Calm Mind Habits', author: 'S. Kumar', pages: 180, read: 180, color: '#0b5d56' },
    { id: 3, title: 'Skanda Tales', author: 'V. Iyer', pages: 260, read: 90, color: '#b88412' },
    { id: 4, title: 'Daily Wisdom', author: 'R. Nair', pages: 200, read: 110, color: '#145369' }
  ],
  selectedBookId: 1,
  budget: { Everyday: 6000, Offerings: 2000, Savings: 5000 },
  expenses: [
    { id: 1, item: 'Lotus & jasmine flowers', amt: 150, cat: 'Offerings' },
    { id: 2, item: 'Filter coffee & tiffin', amt: 220, cat: 'Everyday' }
  ],
  priorities: ['', '', ''],
  reminders: { '2027-01-13': true, '2027-01-22': true, '2027-03-22': true, '2027-05-20': true, '2027-07-28': true, '2027-11-04': true, '2027-12-11': true },
  visionPhotos: [
    { id: 101, src: '', caption: 'visit Palani hills', r: -2 },
    { id: 102, src: '', caption: 'inner peace & joy', r: 1.8 },
    { id: 103, src: '', caption: 'my dream life 2027', r: -1.2 }
  ]
};

let state = loadState();
let lastFlyAt = 0;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) } : structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

/* ==================== SIGNATURE: 3D FLYING LORD MURUGAN ON PEACOCK ==================== */
let buddyShownTodayKey = null;

function summonFlyingMurugan(customQuestion) {
  const stage = document.getElementById('mayil-fly-stage');
  stage.innerHTML = '';
  const now = Date.now();
  const wrapStage = document.createElement('div');
  wrapStage.className = 'desk-buddy-stage';
  wrapStage.innerHTML = `
    <div class="desk-buddy-wrap" id="desk-buddy-wrap">
      <div class="buddy-speech-card" id="buddy-speech-card">
        <div class="buddy-meta">
          <span>MURUGA</span>
          <span>Daily Check-in ✨</span>
        </div>
        <p class="buddy-msg" id="buddy-msg">${escapeHtml(customQuestion || 'You have done enough today, Buddy. Sleep well?')}</p>
        <div class="buddy-btn-row" id="buddy-btn-row">
          <button class="buddy-yes-btn" id="buddy-yes" type="button">Yes</button>
          <button class="buddy-no-btn" id="buddy-no" type="button">No</button>
        </div>
      </div>
      <div class="buddy-figure" id="buddy-figure">
        <img id="buddy-img" src="assets/murugan-mayil-fly.gif?t=${now}" alt="Lord Murugan on peacock" />
        <span class="buddy-expression-pop" id="buddy-exp"></span>
      </div>
    </div>
  `;
  stage.appendChild(wrapStage);

  const wrap = document.getElementById('desk-buddy-wrap');
  // Smooth fly-in from left
  requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('in')));

  const finishAndFlyAway = (responseMsg, imgPath, emoji) => {
    document.getElementById('buddy-msg').textContent = responseMsg;
    document.getElementById('buddy-btn-row').style.display = 'none';
    document.getElementById('buddy-img').src = imgPath;
    document.getElementById('buddy-exp').textContent = emoji;
    spawnBurst(window.innerWidth / 2, window.innerHeight - 160, ['✨', '🦚', '💛', '🪔']);
    setTimeout(() => {
      wrap.classList.remove('in');
      wrap.classList.add('out');
      setTimeout(() => wrapStage.remove(), 900);
    }, 2600);
  };

  document.getElementById('buddy-yes').addEventListener('click', () => {
    finishAndFlyAway('That makes me smile, Buddy. Be well. ✨', 'assets/baby-murugan.jpg', '😊');
  });
  document.getElementById('buddy-no').addEventListener('click', () => {
    finishAndFlyAway('Take one gentle breath, Buddy. Tomorrow is yours. 🪔', 'assets/baby-murugan.jpg', '🤗');
  });
}

function checkAllDayComplete() {
  const allHabits = state.habits.length > 0 && state.habits.every(h => h.done);
  const waterDone = state.water >= 8;
  const todayKey = new Date().toISOString().slice(0, 10);
  if (allHabits && waterDone && buddyShownTodayKey !== todayKey) {
    buddyShownTodayKey = todayKey;
    setTimeout(() => summonFlyingMurugan('You have done enough today, Buddy. Sleep well?'), 500);
  }
}

function spawnBurst(x, y, symbols = ['✨', '🦚', '🪔']) {
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle-burst';
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
    const d = 40 + Math.random() * 48;
    el.style.setProperty('--bx', `${Math.cos(a) * d}px`);
    el.style.setProperty('--by', `${Math.sin(a) * d - 14}px`);
    el.style.setProperty('--br', `${(Math.random() - 0.5) * 160}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 840);
  }
}

function addXP(amount, x, y, blessingMsg) {
  state.xp = Math.max(0, state.xp + amount);
  document.getElementById('xp-display').textContent = `${state.xp} XP`;
  const pill = document.getElementById('xp-pill');
  pill.classList.remove('bump');
  void pill.offsetWidth;
  pill.classList.add('bump');
  if (amount > 0 && x && y) spawnBurst(x, y);
  if (amount > 0 && blessingMsg) showToast(blessingMsg);
  saveState();
}

/* ==================== AMBIENT FEATHERS ==================== */
let featherTimer;
function startFeathers() {
  clearInterval(featherTimer);
  if (!state.feathersOn) return;
  const layer = document.getElementById('particles-layer');
  featherTimer = setInterval(() => {
    const f = document.createElement('span');
    f.className = 'floating-feather';
    f.textContent = ['🦚', '✨', '🪔', '🌼'][Math.floor(Math.random() * 4)];
    f.style.left = `${Math.random() * 100}%`;
    f.style.setProperty('--drift', `${(Math.random() - 0.5) * 130}px`);
    const dur = 7.5 + Math.random() * 6;
    f.style.animationDuration = `${dur}s`;
    layer.appendChild(f);
    setTimeout(() => f.remove(), dur * 1000);
  }, 1300);
}

/* ==================== 3D CARD TILT ==================== */
function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      if (window.innerWidth < 768) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1100px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ==================== NAVIGATION ==================== */
function switchView(viewId) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t.dataset.view === viewId));
  document.querySelectorAll('.planner-view').forEach(v => v.classList.toggle('active', v.id === `view-${viewId}`));
  updateDashboardStats();
}
document.getElementById('nav-tabs').addEventListener('click', e => {
  const b = e.target.closest('.nav-tab');
  if (b) switchView(b.dataset.view);
});
document.addEventListener('click', e => {
  const j = e.target.closest('[data-jump]');
  if (j) switchView(j.dataset.jump);
});

/* ==================== CLOCK & DASHBOARD ==================== */
function updateClock() {
  const now = new Date();
  document.getElementById('digital-clock').textContent =
    `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  document.getElementById('clock-date').textContent = now.toLocaleDateString(undefined, {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  });
  document.getElementById('hand-hour').style.transform = `rotate(${((now.getHours() % 12) + now.getMinutes() / 60) * 30}deg)`;
  document.getElementById('hand-min').style.transform = `rotate(${(now.getMinutes() + now.getSeconds() / 60) * 6}deg)`;
  document.getElementById('hand-sec').style.transform = `rotate(${now.getSeconds() * 6}deg)`;
}

function formatSleep(m) {
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
}

function updateDashboardStats() {
  const doneH = state.habits.filter(h => h.done).length;
  const pct = Math.round(((doneH / (state.habits.length || 1)) * 0.65 + (state.water / 8) * 0.35) * 100);
  document.getElementById('dash-ring-fg').style.strokeDashoffset = String(314 - (314 * Math.min(100, pct)) / 100);
  document.getElementById('dash-pct').textContent = `${pct}%`;
  document.getElementById('dash-habits').textContent = `${doneH}/${state.habits.length}`;
  document.getElementById('dash-water').textContent = `${state.water}/8`;
  document.getElementById('dash-sleep').textContent = formatSleep(state.sleepMinutes);
  document.getElementById('dash-mood').textContent = state.mood;
  document.getElementById('xp-display').textContent = `${state.xp} XP`;
}

/* ==================== TODAY & TEMPLE DIYAS ==================== */
function renderHabits() {
  const list = document.getElementById('today-habit-list');
  list.innerHTML = '';
  state.habits.forEach(h => {
    const row = document.createElement('div');
    row.className = `habit-item ${h.done ? 'done' : ''}`;
    row.innerHTML = `
      <div class="habit-check">${h.done ? '✓' : ''}</div>
      <div class="habit-label">${escapeHtml(h.name)}</div>
      <div class="habit-meta">🔥 ${h.streak}d</div>
      <button class="del-btn" type="button">×</button>
    `;
    row.addEventListener('click', e => {
      if (e.target.closest('.del-btn')) {
        state.habits = state.habits.filter(i => i.id !== h.id);
        renderHabits(); renderHeatmap(); updateDashboardStats(); saveState(); return;
      }
      h.done = !h.done;
      h.streak = h.done ? h.streak + 1 : Math.max(0, h.streak - 1);
      addXP(h.done ? 50 : -50, e.clientX, e.clientY, h.done ? 'Vetri Vel! Ritual done 🪔' : null);
      renderHabits(); renderHeatmap(); updateDashboardStats(); checkAllDayComplete();
    });
    list.appendChild(row);
  });

  const doneCount = state.habits.filter(h => h.done).length;
  const pct = state.habits.length ? Math.round((doneCount / state.habits.length) * 100) : 0;
  document.getElementById('today-summary').textContent = `${doneCount} of ${state.habits.length} done today — keep shining!`;
  document.getElementById('temple-pct').textContent = `${pct}%`;
  document.getElementById('temple-bar').style.width = `${pct}%`;
  const lamps = document.getElementById('temple-lamps');
  lamps.innerHTML = '';
  const lit = Math.round((pct / 100) * 8);
  for (let i = 0; i < 8; i++) {
    const d = document.createElement('div');
    d.className = `diya-lamp ${i < lit ? 'lit' : ''}`;
    d.textContent = '🪔';
    lamps.appendChild(d);
  }
}

document.getElementById('add-habit-btn').addEventListener('click', () => {
  const inp = document.getElementById('new-habit-input');
  const v = inp.value.trim();
  if (!v) return;
  state.habits.push({ id: Date.now(), name: v, done: false, streak: 1 });
  inp.value = '';
  renderHabits(); renderHeatmap(); updateDashboardStats(); saveState();
  showToast('New Ritual Added! ✨');
});

/* ==================== HEATMAP ==================== */
let hmDate = new Date();
function renderHeatmap() {
  const tbl = document.getElementById('heatmap-table');
  const y = hmDate.getFullYear();
  const m = hmDate.getMonth();
  const days = new Date(y, m + 1, 0).getDate();
  const now = new Date();
  const isThisMonth = y === now.getFullYear() && m === now.getMonth();
  const monthLabel = hmDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const titleEl = document.getElementById('heatmap-month-title');
  if (titleEl) titleEl.textContent = `Habit Heatmap — ${monthLabel}`;

  let html = '<thead><tr><th class="h-head">Habit</th>';
  for (let d = 1; d <= days; d++) {
    html += `<th class="${isThisMonth && d === now.getDate() ? 'today-col' : ''}">${d}</th>`;
  }
  html += '</tr></thead><tbody>';

  let totalChecks = 0;
  state.habits.forEach(h => {
    html += `<tr><td class="h-name">${escapeHtml(h.name.slice(0, 22))}</td>`;
    for (let d = 1; d <= days; d++) {
      const k = `${y}-${m + 1}-${h.id}-${d}`;
      const legacy = `${h.id}-${d}`;
      const on = state.heatmap[k] !== undefined ? !!state.heatmap[k] : (isThisMonth && d === now.getDate() && h.done) || !!state.heatmap[legacy];
      if (on) totalChecks++;
      html += `<td><button class="heat-cell ${on ? 'on' : ''}" data-key="${k}" type="button" title="${h.name} — Day ${d}"></button></td>`;
    }
    html += '</tr>';
  });
  tbl.innerHTML = html + '</tbody>';

  const statsEl = document.getElementById('heatmap-stats');
  const maxPossible = Math.max(1, state.habits.length * days);
  if (statsEl) {
    statsEl.textContent = `${days} days • ${totalChecks} glowing check-ins (${Math.round((totalChecks / maxPossible) * 100)}% of ${monthLabel})`;
  }

  tbl.querySelectorAll('.heat-cell').forEach(btn => {
    btn.addEventListener('click', e => {
      const on = !btn.classList.contains('on');
      state.heatmap[btn.dataset.key] = on;
      btn.classList.toggle('on', on);
      if (on) addXP(15, e.clientX, e.clientY, 'Streak glowing! 🔱');
      renderHeatmap();
      saveState();
    });
  });
}

/* ==================== WATER ==================== */
function renderWater() {
  const wpct = Math.round(Math.min(100, (state.water / 8) * 100));
  document.getElementById('water-fill').style.height = `${wpct}%`;
  const bBadge = document.getElementById('bottle-pct-badge');
  if (bBadge) bBadge.textContent = `${wpct}%`;
  document.getElementById('water-count').textContent = state.water;
  const rem = Math.max(0, 8 - state.water);
  document.getElementById('water-msg').textContent = rem === 0 ? 'Hydration goal reached! ✨' : `${rem} more glass${rem === 1 ? '' : 'es'} to go!`;
  const dots = document.getElementById('glass-dots');
  dots.innerHTML = '';
  for (let i = 1; i <= 8; i++) {
    const d = document.createElement('button');
    d.className = `glass-dot ${i <= state.water ? 'filled' : ''}`;
    d.type = 'button';
    d.addEventListener('click', e => {
      state.water = i; renderWater(); updateDashboardStats(); saveState();
      spawnBurst(e.clientX, e.clientY, ['💧', '🦚']);
    });
    dots.appendChild(d);
  }
}
document.getElementById('water-add-btn').addEventListener('click', e => {
  if (state.water < 8) {
    state.water++;
    addXP(25, e.clientX, e.clientY, 'Hydrated & blessed! 💧🦚');
  }
  renderWater(); updateDashboardStats(); checkAllDayComplete();
});
document.getElementById('water-sub-btn').addEventListener('click', () => {
  state.water = Math.max(0, state.water - 1);
  renderWater(); updateDashboardStats(); saveState();
});

/* ==================== SLEEP ==================== */
function renderSleep() {
  const m = state.sleepMinutes;
  document.getElementById('sleep-slider').value = m;
  document.getElementById('sleep-duration-display').textContent = formatSleep(m);
  const t = (m - 180) / (660 - 180);
  const x = (1 - t) * (1 - t) * 50 + 2 * (1 - t) * t * 300 + t * t * 550;
  const y = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 20 + t * t * 150;
  document.getElementById('sleep-knob').setAttribute('cx', x);
  document.getElementById('sleep-knob').setAttribute('cy', y);
  document.getElementById('sleep-arc-fg').style.strokeDashoffset = String(560 - 560 * t);
}
document.getElementById('sleep-slider').addEventListener('input', e => {
  state.sleepMinutes = Number(e.target.value);
  renderSleep(); updateDashboardStats(); saveState();
});

/* ==================== MOOD ==================== */
function renderMood() {
  const c = MOOD_CONFIG[state.mood] || MOOD_CONFIG.Peaceful;
  document.getElementById('mood-blob').style.background = c.color;
  document.getElementById('mood-glow').style.background = c.glow;
  document.getElementById('mood-label').textContent = state.mood;
  document.getElementById('blob-mouth').className = `blob-mouth ${c.mouth}`;
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.toggle('active', b.dataset.mood === state.mood));
}
document.getElementById('mood-buttons').addEventListener('click', e => {
  const b = e.target.closest('.mood-btn');
  if (!b) return;
  state.mood = b.dataset.mood;
  addXP(20, e.clientX, e.clientY, `Mood: ${state.mood}! 🦚✨`);
  renderMood(); updateDashboardStats();
});
document.getElementById('mood-blob').addEventListener('click', () => {
  const ks = Object.keys(MOOD_CONFIG);
  state.mood = ks[(ks.indexOf(state.mood) + 1) % ks.length];
  renderMood(); updateDashboardStats(); saveState();
  showToast(`Mood updated: ${state.mood} ✨`);
});

/* ==================== GOALS ==================== */
function renderGoals() {
  const wrap = document.getElementById('goals-container');
  wrap.innerHTML = '';
  state.goals.forEach(g => {
    const done = g.steps.filter(s => s.done).length;
    const pct = g.steps.length ? Math.round((done / g.steps.length) * 100) : 0;
    const card = document.createElement('div');
    card.className = 'card tilt-card';
    card.innerHTML = `
      <div class="card-ribbon">${pct}%</div>
      <h3 class="card-title">${escapeHtml(g.title)}</h3>
      <div class="goal-trail-box">
        <svg viewBox="0 0 360 100" width="100%" height="100">
          <path d="M 20 82 C 95 82, 95 30, 175 50 C 245 68, 255 20, 335 20" stroke="rgba(255,255,255,0.22)" stroke-width="5" stroke-dasharray="6 8" fill="none"/>
          <path class="goal-progress-path" d="M 20 82 C 95 82, 95 30, 175 50 C 245 68, 255 20, 335 20" stroke="#ffe184" stroke-width="5" fill="none" style="stroke-dashoffset:${400 - 4 * pct};"/>
          <text x="335" y="18" font-size="18" text-anchor="middle">🚩</text>
        </svg>
      </div>
      <div style="display:grid; gap:8px;"></div>
    `;
    const box = card.lastElementChild;
    g.steps.forEach(s => {
      const el = document.createElement('div');
      el.className = `goal-step-item ${s.done ? 'done' : ''}`;
      el.innerHTML = `<span>${s.done ? '🔱' : '⚪'}</span><span>${escapeHtml(s.text)}</span>`;
      el.addEventListener('click', e => {
        s.done = !s.done;
        if (s.done) addXP(40, e.clientX, e.clientY, 'Milestone blessed! Vetri Vel 🔱');
        renderGoals(); saveState();
      });
      box.appendChild(el);
    });
    wrap.appendChild(card);
  });
}

document.getElementById('add-goal-btn').addEventListener('click', () => {
  const inp = document.getElementById('new-goal-input');
  const v = inp.value.trim();
  if (!v) return;
  state.goals.push({
    id: Date.now(),
    title: v,
    steps: [
      { text: 'Take the first step with devotion', done: false },
      { text: 'Stay consistent for 7 days', done: false },
      { text: 'Complete & celebrate!', done: false }
    ]
  });
  inp.value = '';
  renderGoals(); saveState();
  showToast('New Goal Set! 🏔️');
});

/* ==================== 3D BOOKSHELF ==================== */
function renderBookshelf() {
  const shelf = document.getElementById('bookshelf-wood');
  shelf.innerHTML = '';
  state.books.forEach(b => {
    const sp = document.createElement('div');
    sp.className = `book-spine ${b.id === state.selectedBookId ? 'selected' : ''}`;
    sp.style.background = `linear-gradient(90deg, ${b.color}, #2a070b)`;
    sp.textContent = b.title;
    sp.addEventListener('click', () => { state.selectedBookId = b.id; renderBookshelf(); saveState(); });
    shelf.appendChild(sp);
  });
  const sel = state.books.find(b => b.id === state.selectedBookId) || state.books[0];
  if (sel) {
    document.getElementById('sel-book-title').textContent = sel.title;
    document.getElementById('sel-book-author').textContent = `by ${sel.author}`;
    const pct = Math.round((sel.read / sel.pages) * 100);
    document.getElementById('book-page-slider').value = pct;
    document.getElementById('sel-book-progress').textContent = `${pct}% read`;
    document.getElementById('sel-book-pages').textContent = `${sel.read} / ${sel.pages} pages`;
  }
}
document.getElementById('book-page-slider').addEventListener('input', e => {
  const sel = state.books.find(b => b.id === state.selectedBookId);
  if (sel) { sel.read = Math.round((Number(e.target.value) / 100) * sel.pages); renderBookshelf(); saveState(); }
});
document.getElementById('add-book-btn').addEventListener('click', () => {
  const t = document.getElementById('new-book-title').value.trim();
  const a = document.getElementById('new-book-author').value.trim() || 'Unknown';
  const p = Number(document.getElementById('new-book-pages').value) || 220;
  if (!t) return;
  const cols = ['#8f131b', '#0b5d56', '#b88412', '#145369'];
  const nb = { id: Date.now(), title: t, author: a, pages: p, read: 0, color: cols[state.books.length % cols.length] };
  state.books.push(nb);
  state.selectedBookId = nb.id;
  document.getElementById('new-book-title').value = '';
  document.getElementById('new-book-author').value = '';
  renderBookshelf(); saveState();
  showToast('Book Added to Shelf! 📚');
});

/* ==================== MONEY ==================== */
function renderMoney() {
  const total = Object.values(state.budget).reduce((a, b) => a + b, 0);
  const spent = state.expenses.reduce((a, b) => a + b.amt, 0);
  document.getElementById('money-free-today').textContent = `₹${Math.round(Math.max(0, total - spent) / 10).toLocaleString('en-IN')}`;
  const bars = document.getElementById('budget-bars');
  bars.innerHTML = '';
  const colors = {
    Everyday: 'linear-gradient(90deg, #0b5d56, #118278)',
    Offerings: 'linear-gradient(90deg, #a8151e, #cc232c)',
    Savings: 'linear-gradient(90deg, #b88412, #e0a924)'
  };
  Object.entries(state.budget).forEach(([cat, lim]) => {
    const s = state.expenses.filter(x => x.cat === cat).reduce((a, b) => a + b.amt, 0);
    const pct = Math.min(100, Math.round((s / lim) * 100));
    const r = document.createElement('div');
    r.innerHTML = `
      <div style="display:flex; justify-content:space-between; font-size:0.84rem; font-weight:700;">
        <span>${cat}</span><span>₹${s} / ₹${lim}</span>
      </div>
      <div class="budget-track"><div class="budget-fill" style="width:${Math.max(8, pct)}%; background:${colors[cat]};">${pct}%</div></div>
    `;
    bars.appendChild(r);
  });
  const el = document.getElementById('expense-list');
  el.innerHTML = '';
  state.expenses.slice().reverse().forEach(x => {
    const i = document.createElement('div');
    i.className = 'habit-item';
    i.innerHTML = `<div class="habit-label">${escapeHtml(x.item)} (${x.cat})</div><div class="habit-meta">₹${x.amt}</div><button class="del-btn">×</button>`;
    i.querySelector('.del-btn').addEventListener('click', () => {
      state.expenses = state.expenses.filter(e => e.id !== x.id);
      renderMoney(); saveState();
    });
    el.appendChild(i);
  });
}
document.getElementById('add-exp-btn').addEventListener('click', () => {
  const item = document.getElementById('exp-item').value.trim();
  const amt = Number(document.getElementById('exp-amt').value);
  const cat = document.getElementById('exp-cat').value;
  if (!item || !amt) return;
  state.expenses.push({ id: Date.now(), item, amt, cat });
  document.getElementById('exp-item').value = '';
  document.getElementById('exp-amt').value = '';
  renderMoney(); saveState();
  showToast('Expense Logged! 🪔');
});

/* ==================== NOTES & TO-DO ==================== */
function renderTodos() {
  const c = document.getElementById('todo-list');
  c.innerHTML = '';
  state.todos.forEach(t => {
    const row = document.createElement('div');
    row.className = `habit-item ${t.done ? 'done' : ''}`;
    row.innerHTML = `<div class="habit-check">${t.done ? '✓' : ''}</div><div class="habit-label">${escapeHtml(t.text)}</div><button class="del-btn">×</button>`;
    row.addEventListener('click', e => {
      if (e.target.closest('.del-btn')) {
        state.todos = state.todos.filter(x => x.id !== t.id); renderTodos(); saveState(); return;
      }
      t.done = !t.done;
      if (t.done) addXP(20, e.clientX, e.clientY, 'Task Completed! Vetri Vel ✨');
      renderTodos(); saveState();
    });
    c.appendChild(row);
  });
}
document.getElementById('add-todo-btn').addEventListener('click', () => {
  const inp = document.getElementById('new-todo-input');
  const v = inp.value.trim();
  if (!v) return;
  state.todos.push({ id: Date.now(), text: v, done: false });
  inp.value = '';
  renderTodos(); saveState();
  showToast('To-Do Added! ✨');
});
const jt = document.getElementById('journal-text');
jt.value = state.journal || '';
jt.addEventListener('input', () => { state.journal = jt.value; saveState(); });

/* ==================== VISION BOARD (CUSTOMER PHOTO UPLOAD) ==================== */
let targetPhotoId = null;
function compressImage(file, maxDim = 560, q = 0.72) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = ev => {
      const img = new Image();
      img.onload = () => {
        let { width: w, height: h } = img;
        if (w > maxDim || h > maxDim) {
          const s = Math.min(maxDim / w, maxDim / h);
          w = Math.round(w * s); h = Math.round(h * s);
        }
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        res(cv.toDataURL('image/jpeg', q));
      };
      img.onerror = rej;
      img.src = ev.target.result;
    };
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

function renderVisionBoard() {
  const pill = document.getElementById('vision-count-pill');
  if (pill) {
    const uploaded = state.visionPhotos.filter(x => x.src).length;
    pill.textContent = `${uploaded} uploaded • ${state.visionPhotos.length} cards`;
  }
  const grid = document.getElementById('vision-photo-grid');
  const fi = document.getElementById('vision-file-input');
  grid.innerHTML = '';
  state.visionPhotos.forEach(p => {
    const c = document.createElement('div');
    c.className = 'polaroid-card';
    c.style.transform = `rotate(${p.r || 0}deg)`;
    c.innerHTML = `
      <div class="polaroid-tape"></div>
      <button class="polaroid-remove" type="button">×</button>
      <div class="polaroid-photo-slot ${p.src ? 'has-photo' : ''}">
        ${p.src ? `<img src="${p.src}" alt="${escapeHtml(p.caption)}" />` : `<span style="font-size:1.8rem;">📷</span><span style="font-size:0.78rem; font-weight:700;">Tap to upload photo</span>`}
      </div>
      <input class="polaroid-caption" type="text" value="${escapeHtml(p.caption)}" placeholder="Caption..." />
    `;
    c.querySelector('.polaroid-photo-slot').addEventListener('click', () => { targetPhotoId = p.id; fi.value = ''; fi.click(); });
    c.querySelector('.polaroid-remove').addEventListener('click', e => {
      e.stopPropagation();
      state.visionPhotos = state.visionPhotos.filter(x => x.id !== p.id);
      renderVisionBoard(); saveState();
    });
    c.querySelector('.polaroid-caption').addEventListener('input', e => { p.caption = e.target.value; saveState(); });
    grid.appendChild(c);
  });
}

document.getElementById('upload-photo-btn').addEventListener('click', () => {
  targetPhotoId = null;
  const fi = document.getElementById('vision-file-input');
  fi.value = ''; fi.click();
});
document.getElementById('vision-file-input').addEventListener('change', async e => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  for (let i = 0; i < files.length; i++) {
    const src = await compressImage(files[i]);
    if (targetPhotoId && i === 0) {
      const slot = state.visionPhotos.find(x => x.id === targetPhotoId);
      if (slot) slot.src = src;
    } else {
      state.visionPhotos.push({ id: Date.now() + i, src, caption: 'dream big ✨', r: Number(((Math.random() - 0.5) * 5).toFixed(1)) });
    }
  }
  targetPhotoId = null;
  renderVisionBoard(); saveState();
  showToast('Vision Photo Added! 📸');
});
document.getElementById('add-slot-btn').addEventListener('click', () => {
  state.visionPhotos.push({ id: Date.now(), src: '', caption: 'new vision ✨', r: Number(((Math.random() - 0.5) * 5).toFixed(1)) });
  renderVisionBoard(); saveState();
  showToast('New Vision Card Added! ✨');
});

/* ==================== HEADER BUTTONS ==================== */
document.getElementById('summon-mayil-btn').addEventListener('click', () => summonFlyingMurugan('Vetri Vel Muruganukku Arogara! 🦚✨'));
document.getElementById('summon-logo').addEventListener('click', () => summonFlyingMurugan('Mayil Vaahanan Blessing! 🔱'));
document.getElementById('toggle-feathers-btn').addEventListener('click', e => {
  state.feathersOn = !state.feathersOn;
  e.currentTarget.classList.toggle('active', state.feathersOn);
  e.currentTarget.textContent = state.feathersOn ? '✨ Feathers On' : '✨ Feathers Off';
  startFeathers(); saveState();
});

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function init() {
  updateClock();
  renderHabits();
  renderHeatmap();
  renderWater();
  renderSleep();
  renderMood();
  renderGoals();
  renderBookshelf();
  renderMoney();
  renderTodos();
  renderVisionBoard();
  updateDashboardStats();
  initTiltCards();
  startFeathers();
  // Buddy visits automatically when all daily actions finish (or tap Murugan Buddy button!)
}

init();
setInterval(updateClock, 1000);


/* ==================== 2027 LORD MURUGAN SPECIAL DAYS & SASHTI ==================== */
const SPECIAL_DAYS_2027 = [
  { date: '2027-01-13', name: 'Thai Sashti Viratham', type: 'sashti', note: 'Monthly Shukla Paksha Sashti — recite Kanda Sashti Kavacham.' },
  { date: '2027-01-22', name: 'Thai Poosam', type: 'major', note: 'Most auspicious Vel festival — Goddess Parvati gave the Vel to Murugan.' },
  { date: '2027-02-12', name: 'Maasi Sashti Viratham', type: 'sashti', note: 'Monthly Sashti fasting & evening deepam prayer.' },
  { date: '2027-03-13', name: 'Panguni Sashti Viratham', type: 'sashti', note: 'Monthly Sashti (some panchangams observe Mar 14).' },
  { date: '2027-03-22', name: 'Panguni Uthiram', type: 'major', note: 'Divine wedding day of Lord Murugan & Deivanai.' },
  { date: '2027-04-12', name: 'Chithirai Sashti Viratham', type: 'sashti', note: 'Monthly Sashti fasting & temple archana.' },
  { date: '2027-05-11', name: 'Vaikasi Sashti Viratham', type: 'sashti', note: 'Monthly Sashti Viratham day.' },
  { date: '2027-05-20', name: 'Vaikasi Visakam', type: 'major', note: 'Birth star (Avathara) celebration of Lord Murugan.' },
  { date: '2027-06-09', name: 'Aani Sashti Viratham', type: 'sashti', note: 'Monthly Sashti (some panchangams observe Jun 10).' },
  { date: '2027-07-08', name: 'Aadi Sashti Viratham', type: 'sashti', note: 'Monthly Sashti (some panchangams observe Jul 9).' },
  { date: '2027-07-28', name: 'Aadi Krithigai', type: 'major', note: 'Special Krithigai day in Aadi month — kavadi & abhishekam.' },
  { date: '2027-08-07', name: 'Aavani Sashti Viratham', type: 'sashti', note: 'Monthly Sashti Viratham day.' },
  { date: '2027-09-05', name: 'Purattasi Sashti Viratham', type: 'sashti', note: 'Monthly Sashti (some panchangams observe Sep 6).' },
  { date: '2027-10-05', name: 'Aippasi Monthly Sashti', type: 'sashti', note: 'Shukla Sashti before annual Kanda Sashti festival.' },
  { date: '2027-10-30', name: 'Kanda Sashti Day 1 (Begins)', type: 'major', note: 'Start of the sacred 6-day Aippasi Kanda Sashti Viratham.' },
  { date: '2027-11-04', name: 'Soorasamharam (Kanda Sashti)', type: 'major', note: 'Victory of Lord Murugan over Surapadman — grand finale.' },
  { date: '2027-11-05', name: 'Thiru Kalyanam', type: 'major', note: 'Celestial wedding of Lord Murugan & Deivanai after Soorasamharam.' },
  { date: '2027-12-03', name: 'Subrahmanya Sashti', type: 'sashti', note: 'Sacred Karthigai / Margashirsha Shukla Sashti.' },
  { date: '2027-12-11', name: 'Karthigai Deepam', type: 'major', note: 'Festival of lights honoring Lord Shiva & Lord Murugan.' }
];

let sdFilter = 'all';

function daysUntil(isoDate) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = isoDate.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  return Math.round((target - today) / 86400000);
}

function formatPrettyDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
  });
}

function renderSpecialDays() {
  if (!state.reminders) state.reminders = {};
  // Dashboard upcoming list (next 4 upcoming dates)
  const mini = document.getElementById('dash-upcoming-days');
  if (mini) {
    const upcoming = SPECIAL_DAYS_2027.filter(ev => daysUntil(ev.date) >= 0).slice(0, 4);
    mini.innerHTML = upcoming.map(ev => {
      const diff = daysUntil(ev.date);
      const badge = diff === 0 ? 'TODAY!' : diff === 1 ? 'Tomorrow' : `in ${diff}d`;
      return `
        <div class="upcoming-mini-row">
          <div>
            <div style="font-weight:800; font-size:0.88rem; color:var(--crimson-800);">${ev.type === 'major' ? '🔱' : '🪔'} ${escapeHtml(ev.name)}</div>
            <div style="font-size:0.76rem; color:var(--teal-800); font-weight:600;">${formatPrettyDate(ev.date)}</div>
          </div>
          <span class="countdown-badge ${diff <= 7 ? 'soon' : ''}">${badge}</span>
        </div>`;
    }).join('');
  }

  const grid = document.getElementById('special-days-grid');
  if (!grid) return;
  const list = SPECIAL_DAYS_2027.filter(ev => sdFilter === 'all' || ev.type === sdFilter);
  grid.innerHTML = '';
  list.forEach(ev => {
    const diff = daysUntil(ev.date);
    const badge = diff < 0 ? 'Done' : diff === 0 ? 'TODAY!' : diff === 1 ? 'Tomorrow' : `in ${diff} days`;
    const isOn = !!state.reminders[ev.date];
    const card = document.createElement('div');
    card.className = `special-card ${ev.type === 'major' ? 'major' : ''}`;
    const imgMap = {
      'Thai Poosam': 'assets/vel-diya.jpg',
      'Panguni Uthiram': 'assets/murugan-kartikeya.jpg',
      'Vaikasi Visakam': 'assets/baby-murugan.jpg',
      'Aadi Krithigai': 'assets/murugan-gold.jpg',
      'Kanda Sashti Day 1 (Begins)': 'assets/murugan-panels.jpg',
      'Soorasamharam (Kanda Sashti)': 'assets/murugan-kartikeya.jpg',
      'Thiru Kalyanam': 'assets/murugan-collage.jpg',
      'Karthigai Deepam': 'assets/vel-diya.jpg'
    };
    const imgSrc = imgMap[ev.name] || (ev.type === 'sashti' ? 'assets/baby-murugan.jpg' : 'assets/vel-diya.jpg');
    card.innerHTML = `
      <div class="special-card-top">
        <span class="special-date">${formatPrettyDate(ev.date)}</span>
        <span class="countdown-badge ${diff >= 0 && diff <= 10 ? 'soon' : ''}">${badge}</span>
      </div>
      <div class="special-card-head">
        <img src="${imgSrc}" alt="${escapeHtml(ev.name)}" class="special-thumb" />
        <div>
          <h4 class="special-title">${escapeHtml(ev.name)}</h4>
          <div class="special-note">${escapeHtml(ev.note)}</div>
        </div>
      </div>
      <button class="remind-toggle ${isOn ? 'on' : ''}" type="button">${isOn ? '🔔 Reminder On' : '🔕 Set Reminder'}</button>
    `;
    card.querySelector('.remind-toggle').addEventListener('click', () => {
      state.reminders[ev.date] = !state.reminders[ev.date];
      saveState();
      renderSpecialDays();
      if (state.reminders[ev.date]) showToast(`Reminder set: ${ev.name}! 🔔`);
    });
    grid.appendChild(card);
  });
}

document.getElementById('sd-filters')?.addEventListener('click', e => {
  const chip = e.target.closest('.filter-chip');
  if (!chip) return;
  sdFilter = chip.dataset.filter;
  document.querySelectorAll('#sd-filters .filter-chip').forEach(c => c.classList.toggle('active', c === chip));
  renderSpecialDays();
});

/* ==================== BROWSER NOTIFICATIONS ==================== */
function updateNotifStatusUI() {
  const txt = document.getElementById('notif-status-text');
  const topBtn = document.getElementById('enable-notif-btn');
  if (!('Notification' in window)) {
    if (txt) txt.textContent = 'Notifications are not supported in this browser.';
    return;
  }
  if (Notification.permission === 'granted') {
    if (txt) txt.textContent = '✅ Notifications enabled! You will be alerted for today & tomorrow’s Lord Murugan special days.';
    if (topBtn) { topBtn.classList.add('active'); topBtn.textContent = '🔔 Alerts On'; }
  } else if (Notification.permission === 'denied') {
    if (txt) txt.textContent = 'Notifications are blocked in browser settings — allow them to receive Sashti alerts.';
  }
}

async function requestMuruganNotifications() {
  if (!('Notification' in window)) {
    showToast('Browser notifications not supported here');
    return;
  }
  const res = await Notification.requestPermission();
  updateNotifStatusUI();
  if (res === 'granted') {
    sendLocalNotification('Vetri Vel Alerts Active! 🦚', 'You will get reminders for 2027 Sashti & Murugan festivals.');
    showToast('Alerts Enabled! 🔔');
  } else {
    showToast('Notification permission not granted');
  }
}

function sendLocalNotification(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    showToast('Please enable notifications first!');
    return;
  }
  try {
    new Notification(title, { body, icon: 'assets/icon-192.png', badge: 'assets/icon-192.png' });
  } catch {
    navigator.serviceWorker?.ready.then(reg =>
      reg.showNotification(title, { body, icon: 'assets/icon-192.png' })
    );
  }
}

function checkSpecialDayAlert() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const hit = SPECIAL_DAYS_2027.find(ev => state.reminders?.[ev.date] && (daysUntil(ev.date) === 0 || daysUntil(ev.date) === 1));
  if (hit) {
    const when = daysUntil(hit.date) === 0 ? 'TODAY' : 'Tomorrow';
    sendLocalNotification(`${when}: ${hit.name} 🔱`, hit.note);
  }
}

document.getElementById('enable-notif-btn')?.addEventListener('click', requestMuruganNotifications);
document.getElementById('sd-enable-notif-btn')?.addEventListener('click', requestMuruganNotifications);
document.getElementById('sd-test-notif-btn')?.addEventListener('click', () => {
  sendLocalNotification('Vetri Vel! Test Alert 🦚', 'Om Saravana Bhava — your 2027 Sashti reminders are working!');
  showToast('Test Alert Sent! 🔔');
});

/* ==================== DASHBOARD PRIORITIES & CLEAR VISION ==================== */
[1, 2, 3].forEach((n, idx) => {
  const el = document.getElementById(`prio-${n}`);
  if (!el) return;
  if (!Array.isArray(state.priorities)) state.priorities = ['', '', ''];
  el.value = state.priorities[idx] || '';
  el.addEventListener('input', () => { state.priorities[idx] = el.value; saveState(); });
});

document.getElementById('clear-photos-btn')?.addEventListener('click', () => {
  state.visionPhotos = [];
  renderVisionBoard(); saveState();
  showToast('Vision board cleared — upload fresh photos!');
});

/* ==================== PWA INSTALL / ADD TO HOME SCREEN ==================== */
let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const btn = document.getElementById('install-app-btn');
  if (btn) btn.classList.add('active');
});

document.getElementById('install-app-btn')?.addEventListener('click', async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (outcome === 'accepted') showToast('Added to Home Screen! 📲✨');
  } else {
    showToast('In Chrome menu (⋮) tap "Add to Home screen" 📲');
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Enhance init calls
renderSpecialDays();
updateNotifStatusUI();
setTimeout(checkSpecialDayAlert, 2500);


/* ==================== LEFT SIDEBAR DRAWER (MOBILE) ==================== */
const sidebarEl = document.getElementById('sidebar');
const backdropEl = document.getElementById('sidebar-backdrop');
function closeSidebar() {
  sidebarEl?.classList.remove('open');
  backdropEl?.classList.remove('show');
}
document.getElementById('sidebar-fab')?.addEventListener('click', () => {
  sidebarEl?.classList.add('open');
  backdropEl?.classList.add('show');
});
document.getElementById('sidebar-close')?.addEventListener('click', closeSidebar);
backdropEl?.addEventListener('click', closeSidebar);
document.getElementById('nav-tabs')?.addEventListener('click', e => {
  if (e.target.closest('.nav-tab') && window.innerWidth <= 920) closeSidebar();
});

document.getElementById('hm-prev-btn')?.addEventListener('click', () => {
  hmDate.setMonth(hmDate.getMonth() - 1);
  renderHeatmap();
});
document.getElementById('hm-next-btn')?.addEventListener('click', () => {
  hmDate.setMonth(hmDate.getMonth() + 1);
  renderHeatmap();
});


/* ==================== FULL 12-MONTH 2027 CALENDAR ==================== */
function renderYearCalendar2027() {
  const grid = document.getElementById('year-calendar-grid');
  if (!grid) return;
  const eventMap = {};
  SPECIAL_DAYS_2027.forEach(ev => { eventMap[ev.date] = ev; });

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const dayHeads = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  grid.innerHTML = '';

  for (let m = 0; m < 12; m++) {
    const card = document.createElement('div');
    card.className = 'mini-month-card';
    const firstDay = new Date(2027, m, 1).getDay();
    const totalDays = new Date(2027, m + 1, 0).getDate();

    let cells = dayHeads.map(h => `<div class="mini-cal-head">${h}</div>`).join('');
    for (let e = 0; e < firstDay; e++) cells += `<div class="mini-cal-day empty"></div>`;

    const monthEvents = [];
    for (let d = 1; d <= totalDays; d++) {
      const iso = `2027-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const ev = eventMap[iso];
      let cls = 'mini-cal-day';
      if (ev) {
        cls += ev.type === 'major' ? ' major-day' : ' sashti-day';
        monthEvents.push({ d, ev });
      }
      cells += `<div class="${cls}" data-iso="${iso}" title="${ev ? escapeHtml(ev.name) : iso}">${d}</div>`;
    }

    const evListHtml = monthEvents.length
      ? `<div class="mini-month-events">${monthEvents.map(({ d, ev }) => `<div>${ev.type === 'major' ? '🔱' : '🪔'} <strong>${d}</strong> — ${escapeHtml(ev.name)}</div>`).join('')}</div>`
      : '';

    card.innerHTML = `
      <h3 class="mini-month-title">${monthNames[m]} 2027</h3>
      <div class="mini-cal-grid">${cells}</div>
      ${evListHtml}
    `;

    card.querySelectorAll('.mini-cal-day:not(.empty)').forEach(cell => {
      cell.addEventListener('click', () => {
        const iso = cell.dataset.iso;
        const ev = eventMap[iso];
        const banner = document.getElementById('cal-selected-banner');
        if (ev) {
          banner.innerHTML = `${ev.type === 'major' ? '🔱' : '🪔'} <strong>${formatPrettyDate(iso)} — ${escapeHtml(ev.name)}:</strong> ${escapeHtml(ev.note)}`;
          showToast(`${ev.name} selected! ✨`);
        } else {
          banner.innerHTML = `📅 <strong>${formatPrettyDate(iso)}</strong> — A calm, blessed day to build your habits!`;
        }
      });
    });

    grid.appendChild(card);
  }
}

renderYearCalendar2027();

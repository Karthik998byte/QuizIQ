/* =====================================================
   QuizIQ – app.js  (Flask backend edition)
   Auth, Dashboard, Quiz, Results – all via /api/*
   ===================================================== */
'use strict';

// ── Category metadata (mirrors backend) ───────────────
const CATEGORY_META = {
  programming: { label: 'Programming',      emoji: '💻' },
  aptitude:    { label: 'Aptitude',          emoji: '🧮' },
  gk:          { label: 'General Knowledge', emoji: '🌍' },
  science:     { label: 'Science',           emoji: '🔬' },
  history:     { label: 'History',           emoji: '🏛️' },
  sports:      { label: 'Sports',            emoji: '🏆' },
};

const TIMER_SECONDS = 15;

// ── App state ──────────────────────────────────────────
let appState = {
  currentUser: null,   // { username, email }
  quiz: {
    category:  null,
    questions: [],
    current:   0,
    score:     0,
    selected:  null,
    answered:  false,
    timer:     null,
    timerLeft: TIMER_SECONDS,
  },
};

// ── API helper ─────────────────────────────────────────
async function api(path, method = 'GET', body = null) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
  };
  if (body) opts.body = JSON.stringify(body);
  const res  = await fetch(path, opts);
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

// ══════════════════════════════════════════════════════
// PAGE NAVIGATION
// ══════════════════════════════════════════════════════
const PAGES = ['auth', 'dashboard', 'categories', 'quiz', 'result', 'history', 'performance'];

// Panel routes that live inside the dashboard — redirect there automatically
const DASHBOARD_PANELS = { categories: 'categories', history: 'history', performance: 'performance' };

function navigateTo(page) {
  // Redirect panel-level routes into the dashboard panel system
  if (DASHBOARD_PANELS[page]) {
    _showPage('dashboard');
    showPanel(DASHBOARD_PANELS[page]);
    return;
  }
  _showPage(page);
  if (page === 'dashboard') {
    showPanel('home');
  }
}

function _showPage(page) {
  PAGES.forEach(id => {
    const el = document.getElementById(`page-${id}`);
    if (el) {
      el.classList.remove('active');
      el.style.display = 'none';
    }
  });
  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.style.display = 'flex';
    target.offsetHeight; // force reflow for animation
    target.classList.add('active');
  }

  // Close mobile sidebar
  const sidebar  = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar)  sidebar.classList.remove('mobile-open');
  if (backdrop) backdrop.classList.remove('visible');
}

// ══════════════════════════════════════════════════════
// AUTH – CARD TOGGLE
// ══════════════════════════════════════════════════════
function showCard(type) {
  document.getElementById('login-card').classList.toggle('active',  type === 'login');
  document.getElementById('signup-card').classList.toggle('active', type === 'signup');
  clearFormMessages();
}

function clearFormMessages() {
  ['login-username-err','login-password-err','login-msg',
   'signup-username-err','signup-email-err','signup-password-err','signup-confirm-err','signup-msg']
    .forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.textContent = ''; el.className = el.tagName === 'SPAN' ? 'field-error' : 'form-msg'; }
    });
  ['login-username','login-password','signup-username','signup-email','signup-password','signup-confirm']
    .forEach(id => { const el = document.getElementById(id); if (el) el.classList.remove('error'); });
}

function togglePw(inputId, btn) {
  const input = document.getElementById(inputId);
  const isText = input.type === 'text';
  input.type = isText ? 'password' : 'text';
  btn.querySelector('svg').style.opacity = isText ? '1' : '0.5';
}

function showFieldErr(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errId);
  if (input) input.classList.add('error');
  if (errEl) errEl.textContent = msg;
}
function clearField(inputId, errId) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errId);
  if (input) input.classList.remove('error');
  if (errEl) errEl.textContent = '';
}
function showFormMsg(msgId, msg, type) {
  const el = document.getElementById(msgId);
  if (!el) return;
  el.textContent = msg;
  el.className = `form-msg show ${type}`;
}
function setLoading(btnId, loaderId, loading) {
  const btn    = document.getElementById(btnId);
  const loader = document.getElementById(loaderId);
  if (!btn) return;
  const span = btn.querySelector('span');
  if (loading) {
    if (span)   span.style.display = 'none';
    if (loader) loader.classList.remove('hidden');
    btn.disabled = true;
  } else {
    if (span)   span.style.display = '';
    if (loader) loader.classList.add('hidden');
    btn.disabled = false;
  }
}

// ══════════════════════════════════════════════════════
// AUTH – SIGNUP  →  POST /api/signup
// ══════════════════════════════════════════════════════
document.getElementById('signup-form').addEventListener('submit', async function (e) {
  e.preventDefault();
  clearFormMessages();

  const username = document.getElementById('signup-username').value.trim();
  const email    = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  const confirm  = document.getElementById('signup-confirm').value;
  let valid = true;

  if (!username || username.length < 3) {
    showFieldErr('signup-username','signup-username-err','Username must be at least 3 characters');
    valid = false;
  } else clearField('signup-username','signup-username-err');

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRe.test(email)) {
    showFieldErr('signup-email','signup-email-err','Please enter a valid email address');
    valid = false;
  } else clearField('signup-email','signup-email-err');

  if (!password || password.length < 6) {
    showFieldErr('signup-password','signup-password-err','Password must be at least 6 characters');
    valid = false;
  } else clearField('signup-password','signup-password-err');

  if (password !== confirm) {
    showFieldErr('signup-confirm','signup-confirm-err','Passwords do not match');
    valid = false;
  } else clearField('signup-confirm','signup-confirm-err');

  if (!valid) return;

  setLoading('signup-btn','signup-loader', true);
  const { ok, data } = await api('/api/signup','POST',{ username, email, password });
  setLoading('signup-btn','signup-loader', false);

  if (!ok) {
    showFormMsg('signup-msg', data.error || 'Signup failed. Try again.', 'error');
    return;
  }

  showFormMsg('signup-msg','🎉 Account created! Redirecting to login…','success');
  setTimeout(() => {
    ['signup-username','signup-email','signup-password','signup-confirm']
      .forEach(id => { document.getElementById(id).value = ''; });
    showCard('login');
  }, 1400);
});

// ══════════════════════════════════════════════════════
// AUTH – LOGIN  →  POST /api/login
// ══════════════════════════════════════════════════════
document.getElementById('login-form').addEventListener('submit', async function (e) {
  e.preventDefault();
  clearFormMessages();

  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  let valid = true;

  if (!username) { showFieldErr('login-username','login-username-err','Please enter your username'); valid = false; }
  else clearField('login-username','login-username-err');

  if (!password) { showFieldErr('login-password','login-password-err','Please enter your password'); valid = false; }
  else clearField('login-password','login-password-err');

  if (!valid) return;

  setLoading('login-btn','login-loader', true);
  const { ok, data } = await api('/api/login','POST',{ username, password });
  setLoading('login-btn','login-loader', false);

  if (!ok) {
    showFormMsg('login-msg', data.error || 'Login failed. Try again.', 'error');
    return;
  }

  appState.currentUser = { username: data.username, email: data.email };
  navigateTo('dashboard');
});

// ══════════════════════════════════════════════════════
// LOGOUT  →  POST /api/logout
// ══════════════════════════════════════════════════════
async function logout() {
  await api('/api/logout','POST');
  appState.currentUser = null;
  stopTimer();
  document.getElementById('login-username').value = '';
  document.getElementById('login-password').value = '';
  showCard('login');
  navigateTo('auth');
}

// ══════════════════════════════════════════════════════
// TOAST NOTIFICATION
// ══════════════════════════════════════════════════════
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 280);
  }, 2000);
}

// ══════════════════════════════════════════════════════
// PROFILE DROPDOWN
// ══════════════════════════════════════════════════════
function toggleProfileDropdown() {
  const dropdown = document.getElementById('profile-dropdown');
  if (!dropdown) return;
  dropdown.classList.toggle('hidden');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  const btn      = document.getElementById('topbar-user-btn');
  const dropdown = document.getElementById('profile-dropdown');
  if (!dropdown || !btn) return;
  if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
    dropdown.classList.add('hidden');
  }
});

// ══════════════════════════════════════════════════════
// SIDEBAR TOGGLE
// ══════════════════════════════════════════════════════
function toggleSidebar() {
  const sidebar  = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (!sidebar) return;
  if (window.innerWidth <= 768) {
    const isOpen = sidebar.classList.toggle('mobile-open');
    if (backdrop) backdrop.classList.toggle('visible', isOpen);
  } else {
    sidebar.classList.toggle('collapsed');
  }
}

// ══════════════════════════════════════════════════════
// DASHBOARD  →  GET /api/stats + /api/history
// ══════════════════════════════════════════════════════
let perfChartInstance = null;

async function initDashboard() {
  if (!appState.currentUser) { navigateTo('auth'); return; }

  const { username } = appState.currentUser;

  // Update topbar
  const navUsername = document.getElementById('nav-username');
  if (navUsername) navUsername.textContent = `@${username}`;

  // Update avatar initial
  const avatar = document.getElementById('topbar-avatar');
  if (avatar) avatar.textContent = username.charAt(0).toUpperCase();

  // Update profile dropdown
  const dropdownAvatar   = document.getElementById('dropdown-avatar');
  const dropdownUsername = document.getElementById('dropdown-username');
  const dropdownEmail    = document.getElementById('dropdown-email');
  if (dropdownAvatar)   dropdownAvatar.textContent   = username.charAt(0).toUpperCase();
  if (dropdownUsername) dropdownUsername.textContent = username;
  if (dropdownEmail)    dropdownEmail.textContent    = appState.currentUser.email || '';

  // Update greeting
  const hour = new Date().getHours();
  const greetWord = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const greetEl = document.getElementById('hero-greeting');
  const inlineEl = document.getElementById('hero-username-inline');
  if (greetEl) greetEl.innerHTML = `${greetWord}, <span id="hero-username-inline">${username}</span>! 👋`;

  // Fetch stats
  const { ok, data } = await api('/api/stats');
  if (ok) {
    const statPlayed = document.getElementById('stat-played');
    const statBest   = document.getElementById('stat-best');
    const statAvg    = document.getElementById('stat-avg');
    if (statPlayed) statPlayed.textContent = data.played ?? 0;
    if (statBest)   statBest.textContent   = data.best   ?? '--';
    if (statAvg)    statAvg.textContent    = data.avg    ?? '--';

    // Hero ring
    const heroScore = document.getElementById('hero-score');
    const heroRing  = document.getElementById('hero-ring');
    if (data.last_score_num !== null && data.last_total_num) {
      if (heroScore) heroScore.textContent = `${data.last_score_num}/${data.last_total_num}`;
      const pct = data.last_score_num / data.last_total_num;
      if (heroRing) heroRing.style.strokeDashoffset = 314 * (1 - pct);
    } else {
      if (heroScore) heroScore.textContent = '--';
      if (heroRing)  heroRing.style.strokeDashoffset = 314;
    }
  }

  // Fetch history for recent activity + chart
  const { ok: hOk, data: hData } = await api('/api/history');
  if (hOk && hData.history) {
    renderRecentActivity(hData.history);
    renderPerfChart(hData.history);
  } else {
    const actList = document.getElementById('recent-activity-list');
    if (actList) actList.innerHTML = '<div class="activity-empty">No activity yet. Take a quiz!</div>';
  }
}

// ── Recent Activity (last 3) ──────────────────────────
function renderRecentActivity(history) {
  const list = document.getElementById('recent-activity-list');
  if (!list) return;

  if (!history.length) {
    list.innerHTML = '<div class="activity-empty">No activity yet. Take a quiz!</div>';
    return;
  }

  const recent = history.slice(0, 3);
  list.innerHTML = recent.map(h => {
    const pct = h.score / h.total;
    const cls = pct >= 0.8 ? 'good' : pct >= 0.5 ? 'avg' : 'poor';
    const meta = h.meta || { label: h.category, emoji: '📝' };
    const relTime = getRelativeTime(h.played_at);
    return `
      <div class="activity-item">
        <div class="activity-left">
          <div class="activity-icon">${meta.emoji}</div>
          <div>
            <div class="activity-name">${meta.label}</div>
            <div class="activity-date">Completed ${relTime}</div>
          </div>
        </div>
        <span class="activity-score ${cls}">${h.score}/${h.total}</span>
      </div>`;
  }).join('');
}

// ── Relative time helper ──────────────────────────────
function getRelativeTime(dateStr) {
  const now  = new Date();
  const then = new Date(dateStr);
  const diffMs = now - then;
  const diffMins  = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays  = Math.floor(diffMs / 86400000);
  if (diffMins < 1)   return 'just now';
  if (diffMins < 60)  return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
}

// ── Performance Chart (last 7 attempts) ──────────────
function renderPerfChart(history) {
  const canvas = document.getElementById('perf-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  // Destroy previous instance
  if (perfChartInstance) { perfChartInstance.destroy(); perfChartInstance = null; }

  const last7 = history.slice(0, 7).reverse();
  const labels = last7.map(h => {
    const d = new Date(h.played_at);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  });
  const scores = last7.map(h => h.score);

  perfChartInstance = new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Score',
        data: scores,
        borderColor: '#7C3AED',
        backgroundColor: 'rgba(124,58,237,0.12)',
        borderWidth: 2.5,
        pointBackgroundColor: '#7C3AED',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        fill: true,
        tension: 0.4,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1A1A28',
          borderColor: 'rgba(124,58,237,0.4)',
          borderWidth: 1,
          titleColor: '#F1F5F9',
          bodyColor: '#94A3B8',
          padding: 10,
          callbacks: {
            label: ctx => ` Score: ${ctx.parsed.y}/10`
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: '#94A3B8', font: { size: 11 } },
          border: { color: 'rgba(255,255,255,0.08)' }
        },
        y: {
          min: 0,
          max: 10,
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: '#94A3B8', font: { size: 11 }, stepSize: 2 },
          border: { color: 'rgba(255,255,255,0.08)' }
        }
      }
    }
  });
}

// ══════════════════════════════════════════════════════
// HISTORY  →  GET /api/history
// ══════════════════════════════════════════════════════
// PANEL SWITCHING (inside dashboard)
// ══════════════════════════════════════════════════════
function showPanel(panel) {
  // Make sure the dashboard page is active
  _showPage('dashboard');

  // Switch panel inside dashboard
  document.querySelectorAll('.dash-panel-view').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`panel-${panel}`);
  if (target) target.classList.add('active');

  // Scroll to top
  const main = document.querySelector('.dashboard-main');
  if (main) main.scrollTop = 0;

  // Update sidebar active state
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  const links = document.querySelectorAll('.sidebar-link');
  if (panel === 'home'        && links[0]) links[0].classList.add('active');
  if (panel === 'categories'  && links[1]) links[1].classList.add('active');
  if (panel === 'history'     && links[2]) links[2].classList.add('active');
  if (panel === 'performance' && links[3]) links[3].classList.add('active');

  // Load data for panel
  if (panel === 'home')        initDashboard();
  if (panel === 'history')     renderHistory();
  if (panel === 'performance') renderPerformancePage();
  if (panel === 'categories')  {
    selectedCategory = null;
    document.querySelectorAll('#categories-grid .category-card').forEach(c => c.classList.remove('selected'));
    const bar = document.getElementById('cat-start-bar');
    if (bar) bar.classList.add('hidden');
    setTimeout(initReveal, 80);
  }

  // Close mobile sidebar
  const sidebar  = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar)  sidebar.classList.remove('mobile-open');
  if (backdrop) backdrop.classList.remove('visible');
}


// ══════════════════════════════════════════════════════
let perfFullChartInstance = null;

async function renderPerformancePage() {
  if (!appState.currentUser) { navigateTo('auth'); return; }

  const { ok: sOk, data: sData } = await api('/api/stats');
  if (sOk) {
    const el = id => document.getElementById(id);
    if (el('perf-played')) el('perf-played').textContent = sData.played ?? 0;
    if (el('perf-best'))   el('perf-best').textContent   = sData.best   ?? '--';
    if (el('perf-avg'))    el('perf-avg').textContent    = sData.avg    ?? '--';
    if (el('perf-last'))   el('perf-last').textContent   = sData.last   ?? '--';
  }

  const { ok: hOk, data: hData } = await api('/api/history');
  if (!hOk || !hData.history) return;
  const history = hData.history;

  // Full chart
  const canvas = document.getElementById('perf-full-chart');
  if (canvas && typeof Chart !== 'undefined') {
    if (perfFullChartInstance) { perfFullChartInstance.destroy(); perfFullChartInstance = null; }
    const reversed = [...history].reverse();
    const labels = reversed.map((h, i) => {
      const meta = h.meta || { label: h.category };
      return meta.label.split(' ')[0] + ' #' + (i + 1);
    });
    const scores = reversed.map(h => h.score);
    perfFullChartInstance = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Score', data: scores,
          borderColor: '#7C3AED', backgroundColor: 'rgba(124,58,237,0.1)',
          borderWidth: 2.5, pointBackgroundColor: '#7C3AED',
          pointBorderColor: '#fff', pointBorderWidth: 2,
          pointRadius: 5, pointHoverRadius: 7,
          fill: true, tension: 0.4,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1A1A28', borderColor: 'rgba(124,58,237,0.4)',
            borderWidth: 1, titleColor: '#F1F5F9', bodyColor: '#94A3B8', padding: 10,
            callbacks: { label: ctx => ` Score: ${ctx.parsed.y}/10` }
          }
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94A3B8', font: { size: 11 }, maxRotation: 45 }, border: { color: 'rgba(255,255,255,0.08)' } },
          y: { min: 0, max: 10, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94A3B8', font: { size: 11 }, stepSize: 2 }, border: { color: 'rgba(255,255,255,0.08)' } }
        }
      }
    });
  }

  // Category breakdown
  const breakdownEl = document.getElementById('perf-breakdown-list');
  if (!breakdownEl) return;
  if (!history.length) {
    breakdownEl.innerHTML = '<div class="activity-empty">No quiz attempts yet. Take a quiz!</div>';
    return;
  }
  const catMap = {};
  history.forEach(h => {
    if (!catMap[h.category]) catMap[h.category] = { sum: 0, count: 0, meta: h.meta };
    catMap[h.category].sum   += h.score;
    catMap[h.category].count += 1;
  });
  const catColors = {
    programming: 'linear-gradient(90deg,#7C3AED,#A78BFA)',
    aptitude:    'linear-gradient(90deg,#F59E0B,#F97316)',
    gk:          'linear-gradient(90deg,#10B981,#06B6D4)',
    science:     'linear-gradient(90deg,#3B82F6,#06B6D4)',
    history:     'linear-gradient(90deg,#EC4899,#F97316)',
    sports:      'linear-gradient(90deg,#EF4444,#F97316)',
  };
  breakdownEl.innerHTML = Object.entries(catMap).map(([cat, d]) => {
    const avg = (d.sum / d.count).toFixed(1);
    const pct = Math.round((d.sum / (d.count * 10)) * 100);
    const meta = d.meta || { label: cat, emoji: '📝' };
    const color = catColors[cat] || 'linear-gradient(90deg,#7C3AED,#A78BFA)';
    return `
      <div class="perf-breakdown-item">
        <div class="perf-breakdown-label">${meta.emoji} ${meta.label}</div>
        <div class="perf-breakdown-bar-wrap">
          <div class="perf-breakdown-bar" style="width:${pct}%;background:${color}"></div>
        </div>
        <span class="perf-breakdown-score">${avg}/10</span>
        <span class="perf-breakdown-count">${d.count} quiz${d.count !== 1 ? 'zes' : ''}</span>
      </div>`;
  }).join('');
}

// ══════════════════════════════════════════════════════
async function renderHistory() {
  const list = document.getElementById('history-list');
  if (!appState.currentUser || !list) return;

  list.innerHTML = '<div class="history-empty"><div class="empty-icon">⏳</div><p>Loading…</p></div>';

  const { ok, data } = await api('/api/history');
  if (!ok || !data.history) {
    list.innerHTML = '<div class="history-empty"><div class="empty-icon">⚠️</div><p>Could not load history.</p></div>';
    return;
  }

  if (!data.history.length) {
    list.innerHTML = '<div class="history-empty"><div class="empty-icon">📭</div><p>No quiz history yet. Take a quiz first!</p></div>';
    return;
  }

  list.innerHTML = data.history.map((h, i) => {
    const pct = h.score / h.total;
    const cls = pct >= 0.8 ? 'good' : pct >= 0.5 ? 'avg' : 'poor';
    const meta = h.meta || { label: h.category, emoji: '📝' };
    const date = new Date(h.played_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    return `
      <div class="history-item" id="hist-item-${i}">
        <div class="hist-left">
          <span class="hist-emoji">${meta.emoji}</span>
          <div>
            <div class="hist-category">${meta.label}</div>
            <div class="hist-date">${date}</div>
          </div>
        </div>
        <div class="hist-score ${cls}">${h.score}/${h.total}</div>
      </div>`;
  }).join('');
}

// ══════════════════════════════════════════════════════
// QUIZ – START  →  GET /api/questions/:category
// ══════════════════════════════════════════════════════

// Track selected category
let selectedCategory = null;

function selectCategory(category, cardEl) {
  selectedCategory = category;

  // Highlight selected card, deselect others
  document.querySelectorAll('#categories-grid .category-card').forEach(c => {
    c.classList.remove('selected');
  });
  cardEl.classList.add('selected');

  // Update and show the start bar
  const meta    = CATEGORY_META[category];
  const bar     = document.getElementById('cat-start-bar');
  const emoji   = document.getElementById('cat-start-emoji');
  const name    = document.getElementById('cat-start-name');
  if (emoji) emoji.textContent = meta.emoji;
  if (name)  name.textContent  = meta.label;
  if (bar)   bar.classList.remove('hidden');
}

function beginSelectedQuiz() {
  if (!selectedCategory) return;
  startQuiz(selectedCategory);
}

async function startQuiz(category) {
  const { ok, data } = await api(`/api/questions/${category}`);
  if (!ok) { alert('Could not load questions. Please try again.'); return; }

  appState.quiz = {
    category,
    questions: shuffle([...data.questions]),
    current:   0,
    score:     0,
    selected:  null,
    answered:  false,
    timer:     null,
    timerLeft: TIMER_SECONDS,
  };

  document.getElementById('quiz-category-label').textContent = CATEGORY_META[category].label;
  navigateTo('quiz');
  renderQuestion();
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ══════════════════════════════════════════════════════
// QUIZ – VALIDATE QUESTION
// ══════════════════════════════════════════════════════
function isValidQuestion(q) {
  if (!q || typeof q !== 'object') return false;
  if (!q.q || typeof q.q !== 'string' || !q.q.trim()) return false;
  if (!Array.isArray(q.opts) || q.opts.length < 4) return false;
  if (typeof q.ans !== 'number' || q.ans < 0 || q.ans > 3) return false;
  return true;
}

function normalizeQuestion(q) {
  // Ensure opts is always a 4-element array with fallback text
  const opts = Array.isArray(q.opts) ? [...q.opts] : [];
  while (opts.length < 4) opts.push('Option not available');
  return {
    q:    (q.q || 'Question not available').trim(),
    opts: opts.map((o, i) => (o && String(o).trim()) ? String(o).trim() : `Option ${['A','B','C','D'][i]} not available`),
    ans:  (typeof q.ans === 'number' && q.ans >= 0 && q.ans <= 3) ? q.ans : 0,
  };
}

// ══════════════════════════════════════════════════════
// QUIZ – RENDER QUESTION
// ══════════════════════════════════════════════════════
function renderQuestion() {
  const { questions, current, score } = appState.quiz;
  const total   = questions.length;
  const nextBtn = document.getElementById('quiz-next-btn');

  // Skip invalid questions automatically
  const rawQ = questions[current];
  if (!rawQ) {
    console.warn(`Question at index ${current} is missing. Skipping.`);
    if (current + 1 < total) {
      appState.quiz.current++;
      renderQuestion();
    } else {
      showResult();
    }
    return;
  }

  const q = normalizeQuestion(rawQ);

  const pct = (current / total) * 100;
  document.getElementById('quiz-progress-fill').style.width = pct + '%';
  document.getElementById('quiz-question-num').textContent  = `Question ${current + 1} of ${total}`;
  document.getElementById('quiz-score-live').textContent    = `Score: ${score}`;
  nextBtn.textContent = current === total - 1 ? 'Finish Quiz 🎉' : 'Next Question →';
  nextBtn.disabled    = true;

  document.getElementById('quiz-question-text').textContent = q.q;

  const labels       = ['A', 'B', 'C', 'D'];
  const optContainer = document.getElementById('quiz-options');

  // Always render exactly 4 option buttons
  optContainer.innerHTML = labels.map((label, i) => {
    const optText = q.opts[i] || `Option ${label} not available`;
    return `
      <button class="option-btn" id="opt-${i}" onclick="selectOption(${i})" aria-label="Option ${label}">
        <span class="option-label">${label}</span>
        <span class="option-text">${optText}</span>
      </button>`;
  }).join('');

  appState.quiz.selected = null;
  appState.quiz.answered = false;

  const card = document.getElementById('quiz-card');
  card.style.opacity   = '0';
  card.style.transform = 'translateX(20px)';
  requestAnimationFrame(() => {
    card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    card.style.opacity    = '1';
    card.style.transform  = 'translateX(0)';
  });

  startTimer();
}

// ══════════════════════════════════════════════════════
// QUIZ – SELECT OPTION
// ══════════════════════════════════════════════════════
function selectOption(index) {
  if (appState.quiz.answered) return;
  appState.quiz.selected = index;
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === index);
  });
  document.getElementById('quiz-next-btn').disabled = false;
}

// ══════════════════════════════════════════════════════
// QUIZ – NEXT QUESTION
// ══════════════════════════════════════════════════════
function nextQuestion() {
  if (appState.quiz.answered) return;
  const { questions, current, selected } = appState.quiz;
  const q = questions[current];
  if (selected === null) return;

  appState.quiz.answered = true;
  stopTimer();

  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.ans) btn.classList.add('correct');
    else if (i === selected && i !== q.ans) btn.classList.add('wrong');
  });

  if (selected === q.ans) appState.quiz.score++;
  document.getElementById('quiz-score-live').textContent = `Score: ${appState.quiz.score}`;
  document.getElementById('quiz-next-btn').disabled = true;

  setTimeout(() => {
    const nextIdx = current + 1;
    if (nextIdx >= questions.length) {
      showResult();
    } else {
      appState.quiz.current  = nextIdx;
      appState.quiz.answered = false;
      renderQuestion();
    }
  }, 1100);
}

// ══════════════════════════════════════════════════════
// QUIZ – TIMER
// ══════════════════════════════════════════════════════
function startTimer() {
  stopTimer();
  appState.quiz.timerLeft = TIMER_SECONDS;
  updateTimerUI(TIMER_SECONDS);
  appState.quiz.timer = setInterval(() => {
    appState.quiz.timerLeft--;
    updateTimerUI(appState.quiz.timerLeft);
    if (appState.quiz.timerLeft <= 0) { stopTimer(); autoAdvance(); }
  }, 1000);
}

function stopTimer() {
  if (appState.quiz.timer) { clearInterval(appState.quiz.timer); appState.quiz.timer = null; }
}

function updateTimerUI(secs) {
  const display = document.getElementById('timer-display');
  const ring    = document.getElementById('timer-ring');
  const badge   = document.getElementById('timer-badge');
  if (!display || !ring || !badge) return;
  display.textContent = secs;
  const circumference = 94.25;
  ring.style.strokeDashoffset = circumference * (1 - secs / TIMER_SECONDS);
  badge.className = 'timer-badge';
  if (secs <= 5)      badge.classList.add('danger');
  else if (secs <= 8) badge.classList.add('warning');
}

function autoAdvance() {
  if (appState.quiz.answered) return;
  const { questions, current } = appState.quiz;
  const q = questions[current];
  appState.quiz.answered = true;
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.ans) btn.classList.add('correct');
  });
  document.getElementById('quiz-next-btn').disabled = true;
  setTimeout(() => {
    const nextIdx = current + 1;
    if (nextIdx >= questions.length) showResult();
    else { appState.quiz.current = nextIdx; appState.quiz.answered = false; renderQuestion(); }
  }, 1100);
}

// ══════════════════════════════════════════════════════
// QUIZ – QUIT
// ══════════════════════════════════════════════════════
function confirmQuit() { stopTimer(); showPanel('categories'); }
function closeModal()   { document.getElementById('quit-modal').classList.add('hidden'); }
function quitQuiz()     { stopTimer(); closeModal(); showPanel('categories'); }

// ══════════════════════════════════════════════════════
// RESULT  →  POST /api/result
// ══════════════════════════════════════════════════════
async function showResult() {
  stopTimer();
  const { category, score, questions } = appState.quiz;
  const total = questions.length;
  const pct   = score / total;
  const meta  = CATEGORY_META[category];

  let perf, icon, msg, perfClass;
  if (pct >= 0.9) {
    perf = 'Excellent!'; icon = '🏆'; perfClass = 'excellent';
    msg  = `Outstanding! You nailed ${score}/${total}. You're a ${meta.label} expert!`;
  } else if (pct >= 0.7) {
    perf = 'Good Job!'; icon = '😊'; perfClass = 'good';
    msg  = `Great work! You scored ${score}/${total}. A little more practice and you'll top it!`;
  } else if (pct >= 0.5) {
    perf = 'Average'; icon = '🙂'; perfClass = 'average';
    msg  = `Not bad! You got ${score}/${total}. Review the topics and try again.`;
  } else {
    perf = 'Keep Trying'; icon = '💪'; perfClass = 'poor';
    msg  = `You scored ${score}/${total}. Don't give up — practice makes perfect!`;
  }

  document.getElementById('result-emoji').textContent       = icon;
  document.getElementById('result-title').textContent       = 'Quiz Complete!';
  document.getElementById('result-category').textContent    = `${meta.emoji} ${meta.label}`;
  document.getElementById('result-score-num').textContent   = score;
  document.getElementById('result-score-total').textContent = `/${total}`;
  document.getElementById('result-perf-text').textContent   = perf;
  document.getElementById('result-perf-icon').textContent   = icon;
  document.getElementById('result-message').textContent     = msg;
  document.getElementById('result-perf-badge').className    = `result-perf-badge ${perfClass}`;

  navigateTo('result');

  setTimeout(() => {
    document.getElementById('result-ring').style.strokeDashoffset = 326.7 * (1 - pct);
  }, 300);

  if (pct >= 0.7) launchConfetti();

  // Save to backend
  await api('/api/result','POST',{ category, score, total });
}

// ══════════════════════════════════════════════════════
// CONFETTI
// ══════════════════════════════════════════════════════
function launchConfetti() {
  const container = document.getElementById('result-confetti');
  if (!container) return;
  container.innerHTML = '';
  const colors = ['#6366f1','#8b5cf6','#38bdf8','#f59e0b','#10b981','#f43f5e'];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left:${Math.random()*100}%;
      top:${-Math.random()*20}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      width:${Math.random()*8+5}px;
      height:${Math.random()*8+5}px;
      border-radius:${Math.random()>0.5?'50%':'2px'};
      animation-duration:${1.5+Math.random()*2}s;
      animation-delay:${Math.random()*0.8}s;
    `;
    container.appendChild(piece);
  }
}

// ══════════════════════════════════════════════════════
// RESTART
// ══════════════════════════════════════════════════════
function restartQuiz() { startQuiz(appState.quiz.category); }

// ══════════════════════════════════════════════════════
// SCROLL REVEAL
// ══════════════════════════════════════════════════════
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

// ══════════════════════════════════════════════════════
// INIT – check session on load  →  GET /api/me
// ══════════════════════════════════════════════════════
(async function init() {
  const { ok, data } = await api('/api/me');
  if (ok && data.username) {
    appState.currentUser = { username: data.username, email: data.email };
    navigateTo('dashboard');
  } else {
    navigateTo('auth');
    showCard('login');
  }
  // Init scroll reveal after page loads
  setTimeout(initReveal, 100);
})();

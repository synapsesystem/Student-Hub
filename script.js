/* ================================
   STUDENT HUB — script.js v2.0
   ================================ */

/* ── NAV SCROLL ── */
const header = document.querySelector('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
}

/* ── ACTIVE NAV LINK ── */
(function() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();

/* ── HAMBURGER ── */
function toggleMobileNav() {
  const nav = document.getElementById('mobile-nav');
  const btn = document.getElementById('hamburger');
  if (!nav || !btn) return;
  const open = nav.classList.toggle('open');
  btn.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function closeMobileNav() {
  const nav = document.getElementById('mobile-nav');
  const btn = document.getElementById('hamburger');
  if (!nav || !btn) return;
  nav.classList.remove('open');
  btn.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileNav();
});

/* ── PROGRESS BAR ── */
(function() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });
})();

/* ── BACK TO TOP ── */
(function() {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
})();

/* ── REVEAL ON SCROLL ── */
function revealOnScroll() {
  document.querySelectorAll('.reveal:not(.active)').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 70)
      el.classList.add('active');
  });
}
window.addEventListener('scroll', revealOnScroll, { passive: true });
document.addEventListener('DOMContentLoaded', () => {
  revealOnScroll();
  setTimeout(revealOnScroll, 200);
});

/* ── TOAST ── */
function showToast(msg, duration = 3200) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

function scrollToSection() {
  const el = document.getElementById('features');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ================================
   DAILY STREAK TRACKER
   ================================ */
(function() {
  const countEl = document.getElementById('streak-count');
  const msgEl   = document.getElementById('streak-msg');
  if (!countEl) return;

  const today     = new Date().toDateString();
  const lastVisit = localStorage.getItem('sh-last-visit');
  let streak      = parseInt(localStorage.getItem('sh-streak') || '0');

  if (lastVisit === today) {
    // already visited today — keep streak
  } else if (lastVisit) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (lastVisit === yesterday.toDateString()) {
      streak += 1; // consecutive day
    } else {
      streak = 1;  // streak broken — reset
    }
  } else {
    streak = 1; // first ever visit
  }

  localStorage.setItem('sh-last-visit', today);
  localStorage.setItem('sh-streak', streak);

  countEl.textContent = streak;

  const msgs = [
    'Keep going — every day counts!',
    'You showed up. That\'s already winning.',
    'Consistency is the secret weapon.',
    'Champions show up every single day.',
    'Your future self is thanking you.',
  ];

  if (streak >= 7 && msgEl)  msgEl.textContent = `🏆 ${streak} days strong! You\'re unstoppable.`;
  else if (streak >= 3 && msgEl) msgEl.textContent = msgs[streak % msgs.length];
  else if (msgEl) msgEl.textContent = 'Visit daily to build your streak!';
})();

/* ================================
   QUOTES
   ================================ */
const ALL_QUOTES = [
  { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "Small steps every day add up to massive results.", author: "Unknown" },
  { text: "You are your only limit.", author: "Unknown" },
  { text: "Don't wish for it. Work for it.", author: "Unknown" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Success is the sum of small efforts repeated daily.", author: "Robert Collier" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Push yourself because no one else is going to do it for you.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Your future is created by what you do today.", author: "Unknown" },
];

let lastQuoteIndex = -1;

function getRandomQuote() {
  let idx;
  do { idx = Math.floor(Math.random() * ALL_QUOTES.length); }
  while (idx === lastQuoteIndex);
  lastQuoteIndex = idx;
  return ALL_QUOTES[idx];
}

function newQuote() {
  const textEl   = document.getElementById('quote-text');
  const authorEl = document.getElementById('quote-author');
  if (!textEl) return;
  textEl.style.opacity = '0';
  setTimeout(() => {
    const q = getRandomQuote();
    textEl.textContent   = q.text;
    if (authorEl) authorEl.textContent = '— ' + q.author;
    textEl.style.opacity = '1';
  }, 250);
}

function copyQuote() {
  const textEl = document.getElementById('quote-text');
  if (!textEl) return;
  navigator.clipboard.writeText(textEl.textContent)
    .then(() => showToast('Quote copied! 📋'))
    .catch(() => showToast('Could not copy'));
}

function shareQuote() {
  const textEl = document.getElementById('quote-text');
  if (!textEl) return;
  const text = encodeURIComponent('"' + textEl.textContent + '" — Student Hub');
  window.open('https://twitter.com/intent/tweet?text=' + text, '_blank');
}

/* ================================
   POMODORO TIMER
   ================================ */
(function() {
  const timerEl  = document.getElementById('timer-time');
  const phaseEl  = document.getElementById('timer-phase');
  const startBtn = document.getElementById('timer-start');
  const resetBtn = document.getElementById('timer-reset');
  const ring     = document.getElementById('timer-ring-fill');
  const modeBtns = document.querySelectorAll('.mode-btn');
  if (!timerEl) return;

  const MODES = {
    focus: { label: 'Focus',       mins: 60 },
    short: { label: 'Short Break', mins: 5  },
    long:  { label: 'Long Break',  mins: 15 },
  };

  const CIRCUMFERENCE = 2 * Math.PI * 70;

  let mode = 'focus', total = MODES.focus.mins * 60;
  let remaining = total, running = false, interval = null;

  function render() {
    const m = String(Math.floor(remaining / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    timerEl.textContent = m + ':' + s;
    if (phaseEl) phaseEl.textContent = MODES[mode].label;
    if (ring) ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - remaining / total);
    document.title = running ? m + ':' + s + ' — Student Hub' : 'Student Hub';
  }

  function setMode(m) {
    mode = m; total = MODES[m].mins * 60; remaining = total;
    running = false; clearInterval(interval);
    if (startBtn) startBtn.textContent = 'Start';
    modeBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === m));
    render();
  }

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (running) {
        running = false; clearInterval(interval);
        startBtn.textContent = 'Resume';
      } else {
        running = true; startBtn.textContent = 'Pause';
        interval = setInterval(() => {
          remaining--;
          if (remaining <= 0) {
            clearInterval(interval); running = false;
            startBtn.textContent = 'Start';
            showToast('⏰ ' + MODES[mode].label + ' complete!');
            if (mode === 'focus') setMode('short');
            return;
          }
          render();
        }, 1000);
      }
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clearInterval(interval); running = false; remaining = total;
      if (startBtn) startBtn.textContent = 'Start';
      render();
    });
  }

  modeBtns.forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  if (ring) ring.style.strokeDasharray = CIRCUMFERENCE;
  render();
})();

/* ================================
   OPPORTUNITIES FILTER + SEARCH
   ================================ */
(function() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const oppCards   = document.querySelectorAll('.opp-card');
  const noResults  = document.getElementById('no-results');
  if (!filterBtns.length) return;

  let activeFilter = 'all';
  let activeSearch = '';

  function applyFilters() {
    let visible = 0;
    oppCards.forEach(card => {
      const matchFilter = activeFilter === 'all' || card.dataset.type === activeFilter;
      const matchSearch = !activeSearch ||
        (card.dataset.name || '').toLowerCase().includes(activeSearch) ||
        (card.querySelector('h3')?.textContent || '').toLowerCase().includes(activeSearch) ||
        (card.querySelector('p')?.textContent  || '').toLowerCase().includes(activeSearch);
      const show = matchFilter && matchSearch;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter || 'all';
      applyFilters();
    });
  });

  window.searchOpps = function(val) {
    activeSearch = val.trim().toLowerCase();
    const clearBtn = document.getElementById('search-clear');
    if (clearBtn) clearBtn.style.display = activeSearch ? 'block' : 'none';
    applyFilters();
  };

  window.clearSearch = function() {
    const inp = document.getElementById('opp-search');
    if (inp) inp.value = '';
    activeSearch = '';
    const clearBtn = document.getElementById('search-clear');
    if (clearBtn) clearBtn.style.display = 'none';
    applyFilters();
  };
})();

/* ================================
   BURSARY DEADLINE TRACKER
   ================================ */
(function() {
  const grid = document.getElementById('deadline-grid');
  if (!grid) return;

  const deadlines = [
    { name: 'NSFAS',          date: '2026-09-30' },
    { name: 'Sasol Bursary',  date: '2026-07-31' },
    { name: 'Allan Gray',     date: '2026-05-15' },
    { name: 'Nedbank',        date: '2026-06-30' },
    { name: 'Absa Bursary',   date: '2026-08-15' },
    { name: 'UCT Application',date: '2026-09-31' },
    { name: 'Wits Application',date:'2026-09-30' },
    { name: 'Eskom Learnership',date:'2026-04-30'},
  ];

  const today = new Date();
  today.setHours(0,0,0,0);

  deadlines.forEach(d => {
    const deadline = new Date(d.date);
    const diff = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
    if (diff < 0) return; // skip past deadlines

    const urgency = diff <= 14 ? 'urgent' : diff <= 45 ? 'soon' : 'ok';

    const card = document.createElement('div');
    card.className = 'deadline-card ' + urgency;
    card.innerHTML = `
      <div class="deadline-name">${d.name}</div>
      <div class="deadline-date">${deadline.toLocaleDateString('en-ZA', { day:'numeric', month:'short', year:'numeric' })}</div>
      <div class="deadline-countdown">${diff}</div>
      <div class="deadline-unit">Days Left</div>
    `;
    grid.appendChild(card);
  });
})();

/* ================================
   TOOL TABS
   ================================ */
function switchTab(id, btn) {
  document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tool-tab').forEach(b => b.classList.remove('active'));
  const panel = document.getElementById('tab-' + id);
  if (panel) panel.classList.add('active');
  if (btn)  btn.classList.add('active');
}

/* ================================
   GRADE CALCULATOR
   ================================ */
function addGradeRow() {
  const container = document.getElementById('grade-rows');
  if (!container) return;
  const row = document.createElement('div');
  row.className = 'grade-row';
  row.innerHTML = `
    <input type="text"   class="grade-subject" placeholder="Subject / Assessment">
    <input type="number" class="grade-mark"    placeholder="Mark (%)"   min="0" max="100">
    <input type="number" class="grade-weight"  placeholder="Weight (%)" min="0" max="100">
    <button class="grade-remove-btn" onclick="removeGradeRow(this)" title="Remove">✕</button>
  `;
  container.appendChild(row);
}

function removeGradeRow(btn) {
  const rows = document.querySelectorAll('.grade-row');
  if (rows.length <= 1) { showToast('Need at least one row'); return; }
  btn.closest('.grade-row').remove();
}

function calculateGrades() {
  const marks   = document.querySelectorAll('.grade-mark');
  const weights = document.querySelectorAll('.grade-weight');
  let totalWeight = 0, weightedSum = 0;

  for (let i = 0; i < marks.length; i++) {
    const m = parseFloat(marks[i].value);
    const w = parseFloat(weights[i].value);
    if (isNaN(m) || isNaN(w)) continue;
    weightedSum  += m * w;
    totalWeight  += w;
  }

  if (totalWeight === 0) { showToast('Please enter at least one mark and weight'); return; }

  const avg = weightedSum / totalWeight;
  const pct = Math.round(avg * 10) / 10;

  let symbol = '', label = '';
  if (pct >= 80)      { symbol = 'A — Distinction';  label = 'Outstanding'; }
  else if (pct >= 70) { symbol = 'B — Merit';        label = 'Very Good'; }
  else if (pct >= 60) { symbol = 'C — Proficient';   label = 'Good'; }
  else if (pct >= 50) { symbol = 'D — Adequate';     label = 'Satisfactory'; }
  else if (pct >= 40) { symbol = 'E — Elementary';   label = 'Below Standard'; }
  else                { symbol = 'F — Not Achieved'; label = 'Needs Improvement'; }

  const result  = document.getElementById('grade-result');
  const pctEl   = document.getElementById('grade-pct');
  const symEl   = document.getElementById('grade-symbol');
  const labelEl = document.getElementById('grade-label');
  const barEl   = document.getElementById('grade-bar');

  if (!result) return;
  result.style.display = 'block';
  pctEl.textContent  = pct + '%';
  symEl.textContent  = symbol;
  if (labelEl) labelEl.textContent = label;
  setTimeout(() => { if (barEl) barEl.style.width = Math.min(pct, 100) + '%'; }, 50);

  const color = pct >= 70 ? 'var(--green)' : pct >= 50 ? '#ffb400' : '#ff5050';
  pctEl.style.color = color;
  if (barEl) barEl.style.background = color;
}

/* ================================
   STUDY PLANNER
   ================================ */
function addPlanRow() {
  const container = document.getElementById('planner-subjects');
  if (!container) return;
  const row = document.createElement('div');
  row.className = 'planner-row';
  row.innerHTML = `
    <input type="text"   class="plan-subject" placeholder="Subject name">
    <input type="date"   class="plan-date">
    <input type="number" class="plan-hours" placeholder="Hours/day" min="1" max="12">
    <button class="grade-remove-btn" onclick="removePlanRow(this)" title="Remove">✕</button>
  `;
  container.appendChild(row);
}

function removePlanRow(btn) {
  const rows = document.querySelectorAll('.planner-row');
  if (rows.length <= 1) { showToast('Need at least one subject'); return; }
  btn.closest('.planner-row').remove();
}

function generatePlan() {
  const subjects = document.querySelectorAll('.plan-subject');
  const dates    = document.querySelectorAll('.plan-date');
  const hours    = document.querySelectorAll('.plan-hours');
  const output   = document.getElementById('plan-output');
  if (!output) return;

  const items = [];
  for (let i = 0; i < subjects.length; i++) {
    const s = subjects[i].value.trim();
    const d = dates[i].value;
    const h = parseInt(hours[i].value) || 2;
    if (!s || !d) continue;
    items.push({ subject: s, deadline: new Date(d), hoursPerDay: h });
  }

  if (items.length === 0) { showToast('Please fill in at least one subject with a date'); return; }

  // Build 7-day schedule from today
  const today = new Date(); today.setHours(0,0,0,0);
  const days  = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const schedule = [];

  for (let d = 0; d < 14; d++) {
    const day = new Date(today);
    day.setDate(today.getDate() + d);
    const dayItems = [];

    items.forEach(item => {
      if (day <= item.deadline) {
        dayItems.push(`${item.subject} — ${item.hoursPerDay}h`);
      }
    });

    if (dayItems.length > 0) {
      schedule.push({
        label: (d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : days[day.getDay()]) +
               ` (${day.toLocaleDateString('en-ZA', { day:'numeric', month:'short' })})`,
        items: dayItems,
      });
    }

    if (schedule.length >= 7) break;
  }

  if (schedule.length === 0) { output.innerHTML = '<p style="color:var(--muted);padding:16px 0;">All deadlines have passed.</p>'; return; }

  output.innerHTML = `
    <div class="plan-week">
      ${schedule.map(day => `
        <div class="plan-day">
          <div class="plan-day-title">${day.label}</div>
          <div class="plan-day-items">
            ${day.items.map(i => `<div class="plan-item">${i}</div>`).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;
  showToast('📅 Study plan generated!');
}

/* ================================
   TO-DO LIST
   ================================ */
let todos = JSON.parse(localStorage.getItem('sh-todos') || '[]');
let todoFilter = 'all';

function saveTodos() {
  localStorage.setItem('sh-todos', JSON.stringify(todos));
}

function renderTodos() {
  const list    = document.getElementById('todo-list');
  const countEl = document.getElementById('todo-count');
  if (!list) return;

  const filtered = todos.filter(t => {
    if (todoFilter === 'active') return !t.done;
    if (todoFilter === 'done')   return t.done;
    return true;
  });

  list.innerHTML = filtered.length
    ? filtered.map((t, i) => {
        const realIndex = todos.indexOf(t);
        return `
          <li class="todo-item ${t.done ? 'done' : ''}" data-index="${realIndex}">
            <button class="todo-check" onclick="toggleTodo(${realIndex})">${t.done ? '✓' : ''}</button>
            <div class="todo-priority ${t.priority}"></div>
            <span class="todo-text">${t.text}</span>
            <button class="todo-delete" onclick="deleteTodo(${realIndex})">🗑</button>
          </li>
        `;
      }).join('')
    : '<li style="padding:16px 0;color:var(--muted);font-size:14px;">No tasks here yet.</li>';

  const active = todos.filter(t => !t.done).length;
  if (countEl) countEl.textContent = active + ' task' + (active !== 1 ? 's' : '') + ' remaining';
}

function addTodo() {
  const input    = document.getElementById('todo-input');
  const priority = document.getElementById('todo-priority');
  if (!input) return;
  const text = input.value.trim();
  if (!text) { showToast('Please enter a task'); return; }
  todos.unshift({ text, priority: priority?.value || 'med', done: false, id: Date.now() });
  saveTodos();
  renderTodos();
  input.value = '';
  showToast('Task added ✅');
}

function toggleTodo(index) {
  todos[index].done = !todos[index].done;
  saveTodos();
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

function clearDone() {
  todos = todos.filter(t => !t.done);
  saveTodos();
  renderTodos();
  showToast('Completed tasks cleared');
}

function filterTodos(filter, btn) {
  todoFilter = filter;
  document.querySelectorAll('.todo-filters .filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderTodos();
}

// Init to-do list on page load
document.addEventListener('DOMContentLoaded', renderTodos);

/* ================================
   CONTACT FORM
   ================================ */
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  if (btn) { btn.textContent = 'Sending...'; btn.disabled = true; }
  setTimeout(() => {
    if (btn) { btn.textContent = 'Send Message ✉️'; btn.disabled = false; }
    e.target.reset();
    showToast('✅ Message sent! We\'ll be in touch soon.');
  }, 1200);
}

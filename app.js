/* ===================================================================
   Школьный Дневник — PWA
   Только UI/дизайн. Данные берутся из DEMO или будут подключены к API.
   =================================================================== */

// ===================== CONFIG =====================
// Замените BASE_URL на адрес вашего сервера
const API = {
  BASE_URL: 'https://your-api.example.com',

  // --- ПОЛУЧЕНИЕ ДАННЫХ ---

  // GET  /api/profile         — профиль ученика
  //   Headers: { Authorization: "Bearer <token>" }
  //   Response: { name, class, initials }

  // GET  /api/schedule?date=YYYY-MM-DD  — расписание на день
  //   Headers: { Authorization: "Bearer <token>" }
  //   Response: { lessons: [{ num, name, teacher, room, timeStart, timeEnd, homework? }] }

  // GET  /api/grades           — оценки по предметам
  //   Headers: { Authorization: "Bearer <token>" }
  //   Response: { subjects: [{ name, teacher, icon, color, grades: [5,4,5...], avg }] }

  // GET  /api/subjects         — список предметов
  //   Headers: { Authorization: "Bearer <token>" }
  //   Response: { subjects: [{ name, teacher, room, icon, color, lessonsPerWeek }] }

  // --- ОТПРАВКА ДАННЫХ ---

  // POST /api/auth             — авторизация по токену
  //   Body: { token: "..." }
  //   Response: { success: true, name, class, initials } | { success: false, error: "..." }
};

// ===================== DEMO DATA =====================
const DEMO = {
  profile: { name: 'Александр Иванов', class: '9 «Б» класс', initials: 'АИ' },

  schedule: {
    // 0=Пн ... 5=Сб
    0: [
      { num: 1, name: 'Математика', teacher: 'Иванова М.П.', room: '215', timeStart: '08:30', timeEnd: '09:15', homework: 'стр. 45, №12-15' },
      { num: 2, name: 'Русский язык', teacher: 'Петрова А.С.', room: '301', timeStart: '09:25', timeEnd: '10:10' },
      { num: 3, name: 'Физика', teacher: 'Сидоров К.В.', room: '108', timeStart: '10:25', timeEnd: '11:10', homework: 'параграф 18' },
      { num: 4, name: 'История', teacher: 'Козлова Е.Д.', room: '312', timeStart: '11:25', timeEnd: '12:10' },
      { num: 5, name: 'Английский', teacher: 'Смирнова Л.Н.', room: '204', timeStart: '12:20', timeEnd: '13:05' },
      { num: 6, name: 'Физкультура', teacher: 'Морозов Д.А.', room: 'Спортзал', timeStart: '13:15', timeEnd: '14:00' },
    ],
    1: [
      { num: 1, name: 'Литература', teacher: 'Петрова А.С.', room: '301', timeStart: '08:30', timeEnd: '09:15' },
      { num: 2, name: 'Алгебра', teacher: 'Иванова М.П.', room: '215', timeStart: '09:25', timeEnd: '10:10', homework: 'стр. 52, №1-8' },
      { num: 3, name: 'Химия', teacher: 'Волкова Н.И.', room: '110', timeStart: '10:25', timeEnd: '11:10' },
      { num: 4, name: 'Биология', teacher: 'Новикова Т.М.', room: '111', timeStart: '11:25', timeEnd: '12:10', homework: 'параграф 22-23' },
      { num: 5, name: 'Обществознание', teacher: 'Козлова Е.Д.', room: '312', timeStart: '12:20', timeEnd: '13:05' },
    ],
    2: [
      { num: 1, name: 'Геометрия', teacher: 'Иванова М.П.', room: '215', timeStart: '08:30', timeEnd: '09:15' },
      { num: 2, name: 'Русский язык', teacher: 'Петрова А.С.', room: '301', timeStart: '09:25', timeEnd: '10:10' },
      { num: 3, name: 'Физика', teacher: 'Сидоров К.В.', room: '108', timeStart: '10:25', timeEnd: '11:10' },
      { num: 4, name: 'Информатика', teacher: 'Кузнецов И.А.', room: '205', timeStart: '11:25', timeEnd: '12:10' },
      { num: 5, name: 'География', teacher: 'Лебедева О.В.', room: '307', timeStart: '12:20', timeEnd: '13:05' },
      { num: 6, name: 'Английский', teacher: 'Смирнова Л.Н.', room: '204', timeStart: '13:15', timeEnd: '14:00' },
    ],
    3: [
      { num: 1, name: 'Литература', teacher: 'Петрова А.С.', room: '301', timeStart: '08:30', timeEnd: '09:15' },
      { num: 2, name: 'Математика', teacher: 'Иванова М.П.', room: '215', timeStart: '09:25', timeEnd: '10:10' },
      { num: 3, name: 'История', teacher: 'Козлова Е.Д.', room: '312', timeStart: '10:25', timeEnd: '11:10' },
      { num: 4, name: 'Химия', teacher: 'Волкова Н.И.', room: '110', timeStart: '11:25', timeEnd: '12:10' },
      { num: 5, name: 'Физкультура', teacher: 'Морозов Д.А.', room: 'Спортзал', timeStart: '12:20', timeEnd: '13:05' },
    ],
    4: [
      { num: 1, name: 'Алгебра', teacher: 'Иванова М.П.', room: '215', timeStart: '08:30', timeEnd: '09:15' },
      { num: 2, name: 'Русский язык', teacher: 'Петрова А.С.', room: '301', timeStart: '09:25', timeEnd: '10:10' },
      { num: 3, name: 'Биология', teacher: 'Новикова Т.М.', room: '111', timeStart: '10:25', timeEnd: '11:10' },
      { num: 4, name: 'Английский', teacher: 'Смирнова Л.Н.', room: '204', timeStart: '11:25', timeEnd: '12:10' },
      { num: 5, name: 'ИЗО', teacher: 'Федорова В.К.', room: '303', timeStart: '12:20', timeEnd: '13:05' },
    ],
    5: [
      { num: 1, name: 'Геометрия', teacher: 'Иванова М.П.', room: '215', timeStart: '08:30', timeEnd: '09:15' },
      { num: 2, name: 'Информатика', teacher: 'Кузнецов И.А.', room: '205', timeStart: '09:25', timeEnd: '10:10' },
      { num: 3, name: 'География', teacher: 'Лебедева О.В.', room: '307', timeStart: '10:25', timeEnd: '11:10' },
      { num: 4, name: 'Музыка', teacher: 'Белова С.Г.', room: '310', timeStart: '11:25', timeEnd: '12:10' },
    ],
  },

  grades: [
    { name: 'Математика', teacher: 'Иванова М.П.', icon: '📐', color: '#e8f0fe', grades: [5,4,5,5,4,5,3,5], avg: 4.5 },
    { name: 'Русский язык', teacher: 'Петрова А.С.', icon: '📝', color: '#fce8e6', grades: [4,4,5,4,4], avg: 4.2 },
    { name: 'Физика', teacher: 'Сидоров К.В.', icon: '⚡', color: '#fef7e0', grades: [5,5,4,5], avg: 4.75 },
    { name: 'История', teacher: 'Козлова Е.Д.', icon: '🏛', color: '#e6f4ea', grades: [4,3,4,5,4], avg: 4.0 },
    { name: 'Английский', teacher: 'Смирнова Л.Н.', icon: '🇬🇧', color: '#d3e3fd', grades: [5,5,5,4,5], avg: 4.8 },
    { name: 'Химия', teacher: 'Волкова Н.И.', icon: '🧪', color: '#f3e8fd', grades: [4,5,4], avg: 4.33 },
    { name: 'Биология', teacher: 'Новикова Т.М.', icon: '🌿', color: '#e6f4ea', grades: [5,4,5,5], avg: 4.75 },
    { name: 'Информатика', teacher: 'Кузнецов И.А.', icon: '💻', color: '#e8f0fe', grades: [5,5,5], avg: 5.0 },
    { name: 'География', teacher: 'Лебедева О.В.', icon: '🌍', color: '#e6f4ea', grades: [4,4,5], avg: 4.33 },
    { name: 'Физкультура', teacher: 'Морозов Д.А.', icon: '🏃', color: '#fef7e0', grades: [5,5,5,5], avg: 5.0 },
  ],

  subjects: [
    { name: 'Математика', teacher: 'Иванова М.П.', room: 'каб. 215', icon: '📐', color: '#e8f0fe', lessonsPerWeek: 4 },
    { name: 'Русский язык', teacher: 'Петрова А.С.', room: 'каб. 301', icon: '📝', color: '#fce8e6', lessonsPerWeek: 3 },
    { name: 'Литература', teacher: 'Петрова А.С.', room: 'каб. 301', icon: '📖', color: '#fce8e6', lessonsPerWeek: 2 },
    { name: 'Физика', teacher: 'Сидоров К.В.', room: 'каб. 108', icon: '⚡', color: '#fef7e0', lessonsPerWeek: 2 },
    { name: 'История', teacher: 'Козлова Е.Д.', room: 'каб. 312', icon: '🏛', color: '#e6f4ea', lessonsPerWeek: 2 },
    { name: 'Обществознание', teacher: 'Козлова Е.Д.', room: 'каб. 312', icon: '⚖️', color: '#e6f4ea', lessonsPerWeek: 1 },
    { name: 'Английский', teacher: 'Смирнова Л.Н.', room: 'каб. 204', icon: '🇬🇧', color: '#d3e3fd', lessonsPerWeek: 3 },
    { name: 'Химия', teacher: 'Волкова Н.И.', room: 'каб. 110', icon: '🧪', color: '#f3e8fd', lessonsPerWeek: 2 },
    { name: 'Биология', teacher: 'Новикова Т.М.', room: 'каб. 111', icon: '🌿', color: '#e6f4ea', lessonsPerWeek: 2 },
    { name: 'Информатика', teacher: 'Кузнецов И.А.', room: 'каб. 205', icon: '💻', color: '#e8f0fe', lessonsPerWeek: 2 },
    { name: 'География', teacher: 'Лебедева О.В.', room: 'каб. 307', icon: '🌍', color: '#e6f4ea', lessonsPerWeek: 2 },
    { name: 'Физкультура', teacher: 'Морозов Д.А.', room: 'Спортзал', icon: '🏃', color: '#fef7e0', lessonsPerWeek: 3 },
    { name: 'ИЗО', teacher: 'Федорова В.К.', room: 'каб. 303', icon: '🎨', color: '#fce8e6', lessonsPerWeek: 1 },
    { name: 'Музыка', teacher: 'Белова С.Г.', room: 'каб. 310', icon: '🎵', color: '#f3e8fd', lessonsPerWeek: 1 },
  ]
};

// ===================== STATE =====================
let state = {
  token: localStorage.getItem('diary_token') || null,
  profile: null,
  currentPage: 'pageHome',
  selectedDay: new Date().getDay() === 0 ? 0 : new Date().getDay() - 1, // 0=Mon
};

// ===================== DOM REFS =====================
const $ = id => document.getElementById(id);

const loginScreen = $('loginScreen');
const loginForm   = $('loginForm');
const tokenInput  = $('tokenInput');
const loginError  = $('loginError');
const topBar      = $('topBar');
const appContent  = $('appContent');
const bottomNav   = $('bottomNav');
const pageTitle   = $('pageTitle');
const overlay     = $('overlay');
const profileSheet= $('profileSheet');
const snackbar    = $('snackbar');

// ===================== AUTH =====================
/*
  Для подключения реального API замените функцию login():

  async function login(token) {
    const res = await fetch(API.BASE_URL + '/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token })
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Неверный токен');
    state.token = token;
    state.profile = data;
    localStorage.setItem('diary_token', token);
    return data;
  }
*/

async function login(token) {
  // DEMO: принимаем любой токен длиной >= 4
  await delay(600); // имитация запроса
  if (token.length < 4) throw new Error('Неверный токен');
  state.token = token;
  state.profile = DEMO.profile;
  localStorage.setItem('diary_token', token);
  return DEMO.profile;
}

function logout() {
  state.token = null;
  state.profile = null;
  localStorage.removeItem('diary_token');
  showLogin();
}

// ===================== DATA FETCHING =====================
/*
  Для подключения реального API замените функции ниже:

  async function fetchSchedule(date) {
    const res = await fetch(API.BASE_URL + '/api/schedule?date=' + date, {
      headers: { Authorization: 'Bearer ' + state.token }
    });
    return (await res.json()).lessons;
  }

  async function fetchGrades() {
    const res = await fetch(API.BASE_URL + '/api/grades', {
      headers: { Authorization: 'Bearer ' + state.token }
    });
    return (await res.json()).subjects;
  }

  async function fetchSubjects() {
    const res = await fetch(API.BASE_URL + '/api/subjects', {
      headers: { Authorization: 'Bearer ' + state.token }
    });
    return (await res.json()).subjects;
  }
*/

async function fetchSchedule(dayIndex) {
  await delay(300);
  return DEMO.schedule[dayIndex] || [];
}

async function fetchGrades() {
  await delay(300);
  return DEMO.grades;
}

async function fetchSubjects() {
  await delay(300);
  return DEMO.subjects;
}

// ===================== RENDERING =====================
function renderLessons(lessons, container) {
  if (!lessons.length) {
    container.innerHTML = '<p style="text-align:center;color:var(--md-on-surface-variant);padding:24px 0">Нет уроков</p>';
    return;
  }
  container.innerHTML = lessons.map(l => `
    <div class="lesson-item">
      <div class="lesson-num">${l.num}</div>
      <div class="lesson-info">
        <div class="lesson-name">${esc(l.name)}</div>
        <div class="lesson-details">${esc(l.teacher)} · каб. ${esc(l.room)}</div>
        ${l.homework ? `<div class="hw-badge"><span class="material-symbols-rounded" style="font-size:14px">assignment</span>${esc(l.homework)}</div>` : ''}
      </div>
      <div class="lesson-time">${l.timeStart}<br>${l.timeEnd}</div>
    </div>
  `).join('');
}

function renderGrades(subjects) {
  const el = $('gradesList');
  el.innerHTML = subjects.map(s => `
    <div class="grade-subject">
      <div class="grade-subject-left">
        <div class="grade-subject-icon" style="background:${s.color}">${s.icon}</div>
        <div>
          <div class="grade-subject-name">${esc(s.name)}</div>
          <div class="grade-subject-teacher">${esc(s.teacher)}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:10px">
        <div class="grades-list">
          ${s.grades.map(g => `<span class="grade-badge grade-${g}">${g}</span>`).join('')}
        </div>
        <div class="grade-avg">${s.avg.toFixed(1)}</div>
      </div>
    </div>
  `).join('');
}

function renderSubjects(subjects) {
  const el = $('subjectsList');
  el.innerHTML = subjects.map(s => `
    <div class="subject-card">
      <div class="subject-icon" style="background:${s.color}">${s.icon}</div>
      <div class="subject-info">
        <div class="subject-name">${esc(s.name)}</div>
        <div class="subject-meta">${esc(s.teacher)} · ${esc(s.room)} · ${s.lessonsPerWeek} ч/нед</div>
      </div>
    </div>
  `).join('');
}

function renderDayTabs() {
  const days = ['Пн','Вт','Ср','Чт','Пт','Сб'];
  const today = new Date();
  const monday = new Date(today);
  const todayDow = today.getDay() === 0 ? 7 : today.getDay();
  monday.setDate(today.getDate() - todayDow + 1);

  const tabs = $('dayTabs');
  tabs.innerHTML = days.map((d, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    const isActive = i === state.selectedDay ? 'active' : '';
    return `<div class="day-tab ${isActive}" data-day="${i}">
      <div class="day-name">${d}</div>
      <div class="day-num">${date.getDate()}</div>
    </div>`;
  }).join('');

  tabs.querySelectorAll('.day-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.selectedDay = parseInt(tab.dataset.day);
      renderDayTabs();
      loadSchedule(state.selectedDay);
    });
  });
}

async function loadSchedule(dayIndex) {
  const el = $('scheduleLessons');
  el.innerHTML = '<div class="skeleton loading-block"></div>'.repeat(4);
  const lessons = await fetchSchedule(dayIndex);
  renderLessons(lessons, el);
}

async function loadTodayLessons() {
  const el = $('todayLessons');
  el.innerHTML = '<div class="skeleton loading-block"></div>'.repeat(3);
  const dow = new Date().getDay();
  const dayIndex = dow === 0 ? 0 : dow - 1;
  const lessons = await fetchSchedule(dayIndex);
  renderLessons(lessons, el);

  // Stats
  $('statLessons').textContent = lessons.length;

  // Next lesson card
  if (lessons.length) {
    const now = new Date();
    const hhmm = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
    const next = lessons.find(l => l.timeStart > hhmm) || lessons[0];
    $('nextLessonName').textContent = next.name;
    $('nextLessonInfo').textContent = `${next.timeStart} — каб. ${next.room}, ${next.teacher}`;
  }
}

function updateOverview() {
  const h = new Date().getHours();
  let greeting = 'Добрый день!';
  if (h < 6) greeting = 'Доброй ночи!';
  else if (h < 12) greeting = 'Доброе утро!';
  else if (h >= 18) greeting = 'Добрый вечер!';
  $('greetingText').textContent = greeting;

  const opts = { weekday: 'long', day: 'numeric', month: 'long' };
  $('todayDate').textContent = new Date().toLocaleDateString('ru-RU', opts);
}

function updateProfile(p) {
  $('avatarBtn').textContent = p.initials;
  $('profileAvatar').textContent = p.initials;
  $('profileName').textContent = p.name;
  $('profileClass').textContent = p.class;
}

// ===================== NAVIGATION =====================
function navigate(pageId, title) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  $(pageId).classList.add('active');
  bottomNav.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.page === pageId);
  });
  pageTitle.textContent = title;
  state.currentPage = pageId;
  window.scrollTo(0, 0);
}

bottomNav?.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    navigate(item.dataset.page, item.dataset.title);
  });
});

// ===================== PROFILE SHEET =====================
$('avatarBtn')?.addEventListener('click', () => {
  overlay.classList.add('open');
  profileSheet.classList.add('open');
});

overlay?.addEventListener('click', closeSheet);

function closeSheet() {
  overlay.classList.remove('open');
  profileSheet.classList.remove('open');
}

$('btnLogout')?.addEventListener('click', () => {
  closeSheet();
  logout();
});

$('btnRefresh')?.addEventListener('click', async () => {
  closeSheet();
  await loadAllData();
  showSnackbar('Данные обновлены');
});

// ===================== SCREENS =====================
function showLogin() {
  loginScreen.style.display = '';
  topBar.style.display = 'none';
  appContent.classList.remove('active');
  bottomNav.style.display = 'none';
}

function showApp() {
  loginScreen.style.display = 'none';
  topBar.style.display = '';
  appContent.classList.add('active');
  bottomNav.style.display = '';
}

// ===================== DATA LOADING =====================
async function loadAllData() {
  updateOverview();
  loadTodayLessons();

  // Grades
  const grades = await fetchGrades();
  renderGrades(grades);
  const allGrades = grades.flatMap(s => s.grades);
  $('statGrades').textContent = allGrades.length;
  const totalAvg = grades.reduce((s, g) => s + g.avg, 0) / grades.length;
  $('statAvg').textContent = totalAvg.toFixed(1);

  // Subjects
  const subjects = await fetchSubjects();
  renderSubjects(subjects);

  // Schedule tab
  renderDayTabs();
  loadSchedule(state.selectedDay);
}

// ===================== LOGIN FORM =====================
loginForm?.addEventListener('submit', async e => {
  e.preventDefault();
  loginError.textContent = '';
  const btn = loginForm.querySelector('.md-btn');
  btn.disabled = true;
  btn.innerHTML = '<span class="material-symbols-rounded" style="font-size:20px;animation:spin .8s linear infinite">refresh</span>Вход...';

  try {
    const profile = await login(tokenInput.value.trim());
    updateProfile(profile);
    showApp();
    loadAllData();
  } catch (err) {
    loginError.textContent = err.message;
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<span class="material-symbols-rounded" style="font-size:20px">login</span>Войти';
  }
});

// ===================== TOP BAR SCROLL =====================
window.addEventListener('scroll', () => {
  topBar?.classList.toggle('scrolled', window.scrollY > 4);
}, { passive: true });

// ===================== SNACKBAR =====================
function showSnackbar(text, duration = 3000) {
  snackbar.textContent = text;
  snackbar.classList.add('show');
  setTimeout(() => snackbar.classList.remove('show'), duration);
}

// ===================== UTILITIES =====================
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

// ===================== SERVICE WORKER =====================
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// ===================== AUTO-LOGIN =====================
(async function init() {
  if (state.token) {
    try {
      const profile = await login(state.token);
      updateProfile(profile);
      showApp();
      loadAllData();
    } catch {
      showLogin();
    }
  } else {
    showLogin();
  }
})();

// ── DATA ──────────────────────────────────────────────────────────────
const resultsData = [
  { course:'Data Structures',      code:'CS301', instructor:'Dr. Khalid Omar',   midterm:88, final:91, grade:'A',  status:'Pass' },
  { course:'Operating Systems',    code:'CS311', instructor:'Dr. Layla Hassan',  midterm:82, final:85, grade:'B+', status:'Pass' },
  { course:'Database Systems',     code:'CS321', instructor:'Dr. Nour Farid',    midterm:95, final:97, grade:'A+', status:'Pass' },
  { course:'Software Engineering', code:'CS331', instructor:'Dr. Ahmed Sami',    midterm:76, final:80, grade:'B',  status:'Pass' },
  { course:'Computer Networks',    code:'CS341', instructor:'Dr. Sara Youssef',  midterm:70, final:74, grade:'B-', status:'Pass' },
  { course:'Algorithms',           code:'CS351', instructor:'Dr. Khalid Omar',   midterm:90, final:93, grade:'A',  status:'Pass' },
];

const attendanceData = [
  { course:'Data Structures',      code:'CS301', total:28, present:27, absent:1, excused:0 },
  { course:'Operating Systems',    code:'CS311', total:28, present:24, absent:3, excused:1 },
  { course:'Database Systems',     code:'CS321', total:28, present:28, absent:0, excused:0 },
  { course:'Software Engineering', code:'CS331', total:28, present:22, absent:4, excused:2 },
  { course:'Computer Networks',    code:'CS341', total:28, present:25, absent:2, excused:1 },
  { course:'Algorithms',           code:'CS351', total:28, present:26, absent:2, excused:0 },
];

const homeworkData = [
  { title:'Binary Search Tree Implementation',  course:'Data Structures',      icon:'code-slash-outline', color:'#0ef',    deadline:'May 10, 2026', status:'pending',   grade:null },
  { title:'Process Scheduling Simulation',      course:'Operating Systems',    icon:'hardware-chip-outline', color:'#f97316', deadline:'May 12, 2026', status:'pending',   grade:null },
  { title:'ER Diagram & SQL Queries',           course:'Database Systems',     icon:'server-outline',     color:'#22c55e', deadline:'May 8,  2026', status:'pending',   grade:null },
  { title:'UML Use-Case Diagram',               course:'Software Engineering', icon:'git-branch-outline', color:'#7c5cfc', deadline:'Apr 25, 2026', status:'submitted', grade:null },
  { title:'TCP/IP Protocol Report',             course:'Computer Networks',    icon:'wifi-outline',       color:'#0ef',    deadline:'Apr 20, 2026', status:'graded',    grade:'90/100' },
  { title:'Sorting Algorithms Analysis',        course:'Algorithms',           icon:'bar-chart-outline',  color:'#7c5cfc', deadline:'Apr 15, 2026', status:'graded',    grade:'95/100' },
];

const semesterData = [
  { name:'Fall 2023',   gpa:3.40, courses:5, credits:15, predicted:false, current:false },
  { name:'Spring 2024', gpa:3.55, courses:6, credits:18, predicted:false, current:false },
  { name:'Fall 2024',   gpa:3.62, courses:6, credits:18, predicted:false, current:false },
  { name:'Spring 2025', gpa:3.70, courses:6, credits:18, predicted:false, current:false },
  { name:'Fall 2025',   gpa:3.74, courses:6, credits:18, predicted:false, current:false },
  { name:'Spring 2026', gpa:3.74, courses:6, credits:18, predicted:false, current:true  },
  { name:'Predicted',   gpa:3.80, courses:6, credits:18, predicted:true,  current:false },
];

// ── NAVIGATION ────────────────────────────────────────────────────────
const sections = document.querySelectorAll('.section');
const navItems = document.querySelectorAll('.nav-item');
const pageTitle = document.getElementById('page-title');
const titleMap = {
  overview: 'Dashboard Overview',
  results: 'My Results',
  attendance: 'Attendance',
  homework: 'Homework & Assignments',
  progress: 'Progress & Predictions'
};

function showSection(id) {
  sections.forEach(s => s.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));
  document.getElementById('section-' + id).classList.add('active');
  document.getElementById('nav-' + id).classList.add('active');
  pageTitle.textContent = titleMap[id];
  if (id === 'progress') renderProgress();
  if (id === 'attendance') renderAttendance();
}

navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    showSection(item.dataset.section);
    if (window.innerWidth < 900) document.getElementById('sidebar').classList.remove('open');
  });
});

// Category cards on overview also navigate
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => showSection(card.dataset.section));
  card.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') showSection(card.dataset.section); });
});

// Mobile menu
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ── COUNTER ANIMATION ────────────────────────────────────────────────
function animateCounter(el, target, duration=1200) {
  let start = 0, step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start);
    if (start >= target) clearInterval(timer);
  }, 16);
}
document.querySelectorAll('.stat-value').forEach(el => {
  animateCounter(el, parseInt(el.dataset.target));
});

// ── GPA RING ─────────────────────────────────────────────────────────
(function() {
  // inject gradient into SVG
  const svg = document.querySelector('.gpa-ring svg');
  const defs = document.createElementNS('http://www.w3.org/2000/svg','defs');
  defs.innerHTML = `<linearGradient id="gpaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#0ef"/>
    <stop offset="100%" stop-color="#7c5cfc"/>
  </linearGradient>`;
  svg.prepend(defs);
  const arc = document.getElementById('gpa-arc');
  const circumference = 314;
  const gpa = 3.74, maxGpa = 4.0;
  const offset = circumference - (gpa / maxGpa) * circumference;
  setTimeout(() => { arc.style.strokeDashoffset = offset; }, 300);
})();

// ── RESULTS TABLE ────────────────────────────────────────────────────
(function() {
  const tbody = document.getElementById('results-tbody');
  resultsData.forEach(r => {
    const gradeClass = r.grade.startsWith('A') ? 'grade-A' : r.grade.startsWith('B') ? 'grade-B' : 'grade-C';
    tbody.innerHTML += `<tr>
      <td><strong>${r.course}</strong></td>
      <td style="color:var(--muted)">${r.code}</td>
      <td style="color:var(--muted)">${r.instructor}</td>
      <td>${r.midterm}</td>
      <td>${r.final}</td>
      <td><span class="grade-pill ${gradeClass}">${r.grade}</span></td>
      <td><span class="${r.status==='Pass'?'status-pass':'status-warn'}">${r.status==='Pass'?'✓ Pass':'⚠ At Risk'}</span></td>
    </tr>`;
  });
})();

// ── ATTENDANCE ───────────────────────────────────────────────────────
function renderAttendance() {
  const grid = document.getElementById('attendance-grid');
  if (grid.dataset.rendered) return;
  grid.dataset.rendered = '1';
  attendanceData.forEach(a => {
    const pct = Math.round((a.present / a.total) * 100);
    const cls = pct >= 90 ? 'high' : pct >= 75 ? 'medium' : 'low';
    let dots = '';
    for (let i=0;i<a.total;i++) {
      const t = i < a.present ? 'present' : i < a.present+a.excused ? 'excused' : 'absent';
      dots += `<span class="att-dot ${t}" title="${t}"></span>`;
    }
    grid.innerHTML += `<div class="att-course-card">
      <div class="att-course-name">${a.course}</div>
      <div class="att-course-code">${a.code}</div>
      <div class="att-bar-wrap"><div class="att-bar ${cls}" style="width:0%" data-pct="${pct}%"></div></div>
      <div class="att-stats">
        <span>Present: <strong>${a.present}</strong></span>
        <span>Absent: <strong>${a.absent}</strong></span>
        <span>Excused: <strong>${a.excused}</strong></span>
        <span style="margin-left:auto"><strong>${pct}%</strong></span>
      </div>
      <div class="att-dots">${dots}</div>
    </div>`;
  });
  // animate bars
  setTimeout(() => {
    document.querySelectorAll('.att-bar').forEach(b => { b.style.width = b.dataset.pct; });
  }, 100);
}

// ── HOMEWORK ─────────────────────────────────────────────────────────
function renderHomework(filter='all') {
  const list = document.getElementById('hw-list');
  list.innerHTML = '';
  homeworkData.filter(h => filter==='all' || h.status===filter).forEach(h => {
    const pill = h.status==='pending' ? 'pill-pending' : h.status==='submitted' ? 'pill-submitted' : 'pill-graded';
    const label = h.status==='pending' ? 'Pending' : h.status==='submitted' ? 'Submitted' : `Graded: ${h.grade}`;
    list.innerHTML += `<div class="hw-item">
      <div class="hw-item-icon" style="background:${h.color}18;color:${h.color}">
        <ion-icon name="${h.icon}"></ion-icon>
      </div>
      <div class="hw-item-body">
        <div class="hw-item-title">${h.title}</div>
        <div class="hw-item-meta">${h.course}</div>
      </div>
      <div class="hw-item-right">
        <div class="hw-deadline">📅 ${h.deadline}</div>
        <span class="hw-status-pill ${pill}">${label}</span>
      </div>
    </div>`;
  });
}
renderHomework();
document.querySelectorAll('.hw-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.hw-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderHomework(tab.dataset.filter);
  });
});

// ── PROGRESS ─────────────────────────────────────────────────────────
function renderProgress() {
  const chart = document.getElementById('gpa-chart');
  const labels = document.getElementById('chart-labels');
  if (chart.dataset.rendered) return;
  chart.dataset.rendered = '1';

  const maxGpa = 4.0;
  const chartH = 140;
  semesterData.forEach(s => {
    const heightPct = (s.gpa / maxGpa) * 100;
    const bar = document.createElement('div');
    bar.className = 'chart-bar-wrap';
    bar.innerHTML = `<span class="chart-bar-label">${s.gpa.toFixed(2)}</span>
      <div class="chart-bar${s.predicted?' predicted':''}" style="height:0" data-h="${heightPct}%"></div>`;
    chart.appendChild(bar);
    const lbl = document.createElement('div');
    lbl.className = `chart-label-item${s.current?' current':s.predicted?' predicted-label':''}`;
    lbl.textContent = s.current ? s.name+' ★' : s.name;
    labels.appendChild(lbl);
  });
  setTimeout(() => {
    document.querySelectorAll('.chart-bar').forEach(b => { b.style.height = b.dataset.h; });
  }, 100);

  // Semester cards
  const cards = document.getElementById('semester-cards');
  if (!cards.dataset.rendered) {
    cards.dataset.rendered = '1';
    semesterData.forEach(s => {
      cards.innerHTML += `<div class="sem-card${s.current?' current-sem':''}">
        <div class="sem-tag">${s.current ? '<span class="current-dot"></span> Current Semester' : s.predicted ? '🔮 Prediction' : '✓ Completed'}</div>
        <div class="sem-name">${s.name}</div>
        <div class="sem-gpa${s.predicted?' predicted-gpa':''}">${s.gpa.toFixed(2)}</div>
        <div class="sem-gpa-label">GPA</div>
        <div class="sem-courses">Courses: <span>${s.courses}</span> · Credits: <span>${s.credits}</span></div>
      </div>`;
    });
  }
}

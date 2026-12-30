// Metropolitan University Student Kiosk
// This is a front-end demonstration. Data and actions are local examples, not a live university system.

const pageInfo = {
  dashboard: ["Home / Dashboard", "Your academic overview at a glance."],
  profile: ["Student Profile", "Review your personal details and academic standing."],
  timetable: ["Timetable & Classes", "Your weekly classes, locations, and instructors."],
  attendance: ["Attendance Tracker", "Monitor attendance and identify courses that need attention."],
  results: ["Results & CGPA", "Review semester grades and cumulative academic performance."],
  fees: ["Fee Status & Payments", "Check your semester charges and payment status."],
  announcements: ["Announcements & Notices", "Read the latest official university updates."],
  documents: ["Document Dispenser", "Select a student document and preview a sample request."],
  help: ["Help & Support", "Find answers and contact the relevant campus department."]
};

const courses = [
  { code: "CS-301", name: "Operating Systems", teacher: "Dr. David Vance", day: "Monday", time: "08:30 – 10:00", room: "Computer Lab 3", attendance: 74.2, grade: "A" },
  { code: "CS-302", name: "Advanced Database Systems", teacher: "Dr. Elena Rostova", day: "Tuesday", time: "12:00 – 13:30", room: "Lecture Hall B-12", attendance: 93.5, grade: "A-" },
  { code: "CS-304", name: "Software Engineering Principles", teacher: "Prof. Marcus Brody", day: "Thursday", time: "14:00 – 15:30", room: "Engineering Hall A-4", attendance: 90.3, grade: "B+" },
  { code: "MATH-205", name: "Linear Algebra & Matrices", teacher: "Dr. Sarah Hogan", day: "Wednesday", time: "08:30 – 10:00", room: "Math Annex 102", attendance: 87.1, grade: "A" },
  { code: "HU-101", name: "Professional Ethics & Society", teacher: "Dr. Anthony Blair", day: "Friday", time: "15:00 – 16:30", room: "Humanities Auditorium", attendance: 96.8, grade: "A" }
];

const notices = [
  { type: "Academic", tag: "EXAM NOTICE", title: "Fall 2024 Final Examination Schedule", date: "November 28, 2024", text: "The final examination schedule is available for students. Please review your assigned dates, times, and examination venues before the examination week.", urgent: true },
  { type: "Fees", tag: "FEE DEADLINE", title: "Spring Semester Fee Voucher", date: "November 25, 2024", text: "Semester fee vouchers can be viewed through the student portal. Please complete payment before the published deadline.", urgent: false },
  { type: "Campus", tag: "CAMPUS UPDATE", title: "Library Winter Break Timings", date: "November 22, 2024", text: "The library will follow revised opening hours during the winter break. Check the campus notice board for the full schedule.", urgent: false },
  { type: "Events", tag: "STUDENT EVENT", title: "Computing Project Showcase", date: "November 20, 2024", text: "Students are invited to present software and computing projects at the annual departmental showcase.", urgent: false }
];

const state = { currentPage: "dashboard", noticeFilter: "All", selectedDocument: "Bona Fide Student Certificate", semester: "Fall 2024", fontScale: 1 };
const pageContent = document.getElementById("pageContent");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function stat(label, value, foot) {
  return `<article class="card stat-card"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`;
}

function setPage(page) {
  if (!pageInfo[page]) return;
  state.currentPage = page;
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  document.getElementById("pageTitle").textContent = pageInfo[page][0];
  document.getElementById("pageSubtitle").textContent = pageInfo[page][1];
  document.getElementById("pageEyebrow").textContent = "STUDENT PORTAL";
  renderPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPage() {
  const renderers = {
    dashboard: renderDashboard, profile: renderProfile, timetable: renderTimetable,
    attendance: renderAttendance, results: renderResults, fees: renderFees,
    announcements: renderAnnouncements, documents: renderDocuments, help: renderHelp
  };
  pageContent.innerHTML = renderers[state.currentPage]();
  attachPageEvents();
}

function renderDashboard() {
  return `
    <div class="grid grid-4">
      ${stat("CUMULATIVE GPA", "3.72 / 4.00", "Dean's Honor List")}
      ${stat("ATTENDANCE RATE", "88.4%", "Above 75% requirement")}
      ${stat("CREDITS COMPLETED", "88 / 134", "65.6% degree progress")}
      ${stat("FEE STATUS", "Paid", "No outstanding balance")}
    </div>
    <div class="section-title"><h2>Quick services</h2><span class="badge">STUDENT SHORTCUTS</span></div>
    <div class="grid grid-3">
      <article class="card"><h3>Academic profile</h3><p>View your student details, programme, and academic advisor.</p><button class="btn btn-light" data-go="profile">Open profile →</button></article>
      <article class="card"><h3>Class schedule</h3><p>Check your upcoming classes, instructors, and room locations.</p><button class="btn btn-light" data-go="timetable">View timetable →</button></article>
      <article class="card"><h3>Official documents</h3><p>Choose a sample enrollment, fee clearance, or grade document.</p><button class="btn btn-light" data-go="documents">Request document →</button></article>
    </div>
    <div class="section-title"><h2>Academic progress</h2><span class="muted">Bachelor of Science · Computer Science</span></div>
    <div class="card">
      <div class="row-between"><strong>Degree completion</strong><strong>65.6%</strong></div>
      <div class="progress"><span style="width:65.6%"></span></div>
      <div class="row-between muted"><span>88 credits completed</span><span>46 credits remaining</span></div>
    </div>
    <div class="section-title"><h2>Latest announcement</h2><button class="btn btn-light" data-go="announcements">All notices →</button></div>
    <article class="card notice-card"><div><span class="badge red">EXAM NOTICE</span></div><h3>Fall 2024 Final Examination Schedule</h3><span class="meta">November 28, 2024 · Examination Office</span><p>The final examination schedule is available. Review your assigned dates, times, and venues before examination week.</p></article>`;
}

function renderProfile() {
  return `
    <div class="grid grid-2">
      <article class="card">
        <div class="profile-avatar">AK</div><h2 style="margin-top:15px">Ayesha Khan</h2><p>Student ID: 2022-CS-184</p><span class="badge green">Verified student · Active</span>
        <div class="section-title"><h2>Personal information</h2></div>
        <div class="data-list">
          <div class="data-row"><span>Programme</span><strong>BS Computer Science</strong></div>
          <div class="data-row"><span>Department</span><strong>Computing & IT</strong></div>
          <div class="data-row"><span>Current semester</span><strong>6th Semester</strong></div>
          <div class="data-row"><span>Enrollment</span><strong>Full-time</strong></div>
          <div class="data-row"><span>University email</span><strong>ayesha.khan@student.edu</strong></div>
        </div>
      </article>
      <article class="card highlight-card">
        <span class="badge">ACADEMIC STANDING</span><h2 style="margin-top:15px">Dean's Honor List</h2><div class="stat-value">3.72 <small>/ 4.00</small></div><p class="muted">Cumulative grade point average</p>
        <hr style="border:0;border-top:1px solid #ffffff30;margin:22px 0">
        <h3>Academic advisor</h3><p class="muted">Dr. Tariq Mahmood</p><p class="muted">Faculty Block C · Room 204</p>
        <button class="btn btn-light" data-action="advisor">View advisor information</button>
      </article>
    </div>
    <div class="section-title"><h2>Student services</h2></div>
    <div class="card"><p>Your contact information and emergency contact details are protected in this demonstration. To make a change, contact the Student Affairs Office.</p><button class="btn btn-primary" data-action="profile-help">Request profile update</button></div>`;
}

function renderTimetable() {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  return `
    <div class="card highlight-card">
      <span class="badge">NEXT CLASS</span><h2 style="margin-top:12px">CS-302: Advanced Database Systems</h2>
      <p class="muted">Tuesday · 12:00 – 13:30 · Lecture Hall B-12</p><p class="muted">Instructor: Dr. Elena Rostova</p>
    </div>
    <div class="section-title"><h2>Weekly class schedule</h2><span class="muted">Spring term · Sample timetable</span></div>
    <div class="grid grid-2">
      ${days.map(day => {
        const dayCourses = courses.filter(course => course.day === day);
        return `<article class="card"><div class="row-between"><h3>${day}</h3><span class="badge">${dayCourses.length} class${dayCourses.length === 1 ? "" : "es"}</span></div>
        ${dayCourses.length ? dayCourses.map(course => `<div class="data-row"><div><strong>${course.name}</strong><p>${course.code} · ${course.room}</p><small class="muted">${course.teacher}</small></div><span class="course-time">${course.time}</span></div>`).join("") : `<p class="muted">No classes scheduled.</p>`}</article>`;
      }).join("")}
    </div>`;
}

function renderAttendance() {
  return `
    <div class="grid grid-3">
      ${stat("OVERALL ATTENDANCE", "88.4%", "Above minimum requirement")}
      ${stat("COURSES ENROLLED", "5", "Current semester")}
      ${stat("COURSES AT RISK", "1", "Needs attention")}
    </div>
    <div class="section-title"><h2>Attendance by course</h2><span class="muted">Minimum requirement: 75%</span></div>
    <div class="card table-wrap"><table><thead><tr><th>Course</th><th>Attended</th><th>Attendance</th><th>Status</th></tr></thead><tbody>
      ${courses.map(c => `<tr><td><strong>${c.code}</strong><br>${c.name}</td><td>${Math.round(c.attendance * 0.31)} / 31</td><td><strong>${c.attendance}%</strong><div class="progress"><span style="width:${c.attendance}%"></span></div></td><td><span class="badge ${c.attendance < 75 ? "red" : "green"}">${c.attendance < 75 ? "At risk" : "Good standing"}</span></td></tr>`).join("")}
    </tbody></table></div>
    <div class="notice" style="margin-top:16px">If you believe an attendance entry is incorrect, contact your course instructor or the Academic Registrar with supporting information.</div>`;
}

function renderResults() {
  const terms = {
    "Fall 2024": [["CS-301","Operating Systems","A","4"],["CS-302","Database Systems","A-","4"],["CS-303","Computer Networks","A","4"],["CS-305","Theory of Automata","B+","3"],["HUM-201","Technical Report Writing","A","3"]],
    "Spring 2024": [["CS-201","Data Structures","A-","4"],["CS-202","Computer Architecture","B+","4"],["MATH-201","Discrete Mathematics","A","3"],["ENG-202","Communication Skills","A","3"]]
  };
  const rows = terms[state.semester] || terms["Fall 2024"];
  return `
    <div class="grid grid-3">
      ${stat("CUMULATIVE GPA", "3.72 / 4.00", "Current CGPA")}
      ${stat("SEMESTER GPA", state.semester === "Fall 2024" ? "3.85" : "3.68", "Selected semester")}
      ${stat("ACADEMIC STATUS", "Good", "No academic warnings")}
    </div>
    <div class="section-title"><h2>Semester results</h2><select id="semesterSelect"><option ${state.semester === "Fall 2024" ? "selected" : ""}>Fall 2024</option><option ${state.semester === "Spring 2024" ? "selected" : ""}>Spring 2024</option></select></div>
    <div class="card table-wrap"><table><thead><tr><th>Course code</th><th>Course title</th><th>Grade</th><th>Credit hours</th><th>Result</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td>${r[0]}</td><td><strong>${r[1]}</strong></td><td><strong>${r[2]}</strong></td><td>${r[3]}</td><td><span class="badge green">Passed</span></td></tr>`).join("")}
    </tbody></table></div>
    <div style="margin-top:15px"><button class="btn btn-navy" data-action="print-results">Print results summary</button></div>`;
}

function renderFees() {
  return `
    <div class="grid grid-3">
      ${stat("CURRENT SEMESTER", "Fall 2024", "Fee account overview")}
      ${stat("TOTAL FEE", "PKR 85,000", "Tuition and university charges")}
      ${stat("PAYMENT STATUS", "Paid", "No outstanding dues")}
    </div>
    <div class="grid grid-2" style="margin-top:16px">
      <article class="card"><h2>Fee summary</h2><div class="data-list">
        <div class="data-row"><span>Tuition fee</span><strong>PKR 65,000</strong></div>
        <div class="data-row"><span>Examination fee</span><strong>PKR 8,000</strong></div>
        <div class="data-row"><span>Library & student services</span><strong>PKR 12,000</strong></div>
        <div class="data-row"><strong>Total paid</strong><strong>PKR 85,000</strong></div>
      </div><span class="badge green">Payment received · Demo record</span></article>
      <article class="card"><h2>Payment options</h2><p>In a live university portal, payments would be securely processed by the institution's approved payment provider.</p><button class="btn btn-primary" data-action="fee-voucher">View fee voucher</button> <button class="btn btn-light" data-action="fee-help">Payment help</button></article>
    </div>`;
}

function renderAnnouncements() {
  const filtered = state.noticeFilter === "All" ? notices : notices.filter(n => n.type === state.noticeFilter);
  return `
    <div class="filter-row">${["All","Academic","Fees","Campus","Events"].map(f => `<button class="filter-button ${state.noticeFilter === f ? "active" : ""}" data-filter="${f}">${f}</button>`).join("")}</div>
    <div class="grid">
      ${filtered.map(n => `<article class="card notice-card"><div class="row-between"><span class="badge ${n.urgent ? "red" : ""}">${n.tag}</span><span class="meta">${n.date}</span></div><h3>${n.title}</h3><p>${n.text}</p><div><button class="btn btn-light" data-action="notice-detail">Read notice</button></div></article>`).join("")}
      ${filtered.length === 0 ? `<article class="card">No notices found in this category.</article>` : ""}
    </div>`;
}

function renderDocuments() {
  const docs = [
    ["Bona Fide Student Certificate","Proof of current enrollment for official use."],
    ["Official Semester Grade Slip","A summary of semester courses and grades."],
    ["Fee Clearance Certificate","Confirms that the student fee account is clear."],
    ["Conduct Verification Letter","A student conduct confirmation request."]
  ];
  return `
    <div class="grid grid-2">
      <article class="card"><h2>Available documents</h2><p>Select a document to prepare a sample request.</p>
        ${docs.map(d => `<div class="document-option ${state.selectedDocument === d[0] ? "selected" : ""}" data-document="${d[0]}"><strong>${d[0]}</strong><small>${d[1]}</small></div>`).join("")}
      </article>
      <article class="card"><span class="badge green">READY TO PREVIEW</span><h2 style="margin-top:14px">Document request</h2><p>Selected document</p><h3 id="selectedDocumentName">${state.selectedDocument}</h3>
        <div class="notice">This is a front-end sample. A real document would be generated only after university verification and authorization.</div>
        <div class="data-list" style="margin:16px 0"><div class="data-row"><span>Student</span><strong>Ayesha Khan</strong></div><div class="data-row"><span>Student ID</span><strong>2022-CS-184</strong></div><div class="data-row"><span>Copies</span><strong>1</strong></div></div>
        <button class="btn btn-navy" data-action="document-request">Prepare document request</button> <button class="btn btn-light" data-action="document-print">Print preview</button>
      </article>
    </div>`;
}

function renderHelp() {
  const faqs = [
    ["How can I check my examination eligibility?","Open Attendance Tracker and review each course. If your attendance record is incorrect, contact the Academic Registrar or your course instructor."],
    ["How do I pay my semester fee?","Open Fee Status & Payments to review your voucher. Follow the payment instructions issued by the university."],
    ["How can I request an official document?","Open Document Dispenser, select the required document, and prepare a request. Official issuance requires university verification."],
    ["What should I do if I forget my password?","Contact the IT Helpdesk through the official university support channel. Do not share your password with anyone."]
  ];
  return `
    <div class="grid grid-2">
      <article class="card"><h2>Frequently asked questions</h2><p>Choose a question to see its answer.</p>
        ${faqs.map((f,i) => `<div class="faq-item"><button class="faq-question" type="button">${i+1}. ${f[0]} <span>＋</span></button><div class="faq-answer">${f[1]}</div></div>`).join("")}
      </article>
      <article class="card"><h2>Department directory</h2>
        <div class="data-row"><div><strong>Academic Registrar</strong><p>Enrollment, transcripts, examinations</p></div><strong>Ext. 2201</strong></div>
        <div class="data-row"><div><strong>Bursar & Accounts</strong><p>Fee vouchers and payments</p></div><strong>Ext. 2410</strong></div>
        <div class="data-row"><div><strong>IT Helpdesk</strong><p>Login and kiosk technical support</p></div><strong>Ext. 4357</strong></div>
        <div class="data-row"><div><strong>Campus Security</strong><p>Urgent campus assistance</p></div><strong>9111</strong></div>
        <button class="btn btn-primary" data-action="support">Contact support desk</button>
      </article>
    </div>`;
}

function attachPageEvents() {
  document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => setPage(button.dataset.go)));
  document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => { state.noticeFilter = button.dataset.filter; renderPage(); }));
  document.querySelectorAll("[data-document]").forEach(option => option.addEventListener("click", () => { state.selectedDocument = option.dataset.document; renderPage(); }));
  document.querySelectorAll(".faq-question").forEach(button => button.addEventListener("click", () => button.parentElement.classList.toggle("open")));
  const semesterSelect = document.getElementById("semesterSelect");
  if (semesterSelect) semesterSelect.addEventListener("change", event => { state.semester = event.target.value; renderPage(); });
  document.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", () => handleAction(button.dataset.action)));
}

function handleAction(action) {
  const messages = {
    advisor: "Advisor details are available through the Academic Office.",
    "profile-help": "Profile update request prepared. Please visit Student Affairs.",
    "print-results": "Print preview is ready in this browser.",
    "fee-voucher": "Sample fee voucher opened for review.",
    "fee-help": "Please contact Bursar & Accounts, Extension 2410.",
    "notice-detail": "This notice is displayed in the demonstration portal.",
    "document-request": "Your sample document request has been prepared.",
    "document-print": "Use your browser's print dialog to print this preview.",
    support: "Please contact the IT Helpdesk at Extension 4357."
  };
  if (action === "print-results" || action === "document-print") window.print();
  showToast(messages[action] || "This is a demonstration action.");
}

document.getElementById("navigation").addEventListener("click", event => {
  const button = event.target.closest("[data-page]");
  if (button) setPage(button.dataset.page);
});

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  if (!username || !password) {
    document.getElementById("loginMessage").textContent = "Please enter both your student ID and password.";
    return;
  }
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  setPage("dashboard");
});

document.getElementById("endSession").addEventListener("click", () => {
  document.getElementById("app").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("password").value = "";
  document.getElementById("loginMessage").textContent = "Your demo session has ended.";
});

document.getElementById("fontUp").addEventListener("click", () => {
  state.fontScale = Math.min(1.15, state.fontScale + 0.05);
  document.documentElement.style.fontSize = `${state.fontScale * 14}px`;
});
document.getElementById("fontDown").addEventListener("click", () => {
  state.fontScale = Math.max(0.9, state.fontScale - 0.05);
  document.documentElement.style.fontSize = `${state.fontScale * 14}px`;
});
document.getElementById("languageButton").addEventListener("click", () => showToast("English is the available demo language."));

function updateClock() {
  document.getElementById("clock").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
updateClock();
window.setInterval(updateClock, 30000);

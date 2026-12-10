const state = {
  page: "dashboard",
  session: null,
  cart: { "Chicken shawarma wrap": 1, "Fresh orange juice": 1 },
  notificationOpen: false,
  quizAnswers: {},
};

const pageCatalog = {
  dashboard: ["Dashboard", "⌂"],
  courses: ["Courses & lessons", "▣"],
  quizzes: ["Results & quizzes", "✓"],
  posts: ["Homework", "▤"],
  timetable: ["Timetable", "▦"],
  cafeteria: ["Cafeteria ordering", "♨"],
  rewards: ["Cafeteria rewards", "★"],
  wallet: ["Calling Wallet", "◉"],
  marks: ["Results", "▥"],
  record: ["Certificates", "♢"],
  notifications: ["Notifications", "♟"],
  report: ["Student support", "!"],
  chat: ["Support messages", "◯"],
  lostfound: ["Lost & Found", "⌕"],
  profile: ["Profile", "○"],
  staffDashboard: ["Staff dashboard", "⌂"],
  teaching: ["Teaching & learning", "▣"],
  studentLearning: ["Student learning overview", "▥"],
  homeworkAdmin: ["Homework management", "▤"],
  supportRequests: ["Student support requests", "◯"],
  activities: ["School activities", "☆"],
  specialStudents: ["Authorized student support", "◇"],
  supportPlans: ["Support plans", "▤"],
  accommodations: ["Educational accommodations", "✓"],
  adminDashboard: ["Administration dashboard", "⌂"],
  schoolOverview: ["School overview", "▦"],
  reports: ["Reports & analytics", "▥"],
  peopleStats: ["Student & staff statistics", "♙"],
  approvals: ["Approvals", "✓"],
  monitoring: ["School monitoring", "◉"],
  students: ["Student management", "♙"],
  staffManagement: ["Staff management", "♟"],
  services: ["School services", "▣"],
  cafeteriaAdmin: ["Cafeteria management", "♨"],
  requestsReports: ["Requests & reports", "▤"],
  systemSettings: ["System settings", "⚙"],
  confidentialRecords: ["Confidential student records", "▣"],
  supportPlansAdmin: ["Support plans", "▤"],
  accommodationsAdmin: ["Educational accommodations", "✓"],
  supportRequestsAdmin: ["Support requests", "◯"],
  accessManagement: ["Authorized access management", "♙"],
};

const roleNames = {
  student: "Demo Student",
  teacher: "Demo Teacher",
  specialTeacher: "Demo Specialist",
  principal: "Demo Principal",
  schoolAdmin: "Demo Administrator",
  specialAdmin: "Demo Special Education Admin",
};

const menu = [
  { name: "Chicken shawarma wrap", category: "Meals", price: 9 },
  { name: "Grilled halloumi sandwich", category: "Meals", price: 8 },
  { name: "Rice with chicken machboos", category: "Meals", price: 12 },
  { name: "Falafel box", category: "Snacks", price: 7 },
  { name: "Fruit cup", category: "Snacks", price: 5 },
  { name: "Zaatar manakish", category: "Snacks", price: 4 },
  { name: "Oat & date bar", category: "Snacks", price: 3 },
  { name: "Laban", category: "Drinks", price: 2 },
  { name: "Fresh orange juice", category: "Drinks", price: 5 },
  { name: "Water 500 ml", category: "Drinks", price: 1 },
];

function dashboard() {
  return `
    <div class="dashboard-hero">
      <div class="hero-profile">
        <div class="avatar large">DS</div>
        <div>
          <span class="hero-kicker">STUDENT DASHBOARD</span>
          <h2>Welcome back, Demo Student</h2>
          <p>Sample School · Grade 8 <span>·</span> Wednesday, 10 December</p>
        </div>
      </div>
      <button class="hero-button" data-page="timetable">My timetable <span>→</span></button>
    </div>

    <div class="dashboard-grid">
      <section class="dashboard-card">
        <div class="card-heading">
          <h3><span class="heading-icon blue">▦</span> Today's lessons</h3>
          <button class="text-button" data-page="timetable">Full timetable</button>
        </div>
        <div class="lesson-list">
          ${lessonRow("P1", "07:15 – 08:00", "Arabic", "Teacher Fatima", "Room 12", "emerald")}
          ${lessonRow("P2", "08:05 – 08:50", "Mathematics", "Teacher Omar", "Room 8", "indigo")}
          ${lessonRow("P3", "08:55 – 09:40", "Science", "Teacher Mariam", "Lab 2", "teal")}
          ${lessonRow("P4", "10:00 – 10:45", "English", "Teacher Noor", "Room 14", "sky")}
        </div>
      </section>

      <section class="dashboard-card">
        <div class="card-heading">
          <h3><span class="heading-icon amber">★</span> Latest results</h3>
          <button class="text-button" data-page="marks">All marks</button>
        </div>
        <div class="result-list">
          ${resultRow("Unit 3 Mathematics", "Mathematics", "18 / 20", "90")}
          ${resultRow("English paragraph writing", "English", "16 / 20", "80")}
          ${resultRow("Science practical", "Science", "19 / 20", "95")}
        </div>
      </section>

      <section class="dashboard-card">
        <div class="card-heading">
          <h3><span class="heading-icon orange">♨</span> Cafeteria</h3>
          <button class="small-button" data-page="cafeteria">Order food</button>
        </div>
        <div class="cafeteria-preview">
          <div class="order-preview"><span>12:40 · Break 2</span><strong>Preparing</strong></div>
          <div class="order-preview"><span>10:40 · Break 1</span><strong class="success-text">Collected</strong></div>
        </div>
      </section>

      <section class="dashboard-card">
        <div class="card-heading">
          <h3><span class="heading-icon purple">▣</span> Learning progress</h3>
          <button class="text-button" data-page="courses">Explore courses</button>
        </div>
        <div class="course-progress">
          ${courseProgress("Digital Citizenship", "3 of 3 modules", "100%", "complete")}
          ${courseProgress("Algebra Foundations", "2 of 4 modules", "50%", "")}
        </div>
      </section>
    </div>`;
}

function lessonRow(period, time, subject, teacher, room, tone) {
  return `<div class="lesson-row">
    <div class="period"><strong>${period}</strong><span>${time}</span></div>
    <span class="subject-dot ${tone}"></span>
    <div class="lesson-name"><strong>${subject}</strong><span>${teacher} · ${room}</span></div>
  </div>`;
}

function resultRow(title, subject, score, percent) {
  return `<div class="result-row">
    <div class="result-top"><strong>${title}</strong><span>${score} · ${percent}%</span></div>
    <small>${subject}</small>
    <div class="progress-track"><span style="width:${percent}%"></span></div>
  </div>`;
}

function courseProgress(title, detail, percent, status) {
  return `<div class="course-progress-row">
    <div class="course-thumb ${status}">▣</div>
    <div class="course-progress-copy"><strong>${title}</strong><span>${detail}</span></div>
    <strong>${percent}</strong>
  </div>`;
}

function coursesPage() {
  const cards = [
    ["human-behaviour", "Introduction to Human Behaviour", "Social Studies", "Certificate", "Why people act the way they do: needs, habits and how we work in groups.", "3 modules"],
    ["school-safety", "Behaviour-Based Safety at School", "Physical Education", "Certificate", "Spot hazards, act safely in labs and know what to do in an emergency.", "3 modules"],
    ["robotics-basics", "Understanding Robotics Architecture", "Computing", "Certificate", "Sensors, controllers and actuators: how a robot senses, thinks and acts.", "3 modules"],
    ["digital-citizenship", "Digital Citizenship and Online Safety", "Computing", "Certificate", "Protect your accounts, spot scams and be a respectful online citizen.", "3 modules"],
    ["math-algebra", "Algebra Foundations", "Mathematics", "Diploma", "Expressions, equations and straight-line graphs step by step.", "4 modules"],
    ["english-writing", "Effective English Writing", "English", "Certificate", "Plan, structure and polish paragraphs and essays.", "3 modules"],
  ];
  return `
    <div class="page-heading">
      <div><span class="eyebrow">YOUR DASHBOARD</span><h2>Courses &amp; Certificates</h2></div>
      <button class="outline-button" id="view-certificates">View certificates</button>
    </div>
    <div class="stats-grid">
      ${statCard("▣", "2", "Courses completed")}
      ${statCard("◷", "65%", "Completion rate")}
      ${statCard("★", "86%", "Average score")}
      ${statCard("♢", "2", "Certificates claimed")}
    </div>
    <div class="tabs">
      <button class="tab active" data-course-tab="explore">Explore courses</button>
      <button class="tab" data-course-tab="progress">In progress <span>2</span></button>
      <button class="tab" data-course-tab="completed">Completed <span>2</span></button>
      <button class="tab" data-course-tab="saved">Saved <span>1</span></button>
    </div>
    <div class="course-grid" id="course-grid">
      ${cards.map((c, i) => courseCard(c, i)).join("")}
    </div>`;
}

function statCard(icon, value, label) {
  return `<div class="stat-card"><span>${icon}</span><div><strong>${value}</strong><small>${label}</small></div></div>`;
}

function courseCard(c, i) {
  const [key, title, subject, kind, blurb, modules] = c;
  const tone = ["green", "amber", "violet", "sky", "indigo", "pink"][i];
  return `<article class="course-card">
    <div class="course-cover ${tone}"><span>${["HB","BS","RB","DC","AF","EW"][i]}</span></div>
    <div class="course-card-body">
      <span class="course-kind">${kind} · ${subject}</span>
      <h3>${title}</h3>
      <p>${blurb}</p>
      <small>${modules} · 90–140 mins</small>
      <div class="course-actions">
        <button class="primary-button start-course" data-course="${key}">Start learning</button>
        <button class="icon-button save-course" aria-label="Save ${title}" data-course="${key}">♡</button>
      </div>
    </div>
  </article>`;
}

function timetablePage() {
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday"];
  const periods = [
    ["P1","07:15 – 08:00"],
    ["P2","08:05 – 08:50"],
    ["P3","08:55 – 09:40"],
    ["P4","10:00 – 10:45"],
    ["P5","10:50 – 11:35"],
    ["P6","11:55 – 12:40"],
  ];
  const classes = [
    ["Arabic","Mathematics","English","Science","Social Studies",""],
    ["Science","English","Arabic","PE","Mathematics","Art"],
  ];
  return `
    <div class="page-heading"><div><span class="eyebrow">GRADE 8 · CLASS 8-A</span><h2>My timetable</h2></div></div>
    <div class="table-scroll">
      <table class="timetable-table">
        <thead><tr><th>Period</th>${days.map(d => `<th>${d}</th>`).join("")}</tr></thead>
        <tbody>${periods.map((p,i) => `<tr><th><strong>${p[0]}</strong><small>${p[1]}</small></th>${days.map((d,j) => {
          const subjects = [classes[0],classes[1],["Mathematics","Science","Arabic","English","PE","Computing"],["Arabic","English","Mathematics","Science","Islamic Education","Social Studies"],["English","Mathematics","Art","Science","Arabic",""]];
          const subject = subjects[j][i];
          return subject ? `<td><div class="tt-cell ${subject.toLowerCase().replaceAll(" ","-")}"><strong>${subject}</strong><span>${j % 2 ? "Room " : "Lab "}${10+i}</span></div></td>` : "<td><span class=\"free-slot\"></span></td>";
        }).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>`;
}

function cafeteriaPage() {
  const categories = ["Meals","Snacks","Drinks"];
  return `
    <div class="page-heading"><div><span class="eyebrow">CAFETERIA</span><h2>Place an order</h2></div></div>
    <div class="cafeteria-layout">
      <div class="menu-section">
        ${categories.map(cat => `<section class="menu-category"><h3>${cat}</h3><div class="menu-grid">${menu.filter(m => m.category === cat).map(m => `
          <article class="menu-item">
            <div><strong>${m.name}</strong><span>AED ${m.price.toFixed(2)}</span></div>
            <div class="quantity-control"><button data-menu="${m.name}" data-quantity-action="-">−</button><span>${state.cart[m.name] || 0}</span><button data-menu="${m.name}" data-quantity-action="+">+</button></div>
          </article>`).join("")}</div></section>`).join("")}
      </div>
      <aside class="order-panel">
        <h3>My order</h3>
        <div id="cart-lines">${cartLines()}</div>
        <button class="primary-button full" id="place-order">Place order</button>
      </aside>
    </div>`;
}

function cartLines() {
  let total = 0;
  const lines = Object.entries(state.cart).filter(([,qty]) => qty > 0).map(([name,qty]) => {
    const item = menu.find(m => m.name === name);
    total += item ? item.price * qty : 0;
    return `<div class="cart-line"><span>${qty} × ${name}</span><strong>AED ${(item.price * qty).toFixed(2)}</strong></div>`;
  }).join("");
  return `${lines || "<p class=\"muted\">No items yet</p>"}<div class="cart-total\"><span>Total</span><strong>AED ${total.toFixed(2)}</strong></div>`;
}

function simpleListPage(page) {
  if (page === "posts") return postsPage();
  if (page === "quizzes") return quizzesPage();
  if (page === "marks") return marksPage();
  if (page === "record") return recordPage();
  if (page === "notifications") return notificationsPage();
  if (page === "report") return reportPage();
  if (page === "chat") return chatPage();
  if (page === "lostfound") return lostFoundPage();
  if (page === "profile") return profilePage();
  if (page === "rewards") return rewardsPage();
  if (page === "wallet") return walletPage();
  return "";
}

function postsPage() {
  return `<div class="page-heading"><div><span class="eyebrow">CLASS 8-A</span><h2>Lessons &amp; Homework</h2></div></div>
    <div class="two-column">
      <section class="content-card"><h3>Homework <span class="count">3</span></h3>
        ${postCard("Algebra practice set","Mathematics","Complete questions 1–20","Due 12 Dec")}
        ${postCard("Science lab reflection","Science","Write a short report about the practical","Due 13 Dec")}
        ${postCard("Reading response","English","Read chapter 4 and answer the questions","Due 15 Dec")}
      </section>
      <section class="content-card"><h3>Lessons <span class="count">3</span></h3>
        ${postCard("Introduction to linear equations","Mathematics","Lesson notes and worked examples")}
        ${postCard("The solar system","Science","Slides and revision video")}
        ${postCard("Formal and informal writing","English","Writing guide")}
      </section>
    </div>`;
}

function postCard(title, subject, detail, due) {
  return `<article class="post-card"><span class="course-kind">${subject}</span><h4>${title}</h4><p>${detail}</p>${due ? `<small class="due">Due ${due}</small>` : ""}</article>`;
}

function quizzesPage() {
  return `<div class="page-heading"><div><span class="eyebrow">CLASS 8-A</span><h2>Teacher quizzes</h2></div></div>
    <div class="two-column">
      <section class="content-card"><h3>To do <span class="count">2</span></h3>
        ${quizCard("Linear equations", "Mathematics", "10 questions", "Due 12 Dec")}
        ${quizCard("Digital safety", "Computing", "8 questions", "Due 14 Dec")}
      </section>
      <section class="content-card"><h3>Completed <span class="count">2</span></h3>
        ${quizResult("Fractions review","Mathematics","90","Passed")}
        ${quizResult("Human biology","Science","75","Passed")}
      </section>
    </div>
    <div class="modal" id="quiz-modal" aria-hidden="true"></div>`;
}

function quizCard(title, subject, count, due) {
  return `<article class="post-card"><span class="course-kind">${subject}</span><h4>${title}</h4><p>${count} · Pass mark 80%</p><div class="post-footer"><small>${due}</small><button class="primary-button start-quiz" data-title="${title}">Start quiz</button></div></article>`;
}

function quizResult(title,subject,score,status) {
  return `<article class="post-card quiz-result"><div><span class="course-kind">${subject}</span><h4>${title}</h4></div><div class="score">${score}%<small>${status}</small></div></article>`;
}

function marksPage() {
  const marks = [
    ["Unit 3 Mathematics","Mathematics","18 / 20","90%","8 Dec"],
    ["English paragraph writing","English","16 / 20","80%","5 Dec"],
    ["Science practical","Science","19 / 20","95%","3 Dec"],
    ["Islamic Education test","Islamic Education","17 / 20","85%","28 Nov"],
  ];
  return `<div class="page-heading"><div><span class="eyebrow">ACADEMIC RESULTS</span><h2>Marks</h2></div></div>
    <div class="table-card"><table class="data-table"><thead><tr><th>Test</th><th>Date</th><th>Score</th><th>Percentage</th></tr></thead><tbody>${marks.map(m => `<tr><td><strong>${m[0]}</strong><small>${m[1]}</small></td><td>${m[4]}</td><td>${m[2]}</td><td><div class="score-bar"><span style="width:${m[3]}"></span></div><strong>${m[3]}</strong></td></tr>`).join("")}</tbody></table></div>`;
}

function recordPage() {
  return `<div class="page-heading"><div><span class="eyebrow">STUDENT RECORD</span><h2>Certificates &amp; Conduct</h2></div></div>
    <div class="record-banner"><span class="heading-icon emerald">♢</span><div><strong>Good standing</strong><p>No active violations. Keep up the excellent work.</p></div></div>
    <div class="stats-grid">${statCard("★","86%","Test average")}${statCard("✓","2","Quizzes passed")}${statCard("♢","2","Certificates")}${statCard("!","0","Violations")}</div>
    <div class="certificate-grid">
      ${certificateCard("Outstanding Academic Excellence","Excellence","Awarded 2 December")}
      ${certificateCard("Perfect Attendance","Attendance","Awarded 20 November")}
    </div>`;
}

function certificateCard(title, category, date) {
  return `<article class="certificate-card"><div class="certificate-seal">HUB</div><span>${category}</span><h3>${title}</h3><p>Demo Student</p><small>${date}</small><button class="outline-button">Preview certificate</button></article>`;
}

function notificationsPage() {
  if (state.session.role !== "student") {
    const items = state.session.workspace === "admin"
      ? [
        ["approval", "Approval pending", "A sample school item is ready for review.", "Open approvals"],
        ["report", "School report available", "Sample administration reporting has been updated.", "Open reports"],
        ["service", "Service review reminder", "Review the sample school service overview.", "Open services"],
      ]
      : [
        ["homework", "Homework review due", "Sample class submissions are ready to review.", "Open homework"],
        ["activity", "Activity briefing", "A sample school activity is coming up.", "View activities"],
        ["support", "Support request assigned", "A sample student support request is awaiting review.", "Open requests"],
      ];
    return `<div class="page-heading"><div><span class="eyebrow">NEW UPDATES</span><h2>Notifications</h2></div><button class="outline-button" id="mark-read">Mark all as read</button></div>
      <div class="notification-list">${items.map(item => notificationItem(...item, "Unread")).join("")}</div>`;
  }
  return `<div class="page-heading"><div><span class="eyebrow">NEW UPDATES</span><h2>Notifications</h2></div><button class="outline-button" id="mark-read">Mark all as read</button></div>
    <div class="notification-list">
      ${notificationItem("fine","Sample reminder","A demonstration notice is available in this preview.","View details","Unread")}
      ${notificationItem("certificate","Certificate ready","Your school certificate is ready to download.","View certificate","Unread")}
      ${notificationItem("homework","Homework due","Algebra practice set is due on 12 December.","View homework","Unread")}
    </div>`;
}

function notificationItem(kind,title,detail,action,status) {
  return `<article class="notification-item"><span class="notification-icon ${kind}">${kind === "certificate" ? "♢" : kind === "fine" ? "!": "▤"}</span><div><strong>${title}</strong><p>${detail}</p><button class="text-button">${action}</button></div><span class="unread-pill">${status}</span></article>`;
}

function reportPage() {
  return `<div class="page-heading"><div><span class="eyebrow">CONFIDENTIAL SUPPORT</span><h2>Report a problem</h2></div></div>
    <div class="safety-banner"><strong>You are not alone.</strong><p>This sample form does not send or store reports. A production support service would require authorized access controls.</p></div>
    <form class="form-card" id="report-form">
      <label>What happened?<select><option>Bullying</option><option>Bad words or insults</option><option>Someone hurt me</option><option>Took or broke my things</option><option>Something else</option></select></label>
      <label>Who did it?<input type="text" placeholder="Student name or class"></label>
      <label>Where did it happen?<input type="text" placeholder="Playground, classroom, bus, online"></label>
      <label>Tell us what happened<textarea rows="5" placeholder="Write what happened and if anyone saw it"></textarea></label>
      <button type="submit" class="primary-button">Send to my school</button>
    </form>`;
}

function chatPage() {
  return `<div class="page-heading"><div><span class="eyebrow">STUDENT SUPPORT</span><h2>Chat with school</h2></div><button class="primary-button" id="new-chat">+ New message</button></div>
    <div class="chat-layout">
      <aside class="chat-list"><article class="chat-thread active"><strong>My timetable</strong><span>School Admin · 8 Dec</span><small>Waiting for a reply</small></article><article class="chat-thread"><strong>Cafeteria break time</strong><span>Cafeteria · 5 Dec</span></article></aside>
      <section class="chat-window"><div class="chat-header"><div><strong>My timetable</strong><small>Send to School Admin</small></div><span class="status-pill">Open</span></div><div class="messages"><div class="message sent"><strong>You</strong><p>I would like to change my Wednesday timetable.</p><small>8 Dec · 10:20</small></div><div class="message received"><strong>School Administration</strong><p>Thank you. Please wait while we check your class schedule.</p><small>8 Dec · 11:05</small></div></div><form class="message-form" id="message-form"><input placeholder="Write a message…"><button type="submit">Send</button></form></section>
    </div>`;
}

function lostFoundPage() {
  return `<div class="page-heading"><div><span class="eyebrow">SCHOOL SERVICES</span><h2>Lost &amp; Found</h2></div><button class="primary-button" id="report-item">+ Report an item</button></div>
    <div class="tabs"><button class="tab active">Found items <span>3</span></button><button class="tab">My reports</button></div>
    <div class="lost-grid">
      ${lostCard("Blue water bottle","Cafeteria","Found 9 Dec")}
      ${lostCard("Black school bag","Library","Found 8 Dec")}
      ${lostCard("Silver calculator","Classroom","Found 7 Dec")}
    </div>`;
}

function lostCard(title,place,date) {
  return `<article class="lost-card"><span class="lost-icon">⌕</span><div><span class="status-pill">Found</span><h3>${title}</h3><p>${place} · ${date}</p><button class="outline-button">This is mine</button></div></article>`;
}

function profilePage() {
  return `<div class="page-heading"><div><span class="eyebrow">STUDENT ACCOUNT</span><h2>Profile</h2></div></div>
    <section class="profile-card"><div class="avatar profile-avatar">${state.session.role === "student" ? "DS" : "DM"}</div><div><h3>${roleNames[state.session.role]}</h3><p>${state.session.roleLabel} · Demonstration profile</p></div></section>
    <div class="profile-details"><div><span>Account type</span><strong>Demo preview</strong></div><div><span>Identity provider</span><strong>Not connected</strong></div><div><span>School</span><strong>Sample School</strong></div><div><span>Permissions</span><strong>Role-limited demo access</strong></div></div>`;
}

function rewardsPage() {
  return `<div class="page-heading"><div><span class="eyebrow">CAFETERIA REWARDS</span><h2>My rewards</h2></div><span class="status-pill">Demo points</span></div>
    <div class="rewards-hero"><div><span class="eyebrow">AVAILABLE POINTS</span><strong>240 <small>pts</small></strong><p>Earn points for sample cafeteria orders. Points have no cash value.</p></div><span class="rewards-mark">★</span></div>
    <div class="section-head"><h2>Rewards to explore</h2><span>Preview only · no redemption</span></div>
    <div class="course-grid">${rewardCard("Free fruit cup", "180 points", "A healthy break-time snack.")}${rewardCard("Reusable water bottle", "400 points", "A school-day essential.")}${rewardCard("Breakfast combo", "300 points", "A sample meal reward.")}</div>`;
}

function rewardCard(title, points, detail) {
  return `<article class="content-card reward-card"><span class="heading-icon amber">★</span><h3>${title}</h3><p>${detail}</p><div class="reward-bottom"><strong>${points}</strong><button class="outline-button" data-action="wallet.demo">Preview reward</button></div></article>`;
}

function walletPage() {
  return `<div class="page-heading"><div><span class="eyebrow">CALLING WALLET</span><h2>Family calling wallet</h2></div><span class="status-pill">Not connected</span></div>
    <div class="wallet-card"><span>DEMO BALANCE</span><strong>AED 0.00</strong><p>Calling services and top-ups are not connected in this demonstration.</p><button class="primary-button" data-action="wallet.demo">Preview wallet options</button></div>
    <section class="content-card wallet-info"><h3>How this section would work</h3><p>With authorized services connected, a family could review calling credit and transaction history. No payment or top-up can be made here.</p><div class="profile-details"><div><span>Recent activity</span><strong>No connected transactions</strong></div><div><span>Payment provider</span><strong>Not configured</strong></div></div></section>`;
}

function staffDashboard() {
  return `<div class="dashboard-hero"><div class="hero-profile"><div class="avatar large">DT</div><div><span class="hero-kicker">SCHOOL STAFF WEB</span><h2>Welcome, ${roleNames[state.session.role].replace("Demo ", "")}</h2><p>Teaching workspace · Wednesday, 10 December</p></div></div><button class="hero-button" data-page="teaching">Open teaching plan <span>→</span></button></div>
    <div class="stats-grid">${statCard("▣", "4", "Classes today")}${statCard("▤", "12", "Homework to review")}${statCard("◯", "3", "Support requests")}${statCard("☆", "2", "Upcoming activities")}</div>
    <div class="dashboard-grid"><section class="dashboard-card"><div class="card-heading"><h3>Teaching &amp; learning</h3><button class="text-button" data-page="teaching">Open</button></div>${postCard("Grade 8 Mathematics","Class 8-A","Linear equations · Lesson 4")}${postCard("Grade 7 Science","Class 7-B","Plant systems · Lab preparation")}</section>
    <section class="dashboard-card"><div class="card-heading"><h3>Needs your attention</h3><button class="text-button" data-page="supportRequests">View requests</button></div>${postCard("Homework review","12 submissions","Mathematics practice set")}${postCard("Student support","3 open requests","Review through authorized school channels")}</section></div>`;
}

function staffPage(page) {
  const content = {
    teaching: ["TEACHING & LEARNING", "Classroom workspace", [
      ["Grade 8 Mathematics", "Class 8-A", "Linear equations · Lesson 4"],
      ["Grade 7 Science", "Class 7-B", "Plant systems · Lab preparation"],
      ["Grade 9 English", "Class 9-C", "Reading comprehension · Unit 2"],
    ], "homework.manage", "Open lesson"],
    studentLearning: ["LEARNING OVERVIEW", "Student learning overview", [
      ["Learner A · Class 8-A", "Mathematics", "On track · 82% sample progress"],
      ["Learner B · Class 8-A", "Science", "Review suggested · 64% sample progress"],
      ["Learner C · Class 7-B", "English", "On track · 91% sample progress"],
    ], "homework.manage", "View learning"],
    homeworkAdmin: ["HOMEWORK MANAGEMENT", "Assignments & submissions", [
      ["Linear equations practice", "Class 8-A · 22 assigned", "12 submissions to review"],
      ["Science lab reflection", "Class 7-B · 19 assigned", "4 submissions to review"],
      ["Reading response", "Class 9-C · 24 assigned", "8 submissions to review"],
    ], "homework.manage", "Manage"],
    supportRequests: ["STUDENT SUPPORT", "Support requests", [
      ["Request SR-104", "Routine · Class 8-A", "Awaiting staff response"],
      ["Request SR-102", "Routine · Class 7-B", "Assigned to school support"],
      ["Request SR-099", "Routine · Class 7-B", "Follow-up due"],
    ], "support.reply", "Open request"],
    activities: ["SCHOOL ACTIVITIES", "Activities & events", [
      ["Reading week", "School library · 16 Dec", "Planning"],
      ["Science showcase", "Main hall · 20 Dec", "Registration open"],
      ["Sports afternoon", "School field · 22 Dec", "Staff briefing due"],
    ], "activity.manage", "Manage activity"],
    specialStudents: ["AUTHORIZED SUPPORT · DEMO RECORDS", "Assigned student support", [
      ["Learner S-01", "Assigned caseload", "Access scope: sample support summary"],
      ["Learner S-02", "Assigned caseload", "Access scope: sample support summary"],
    ], "special.read", "Open authorized summary"],
    supportPlans: ["AUTHORIZED SUPPORT · DEMO RECORDS", "Support plans", [
      ["Learner S-01", "Plan review", "Review date · 15 Dec"],
      ["Learner S-02", "Plan update", "Review date · 18 Dec"],
    ], "support.plan.manage", "Review plan"],
    accommodations: ["AUTHORIZED SUPPORT · DEMO RECORDS", "Educational accommodations", [
      ["Learner S-01", "Assessment setting", "Quiet room · sample accommodation"],
      ["Learner S-02", "Learning materials", "Accessible format · sample accommodation"],
    ], "support.accommodation.manage", "Review accommodation"],
  }[page];
  if (!content) return "";
  const [eyebrow, title, rows, action, button] = content;
  return `<div class="page-heading"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div><span class="status-pill">Sample workspace</span></div>
    <div class="content-card"><div class="section-head"><h2>${title}</h2><span>${rows.length} sample items</span></div>
    ${rows.map((row, i) => `<article class="workspace-row"><div class="workspace-row-icon">${i + 1}</div><div class="workspace-row-copy"><strong>${row[0]}</strong><span>${row[1]}</span><small>${row[2]}</small></div><button class="outline-button" data-action="${action}">${button}</button></article>`).join("")}</div>`;
}

function adminDashboard() {
  const role = state.session.role;
  const config = {
    principal: {
      label: "PRINCIPAL CONSOLE",
      intro: "School overview and leadership actions",
      stats: [["1,248", "Students"], ["86", "Staff"], ["12", "Pending approvals"], ["94%", "Attendance sample"]],
      links: [["schoolOverview", "School overview"], ["reports", "Reports & analytics"], ["peopleStats", "People statistics"], ["approvals", "Approvals"], ["monitoring", "School monitoring"]],
    },
    schoolAdmin: {
      label: "SCHOOL ADMINISTRATION",
      intro: "Manage school operations and services",
      stats: [["1,248", "Student records"], ["86", "Staff records"], ["18", "Service requests"], ["4", "Cafeteria menus"]],
      links: [["students", "Student management"], ["staffManagement", "Staff management"], ["services", "School services"], ["cafeteriaAdmin", "Cafeteria management"], ["requestsReports", "Requests & reports"], ["systemSettings", "System settings"]],
    },
    specialAdmin: {
      label: "SPECIAL EDUCATION ADMIN",
      intro: "Restricted support administration",
      stats: [["42", "Sample support records"], ["8", "Plan reviews"], ["6", "Open requests"], ["5", "Authorized roles"]],
      links: [["confidentialRecords", "Confidential records"], ["supportPlansAdmin", "Support plans"], ["accommodationsAdmin", "Accommodations"], ["supportRequestsAdmin", "Support requests"], ["accessManagement", "Authorized access"]],
    },
  }[role];
  return `<div class="admin-welcome"><div><span>${config.label}</span><h2>${config.intro}</h2><p>Azure-inspired administration · sample data only</p></div><span class="admin-mark">MOE<br><small>HUB</small></span></div>
    <div class="admin-stats">${config.stats.map((item, i) => `<div class="admin-stat"><span class="admin-stat-icon">${["▦", "♙", "✓", "◉"][i]}</span><strong>${item[0]}</strong><small>${item[1]}</small><span class="sample-caption">Sample metric</span></div>`).join("")}</div>
    <div class="section-head"><h2>Administration workspace</h2><span>Choose an authorized area</span></div>
    <div class="admin-link-grid">${config.links.map(([page, label]) => `<button class="admin-link-card" data-page="${page}"><span>${pageCatalog[page][1]}</span><strong>${label}</strong><small>Open workspace →</small></button>`).join("")}</div>`;
}

function adminPage(page) {
  const data = {
    schoolOverview: ["SCHOOL OVERVIEW", "School overview", "monitoring.view", [["Attendance", "94%", "Stable"], ["Learning", "88%", "On track"], ["Service response", "91%", "Within target"]]],
    reports: ["ANALYTICS", "Reports & analytics", "reports.view", [["Attendance trend", "94%", "Sample reporting period"], ["Learning progress", "88%", "Sample cohort"], ["Open service requests", "18", "Sample school data"]]],
    peopleStats: ["SCHOOL STATISTICS", "Student & staff statistics", "people.view", [["Students", "1,248", "Sample total"], ["Teaching staff", "64", "Sample total"], ["Support staff", "22", "Sample total"]]],
    approvals: ["GOVERNANCE", "Approvals", "approvals.review", [["Trip request · Grade 8", "Pending", "Submitted by Demo Teacher"], ["Activity budget · Reading week", "Pending", "Sample approval item"]]],
    monitoring: ["SCHOOL MONITORING", "School monitoring", "monitoring.view", [["Attendance check", "Complete", "Updated today · sample"], ["Homework review", "In progress", "Sample class overview"], ["Service response", "On track", "Sample indicator"]]],
    students: ["SCHOOL ADMINISTRATION", "Student management", "students.manage", [["Learner A · DEMO-08", "Grade 8 · Class 8-A", "Sample student profile"], ["Learner B · DEMO-11", "Grade 8 · Class 8-B", "Sample student profile"]]],
    staffManagement: ["SCHOOL ADMINISTRATION", "Staff management", "staff.manage", [["Demo Teacher A", "Teaching staff", "Sample staff profile"], ["Demo Staff B", "School support", "Sample staff profile"]]],
    services: ["SCHOOL SERVICES", "School services", "services.manage", [["Transport", "Operational", "Sample service status"], ["Library", "Operational", "Sample service status"], ["Facilities", "Review due", "Sample service status"]]],
    cafeteriaAdmin: ["CAFETERIA", "Cafeteria management", "cafeteria.manage", [["Menu · Break 1", "8 items", "Sample menu"], ["Menu · Break 2", "10 items", "Sample menu"]]],
    requestsReports: ["SCHOOL ADMINISTRATION", "Requests & reports", "reports.manage", [["Transport request", "Open", "Sample service request"], ["Facilities report", "Under review", "Sample school report"]]],
    systemSettings: ["SYSTEM", "System settings", "settings.manage", [["School profile", "Configured", "Demo configuration"], ["Notification preferences", "Configured", "Demo configuration"]]],
    confidentialRecords: ["RESTRICTED · SPECIAL EDUCATION", "Confidential student records", "special.read", [["Learner S-01", "Assigned support record", "Fictional demo record"], ["Learner S-02", "Assigned support record", "Fictional demo record"]]],
    supportPlansAdmin: ["RESTRICTED · SPECIAL EDUCATION", "Support plans", "support.plan.manage", [["Learner S-01", "Annual support plan", "Review due · 15 Dec"], ["Learner S-02", "Learning support plan", "Review due · 18 Dec"]]],
    accommodationsAdmin: ["RESTRICTED · SPECIAL EDUCATION", "Educational accommodations", "support.accommodation.manage", [["Learner S-01", "Quiet assessment space", "Sample accommodation"], ["Learner S-02", "Accessible learning material", "Sample accommodation"]]],
    supportRequestsAdmin: ["RESTRICTED · SPECIAL EDUCATION", "Support requests", "support.manage", [["Request SE-14", "Assigned", "Fictional demo request"], ["Request SE-12", "Needs review", "Fictional demo request"]]],
    accessManagement: ["RESTRICTED · SPECIAL EDUCATION", "Authorized access management", "access.manage", [["Special Education Teacher", "Assigned students only", "Sample access policy"], ["Special Education Admin", "School support records", "Sample access policy"]]],
  }[page];
  if (!data) return "";
  const [eyebrow, title, action, rows] = data;
  return `<div class="page-heading"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div><span class="status-pill">Demo data</span></div>
    <div class="admin-table-card"><div class="admin-table-head"><div><strong>${title}</strong><small>Demonstration records · no live data</small></div><button class="azure-button" data-action="${action}">Review workspace</button></div>
    <div class="admin-data-list">${rows.map(([name, value, note]) => `<div class="admin-data-row"><div><strong>${name}</strong><small>${note}</small></div><span>${value}</span><button class="azure-outline" data-action="${action}">Open</button></div>`).join("")}</div></div>`;
}

function render(page) {
  return renderAuthorizedPage(page);
}

async function renderAuthorizedPage(page) {
  const roleAtRequest = state.session?.role;
  let access;
  try {
    access = await window.moeHub.loadPage(page);
  } catch (error) {
    toast(`Section could not be loaded: ${error.message}`);
    return;
  }
  if (state.session?.role !== roleAtRequest) return;
  if (!access.ok) {
    toast(access.message);
    return;
  }
  state.page = page;
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  document.getElementById("page-title").textContent = pageCatalog[page]?.[0] || "Dashboard";
  const content = document.getElementById("content");
  content.innerHTML =
    page === "dashboard" ? dashboard() :
    page === "courses" ? coursesPage() :
    page === "timetable" ? timetablePage() :
    page === "cafeteria" ? cafeteriaPage() :
    page === "staffDashboard" ? staffDashboard() :
    page === "adminDashboard" ? adminDashboard() :
    state.session.workspace === "lms" && pageCatalog[page] && !["notifications", "profile"].includes(page) && !["dashboard", "courses", "quizzes", "posts", "timetable", "cafeteria", "rewards", "wallet", "marks", "record", "report", "chat", "lostfound"].includes(page)
      ? staffPage(page) :
    state.session.workspace === "admin" && page !== "notifications" && page !== "profile"
      ? adminPage(page) :
    simpleListPage(page);
  content.focus({ preventScroll: true });
  document.querySelector(".main-content").scrollTo({ top: 0, behavior: "smooth" });
}

function toast(message) {
  const region = document.getElementById("toast-region");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

async function executeAction(action) {
  try {
    const result = await window.moeHub.submitAction(action);
    if (!result.ok) {
      toast(result.message);
      return false;
    }
    toast(result.message);
    return true;
  } catch (error) {
    toast(`Action failed: ${error.message}`);
    return false;
  }
}

function renderNavigation(session) {
  const nav = document.getElementById("main-nav");
  nav.innerHTML = session.pages.map(page => {
    const [label, icon] = pageCatalog[page];
    return `<button class="nav-item${page === state.page ? " active" : ""}" data-page="${page}"><span class="nav-icon">${icon}</span><span>${label}</span>${page === "notifications" && session.role === "student" ? '<span class="badge">3</span>' : ""}</button>`;
  }).join("");
  const groupName = session.workspace === "admin" ? "ADMIN CONSOLE" : session.role === "student" ? "STUDENT WEB" : "SCHOOL STAFF WEB";
  document.getElementById("workspace-label").textContent = groupName;
  document.querySelector(".app-shell").dataset.workspace = session.workspace;
  document.getElementById("sidebar-name").textContent = roleNames[session.role];
  document.getElementById("sidebar-role").textContent = session.roleLabel;
  document.getElementById("sidebar-avatar").textContent = session.role === "student" ? "DS" : session.role === "teacher" || session.role === "specialTeacher" ? "DT" : "DA";
  document.getElementById("topbar-name").textContent = roleNames[session.role];
  document.getElementById("topbar-role").textContent = `${session.roleLabel} · Demo account`;
  document.getElementById("notification-button").hidden = !session.pages.includes("notifications");
  const roleSwitcher = document.getElementById("role-switcher");
  roleSwitcher.innerHTML = session.availableRoles.map(role => `<option value="${role.id}"${role.id === session.role ? " selected" : ""}>${role.label}</option>`).join("");
}

async function initialize() {
  try {
    state.session = await window.moeHub.getSession();
    renderNavigation(state.session);
    await render(state.session.pages[0]);
  } catch (error) {
    const content = document.getElementById("content");
    const message = document.createElement("p");
    message.textContent = `The local demonstration backend could not be reached: ${error.message}`;
    content.innerHTML = "<div class=\"content-card\"><h2>Application connection unavailable</h2></div>";
    content.querySelector(".content-card").append(message, Object.assign(document.createElement("p"), {
      textContent: "Close and reopen the desktop preview to try again.",
    }));
  }
}

document.addEventListener("click", async event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    await render(pageButton.dataset.page);
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) await executeAction(actionButton.dataset.action);

  const menuButton = event.target.closest("[data-menu]");
  if (menuButton) {
    const name = menuButton.dataset.menu;
    const action = menuButton.dataset.quantityAction;
    state.cart[name] = Math.max(0, (state.cart[name] || 0) + (action === "+" ? 1 : -1));
    await render("cafeteria");
  }

  if (event.target.closest("#place-order")) await executeAction("cafeteria.order");
  if (event.target.closest("#mark-read")) {
    const saved = await executeAction("notifications.read");
    if (!saved) return;
    document.querySelectorAll(".notification-item").forEach(n => n.classList.add("read"));
  }
  if (event.target.closest(".start-course")) await executeAction("course.start");
  if (event.target.closest(".save-course")) toast("Course saved for later.");
  if (event.target.closest(".start-quiz")) {
    const title = event.target.closest(".start-quiz").dataset.title;
    const modal = document.getElementById("quiz-modal");
    modal.innerHTML = `<div class="quiz-dialog"><button class="modal-close" id="close-quiz">×</button><span class="eyebrow">QUIZ</span><h2>${title}</h2><p>Which need sits at the base of Maslow's hierarchy?</p><label><input type="radio" name="answer"> Esteem</label><label><input type="radio" name="answer"> Physical needs</label><label><input type="radio" name="answer"> Belonging</label><button class="primary-button" id="submit-quiz">Submit answer</button></div>`;
    modal.classList.add("open");
  }
  if (event.target.closest("#close-quiz")) document.getElementById("quiz-modal").classList.remove("open");
  if (event.target.closest("#submit-quiz")) {
    const saved = await executeAction("quiz.submit");
    if (!saved) return;
    document.getElementById("quiz-modal").classList.remove("open");
  }
});

document.addEventListener("submit", async event => {
  event.preventDefault();
  if (event.target.id === "report-form") await executeAction("support.submit");
  if (event.target.id === "message-form") {
    const input = event.target.querySelector("input");
    if (input.value.trim()) {
      if (await executeAction("support.message")) input.value = "";
    }
  }
});

document.getElementById("notification-button").addEventListener("click", () => render("notifications"));
document.getElementById("role-switcher").addEventListener("change", async event => {
  try {
    const result = await window.moeHub.setDemoRole(event.currentTarget.value);
    if (!result.ok) {
      toast(result.message);
      return;
    }
    state.session = result.session;
    state.page = state.session.pages[0];
    renderNavigation(state.session);
    await render(state.page);
  } catch (error) {
    toast(`Role switch failed: ${error.message}`);
  }
});
document.getElementById("language-toggle").addEventListener("click", event => {
  const ar = document.documentElement.dir !== "rtl";
  document.documentElement.dir = ar ? "rtl" : "ltr";
  document.documentElement.lang = ar ? "ar" : "en";
  event.currentTarget.innerHTML = ar ? "<span>EN</span> English" : "<span>ع</span> العربية";
});

initialize();

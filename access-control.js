const roles = {
  student: {
    label: "Student",
    workspace: "lms",
    pages: [
      "dashboard", "courses", "quizzes", "posts", "timetable", "cafeteria",
      "rewards", "wallet", "marks", "record", "notifications", "report",
      "chat", "lostfound", "profile",
    ],
    actions: [
      "cafeteria.order", "support.submit", "support.message", "wallet.demo",
      "notifications.read", "quiz.submit", "course.start",
    ],
  },
  teacher: {
    label: "Teacher",
    workspace: "lms",
    pages: [
      "staffDashboard", "teaching", "studentLearning", "homeworkAdmin",
      "supportRequests", "activities", "notifications", "profile",
    ],
    actions: ["homework.manage", "support.reply", "activity.manage", "notifications.read"],
  },
  specialTeacher: {
    label: "Special Education Teacher",
    workspace: "lms",
    pages: [
      "staffDashboard", "teaching", "studentLearning", "homeworkAdmin",
      "supportRequests", "activities", "specialStudents", "supportPlans",
      "accommodations", "notifications", "profile",
    ],
    actions: [
      "homework.manage", "support.reply", "activity.manage", "notifications.read",
      "special.read", "support.plan.manage", "support.accommodation.manage",
    ],
  },
  principal: {
    label: "Principal",
    workspace: "admin",
    pages: [
      "adminDashboard", "schoolOverview", "reports", "peopleStats",
      "approvals", "monitoring", "notifications", "profile",
    ],
    actions: ["approvals.review", "reports.view", "monitoring.view", "people.view", "notifications.read"],
  },
  schoolAdmin: {
    label: "School Administration",
    workspace: "admin",
    pages: [
      "adminDashboard", "students", "staffManagement", "services",
      "cafeteriaAdmin", "requestsReports", "systemSettings", "notifications", "profile",
    ],
    actions: [
      "students.manage", "staff.manage", "services.manage", "cafeteria.manage",
      "reports.manage", "settings.manage", "notifications.read",
    ],
  },
  specialAdmin: {
    label: "Special Education Admin",
    workspace: "admin",
    pages: [
      "adminDashboard", "confidentialRecords", "supportPlansAdmin",
      "accommodationsAdmin", "supportRequestsAdmin", "accessManagement",
      "notifications", "profile",
    ],
    actions: [
      "special.read", "support.plan.manage", "support.accommodation.manage",
      "support.manage", "access.manage", "notifications.read",
    ],
  },
};

function getRole(roleId) {
  return roles[roleId];
}

function canAccessPage(roleId, page) {
  return roles[roleId]?.pages.includes(page) === true;
}

function canPerformAction(roleId, action) {
  return roles[roleId]?.actions.includes(action) === true;
}

module.exports = { roles, getRole, canAccessPage, canPerformAction };

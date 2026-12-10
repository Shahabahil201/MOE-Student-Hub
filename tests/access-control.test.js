const test = require("node:test");
const assert = require("node:assert/strict");
const { canAccessPage, canPerformAction } = require("../access-control");

test("student and staff routes stay within the learning workspace", () => {
  assert.equal(canAccessPage("student", "courses"), true);
  assert.equal(canAccessPage("teacher", "homeworkAdmin"), true);
  assert.equal(canAccessPage("teacher", "confidentialRecords"), false);
  assert.equal(canAccessPage("student", "adminDashboard"), false);
});

test("special education access is limited to designated roles", () => {
  assert.equal(canAccessPage("specialTeacher", "supportPlans"), true);
  assert.equal(canAccessPage("teacher", "supportPlans"), false);
  assert.equal(canAccessPage("specialAdmin", "confidentialRecords"), true);
  assert.equal(canAccessPage("schoolAdmin", "confidentialRecords"), false);
});

test("actions require an explicit role permission", () => {
  assert.equal(canPerformAction("student", "cafeteria.order"), true);
  assert.equal(canPerformAction("teacher", "cafeteria.order"), false);
  assert.equal(canPerformAction("principal", "approvals.review"), true);
  assert.equal(canPerformAction("specialAdmin", "access.manage"), true);
  assert.equal(canPerformAction("unknown", "access.manage"), false);
});

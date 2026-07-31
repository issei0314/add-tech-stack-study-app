const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("全20レッスンの形式と順序が正しい", () => {
  const lessons = [];
  global.registerLesson = (lesson) => lessons.push(lesson);
  const dir = path.join(__dirname, "..", "lessons");
  const files = fs.readdirSync(dir);

  for (let i = 1; i <= 20; i += 1) {
    const prefix = String(i).padStart(2, "0");
    const file = files.find((name) => name.startsWith(prefix + "-"));
    assert.ok(file, prefix + "回のファイル");
    require(path.join(dir, file));
  }

  assert.equal(lessons.length, 20);
  lessons.sort((a, b) => a.order - b.order);
  lessons.forEach((lesson, index) => {
    assert.equal(lesson.order, index + 1);
    assert.ok(lesson.id);
    assert.ok(lesson.title);
    assert.ok(Array.isArray(lesson.slides) && lesson.slides.length > 0);
    assert.equal(typeof lesson.taskHtml, "string");
    assert.equal(typeof lesson.starterCode, "string");
  });

  const finalLesson = lessons[19];
  const goalIds = ["sales-report", "inventory-check", "form-validation"];
  assert.deepEqual(Object.keys(finalLesson.goalProjects), goalIds);
  goalIds.forEach((goalId) => {
    const project = finalLesson.goalProjects[goalId];
    assert.equal(typeof project.projectTitle, "string");
    assert.equal(typeof project.taskHtml, "string");
    assert.equal(typeof project.starterCode, "string");
    assert.equal(typeof project.solutionCode, "string");
    assert.equal(typeof project.expectedOutput, "string");
    assert.equal(typeof project.successMessage, "string");
  });
  delete global.registerLesson;
});

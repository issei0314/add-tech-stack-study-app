const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const vm = require("node:vm");

function loadCourses() {
  const courses = {};
  global.window = global;
  global.registerLesson = (courseId, lesson) => {
    courses[courseId] ||= [];
    courses[courseId].push(lesson);
  };
  [
    "course-data.js",
    "course-html-css.js",
    "course-javascript.js",
    "course-sql.js",
    "course-php.js",
    "study-core.js",
    "course-runtime.js",
  ].forEach((file) => {
    const resolved = path.join(__dirname, "..", file);
    delete require.cache[require.resolve(resolved)];
    require(resolved);
  });
  delete global.registerLesson;
  return courses;
}

test("4コースに各8レッスンと完成課題がある", () => {
  const courses = loadCourses();
  ["html-css", "javascript", "sql", "php"].forEach((courseId) => {
    const lessons = courses[courseId];
    assert.equal(lessons.length, 8, courseId);
    lessons.forEach((lesson, index) => {
      assert.equal(lesson.order, index + 1);
      assert.ok(lesson.title);
      assert.ok(lesson.slides.length >= 2);
      assert.ok(lesson.starterCode);
      assert.ok(lesson.solutionCode);
      assert.ok(lesson.expectedOutput);
      assert.equal(StudyCourseRuntime.checkRequirements(lesson, lesson.solutionCode).pass, true, lesson.title);
    });
    assert.match(lessons.at(-1).title, /完成課題/);
  });
});

test("4コースがポータルで受講可能になっている", () => {
  global.window = global;
  const resolved = path.join(__dirname, "..", "modules.js");
  delete require.cache[require.resolve(resolved)];
  require(resolved);
  ["html-css", "javascript", "sql", "php"].forEach((courseId) => {
    const module = global.MODULES.find((item) => item.id === courseId);
    assert.equal(module.status, "available", courseId);
    assert.ok(module.outcome);
    assert.ok(module.skills.length >= 5);
  });
});

test("HTML・SQL・PHPの解答例が判定を通る", async () => {
  const courses = loadCourses();
  for (const courseId of ["html-css", "sql", "php"]) {
    for (const lesson of courses[courseId]) {
      const result = await StudyCourseRuntime.run(lesson, lesson.solutionCode);
      assert.equal(result.error, null, lesson.title);
      assert.equal(StudyAppCore.compareOutput(result.output, lesson.expectedOutput).pass, true, lesson.title);
    }
  }
});

test("コンソール型JavaScriptの解答例が期待値を出す", () => {
  const courses = loadCourses();
  courses.javascript
    .filter((lesson) => lesson.runtime === "javascript")
    .forEach((lesson) => {
      const output = [];
      vm.runInNewContext(lesson.solutionCode, {
        console: { log: (...values) => output.push(values.join(" ")) },
      });
      assert.equal(output.join("\n"), lesson.expectedOutput, lesson.title);
    });
});

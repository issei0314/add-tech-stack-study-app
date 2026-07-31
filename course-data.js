(function () {
  window.courseRequirement = function courseRequirement(values, message, mode) {
    return { values, message, mode: mode || "all" };
  };

  window.addStudyCourse = function addStudyCourse(courseId, defaults, lessons) {
    lessons.forEach((lesson, index) => {
      registerLesson(courseId, {
        id: courseId + "-" + (defaults.version || "v1") + "-" + String(index + 1).padStart(2, "0"),
        order: index + 1,
        runtime: lesson.runtime || defaults.runtime,
        editorLabel: defaults.editorLabel,
        stage: lesson.stage,
        impact: lesson.impact,
        title: lesson.title,
        slides: lesson.slides,
        taskHtml: lesson.taskHtml,
        starterCode: lesson.starterCode,
        hint: lesson.hint,
        solutionCode: lesson.solutionCode,
        expectedOutput: lesson.expectedOutput,
        successMessage: lesson.successMessage,
        requirements: lesson.requirements || [],
        runLabel: lesson.runLabel || defaults.runLabel,
        previewBody: lesson.previewBody,
      });
    });
  };
})();

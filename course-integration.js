(function () {
  const renderExistingEditor = renderExerciseView;
  renderExerciseView = function renderCourseEditor(lesson, index) {
    renderExistingEditor(lesson, index);
    const exercise = resolveLessonExercise(lesson);
    const label = document.querySelector(".editor-label");
    const run = document.querySelector(".button-row .primary");
    const stop = document.getElementById("stop-python");
    const note = document.querySelector(".runtime-note");

    if (label) label.textContent = exercise.editorLabel || "Pythonコード";
    if (run) run.textContent = exercise.runLabel || "実行する";
    if (exercise.runtime && exercise.runtime !== "python") {
      stop?.remove();
      if (note) {
        note.textContent = exercise.runtime === "php"
          ? "ブラウザ内で構文と処理要素を確認"
          : "Ctrl+Enterでも実行";
      }
    }
  };

  const handlePythonRun = handleRun;
  handleRun = async function handleCourseOrPythonRun(lesson, area, output, banner, next, index) {
    if (lesson.runtime && lesson.runtime !== "python") {
      return StudyCourseRuntime.handleRun(lesson, area, output, banner, next, index);
    }
    return handlePythonRun(lesson, area, output, banner, next, index);
  };

  const renderExistingPortal = renderPortal;
  renderPortal = function renderCourseProgressCards() {
    renderExistingPortal();
    const modules = (window.MODULES || []).filter((module) => module.status === "available");
    document.querySelectorAll("a.module-card").forEach((card, index) => {
      const module = modules[index];
      const lessons = window.COURSE_LESSONS?.[module.id] || [];
      const progress = getProgress(module.id);
      const done = lessons.filter((lesson) => progress.includes(lesson.id)).length;
      const cta = card.querySelector(".module-cta");
      if (cta) cta.textContent = (done > 0 ? "続きから" : "はじめる") + " →";
    });
  };
})();

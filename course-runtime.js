(function () {
  const Runtime = {};

  function normalizeCode(code) {
    return String(code || "").replace(/\r\n?/g, "\n");
  }

  function checkRequirements(lesson, code) {
    const source = normalizeCode(code);
    const lower = source.toLowerCase();
    for (const requirement of lesson.requirements || []) {
      const values = requirement.values || [];
      const target = requirement.caseSensitive ? source : lower;
      const needles = requirement.caseSensitive ? values : values.map((value) => value.toLowerCase());
      const passed = requirement.mode === "any"
        ? needles.some((value) => target.includes(value))
        : needles.every((value) => target.includes(value));
      if (!passed) {
        return { pass: false, message: requirement.message || "必要なコードが不足しています。" };
      }
    }
    return { pass: true };
  }

  function createJavascriptDocument(code, lesson, runId) {
    const base = lesson.previewBody || '<main id="app"></main>';
    const safeCode = normalizeCode(code).replace(/<\/script/gi, "<\\/script");
    return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<style>
body{font-family:system-ui,sans-serif;margin:0;padding:20px;color:#23262b;background:#fff}
button,input{font:inherit}button{cursor:pointer}.item{padding:8px 10px;margin:6px 0;border:1px solid #dfe3eb;border-radius:7px}
.hidden{display:none}.status{margin-top:10px;color:#08796d;font-weight:700}
</style>
</head>
<body>
${base}
<script>
(() => {
  const lines = [];
  const originalLog = console.log;
  console.log = (...values) => {
    lines.push(values.map((value) => typeof value === "object" ? JSON.stringify(value) : String(value)).join(" "));
    originalLog(...values);
  };
  try {
    ${safeCode}
    setTimeout(() => parent.postMessage({ type: "studyapp-js-result", runId: "${runId}", output: lines.join("\\n") }, "*"), 30);
  } catch (error) {
    parent.postMessage({ type: "studyapp-js-result", runId: "${runId}", output: lines.join("\\n"), error: error.name + ": " + error.message }, "*");
  }
})();
<\/script>
</body>
</html>`;
  }

  function runJavascript(code, lesson) {
    return new Promise((resolve) => {
      const runId = "run-" + Date.now() + "-" + Math.random().toString(16).slice(2);
      const iframe = document.createElement("iframe");
      iframe.sandbox = "allow-scripts";
      iframe.hidden = true;
      const timer = setTimeout(() => {
        cleanup();
        resolve({ output: "", error: "JavaScriptの実行が時間内に完了しませんでした。", message: "無限ループや終了しない処理がないか確認してください。" });
      }, 2000);
      const onMessage = (event) => {
        const data = event.data || {};
        if (event.source !== iframe.contentWindow || data.type !== "studyapp-js-result" || data.runId !== runId) return;
        cleanup();
        resolve({
          output: lesson.runtime === "javascript-preview" ? "画面を実行しました" : data.output,
          error: data.error || null,
          message: data.error || "",
          previewHtml: lesson.runtime === "javascript-preview" ? createJavascriptDocument(code, lesson, runId + "-preview") : "",
        });
      };
      function cleanup() {
        clearTimeout(timer);
        window.removeEventListener("message", onMessage);
        iframe.remove();
      }
      window.addEventListener("message", onMessage);
      iframe.srcdoc = createJavascriptDocument(code, lesson, runId);
      document.body.appendChild(iframe);
    });
  }

  Runtime.run = async function run(lesson, code) {
    const requirements = checkRequirements(lesson, code);
    if (!requirements.pass) {
      return { output: "", error: "コードチェック未完了", message: requirements.message };
    }

    if (lesson.runtime === "html") {
      return {
        output: lesson.expectedOutput || "プレビューを更新しました",
        error: null,
        previewHtml: normalizeCode(code),
      };
    }

    if (lesson.runtime === "javascript" || lesson.runtime === "javascript-preview") {
      return runJavascript(code, lesson);
    }

    if (lesson.runtime === "sql") {
      return {
        output: lesson.expectedOutput || "クエリ条件を確認しました",
        error: null,
      };
    }

    if (lesson.runtime === "php") {
      return {
        output: lesson.expectedOutput || "PHPコードの構成を確認しました",
        error: null,
      };
    }

    return { output: "", error: "未対応の実行形式です。", message: "レッスン設定を確認してください。" };
  };

  Runtime.checkRequirements = checkRequirements;

  Runtime.handleRun = async function handleRun(lesson, area, output, banner, next, index) {
    const runButton = document.querySelector(".button-row .primary");
    if (runButton) runButton.disabled = true;
    output.textContent = lesson.runtime === "php" ? "コードを確認中..." : "実行中...";

    const result = await Runtime.run(lesson, area.value);
    if (runButton) runButton.disabled = false;
    output.textContent = result.error ? (result.message || result.error) : (result.output || "(出力なし)");

    const comparison = result.error
      ? { pass: false }
      : lesson.expectedOutput !== undefined
        ? StudyAppCore.compareOutput(result.output, lesson.expectedOutput)
        : { pass: true };
    const pass = !result.error && comparison.pass;
    const message = pass
      ? (lesson.successMessage || "課題の条件を満たしました")
      : (result.message || "期待する結果と異なります。課題の条件を確認してください。");

    banner.className = "result-banner show " + (pass ? "success" : "error");
    setIconLabel(banner, pass ? "check-circle" : "x-circle", message);

    document.getElementById("course-preview")?.remove();
    if (result.previewHtml) {
      const preview = document.createElement("section");
      preview.id = "course-preview";
      preview.className = "course-preview";
      const heading = document.createElement("div");
      heading.className = "course-preview-heading";
      heading.textContent = "ブラウザプレビュー";
      const frame = document.createElement("iframe");
      frame.className = "course-preview-frame";
      frame.sandbox = lesson.runtime === "javascript-preview" ? "allow-scripts" : "";
      frame.title = lesson.title + "のプレビュー";
      frame.srcdoc = result.previewHtml;
      preview.append(heading, frame);
      banner.after(preview);
    }

    if (!pass) return;
    markCompleted(lesson.id);
    localStorage.setItem(StudyAppEnhancements.draftKey(lesson.draftId || lesson.id), area.value);
    renderSidebar();
    renderCourseGoal();
    if (index + 1 < window.LESSONS.length) {
      next.style.display = "inline-block";
    } else if (!document.querySelector(".course-complete")) {
      const done = document.createElement("div");
      done.className = "course-complete";
      done.textContent = "このコースの完成課題を達成しました。";
      next.parentElement.after(done);
    }
  };

  window.StudyCourseRuntime = Runtime;
})();

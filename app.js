// ============================================================
// app.js — アプリ本体のロジック
// レッスンの内容には触れない。lessons/*.js を追加・編集するだけで
// 新しい回を追加できるように、ここは汎用的なロジックのみを置く。
// ============================================================

const PROGRESS_KEY = "studyapp_progress_v1";
const GOAL_KEY = "studyapp_selected_goal_v1";
const GOAL_PROJECT_PROGRESS_KEY = "studyapp_goal_projects_v1";

const LEARNING_GOALS = [
  {
    id: "sales-report",
    icon: "chart",
    title: "売上集計の処理を作る",
    description: "Pythonで売上データの件数・合計・平均を出力する",
    deliverable: "第20回で、4件の売上から件数・合計・平均を出すプログラムを完成させる",
  },
  {
    id: "inventory-check",
    icon: "package",
    title: "在庫チェックの処理を作る",
    description: "Pythonで商品を調べ、発注が必要な在庫を抽出する",
    deliverable: "第20回で、商品一覧から在庫5個未満の商品を抽出するプログラムを完成させる",
  },
  {
    id: "form-validation",
    icon: "check-circle",
    title: "申請チェックの処理を作る",
    description: "Pythonで申請内容をルールに沿って判定する",
    deliverable: "第20回で、金額上限と理由の有無を確認するプログラムを完成させる",
  },
];

const ICON_PATHS = {
  chart: '<path d="M4 19v-7"/><path d="M10 19V5"/><path d="M16 19v-4"/><path d="M22 19H2"/>',
  package: '<path d="m7.5 4.27 9 5.15"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/><path d="M20 16.2V7.8a2 2 0 0 0-1-1.73l-6-3.4a2 2 0 0 0-2 0l-6 3.4A2 2 0 0 0 4 7.8v8.4a2 2 0 0 0 1 1.73l6 3.4a2 2 0 0 0 2 0l6-3.4a2 2 0 0 0 1-1.73Z"/>',
  "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  "x-circle": '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/>',
  "book-open": '<path d="M2 4.5A2.5 2.5 0 0 1 4.5 2H10a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 0 2 20.5Z"/><path d="M22 4.5A2.5 2.5 0 0 0 19.5 2H14a2 2 0 0 0-2 2v16a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 1 2.5 2.5Z"/>',
  expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/><path d="M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  close: '<path d="m6 6 12 12"/><path d="m18 6-12 12"/>',
  lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M8.2 14.5A7 7 0 1 1 15.8 14.5C14.7 15.3 14 16.5 14 18h-4c0-1.5-.7-2.7-1.8-3.5Z"/>',
};

function createIcon(name, className = "ui-icon") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add(className);
  svg.innerHTML = ICON_PATHS[name] || "";
  return svg;
}

function setIconLabel(element, iconName, label) {
  element.innerHTML = "";
  element.appendChild(createIcon(iconName));
  const text = document.createElement("span");
  text.textContent = label;
  element.appendChild(text);
}

const LESSON_IMPACTS = {
  "01-intro": ["処理結果を画面に伝える", "完了メッセージやレポートの内容を表示する、すべてのアプリの出口になります。"],
  "02-variables": ["業務データを一時的に持つ", "商品名・価格・在庫数などに名前を付け、後の計算や判定で使えるようにします。"],
  "03-operators": ["金額や件数を計算する", "合計金額、消費税、平均値など、集計処理の土台になります。"],
  "04-branching": ["業務ルールを自動で判定する", "在庫が少ない、申請額が上限を超えた、といった条件ごとの処理を作れます。"],
  "05-branching-review": ["複数のルールを組み合わせる", "入力内容を段階的に確認し、結果に応じて案内を変えられます。"],
  "06-for-loop": ["大量のデータをまとめて処理する", "売上や商品を1件ずつ手作業で確認せず、同じ処理を自動で繰り返せます。"],
  "07-while-loop": ["条件を満たすまで処理を続ける", "正しい入力が来るまで再入力を促すなど、対話型の処理に使います。"],
  "08-lists": ["複数件のデータをまとめて扱う", "商品一覧や申請一覧など、業務で扱うデータの集まりを表現できます。"],
  "09-list-operations": ["データを追加・更新・削除する", "在庫リストへの商品追加など、業務データを変更する操作につながります。"],
  "10-review-project1": ["集計作業を自動化する", "条件に合う件数を数える処理は、売上集計や対象者抽出で繰り返し使われます。"],
  "11-functions": ["よく使う処理を部品にする", "計算やチェックを関数にすると、同じルールを安全に再利用できます。"],
  "12-functions-practice": ["処理を組み合わせて機能にする", "小さな関数を組み合わせ、保守しやすい業務機能へ育てます。"],
  "13-dictionaries": ["1件分の業務データを表す", "商品名・価格・在庫数のような、項目を持つデータを扱えます。"],
  "14-strings": ["文字データを整える", "商品コードの切り出しや、入力された名前・メールアドレスの確認に使います。"],
  "15-exceptions": ["エラーが起きても止まりにくくする", "誤入力や想定外のデータがあっても、利用者に分かる形で案内できます。"],
  "16-review-project2": ["データから報告を作る", "複数の処理をまとめ、判断に使える集計レポートとして出力します。"],
  "17-algorithm-search": ["必要なデータをすばやく探す", "商品番号や社員番号を使った検索機能の考え方につながります。"],
  "18-algorithm-sort": ["見やすい順序に並べる", "売上順のランキングや、期限順の申請一覧を作るときに使います。"],
  "19-final-exercise": ["業務データ処理を一つにまとめる", "これまでの計算・繰り返し・データ構造を組み合わせ、集計機能を完成させます。"],
  "20-wrap-up": ["業務ロジックをシステムへ発展させる", "Pythonで作った処理にWeb画面やSQLをつなげると、複数人で使える業務システムになります。"],
};

const LEARNING_STAGES = [
  { end: 3, name: "基礎操作", description: "表示・記録・計算" },
  { end: 5, name: "業務ルール", description: "条件による自動判定" },
  { end: 10, name: "データ処理", description: "複数データの反復と集計" },
  { end: 16, name: "機能化", description: "再利用できる安全な処理" },
  { end: 20, name: "実務演習", description: "検索・並べ替え・総合演習" },
];

/** レッスン登録用のグローバル配列。lessons/*.js が registerLesson() で追加する */
window.LESSONS = [];
window.registerLesson = function registerLesson(lesson) {
  window.LESSONS.push(lesson);
};

let pyodideInstance = null;
let currentLessonIndex = 0;

// 現在表示中のモジュール(コース)。ポータル表示中は null
let currentModuleId = null;
// コース画面(サイドバー等)を一度でも描画したか
let courseInitialized = false;

// レッスンごとに「講義」と「課題」どちらを見ているか(セッション内のみ、保存はしない)
const lessonViewState = {};
// 課題ビューを離れても、書きかけのコードを覚えておくためのメモ
const codeDrafts = {};

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("failed to load " + src));
    document.body.appendChild(script);
  });
}

async function loadAllLessons() {
  const files = window.LESSON_FILES || [];
  for (const file of files) {
    await loadScript("lessons/" + file);
  }
  window.LESSONS.sort((a, b) => a.order - b.order);
}

function getProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveProgress(completedIds) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(completedIds));
}

function isCompleted(lessonId) {
  return getProgress().includes(lessonId);
}

function markCompleted(lessonId) {
  const progress = getProgress();
  if (!progress.includes(lessonId)) {
    progress.push(lessonId);
    saveProgress(progress);
  }
}

function getGoalProjectProgress() {
  try {
    const raw = localStorage.getItem(GOAL_PROJECT_PROGRESS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function isGoalProjectCompleted(goalId) {
  return getGoalProjectProgress().includes(goalId);
}

function markGoalProjectCompleted(goalId) {
  if (!goalId) return;
  const completedGoalIds = getGoalProjectProgress();
  if (!completedGoalIds.includes(goalId)) {
    completedGoalIds.push(goalId);
    localStorage.setItem(GOAL_PROJECT_PROGRESS_KEY, JSON.stringify(completedGoalIds));
  }
}

function getSelectedGoal() {
  const selectedId = localStorage.getItem(GOAL_KEY);
  return LEARNING_GOALS.find((goal) => goal.id === selectedId) || LEARNING_GOALS[0];
}

function renderGoalSelector() {
  const container = document.getElementById("goal-options");
  if (!container) return;

  const selectedGoal = getSelectedGoal();
  container.innerHTML = "";

  LEARNING_GOALS.forEach((goal) => {
    const selected = goal.id === selectedGoal.id;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "goal-option" + (selected ? " is-selected" : "");
    button.setAttribute("aria-pressed", String(selected));

    const icon = createIcon(goal.icon, "goal-option-icon");

    const copy = document.createElement("span");
    copy.className = "goal-option-copy";

    const title = document.createElement("span");
    title.className = "goal-option-title";
    title.textContent = goal.title;

    const description = document.createElement("span");
    description.className = "goal-option-description";
    description.textContent = goal.description;

    copy.appendChild(title);
    copy.appendChild(description);
    button.appendChild(icon);
    button.appendChild(copy);

    const goalCompleted = isGoalProjectCompleted(goal.id);
    if (selected || goalCompleted) {
      const selectedBadge = document.createElement("span");
      selectedBadge.className = "goal-selected-badge" + (goalCompleted ? " is-achieved" : "");
      selectedBadge.textContent = goalCompleted ? "達成済み" : "選択中";
      button.appendChild(selectedBadge);
    }

    button.addEventListener("click", () => {
      localStorage.setItem(GOAL_KEY, goal.id);
      renderGoalSelector();
      renderCourseGoal();
    });
    container.appendChild(button);
  });
}

function renderCourseGoal() {
  const container = document.getElementById("course-goal");
  if (!container) return;
  if (currentModuleId && currentModuleId !== "python") {
    const module = getModule(currentModuleId);
    const lessons = window.COURSE_LESSONS?.[currentModuleId] || window.LESSONS;
    const completed = lessons.filter((lesson) => isCompleted(lesson.id)).length;
    container.innerHTML = "";

    const label = document.createElement("div");
    label.className = "course-goal-label";
    label.textContent = "このコースの到達点";

    const title = document.createElement("div");
    title.className = "course-goal-title";
    title.appendChild(createIcon("book-open", "course-goal-icon"));
    const titleText = document.createElement("span");
    titleText.textContent = module?.outcome || "完成課題を作り、動作を確認できる";
    title.appendChild(titleText);

    const status = document.createElement("div");
    status.className = "course-goal-status " + (completed === lessons.length ? "is-achieved" : "is-pending");
    status.textContent = completed === lessons.length ? "コース修了" : completed + " / " + lessons.length + "回 完了";

    container.append(label, title, status);
    return;
  }
  const goal = getSelectedGoal();
  container.innerHTML = "";

  const label = document.createElement("div");
  label.className = "course-goal-label";
  label.textContent = "PYTHONで完成させるもの";

  const title = document.createElement("div");
  title.className = "course-goal-title";
  title.appendChild(createIcon(goal.icon, "course-goal-icon"));
  const titleText = document.createElement("span");
  titleText.textContent = goal.title;
  title.appendChild(titleText);

  const deliverable = document.createElement("p");
  deliverable.className = "course-goal-deliverable";
  deliverable.textContent = goal.deliverable;

  const status = document.createElement("div");
  const achieved = isGoalProjectCompleted(goal.id);
  status.className = "course-goal-status " + (achieved ? "is-achieved" : "is-pending");
  status.textContent = achieved ? "ゴール達成済み" : "第20回の完成課題で判定";

  container.appendChild(label);
  container.appendChild(title);
  container.appendChild(deliverable);
  container.appendChild(status);
}

function createLessonImpact(lesson, index) {
  const isPythonCourse = !currentModuleId || currentModuleId === "python";
  const impact = lesson.impact || LESSON_IMPACTS[lesson.id] || ["業務システムの考え方を身につける", "この知識をほかの処理と組み合わせ、実際の機能へつなげていきます。"];
  let stageIndex = LEARNING_STAGES.findIndex((stage) => index + 1 <= stage.end);
  if (stageIndex === -1) stageIndex = LEARNING_STAGES.length - 1;
  const stage = isPythonCourse
    ? LEARNING_STAGES[stageIndex]
    : { name: lesson.stage || "実務演習", description: "完成課題へつながる技術" };
  const goal = isPythonCourse ? getSelectedGoal() : null;

  const section = document.createElement("section");
  section.className = "lesson-impact";

  const top = document.createElement("div");
  top.className = "lesson-impact-top";

  const copy = document.createElement("div");
  const eyebrow = document.createElement("div");
  eyebrow.className = "lesson-impact-eyebrow";
  eyebrow.textContent = "この学びは何に使う？";
  const heading = document.createElement("h3");
  heading.textContent = impact[0];
  const description = document.createElement("p");
  description.textContent = impact[1];
  copy.appendChild(eyebrow);
  copy.appendChild(heading);
  copy.appendChild(description);

  const stageBadge = document.createElement("div");
  stageBadge.className = "lesson-stage-badge";
  stageBadge.textContent = isPythonCourse
    ? "STAGE " + (stageIndex + 1) + " / " + LEARNING_STAGES.length
    : "LESSON " + (index + 1) + " / " + window.LESSONS.length;

  top.appendChild(copy);
  top.appendChild(stageBadge);
  section.appendChild(top);

  const footer = document.createElement("div");
  footer.className = "lesson-impact-footer";
  const stageText = document.createElement("span");
  stageText.textContent = stage.name + "： " + stage.description;
  const goalText = document.createElement("span");
  const module = getModule(currentModuleId);
  goalText.textContent = isPythonCourse
    ? "選んだゴール： " + goal.title
    : "到達点： " + (module?.outcome || "完成課題を作る");
  footer.appendChild(stageText);
  footer.appendChild(goalText);
  section.appendChild(footer);

  return section;
}

function createKnowledgeCheck(lesson, onNavigate) {
  const check = lesson.knowledgeCheck;
  const section = document.createElement("section");
  section.className = "knowledge-check";

  const eyebrow = document.createElement("div");
  eyebrow.className = "knowledge-check-eyebrow";
  eyebrow.textContent = "START CHECK";

  const heading = document.createElement("h3");
  heading.textContent = check.title;

  const intro = document.createElement("p");
  intro.className = "knowledge-check-intro";
  intro.textContent = check.intro;

  section.appendChild(eyebrow);
  section.appendChild(heading);
  section.appendChild(intro);

  const form = document.createElement("div");
  form.className = "knowledge-check-questions";

  check.questions.forEach((question, questionIndex) => {
    const fieldset = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = (questionIndex + 1) + ". " + question.prompt;
    fieldset.appendChild(legend);

    question.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = lesson.id + "-check-" + questionIndex;
      input.value = String(optionIndex);
      const text = document.createElement("span");
      text.textContent = option;
      label.appendChild(input);
      label.appendChild(text);
      fieldset.appendChild(label);
    });
    form.appendChild(fieldset);
  });

  section.appendChild(form);

  const submit = document.createElement("button");
  submit.type = "button";
  submit.className = "secondary knowledge-check-submit";
  submit.textContent = "結果を見る";
  section.appendChild(submit);

  const result = document.createElement("div");
  result.className = "knowledge-check-result";
  result.setAttribute("aria-live", "polite");
  section.appendChild(result);

  submit.addEventListener("click", () => {
    const answers = check.questions.map((_, questionIndex) => {
      return section.querySelector('input[name="' + lesson.id + '-check-' + questionIndex + '"]:checked');
    });

    if (answers.some((answer) => !answer)) {
      result.className = "knowledge-check-result show needs-answer";
      result.textContent = "3問すべて選んでください。「わからない」を選んでも大丈夫です。";
      return;
    }

    const score = answers.reduce((total, answer, questionIndex) => {
      return total + (Number(answer.value) === check.questions[questionIndex].answer ? 1 : 0);
    }, 0);
    localStorage.setItem("studyapp_check_" + lesson.id, String(score));

    result.className = "knowledge-check-result show";
    result.innerHTML = "";

    const resultTitle = document.createElement("strong");
    const resultText = document.createElement("p");
    const startButton = document.createElement("button");
    startButton.type = "button";
    startButton.className = "primary";

    if (score <= 1) {
      resultTitle.textContent = score + " / " + check.questions.length + "　基礎から始めれば大丈夫です";
      resultText.textContent = "変数や型を知らない前提で、言葉の意味から順番に確認しましょう。";
      startButton.textContent = "最初からゆっくり見る";
      startButton.addEventListener("click", () => onNavigate(0));
    } else if (score === 2) {
      resultTitle.textContent = score + " / " + check.questions.length + "　基本を確認しながら進みましょう";
      resultText.textContent = "知っている部分もあります。例を動かしながら曖昧なところを整理しましょう。";
      startButton.textContent = "講義を最初から見る";
      startButton.addEventListener("click", () => onNavigate(0));
    } else {
      resultTitle.textContent = score + " / " + check.questions.length + "　基礎は理解できています";
      resultText.textContent = "型の確認・変換を復習して、課題へ進みましょう。";
      startButton.textContent = "型の説明から確認する";
      startButton.addEventListener("click", () => onNavigate(check.reviewSlide || 0));
    }

    result.appendChild(resultTitle);
    result.appendChild(resultText);
    result.appendChild(startButton);
  });

  return section;
}

function isUnlocked(index) {
  if (index === 0) return true;
  const prevLesson = window.LESSONS[index - 1];
  return isCompleted(prevLesson.id);
}

const BADGE_ICONS = {
  completed: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
  available: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7.5"/></svg>`,
  locked: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
};

function renderSidebar() {
  const list = document.getElementById("lesson-list");
  list.innerHTML = "";
  window.LESSONS.forEach((lesson, index) => {
    const li = document.createElement("li");
    const unlocked = isUnlocked(index);
    const completed = isCompleted(lesson.id);

    li.className = "lesson-item" + (!unlocked ? " locked" : "") + (index === currentLessonIndex ? " active" : "");

    const badgeState = completed ? "completed" : (unlocked ? "available" : "locked");
    const badge = document.createElement("span");
    badge.className = "badge badge-" + badgeState;
    badge.innerHTML = BADGE_ICONS[badgeState];
    li.appendChild(badge);

    const label = document.createElement("span");
    label.textContent = `第${index + 1}回 ${lesson.title}`;
    li.appendChild(label);

    if (unlocked) {
      li.addEventListener("click", () => selectLesson(index));
    }
    list.appendChild(li);
  });
}

function selectLesson(index) {
  if (!isUnlocked(index)) return;
  currentLessonIndex = index;
  renderSidebar();
  const lesson = window.LESSONS[index];
  const view = lessonViewState[lesson.id] || (isCompleted(lesson.id) ? "exercise" : "lecture");
  renderLessonView(lesson, index, view);
}

function renderLessonView(lesson, index, view) {
  lessonViewState[lesson.id] = view;
  if (view === "lecture") {
    renderLectureView(lesson, index);
  } else {
    renderExerciseView(lesson, index);
  }
}

function renderLectureView(lesson, index, startSlide) {
  const main = document.getElementById("lesson-main");
  main.innerHTML = "";

  const header = document.createElement("div");
  header.className = "lesson-header";
  header.innerHTML = `
    <div class="lesson-index">第${index + 1}回・講義</div>
    <h2>${lesson.title}</h2>
  `;
  main.appendChild(header);

  main.appendChild(createLessonImpact(lesson, index));

  const slides = lesson.slides || [];
  let slideIndex = Math.min(startSlide || 0, slides.length - 1);

  const viewport = document.createElement("div");
  viewport.className = "slide-viewport";
  if (lesson.knowledgeCheck) {
    const knowledgeCheck = createKnowledgeCheck(lesson, (targetSlide) => {
      slideIndex = Math.min(targetSlide, slides.length - 1);
      renderSlide();
      viewport.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    main.appendChild(knowledgeCheck);
  }
  main.appendChild(viewport);

  const toolbar = document.createElement("div");
  toolbar.className = "slide-toolbar";
  const counter = document.createElement("div");
  counter.className = "slide-counter";
  const expandButton = document.createElement("button");
  expandButton.className = "secondary";
  setIconLabel(expandButton, "expand", "拡大表示");
  toolbar.appendChild(counter);
  toolbar.appendChild(expandButton);
  viewport.appendChild(toolbar);

  const slideCard = document.createElement("div");
  slideCard.className = "slide-card";
  viewport.appendChild(slideCard);

  const nav = document.createElement("div");
  nav.className = "slide-nav";

  const prevButton = document.createElement("button");
  prevButton.className = "secondary";
  prevButton.textContent = "← 前のスライド";

  const dots = document.createElement("div");
  dots.className = "slide-dots";

  const nextButton = document.createElement("button");
  nextButton.className = "secondary";
  nextButton.textContent = "次のスライド →";

  nav.appendChild(prevButton);
  nav.appendChild(dots);
  nav.appendChild(nextButton);
  viewport.appendChild(nav);

  const toTaskRow = document.createElement("div");
  toTaskRow.className = "next-lesson-row";
  const toTaskButton = document.createElement("button");
  toTaskButton.className = "primary";
  toTaskButton.textContent = "課題に進む →";
  toTaskRow.appendChild(toTaskButton);
  viewport.appendChild(toTaskRow);

  function renderSlide() {
    slideCard.innerHTML = slides[slideIndex] || "";
    counter.textContent = `${slideIndex + 1} / ${slides.length}`;
    prevButton.disabled = slideIndex === 0;
    nextButton.disabled = slideIndex === slides.length - 1;
    dots.innerHTML = "";
    slides.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.className = "dot" + (i === slideIndex ? " active" : "");
      dot.textContent = "●";
      dot.addEventListener("click", () => {
        slideIndex = i;
        renderSlide();
      });
      dots.appendChild(dot);
    });
  }

  prevButton.addEventListener("click", () => {
    if (slideIndex > 0) {
      slideIndex -= 1;
      renderSlide();
    }
  });
  nextButton.addEventListener("click", () => {
    if (slideIndex < slides.length - 1) {
      slideIndex += 1;
      renderSlide();
    }
  });
  toTaskButton.addEventListener("click", () => {
    renderLessonView(lesson, index, "exercise");
  });
  expandButton.addEventListener("click", () => {
    const isFullscreen = viewport.classList.toggle("is-fullscreen");
    setIconLabel(expandButton, isFullscreen ? "close" : "expand", isFullscreen ? "閉じる" : "拡大表示");
  });

  renderSlide();
}

function resolveLessonExercise(lesson) {
  if (lesson.goalProjectResolved || !lesson.goalProjects) return lesson;
  const goal = getSelectedGoal();
  const project = lesson.goalProjects[goal.id];
  if (!project) return lesson;
  return {
    ...lesson,
    ...project,
    id: lesson.id,
    goalId: goal.id,
    draftId: lesson.id + "--" + goal.id,
    goalProjectResolved: true,
    projectTitle: project.projectTitle || goal.title,
  };
}

function renderExerciseView(lesson, index) {
  const exercise = resolveLessonExercise(lesson);
  const draftId = exercise.draftId || exercise.id;
  const main = document.getElementById("lesson-main");
  main.innerHTML = "";

  const header = document.createElement("div");
  header.className = "lesson-header";
  header.innerHTML = `
    <div class="lesson-index">第${index + 1}回・課題</div>
    <h2>${lesson.title}</h2>
  `;
  main.appendChild(header);

  main.appendChild(createLessonImpact(lesson, index));

  const backRow = document.createElement("div");
  backRow.className = "button-row";
  const backButton = document.createElement("button");
  backButton.className = "secondary";
  setIconLabel(backButton, "book-open", "講義を見返す");
  backButton.addEventListener("click", () => {
    renderLessonView(lesson, index, "lecture");
  });
  backRow.appendChild(backButton);
  main.appendChild(backRow);

  const taskBox = document.createElement("div");
  taskBox.className = "task-box" + (exercise.goalId ? " goal-project-task" : "");
  const taskLabel = document.createElement("div");
  taskLabel.className = "task-label";
  taskLabel.textContent = exercise.goalId ? "選んだゴールの完成課題" : "課題";
  taskBox.appendChild(taskLabel);
  if (exercise.projectTitle) {
    const projectTitle = document.createElement("div");
    projectTitle.className = "task-project-title";
    projectTitle.textContent = exercise.projectTitle;
    taskBox.appendChild(projectTitle);
  }
  const taskDescription = document.createElement("div");
  taskDescription.innerHTML = exercise.taskHtml;
  taskBox.appendChild(taskDescription);
  main.appendChild(taskBox);

  const editorSection = document.createElement("div");
  editorSection.className = "editor-section";
  const textarea = document.createElement("textarea");
  textarea.id = "code-editor";
  textarea.value = codeDrafts[draftId] !== undefined ? codeDrafts[draftId] : (exercise.starterCode || "");
  textarea.spellcheck = false;
  editorSection.appendChild(textarea);
  main.appendChild(editorSection);

  textarea.addEventListener("input", () => {
    codeDrafts[draftId] = textarea.value;
  });

  // Tabキーでインデントできるようにする
  textarea.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value = textarea.value.slice(0, start) + "    " + textarea.value.slice(end);
      textarea.selectionStart = textarea.selectionEnd = start + 4;
    }
  });

  const buttonRow = document.createElement("div");
  buttonRow.className = "button-row";

  const runButton = document.createElement("button");
  runButton.className = "primary";
  runButton.textContent = "実行する";
  buttonRow.appendChild(runButton);

  const resetButton = document.createElement("button");
  resetButton.className = "secondary";
  resetButton.textContent = "コードを元に戻す";
  buttonRow.appendChild(resetButton);

  main.appendChild(buttonRow);

  const outputBox = document.createElement("div");
  outputBox.className = "output-box";
  outputBox.textContent = "(まだ実行していません)";
  main.appendChild(outputBox);

  const resultBanner = document.createElement("div");
  resultBanner.className = "result-banner";
  main.appendChild(resultBanner);

  if (exercise.hint) {
    const hintBox = document.createElement("div");
    hintBox.className = "hint-box";
    setIconLabel(hintBox, "lightbulb", "ヒント: " + exercise.hint);
    main.appendChild(hintBox);
  }

  if (exercise.solutionCode) {
    const details = document.createElement("details");
    details.className = "solution";
    const summary = document.createElement("summary");
    summary.textContent = "解答例を見る";
    details.appendChild(summary);
    const pre = document.createElement("pre");
    pre.textContent = exercise.solutionCode;
    details.appendChild(pre);
    main.appendChild(details);
  }

  const nextRow = document.createElement("div");
  nextRow.className = "next-lesson-row";
  const nextButton = document.createElement("button");
  nextButton.className = "primary";
  nextButton.textContent = "次のレッスンへ";
  nextButton.style.display = "none";
  nextRow.appendChild(nextButton);
  main.appendChild(nextRow);

  resetButton.addEventListener("click", () => {
    textarea.value = exercise.starterCode || "";
    codeDrafts[draftId] = textarea.value;
  });

  runButton.addEventListener("click", async () => {
    await handleRun(exercise, textarea, outputBox, resultBanner, nextButton, index);
  });

  nextButton.addEventListener("click", () => {
    if (index + 1 < window.LESSONS.length) {
      selectLesson(index + 1);
    }
  });

  // すでに合格済みなら次へボタンを出す
  if (isCompleted(lesson.id) && index + 1 < window.LESSONS.length) {
    nextButton.style.display = "inline-block";
  }
}

async function runPythonCode(code) {
  pyodideInstance.globals.set("__user_code__", code);
  const wrapper = `
import sys, io, traceback
_stdout = sys.stdout
sys.stdout = io.StringIO()
try:
    exec(__user_code__, {})
    __result__ = sys.stdout.getvalue()
except Exception:
    __result__ = sys.stdout.getvalue() + traceback.format_exc()
finally:
    sys.stdout = _stdout
__result__
`;
  return pyodideInstance.runPython(wrapper);
}

async function handleRun(lesson, textarea, outputBox, resultBanner, nextButton, index) {
  if (!pyodideInstance) {
    outputBox.textContent = "Python実行環境がまだ準備中です。少し待ってから再度お試しください。";
    return;
  }

  const code = textarea.value;
  let output;
  try {
    output = await runPythonCode(code);
  } catch (err) {
    output = "実行エラー: " + err;
  }

  outputBox.textContent = output || "(出力なし)";

  const verdict = checkLesson(lesson, output, code);
  resultBanner.className = "result-banner show " + (verdict.pass ? "success" : "error");
  setIconLabel(
    resultBanner,
    verdict.pass ? "check-circle" : "x-circle",
    verdict.pass ? (verdict.message || "正解です!") : (verdict.message || "もう一度確認してみましょう")
  );

  if (verdict.pass) {
    markCompleted(lesson.id);
    if (lesson.goalId) {
      markGoalProjectCompleted(lesson.goalId);
      renderCourseGoal();
      renderGoalSelector();
    }
    renderSidebar();
    if (index + 1 < window.LESSONS.length) {
      nextButton.style.display = "inline-block";
    }
  }
}

function checkLesson(lesson, output, code) {
  const trimmedOutput = (output || "").trim();

  if (typeof lesson.validate === "function") {
    return lesson.validate({ output: trimmedOutput, code });
  }

  if (lesson.expectedOutput !== undefined) {
    const pass = trimmedOutput === lesson.expectedOutput.trim();
    return {
      pass,
      message: pass ? (lesson.successMessage || "正解です!") : `期待した出力: "${lesson.expectedOutput}"`,
    };
  }

  // 検証条件が指定されていないレッスンは実行できれば合格とする
  return { pass: true, message: "実行できました!" };
}

function setupResetButton() {
  document.getElementById("reset-progress").addEventListener("click", () => {
    if (confirm("進捗をすべてリセットしますか?")) {
      localStorage.removeItem(PROGRESS_KEY);
      localStorage.removeItem(GOAL_PROJECT_PROGRESS_KEY);
      currentLessonIndex = 0;
      renderSidebar();
      selectLesson(0);
    }
  });
}

async function initPyodideRuntime() {
  const statusEl = document.getElementById("pyodide-status");
  try {
    pyodideInstance = await loadPyodide();
    statusEl.textContent = "Python実行環境: 準備完了";
    statusEl.classList.add("ready");
  } catch (err) {
    statusEl.textContent = "Python実行環境の読み込みに失敗しました。ネット接続を確認してください。";
  }
}

// ============================================================
// ポータル(トップページ)とルーティング
// ============================================================

function getModule(id) {
  return (window.MODULES || []).find((m) => m.id === id) || null;
}

/** 現在のURLハッシュからルートを解釈する */
function getRoute() {
  const hash = location.hash.replace(/^#\/?/, "");
  if (hash === "reference") {
    return { view: "reference" };
  }
  if (hash.startsWith("course/")) {
    return { view: "course", moduleId: hash.slice("course/".length) };
  }
  return { view: "portal" };
}

/** ハッシュに応じて、ポータルかコースのどちらを表示するか切り替える */
function navigate() {
  const route = getRoute();
  if (route.view === "reference") {
    showReference();
    return;
  }
  if (route.view === "course") {
    const mod = getModule(route.moduleId);
    if (mod && mod.status === "available") {
      showCourse(mod);
      return;
    }
  }
  showPortal();
}

function showPortal() {
  currentModuleId = null;
  document.getElementById("course-view").hidden = true;
  document.getElementById("reference-view").hidden = true;
  document.getElementById("portal-view").hidden = false;
  const status = document.getElementById("pyodide-status");
  if (status) status.style.visibility = "hidden";
  window.scrollTo(0, 0);
  renderPortal();
}

function showCourse(mod) {
  currentModuleId = mod.id;
  document.getElementById("portal-view").hidden = true;
  document.getElementById("reference-view").hidden = true;
  document.getElementById("course-view").hidden = false;
  const status = document.getElementById("pyodide-status");
  if (status) {
    status.style.visibility = "visible";
    if (mod.id !== "python") {
      status.textContent = mod.id === "php" ? "実行方式: PHPコードチェック" : "実行環境: ブラウザ内";
      status.classList.add("ready");
    } else {
      const pythonStatus = window.StudyAppEnhancements?.pythonRuntimeStatus;
      status.textContent = pythonStatus?.text || "Python実行環境を読み込み中...";
      status.classList.toggle("ready", Boolean(pythonStatus?.ok));
    }
  }
  document.getElementById("course-name").textContent = mod.title;
  renderCourseGoal();

  if (!courseInitialized) {
    renderSidebar();
    openResumeLesson();
    courseInitialized = true;
  }
  window.scrollTo(0, 0);
}

function showReference() {
  currentModuleId = null;
  document.getElementById("portal-view").hidden = true;
  document.getElementById("course-view").hidden = true;
  document.getElementById("reference-view").hidden = false;
  const status = document.getElementById("pyodide-status");
  if (status) status.style.visibility = "hidden";
  window.scrollTo(0, 0);
  renderReference();
}

/** 最初の未完了レッスンを開く(すべて完了済みなら先頭) */
function openResumeLesson() {
  const firstIncomplete = window.LESSONS.findIndex((l) => !isCompleted(l.id));
  selectLesson(firstIncomplete === -1 ? 0 : firstIncomplete);
}

function renderPortal() {
  const grid = document.getElementById("portal-grid");
  grid.innerHTML = "";
  renderGoalSelector();

  (window.MODULES || []).forEach((mod) => {
    const available = mod.status === "available";

    const card = document.createElement(available ? "a" : "div");
    card.className = "module-card" + (available ? "" : " is-coming-soon");
    if (available) {
      card.href = "#/course/" + mod.id;
    }

    const monogram = document.createElement("div");
    monogram.className = "module-monogram";
    monogram.style.background = mod.accent;
    monogram.textContent = mod.monogram;
    card.appendChild(monogram);

    const body = document.createElement("div");
    body.className = "module-body";

    const tagline = document.createElement("div");
    tagline.className = "module-tagline";
    tagline.textContent = mod.tagline;
    body.appendChild(tagline);

    if (mod.kind) {
      const kind = document.createElement("div");
      kind.className = "module-kind";
      kind.textContent = mod.kind;
      body.appendChild(kind);
    }

    const title = document.createElement("h3");
    title.className = "module-title";
    title.textContent = mod.title;
    body.appendChild(title);

    const desc = document.createElement("p");
    desc.className = "module-desc";
    desc.textContent = mod.description;
    body.appendChild(desc);

    if (mod.outcome) {
      const outcome = document.createElement("div");
      outcome.className = "module-outcome";
      const outcomeLabel = document.createElement("div");
      outcomeLabel.className = "module-outcome-label";
      outcomeLabel.textContent = "このコースの到達点";
      const outcomeText = document.createElement("p");
      outcomeText.textContent = mod.outcome;
      outcome.appendChild(outcomeLabel);
      outcome.appendChild(outcomeText);
      body.appendChild(outcome);
    }

    if (mod.skills) {
      const skills = document.createElement("div");
      skills.className = "module-skills";
      mod.skills.forEach((skill) => {
        const chip = document.createElement("span");
        chip.textContent = skill;
        skills.appendChild(chip);
      });
      body.appendChild(skills);
    }

    const footer = document.createElement("div");
    footer.className = "module-footer";
    if (available) {
      const total = window.LESSONS.length;
      const done = window.LESSONS.filter((l) => isCompleted(l.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      footer.innerHTML = `
        <div class="module-progress">
          <div class="module-progress-bar"><span style="width:${pct}%"></span></div>
          <div class="module-progress-label">全${total}回 ・ ${done}回 完了</div>
        </div>
        <div class="module-cta">${done > 0 ? "続きから" : "はじめる"} →</div>
      `;
    } else {
      footer.innerHTML = `<span class="coming-soon-badge">準備中</span>`;
    }
    body.appendChild(footer);

    card.appendChild(body);
    grid.appendChild(card);
  });
}

function renderReference() {
  const technologies = window.TECH_REFERENCE || [];
  const availableTechnology = technologies.find((technology) => technology.entries.length > 0);
  const searchInput = document.getElementById("reference-search-input");
  const technologyFilters = document.getElementById("reference-technologies");
  const technologySummary = document.getElementById("reference-technology-summary");
  const filters = document.getElementById("reference-filters");
  const grid = document.getElementById("reference-grid");
  const count = document.getElementById("reference-count");
  const empty = document.getElementById("reference-empty");
  let activeTechnologyId = availableTechnology ? availableTechnology.id : "";
  let activeCategory = "すべて";

  searchInput.value = "";
  technologyFilters.innerHTML = "";
  filters.innerHTML = "";

  function getActiveTechnology() {
    return technologies.find((technology) => technology.id === activeTechnologyId) || null;
  }

  function getActiveEntries() {
    const technology = getActiveTechnology();
    return technology ? technology.entries : [];
  }

  function renderTechnologySummary() {
    const technology = getActiveTechnology();
    technologySummary.innerHTML = "";
    if (!technology) return;

    const description = document.createElement("span");
    description.textContent = technology.description + "。講義範囲外の項目も含めて参照できます。";
    technologySummary.appendChild(description);

    if (technology.docsUrl) {
      const docsLink = document.createElement("a");
      docsLink.href = technology.docsUrl;
      docsLink.target = "_blank";
      docsLink.rel = "noreferrer";
      docsLink.textContent = technology.docsLabel || "公式リファレンス";
      technologySummary.appendChild(docsLink);
    }
  }

  function renderTechnologyFilters() {
    technologyFilters.innerHTML = "";
    technologies.forEach((technology) => {
      const available = technology.entries.length > 0;
      const active = technology.id === activeTechnologyId;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "reference-technology" + (active ? " is-active" : "");
      button.disabled = !available;
      button.setAttribute("aria-pressed", String(active));

      const name = document.createElement("strong");
      name.textContent = technology.name;
      const description = document.createElement("span");
      description.textContent = available
        ? technology.description
        : technology.description + "（準備中）";
      button.appendChild(name);
      button.appendChild(description);

      if (available) {
        button.addEventListener("click", () => {
          activeTechnologyId = technology.id;
          activeCategory = "すべて";
          searchInput.value = "";
          renderTechnologyFilters();
          renderTechnologySummary();
          renderFilters();
          renderCards();
        });
      }
      technologyFilters.appendChild(button);
    });
  }

  function renderFilters() {
    const entries = getActiveEntries();
    const categories = ["すべて", ...new Set(entries.map((entry) => entry.category))];
    if (!categories.includes(activeCategory)) activeCategory = "すべて";
    filters.innerHTML = "";
    categories.forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "reference-filter" + (category === activeCategory ? " is-active" : "");
      button.setAttribute("aria-pressed", String(category === activeCategory));
      const categoryCount = category === "すべて"
        ? entries.length
        : entries.filter((entry) => entry.category === category).length;
      button.textContent = category + " " + categoryCount;
      button.addEventListener("click", () => {
        activeCategory = category;
        renderFilters();
        renderCards();
      });
      filters.appendChild(button);
    });
  }

  function createReferenceCard(entry) {
    const card = document.createElement("article");
    card.className = "reference-card";

    const meta = document.createElement("div");
    meta.className = "reference-card-meta";
    const category = document.createElement("span");
    category.className = "reference-category";
    category.textContent = entry.category;
    const lesson = document.createElement("span");
    lesson.className = "reference-lesson";
    lesson.textContent = "関連: " + entry.lesson;
    meta.appendChild(category);
    meta.appendChild(lesson);

    const title = document.createElement("h2");
    title.textContent = entry.term;

    const kind = document.createElement("div");
    kind.className = "reference-kind";
    kind.textContent = entry.kind;

    const summary = document.createElement("p");
    summary.className = "reference-summary";
    summary.textContent = entry.summary;

    const syntax = document.createElement("div");
    syntax.className = "reference-syntax";
    const syntaxLabel = document.createElement("span");
    syntaxLabel.textContent = "書き方";
    const syntaxCode = document.createElement("code");
    syntaxCode.textContent = entry.syntax;
    syntax.appendChild(syntaxLabel);
    syntax.appendChild(syntaxCode);

    const details = document.createElement("details");
    details.className = "reference-details";
    const detailsSummary = document.createElement("summary");
    detailsSummary.textContent = "例と注意点を見る";
    const exampleLabel = document.createElement("div");
    exampleLabel.className = "reference-example-label";
    exampleLabel.textContent = "例";
    const example = document.createElement("pre");
    example.textContent = entry.example;
    let members = null;
    if (entry.members && entry.members.length) {
      members = document.createElement("div");
      members.className = "reference-members-section";
      const membersLabel = document.createElement("div");
      membersLabel.className = "reference-example-label";
      membersLabel.textContent = "利用できるメソッド・API";
      const membersGrid = document.createElement("div");
      membersGrid.className = "reference-members";
      entry.members.forEach((member) => {
        const code = document.createElement("code");
        code.textContent = member;
        membersGrid.appendChild(code);
      });
      members.appendChild(membersLabel);
      members.appendChild(membersGrid);
    }
    const note = document.createElement("div");
    note.className = "reference-note";
    setIconLabel(note, "lightbulb", entry.note);
    details.appendChild(detailsSummary);
    details.appendChild(exampleLabel);
    details.appendChild(example);
    if (members) details.appendChild(members);
    details.appendChild(note);

    card.appendChild(meta);
    card.appendChild(title);
    card.appendChild(kind);
    card.appendChild(summary);
    card.appendChild(syntax);
    card.appendChild(details);
    return card;
  }

  function renderCards() {
    const technology = getActiveTechnology();
    const entries = getActiveEntries();
    const query = searchInput.value.trim().toLowerCase();
    const visibleEntries = entries.filter((entry) => {
      const inCategory = activeCategory === "すべて" || entry.category === activeCategory;
      const searchableText = [
        entry.term,
        entry.category,
        entry.kind,
        entry.summary,
        entry.syntax,
        entry.note,
        entry.keywords,
        ...(entry.members || []),
        technology ? technology.name : "",
      ].join(" ").toLowerCase();
      return inCategory && (!query || searchableText.includes(query));
    });

    grid.innerHTML = "";
    visibleEntries.forEach((entry) => grid.appendChild(createReferenceCard(entry)));
    count.textContent = (technology ? technology.name + "　" : "") + visibleEntries.length + " / " + entries.length + " 項目";
    empty.hidden = visibleEntries.length !== 0;
  }

  searchInput.oninput = renderCards;
  renderTechnologyFilters();
  renderTechnologySummary();
  renderFilters();
  renderCards();
}

function setupPortalNav() {
  document.getElementById("back-to-portal").addEventListener("click", () => {
    location.hash = "#/";
  });
  window.addEventListener("hashchange", navigate);
}

async function main() {
  setupResetButton();
  setupPortalNav();
  await loadAllLessons();
  // Pyodideの読み込みは画面表示と並行して行う(数秒かかるため)
  initPyodideRuntime();
  // URLハッシュに応じてポータル or コースを表示
  navigate();
}

main();

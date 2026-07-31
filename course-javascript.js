(function () {
  const req = window.courseRequirement;
  addStudyCourse("javascript", { version: "v2", runtime: "javascript", editorLabel: "JavaScript", runLabel: "実行する" }, [
    {
      title: "変数・値・型",
      stage: "データ処理",
      impact: ["画面で扱う値を記録する", "入力値やAPIから受け取った件数を後の処理へ渡します。"],
      slides: [
        `<h3>constとlet</h3><pre>const title = "申請一覧";
let count = 3;</pre><p>再代入しない値はconst、後から変える値はletを基本にします。</p>`,
        `<h3>主な型</h3><ul><li>string: 文字列</li><li>number: 数値</li><li>boolean: true / false</li><li>array: 複数の値</li><li>object: 項目を持つ値</li></ul>`,
      ],
      taskHtml: "申請件数を数値で変数へ入れ、<code>申請件数: 3</code>と表示してください。",
      starterCode: `const applicationCount = 0;
console.log("申請件数:", applicationCount);`,
      hint: "applicationCountへ3を代入します。数値なのでクォートは付けません。",
      solutionCode: `const applicationCount = 3;
console.log("申請件数:", applicationCount);`,
      expectedOutput: "申請件数: 3",
    },
    {
      title: "演算子と型変換",
      stage: "データ処理",
      impact: ["入力された文字を計算に使う", "inputの値は文字列なので、数値へ変換してから計算・比較します。"],
      slides: [
        `<h3>計算と比較</h3><pre>const total = price * quantity;
const overLimit = total > 100000;</pre>`,
        `<h3>Numberで数値へ変換</h3><pre>const amountText = "80000";
const amount = Number(amountText);</pre><p>型を確認したいときは<code>typeof</code>を使います。</p>`,
      ],
      taskHtml: "文字列の金額をNumberで数値に変換し、消費税10%を加えた88000を表示してください。",
      starterCode: `const amountText = "80000";
const amount = 0; // Numberを使う
const total = amount;
console.log(total);`,
      hint: "Number(amountText)で変換し、amount * 1.1を計算します。",
      solutionCode: `const amountText = "80000";
const amount = Number(amountText);
const total = amount * 1.1;
console.log(total);`,
      expectedOutput: "88000",
    },
    {
      title: "条件分岐で業務ルールを表す",
      stage: "データ処理",
      impact: ["金額に応じて処理を変える", "承認が必要か、入力に不備があるかをifで判定します。"],
      slides: [
        `<h3>if / else</h3><pre>if (amount &gt; 100000) {
  console.log("承認が必要です");
} else {
  console.log("通常申請です");
}</pre>`,
        `<h3>比較と論理演算</h3><p><code>===</code>は型も含めて等しい、<code>&amp;&amp;</code>は両方、<code>||</code>はいずれかを表します。</p>`,
      ],
      taskHtml: "金額が10万円を超える場合に「承認が必要です」と表示してください。",
      starterCode: `const amount = 120000;

// if文を追加
console.log("通常申請です");`,
      hint: "if (amount > 100000)とelseを使います。",
      solutionCode: `const amount = 120000;
if (amount > 100000) {
  console.log("承認が必要です");
} else {
  console.log("通常申請です");
}`,
      expectedOutput: "承認が必要です",
    },
    {
      title: "配列と繰り返し",
      stage: "一覧処理",
      impact: ["複数の値を順番に処理する", "まず配列から値を1つずつ取り出す流れだけに集中します。"],
      slides: [
        `<h3>配列</h3><pre>const amounts = [100, 150, 200];</pre><p>複数の値を角括弧の中へ並べます。</p>`,
        `<h3>for...of</h3><pre>for (const amount of amounts) {
  console.log(amount);
}</pre><p>繰り返すたびにamountへ次の値が入ります。</p>`,
      ],
      taskHtml: "amountsの値をfor...ofで合計し、450を表示してください。",
      starterCode: `const amounts = [100, 150, 200];
let total = 0;
for (const amount of amounts) {
  // totalへamountを足す
}
console.log(total);`,
      hint: "繰り返しの中へtotal += amount;を1行追加します。",
      solutionCode: `const amounts = [100, 150, 200];
let total = 0;
for (const amount of amounts) {
  total += amount;
}
console.log(total);`,
      expectedOutput: "450",
    },
    {
      title: "関数で処理をまとめる",
      stage: "機能化",
      impact: ["一覧を集計する処理を部品にする", "複数の申請金額を繰り返し処理し、関数から結果を返します。"],
      slides: [
        `<h3>配列とfor...of</h3><pre>for (const amount of amounts) {
  total += amount;
}</pre>`,
        `<h3>関数</h3><pre>function calculateTotal(amounts) {
  // 計算
  return total;
}</pre><p>入力を引数で受け取り、結果をreturnで返します。</p>`,
      ],
      taskHtml: "金額配列の合計を返すcalculateTotal関数を作り、<code>合計: 450</code>と表示してください。",
      starterCode: `function calculateTotal(amounts) {
  let total = 0;
  // for...ofで合計
  return total;
}

console.log("合計:", calculateTotal([100, 150, 200]));`,
      hint: "for (const amount of amounts)の中でtotal += amountとします。",
      solutionCode: `function calculateTotal(amounts) {
  let total = 0;
  for (const amount of amounts) {
    total += amount;
  }
  return total;
}

console.log("合計:", calculateTotal([100, 150, 200]));`,
      expectedOutput: "合計: 450",
    },
    {
      title: "文字列と配列を調べる",
      stage: "検索処理",
      impact: ["検索条件に一致するか調べる", "toLowerCaseとincludesを使い、大文字小文字をそろえて検索します。"],
      slides: [
        `<h3>includes</h3><pre>const matched = "備品購入".includes("備品");</pre><p>含まれていればtrue、なければfalseです。</p>`,
        `<h3>大文字小文字をそろえる</h3><pre>const matched = text.toLowerCase().includes(query.toLowerCase());</pre>`,
      ],
      taskHtml: "itemsから「備品」を含む文字列だけをfilterで残し、表示してください。",
      starterCode: `const items = ["備品購入", "交通費", "備品返却"];
const matched = items.filter((item) => {
  // 備品を含むか返す
});
console.log(matched.join(", "));`,
      hint: "returnとincludesを使い、備品を含むかどうかを返します。",
      solutionCode: `const items = ["備品購入", "交通費", "備品返却"];
const matched = items.filter((item) => {
  return item.includes("備品");
});
console.log(matched.join(", "));`,
      expectedOutput: "備品購入, 備品返却",
    },
    {
      title: "DOM操作とイベント",
      stage: "画面操作",
      impact: ["利用者の操作に画面で応答する", "クリックを受け取り、HTMLの状態表示を書き換えます。"],
      slides: [
        `<h3>DOM要素を取得する</h3><pre>const button = document.querySelector("#approve");
const status = document.querySelector("#status");</pre>`,
        `<h3>イベントを登録する</h3><pre>button.addEventListener("click", () =&gt; {
  status.textContent = "承認しました";
});</pre>`,
      ],
      taskHtml: "「承認する」を押したら、状態を「承認しました」へ変更してください。",
      starterCode: `const button = document.querySelector("#approve");
const status = document.querySelector("#status");

// clickイベントを追加`,
      hint: "addEventListenerの中でstatus.textContentを書き換えます。",
      solutionCode: `const button = document.querySelector("#approve");
const status = document.querySelector("#status");
button.addEventListener("click", () => {
  status.textContent = "承認しました";
});`,
      expectedOutput: "画面を実行しました",
      requirements: [req(["queryselector", "addeventlistener", "click", "textcontent", "承認しました"], "要素取得・clickイベント・状態の書き換えを追加してください。")],
      runtime: "javascript-preview",
      runLabel: "画面を実行する",
      previewBody: `<main><h1>申請詳細</h1><button id="approve">承認する</button><p id="status" class="status">未承認</p></main>`,
    },
    {
      title: "完成課題・申請検索画面",
      stage: "完成課題",
      impact: ["入力に応じて一覧を絞り込む", "配列・関数・DOM・イベントを組み合わせ、検索機能を完成させます。"],
      slides: [
        `<h3>完成させるもの</h3><p>検索欄へ文字を入力すると、一致する申請だけを表示する画面を作ります。</p>`,
        `<h3>処理の流れ</h3><ol><li>inputイベントを受け取る</li><li>入力値を小文字にする</li><li>各申請の文字と比較する</li><li>hiddenクラスを切り替える</li></ol>`,
      ],
      taskHtml: "検索文字に一致しない申請項目へhiddenクラスを付けてください。",
      starterCode: `const search = document.querySelector("#search");
const items = document.querySelectorAll(".item");
search.addEventListener("input", () => {
  const query = search.value.toLowerCase();
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    // TODO: matchedがfalseならhiddenクラスを付ける
  });
});`,
      hint: "処理の大部分は完成済みです。TODOでclassList.toggleを使い、matchedの反対をhiddenへ反映します。",
      solutionCode: `const search = document.querySelector("#search");
const items = document.querySelectorAll(".item");
search.addEventListener("input", () => {
  const query = search.value.toLowerCase();
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.classList.toggle("hidden", !matched);
  });
});`,
      expectedOutput: "画面を実行しました",
      successMessage: "JavaScriptの申請検索画面が完成しました。",
      requirements: [req(["queryselector", "queryselectorall", "addeventlistener", "input", "foreach", "includes", "classlist"], "検索・繰り返し・表示切り替えを完成させてください。")],
      runtime: "javascript-preview",
      runLabel: "完成画面を実行する",
      previewBody: `<main><h1>申請検索</h1><label>キーワード <input id="search"></label><div><div class="item">備品購入 田中</div><div class="item">交通費 佐藤</div><div class="item">研修参加 鈴木</div></div></main>`,
    },
  ]);
})();

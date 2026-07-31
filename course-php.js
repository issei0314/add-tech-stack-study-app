(function () {
  const req = window.courseRequirement;
  addStudyCourse("php", { version: "v2", runtime: "php", editorLabel: "PHP", runLabel: "PHPコードを確認する" }, [
    {
      title: "PHPの役割と変数",
      stage: "サーバー処理",
      impact: ["サーバーで画面の結果を作る", "PHPはサーバーで処理され、結果のHTMLや文字列がブラウザへ返ります。"],
      slides: [
        `<h3>PHPはサーバー側で動く</h3><p>このアプリはブラウザだけで動くためPHP本体は実行せず、必要な構文と処理要素をコードチェックします。実務ではPHP環境やLaravel上で実行します。</p>`,
        `<h3>変数とecho</h3><pre>&lt;?php
$name = "田中";
echo $name;</pre><p>変数は<code>$</code>から始まり、echoで結果を出力します。</p>`,
      ],
      taskHtml: "$nameと$amountを定義し、echoで「田中 / 80000」を出すコードを書いてください。",
      starterCode: `<?php
$name = "";
$amount = 0;

// echoで表示`,
      hint: "文字列の連結演算子.を使って$name、区切り、$amountをつなぎます。",
      solutionCode: `<?php
$name = "田中";
$amount = 80000;
echo $name . " / " . $amount;`,
      expectedOutput: "田中 / 80000",
      requirements: [req(["<?php", "$name", "$amount", "echo", "田中", "80000"], "変数への代入とechoを追加してください。")],
    },
    {
      title: "文字列・数値・演算子",
      stage: "値と型",
      impact: ["値の種類に合う処理を選ぶ", "文字列の連結と数値の計算を分けて読みます。"],
      slides: [
        `<h3>連結はドット</h3><pre>$label = "金額: " . $amount;</pre><p>PHPでは文字列を<code>.</code>でつなぎます。</p>`,
        `<h3>数値の計算</h3><pre>$taxIncluded = $amount * 1.1;</pre><p>フォーム値は文字列として届くため、後の回で型変換も確認します。</p>`,
      ],
      taskHtml: "$priceと$quantityを掛け、echoで「合計: 600」となるコードを書いてください。",
      starterCode: `<?php
$price = 200;
$quantity = 3;
$total = 0;
echo "合計: " . $total;`,
      hint: "$totalへ$price * $quantityを代入します。",
      solutionCode: `<?php
$price = 200;
$quantity = 3;
$total = $price * $quantity;
echo "合計: " . $total;`,
      expectedOutput: "合計: 600",
      requirements: [req(["$price", "$quantity", "$price * $quantity", "echo", "."], "価格と個数の掛け算、文字列連結を追加してください。")],
    },
    {
      title: "配列とキーによる取得",
      stage: "業務データ",
      impact: ["複数の値と項目をまとめる", "通常の配列と、項目名を持つ連想配列を一つずつ確認します。"],
      slides: [
        `<h3>配列</h3><pre>$names = ["田中", "佐藤"];</pre><p><code>$names[0]</code>で最初の値を取得します。</p>`,
        `<h3>連想配列</h3><pre>$item = ["name" =&gt; "ペン", "stock" =&gt; 10];
echo $item["name"];</pre>`,
      ],
      taskHtml: "nameとstockを持つ$itemを作り、「ペン / 10」と表示してください。",
      starterCode: `<?php
$item = [
  // nameとstockを追加
];
echo $item["name"] . " / " . $item["stock"];`,
      hint: "nameにはペン、stockには10を=>で対応させます。",
      solutionCode: `<?php
$item = [
  "name" => "ペン",
  "stock" => 10,
];
echo $item["name"] . " / " . $item["stock"];`,
      expectedOutput: "ペン / 10",
      requirements: [req(["$item", "=>", "name", "stock", "ペン", "10", "echo"], "nameとstockを持つ連想配列を完成させてください。")],
    },
    {
      title: "条件分岐でルールを表す",
      stage: "業務データ",
      impact: ["1件のデータを持ち、ルールを判定する", "申請者・金額などを連想配列で表し、金額に応じて処理を変えます。"],
      slides: [
        `<h3>連想配列</h3><pre>$application = [
  "name" =&gt; "田中",
  "amount" =&gt; 120000
];</pre>`,
        `<h3>if / else</h3><pre>if ($application["amount"] &gt; 100000) {
  echo "要承認";
} else {
  echo "通常申請";
}</pre>`,
      ],
      taskHtml: "nameとamountを持つ$applicationを作り、10万円超なら「要承認」と表示してください。",
      starterCode: `<?php
$application = [
  // nameとamount
];

echo "通常申請";`,
      hint: "nameキーとamountキーを追加し、ifでamountの値を判定します。",
      solutionCode: `<?php
$application = [
  "name" => "田中",
  "amount" => 120000,
];

if ($application["amount"] > 100000) {
  echo "要承認";
} else {
  echo "通常申請";
}`,
      expectedOutput: "要承認",
      requirements: [req(["$application", "=>", "name", "amount", "if", "$application[", "> 100000", "else", "要承認"], "連想配列と金額判定のif / elseを完成させてください。")],
    },
    {
      title: "foreachで一覧を処理する",
      stage: "一覧処理",
      impact: ["配列の値を順番に扱う", "関数へ進む前に、foreachの流れだけを小さく練習します。"],
      slides: [
        `<h3>foreach</h3><pre>foreach ($names as $name) {
  echo $name;
}</pre><p>繰り返すたびに$nameへ次の値が入ります。</p>`,
        `<h3>合計する</h3><pre>$total = 0;
foreach ($amounts as $amount) {
  $total += $amount;
}</pre>`,
      ],
      taskHtml: "amountsをforeachで合計し、450を表示してください。",
      starterCode: `<?php
$amounts = [100, 150, 200];
$total = 0;
foreach ($amounts as $amount) {
  // totalへ足す
}
echo $total;`,
      hint: "foreachの中へ$total += $amount;を追加します。",
      solutionCode: `<?php
$amounts = [100, 150, 200];
$total = 0;
foreach ($amounts as $amount) {
  $total += $amount;
}
echo $total;`,
      expectedOutput: "450",
      requirements: [req(["$amounts", "foreach", "as $amount", "$total +=", "echo $total"], "foreachの中で合計してください。")],
    },
    {
      title: "関数で処理をまとめる",
      stage: "機能化",
      impact: ["一覧処理を再利用可能にする", "複数金額の合計処理を関数へまとめ、別機能から呼び出せる形にします。"],
      slides: [
        `<h3>foreach</h3><pre>foreach ($amounts as $amount) {
  $total += $amount;
}</pre>`,
        `<h3>型を持つ関数</h3><pre>function calculateTotal(array $amounts): int {
  return $total;
}</pre><p>引数と戻り値の型を書くと意図が読みやすくなります。</p>`,
      ],
      taskHtml: "金額配列の合計を返すcalculateTotal関数を完成させてください。",
      starterCode: `<?php
function calculateTotal(array $amounts): int {
  $total = 0;
  // foreachで合計
  return $total;
}

echo calculateTotal([100, 150, 200]);`,
      hint: "foreach ($amounts as $amount)の中で$total += $amountとします。",
      solutionCode: `<?php
function calculateTotal(array $amounts): int {
  $total = 0;
  foreach ($amounts as $amount) {
    $total += $amount;
  }
  return $total;
}

echo calculateTotal([100, 150, 200]);`,
      expectedOutput: "450",
      requirements: [req(["function calculatetotal", "array $amounts", ": int", "foreach", "$total +=", "return $total"], "型宣言・foreach・合計・returnを含む関数を完成させてください。")],
    },
    {
      title: "フォーム入力と検証",
      stage: "リクエスト",
      impact: ["送信された値を安全に扱う", "未入力を確認し、保存処理へ渡す前にエラーを返します。"],
      slides: [
        `<h3>POSTデータ</h3><pre>$name = $_POST["name"] ?? "";</pre><p><code>??</code>で項目がない場合の初期値を指定します。</p>`,
        `<h3>サーバー側でも検証する</h3><pre>$name = trim($name);
if ($name === "") {
  $errors[] = "名前は必須です";
}</pre><p>HTMLのrequiredだけでなくPHP側でも確認します。</p>`,
      ],
      taskHtml: "$_POSTからnameを取得し、trim後に空ならエラー配列へ追加してください。",
      starterCode: `<?php
$errors = [];
$name = "";

// POST取得と空文字チェック`,
      hint: "POSTのname項目、??、trim、===、$errors[]を使います。",
      solutionCode: `<?php
$errors = [];
$name = trim($_POST["name"] ?? "");
if ($name === "") {
  $errors[] = "名前は必須です";
}
echo count($errors) > 0 ? $errors[0] : "入力OK";`,
      expectedOutput: "名前は必須です",
      requirements: [req(["$_post[", "??", "trim(", "if", "===", "$errors[]", "名前は必須です"], "POST取得・trim・厳密比較・エラー追加を実装してください。")],
    },
    {
      title: "完成課題・申請バリデーション",
      stage: "完成課題",
      impact: ["保存前の入力チェックを完成させる", "値の取得・型変換・複数ルールの検証を関数へまとめます。"],
      slides: [
        `<h3>完成させるもの</h3><p>金額が1円以上10万円以下で、理由が空でないことを検証する関数を作ります。</p>`,
        `<h3>実務で追加する安全対策</h3><p>実際にはCSRF対策、認証・認可、DBのプリペアドステートメントも必要です。Laravelではフレームワーク機能と組み合わせます。</p>`,
      ],
      taskHtml: "validateApplication関数を完成させ、金額と理由のエラーを配列で返してください。",
      starterCode: `<?php
function validateApplication(int $amount, string $reason): array {
  $errors = [];
  if ($amount < 1 || $amount > 100000) {
    // TODO: 金額エラーを$errorsへ追加
  }
  if (trim($reason) === "") {
    // TODO: 理由エラーを$errorsへ追加
  }
  return $errors;
}

$amount = (int) ($_POST["amount"] ?? 120000);
$reason = (string) ($_POST["reason"] ?? "");
$errors = validateApplication($amount, $reason);
echo implode(" / ", $errors);`,
      hint: "判定条件は完成済みです。2つのTODOへ$errors[]を使って指定されたエラーメッセージを追加します。",
      solutionCode: `<?php
function validateApplication(int $amount, string $reason): array {
  $errors = [];
  if ($amount < 1 || $amount > 100000) {
    $errors[] = "金額は1円以上10万円以下です";
  }
  if (trim($reason) === "") {
    $errors[] = "理由は必須です";
  }
  return $errors;
}

$amount = (int) ($_POST["amount"] ?? 120000);
$reason = (string) ($_POST["reason"] ?? "");
$errors = validateApplication($amount, $reason);
echo implode(" / ", $errors);`,
      expectedOutput: "金額は1円以上10万円以下です / 理由は必須です",
      successMessage: "PHPの申請バリデーション処理が完成しました。",
      requirements: [
        req(["function validateapplication", "int $amount", "string $reason", ": array", "$amount < 1", "$amount > 100000", "||", "trim($reason)", "===", "$errors[]", "return $errors"], "型宣言・金額範囲・理由の空文字・エラー配列を実装してください。"),
        req(["$_post[", "amount", "reason", "(int)", "(string)", "implode"], "POST値の取得・型変換・エラー表示を残してください。"),
      ],
      runLabel: "完成コードを確認する",
    },
  ]);
})();

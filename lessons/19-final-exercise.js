registerLesson({
  id: "19-final-exercise",
  order: 19,
  title: "総合演習",

  slides: [
    `
    <h3>これまで学んだことの総合演習</h3>
    <p>いよいよ最後の演習です。今回は新しい文法の説明はなく、これまで学んだ「変数・条件分岐・繰り返し・リスト・辞書・関数」を組み合わせて、実務に近い形のデータを扱ってみます。</p>
    `,
    `
    <h3>辞書のリスト</h3>
    <p>実務のデータは、「1件分の情報(辞書)」が「複数件集まったもの(リスト)」という形でよく登場します。</p>
    <pre>products = [
    {"name": "ペン", "price": 100},
    {"name": "ノート", "price": 150},
]
for p in products:
    print(p["name"], p["price"])</pre>
    <p><code>for p in products:</code> でリストの中の辞書を1つずつ取り出し、<code>p["price"]</code> のようにキーを使って値にアクセスできます。</p>
    `,
    `
    <h3>今回の課題</h3>
    <p>商品リスト(辞書のリスト)から、すべての商品の <strong>合計金額</strong> を計算してみましょう。考え方は第9回・第10回で学んだ「合計用の変数を0で用意して、forの中で足し込む」パターンと同じです。違うのは、リストの要素が数値ではなく辞書になっている点だけです。</p>
    `,
  ],

  taskHtml: `<code>products</code>(商品名と価格を持つ辞書のリスト)が与えられています。すべての商品の<strong>合計金額</strong>を計算して表示してください。`,

  starterCode: `products = [
    {"name": "ペン", "price": 100},
    {"name": "ノート", "price": 150},
    {"name": "消しゴム", "price": 80},
]
total = 0
# forループでtotalにp["price"]を足し込んでいこう
`,

  hint: `for p in products: の中で total = total + p["price"] と書き、繰り返しが終わったあとに print(total) を書きます。`,

  solutionCode: `products = [
    {"name": "ペン", "price": 100},
    {"name": "ノート", "price": 150},
    {"name": "消しゴム", "price": 80},
]
total = 0
for p in products:
    total = total + p["price"]
print(total)`,

  expectedOutput: "330",
});

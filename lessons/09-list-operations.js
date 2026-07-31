registerLesson({
  id: "09-list-operations",
  order: 9,
  title: "リストの操作",

  slides: [
    `
    <h3>リストに値を追加・削除する</h3>
    <pre>fruits = ["りんご", "バナナ"]
fruits.append("みかん")   # 末尾に追加
print(fruits)              # -> ['りんご', 'バナナ', 'みかん']

fruits.remove("バナナ")   # 指定した値を削除
print(fruits)              # -> ['りんご', 'みかん']</pre>
    <p><code>.append()</code> や <code>.remove()</code> のように、値の後に <code>.〇〇()</code> をつけて使う機能を「メソッド」と呼びます。</p>
    `,
    `
    <h3>forループでリストを1つずつ処理する</h3>
    <p>リストの真価は、<code>for</code> と組み合わせたときに発揮されます。</p>
    <pre>fruits = ["りんご", "バナナ", "みかん"]
for fruit in fruits:
    print(fruit)</pre>
    <p><code>for 変数 in リスト:</code> と書くと、リストの要素が先頭から1つずつ <code>変数</code> に入り、要素の数だけ繰り返されます。インデックスを意識しなくてよいので、こちらの書き方が最もよく使われます。</p>
    `,
    `
    <h3>リストの合計を計算する</h3>
    <p>数値のリストがあるとき、繰り返しを使って合計を計算できます。</p>
    <pre>numbers = [1, 2, 3, 4, 5]
total = 0
for n in numbers:
    total = total + n
print(total)   # -> 15</pre>
    <p><code>total</code>(合計を入れておく変数)を先に0で用意しておき、繰り返しのたびに値を足し込んでいく、というパターンは非常によく使われるので、ぜひ覚えておきましょう。</p>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li><code>.append()</code> で追加、<code>.remove()</code> で削除</li>
      <li><code>for 変数 in リスト:</code> で要素を1つずつ処理できる</li>
      <li>「合計用の変数を0で用意 → 繰り返しで足し込む」は定番パターン</li>
    </ul>
    <p>次は、このパターンを使って合計を計算するプログラムを書いてみましょう。</p>
    `,
  ],

  taskHtml: `<code>numbers = [1, 2, 3, 4, 5]</code> というリストがあります。<code>for</code> を使ってすべての要素の<strong>合計</strong>を計算し、表示してください。`,

  starterCode: `numbers = [1, 2, 3, 4, 5]
total = 0
# forループでtotalに足し込んでいこう
`,

  hint: `for n in numbers: の中で total = total + n を行い、繰り返しが終わったあとに print(total) を書きます。`,

  solutionCode: `numbers = [1, 2, 3, 4, 5]
total = 0
for n in numbers:
    total = total + n
print(total)`,

  expectedOutput: "15",
});

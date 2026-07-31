registerLesson({
  id: "10-review-project1",
  order: 10,
  title: "復習 + ミニプロジェクト①: 集計プログラム",

  slides: [
    `
    <h3>ここまでの内容を組み合わせる</h3>
    <p>第6回から第9回で、<code>for</code> / <code>while</code> / リスト を学びました。今回は新しい文法は学ばずに、これらを組み合わせて「ちょっと実務っぽい」プログラムを作ってみます。</p>
    <p>実際の業務でも、「たくさんのデータの中から、条件に合うものだけを数える・合計する」という処理は非常によく登場します。</p>
    `,
    `
    <h3>「数える」パターン</h3>
    <p>条件に合う要素の数を数えたいときは、「数える用の変数を0で用意 → 条件に合ったら1増やす」というパターンを使います。</p>
    <pre>scores = [80, 55, 90, 40, 70]
count = 0
for s in scores:
    if s >= 60:
        count = count + 1
print(count)</pre>
    <p>この例では、60点以上の点数がいくつあるかを数えています。<code>for</code> の中に <code>if</code> を入れることで、「条件に合うものだけ処理する」ことができます。</p>
    `,
    `
    <h3>今回の課題</h3>
    <p>上のパターンを使って、点数のリストの中から <strong>60点以上の人数</strong> を数えるプログラムを完成させましょう。合計を計算する(第9回)のと、数を数える(このスライド)のは、どちらも「forの中で何かを積み上げていく」という同じ考え方です。</p>
    `,
  ],

  taskHtml: `<code>scores = [80, 55, 90, 40, 70]</code> というリストがあります。この中から<strong>60点以上の人数</strong>を数えて表示してください。`,

  starterCode: `scores = [80, 55, 90, 40, 70]
count = 0
# forとifを使って、60点以上の人数を数えよう
`,

  hint: `for s in scores: の中で if s >= 60: count = count + 1 を行い、繰り返しが終わったあとに print(count) を書きます。`,

  solutionCode: `scores = [80, 55, 90, 40, 70]
count = 0
for s in scores:
    if s >= 60:
        count = count + 1
print(count)`,

  expectedOutput: "3",
});

registerLesson({
  id: "16-review-project2",
  order: 16,
  title: "復習 + ミニプロジェクト②: 集計レポート",

  slides: [
    `
    <h3>ここまでの内容を総動員する</h3>
    <p>第11回から第15回で、関数・辞書・文字列操作・エラー処理を学びました。今回も新しい文法は学ばず、これまで学んだすべて(条件分岐・繰り返し・リスト・関数)を組み合わせて、少し実務に近い「集計レポート」を作ります。</p>
    `,
    `
    <h3>複数の集計を1つのプログラムで</h3>
    <p>実務のデータ集計では、「合計」と「条件に合う件数」のように、複数の指標を同時に出したいことがよくあります。</p>
    <pre>scores = [70, 85, 45, 90, 55, 60]
total = 0
count = 0
for s in scores:
    total = total + s
    if s >= 60:
        count = count + 1
print(total)
print(count)</pre>
    <p>1つの <code>for</code> の中で、複数の処理(合計の計算と、条件に合うものの数を数える)を同時に行うことができます。順番に処理を積み重ねていく、という考え方はこれまでと同じです。</p>
    `,
    `
    <h3>今回の課題</h3>
    <p>上の例と同じ考え方で、与えられた点数リストの「合計」と「60点以上の人数」を、2行で表示するプログラムを完成させましょう。</p>
    `,
  ],

  taskHtml: `<code>scores = [70, 85, 45, 90, 55, 60]</code> というリストがあります。<strong>合計</strong>と<strong>60点以上の人数</strong>を、それぞれ1行ずつ表示してください(合計→人数の順)。`,

  starterCode: `scores = [70, 85, 45, 90, 55, 60]
total = 0
count = 0
# forの中で合計と人数を両方計算しよう
`,

  hint: `for s in scores: の中で total = total + s と if s >= 60: count = count + 1 を両方行い、最後に print(total) と print(count) を書きます。`,

  solutionCode: `scores = [70, 85, 45, 90, 55, 60]
total = 0
count = 0
for s in scores:
    total = total + s
    if s >= 60:
        count = count + 1
print(total)
print(count)`,

  expectedOutput: "405\n4",
});

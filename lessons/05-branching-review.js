registerLesson({
  id: "05-branching-review",
  order: 5,
  title: "復習: 条件分岐をもっと使ってみよう",

  slides: [
    `
    <h3>今回は「復習の回」です</h3>
    <p>新しい文法は登場しません。前回学んだ <code>if / elif / else</code> を、もう少し複雑な条件で練習して、しっかり身につけることが今回の目的です。</p>
    <p>プログラミングは、新しいことを学ぶよりも「すでに知っていることを、いろいろな場面で使いこなす」練習の方が実は重要です。焦らず、じっくり手を動かしてみましょう。</p>
    `,
    `
    <h3>前回のおさらい</h3>
    <pre>score = 82

if score >= 90:
    print("A")
elif score >= 70:
    print("B")
else:
    print("C")</pre>
    <p>この例では <code>score</code> が82なので、最初の条件(90以上)は成り立たず、次の条件(70以上)が成り立つため <code>"B"</code> が表示されます。<code>elif</code> は上から順番にチェックされ、最初に当たった条件だけが実行される、という点を覚えておきましょう。</p>
    `,
    `
    <h3>今回の課題のヒント</h3>
    <p>今回の課題は、3段階の評価をする少し長めの条件分岐です。書く前に、次のような「条件の表」を頭の中(または紙)に整理してから書き始めると混乱しにくくなります。</p>
    <table style="width:100%; border-collapse:collapse; font-size:14px;">
      <tr style="background:#eef2fc;"><th style="padding:6px;border:1px solid #d7e2fb;">点数</th><th style="padding:6px;border:1px solid #d7e2fb;">評価</th></tr>
      <tr><td style="padding:6px;border:1px solid #d7e2fb;">90以上</td><td style="padding:6px;border:1px solid #d7e2fb;">A</td></tr>
      <tr><td style="padding:6px;border:1px solid #d7e2fb;">70以上90未満</td><td style="padding:6px;border:1px solid #d7e2fb;">B</td></tr>
      <tr><td style="padding:6px;border:1px solid #d7e2fb;">70未満</td><td style="padding:6px;border:1px solid #d7e2fb;">C</td></tr>
    </table>
    `,
  ],

  taskHtml: `変数 <code>score</code> に <strong>82</strong> を代入してください。<code>score</code> が90以上なら <strong>"A"</strong>、70以上90未満なら <strong>"B"</strong>、それ未満なら <strong>"C"</strong> を表示してください。`,

  starterCode: `score = 82
# if / elif / else を使って評価を表示しよう
`,

  hint: `if score >= 90: → elif score >= 70: → else: の順に書きます。elifの条件を90以上より先に書くと、82はどちらにも当てはまらないことに注意しましょう。`,

  solutionCode: `score = 82
if score >= 90:
    print("A")
elif score >= 70:
    print("B")
else:
    print("C")`,

  expectedOutput: "B",
});

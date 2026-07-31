registerLesson({
  id: "04-branching",
  order: 4,
  title: "条件分岐(if / elif / else)",

  slides: [
    `
    <h3>「もし〜なら」で処理を分ける</h3>
    <p>これまでのプログラムは、上から下まで必ず同じ処理が実行されていました。しかし実際には「雨が降っていたら傘を持つ、降っていなければ持たない」のように、状況によって違う行動をとりたい場面がよくあります。</p>
    <p>この「もし〜なら」を表すのが <code>if</code> 文です。</p>
    <div class="diagram">
      <div class="diagram-flow">
        <div class="step">条件をチェック</div>
        <div class="diagram-arrow">→</div>
        <div class="step">真(True)なら<br>Aの処理</div>
      </div>
      <div class="diagram-caption">条件が成り立つかどうかで、実行される処理が分かれる</div>
    </div>
    `,
    `
    <h3>if / elif / else の書き方</h3>
    <pre>score = 75

if score >= 60:
    print("合格")
else:
    print("不合格")</pre>
    <p>ポイントは3つです。</p>
    <ul>
      <li><code>if 条件:</code> の最後に <strong>コロン(:)</strong> が必要</li>
      <li>条件が成り立つときの処理は、<strong>インデント(半角スペース4つ分の字下げ)</strong>して書く</li>
      <li><code>else:</code> は「それ以外の場合」を表す。書かなくてもよい</li>
    </ul>
    <p>条件を複数試したいときは <code>elif</code>(else if の略)を使います。</p>
    <pre>if score >= 90:
    print("A")
elif score >= 70:
    print("B")
else:
    print("C")</pre>
    `,
    `
    <h3>条件をつなぐ: and / or / not</h3>
    <p>複数の条件を組み合わせたいときは、比較演算子(<code>==</code> <code>&gt;</code> など)と一緒に、次の言葉を使います。</p>
    <ul>
      <li><code>and</code>: 両方とも成り立つとき(かつ)</li>
      <li><code>or</code>: どちらか一方でも成り立つとき(または)</li>
      <li><code>not</code>: 条件を反対にする(否定)</li>
    </ul>
    <pre>age = 20
has_ticket = True
if age >= 18 and has_ticket:
    print("入場できます")</pre>
    `,
    `
    <h3>よくある質問</h3>
    <div class="qa"><div class="q">Q. インデントを忘れたらどうなる?</div><div>A. エラーになります。Pythonは字下げそのものが「このブロックに含まれる処理」を表すルールなので、揃っていないと構文エラーになります。</div></div>
    <div class="qa"><div class="q">Q. elifはいくつでも書ける?</div><div>A. 書けます。上から順番に条件を確認していき、最初に成り立った条件のところだけが実行されます。</div></div>
    <div class="qa"><div class="q">Q. else は必ず書かないといけない?</div><div>A. 不要です。「それ以外の場合は何もしない」なら省略できます。</div></div>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li><code>if 条件:</code> で「もし〜なら」を表現できる</li>
      <li>複数の条件は <code>elif</code>、それ以外は <code>else</code></li>
      <li><code>and</code> / <code>or</code> / <code>not</code> で条件を組み合わせられる</li>
    </ul>
    <p>次は、実際に点数で合格・不合格を判定するプログラムを書いてみましょう。</p>
    `,
  ],

  taskHtml: `変数 <code>score</code> に <strong>75</strong> を代入してください。<code>score</code> が <strong>60以上</strong>なら <strong>"合格"</strong>、そうでなければ <strong>"不合格"</strong> を表示してください。`,

  starterCode: `score = 75
# ここにif文を書いてみよう
`,

  hint: `if score >= 60: の次の行をインデント(スペース4つ)して print("合格") を書きます。else: の次の行にも同じようにインデントして print("不合格") を書きます。`,

  solutionCode: `score = 75
if score >= 60:
    print("合格")
else:
    print("不合格")`,

  expectedOutput: "合格",
});

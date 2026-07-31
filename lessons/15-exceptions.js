registerLesson({
  id: "15-exceptions",
  order: 15,
  title: "エラーと例外処理",

  slides: [
    `
    <h3>エラーは「壊れた」わけではない</h3>
    <p>これまでの授業でも、コードを間違えるとエラーが表示されることがあったと思います。エラーは、プログラムが「ここで処理を続けられません」と教えてくれているだけで、パソコンやプログラム自体が壊れたわけではありません。</p>
    <p>実務のプログラムでも、想定外の入力やデータが来てエラーが起きることは日常的にあります。大切なのは、エラーが起きても<strong>プログラム全体が止まってしまわないように、あらかじめ対処を用意しておく</strong>ことです。</p>
    `,
    `
    <h3>try / except の基本</h3>
    <pre>try:
    result = 10 / 0
except ZeroDivisionError:
    print("0では割れません")</pre>
    <ul>
      <li><code>try:</code> の中に、エラーが起きるかもしれない処理を書く</li>
      <li>エラーが起きたら、<code>except エラーの種類:</code> の中の処理が実行される</li>
      <li>エラーが起きなければ、<code>except</code> の中は実行されない</li>
    </ul>
    `,
    `
    <h3>よく出会うエラーの種類</h3>
    <ul>
      <li><code>ZeroDivisionError</code>: 0で割ろうとした</li>
      <li><code>ValueError</code>: 値の形式が正しくない(例: 文字列を無理に数値に変換しようとした)</li>
      <li><code>KeyError</code>: 辞書に存在しないキーを指定した</li>
      <li><code>IndexError</code>: リストに存在しない番号を指定した</li>
    </ul>
    <p>エラーメッセージには、これらの名前と、どこで起きたかが表示されます。エラーが出たら、まずこの名前を確認する習慣をつけましょう。</p>
    `,
    `
    <h3>よくある質問</h3>
    <div class="qa"><div class="q">Q. exceptの種類を書かなくてもいい?</div><div>A. <code>except:</code> だけでも動きますが、どんなエラーでも同じ処理になり原因が分かりにくくなるため、可能な範囲でエラーの種類を指定するのがおすすめです。</div></div>
    <div class="qa"><div class="q">Q. try/exceptを使えば、どんなエラーも防げる?</div><div>A. 「エラーが起きた後の対処」はできますが、そもそもの原因(例: 計算のロジック自体が間違っている)は直りません。エラー内容を見て、原因を直す視点も忘れずに持ちましょう。</div></div>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li>エラーは「対処すべき合図」であり、壊れたわけではない</li>
      <li><code>try: / except エラーの種類:</code> でエラー発生時の処理を用意できる</li>
      <li>エラーメッセージの種類を確認する習慣をつける</li>
    </ul>
    <p>次は、実際にtry/exceptを使ってみましょう。</p>
    `,
  ],

  taskHtml: `<code>try</code> / <code>except</code> を使って、10を0で割ろうとしたときに <strong>"0では割れません"</strong> と表示するプログラムを完成させてください。`,

  starterCode: `try:
    result = 10 / 0
except ZeroDivisionError:
    # ここに表示処理を書こう
    pass
`,

  hint: `pass を削除して、代わりに print("0では割れません") と書きます。`,

  solutionCode: `try:
    result = 10 / 0
except ZeroDivisionError:
    print("0では割れません")`,

  expectedOutput: "0では割れません",
});

registerLesson({
  id: "01-intro",
  order: 1,
  title: "プログラミングって何か / print文",

  slides: [
    `
    <h3>プログラミングとは何か</h3>
    <p>プログラミングとは、コンピュータに「やってほしいこと」を、順番に、具体的に指示することです。</p>
    <p>私たちが普段使う日本語には曖昧さがあります。たとえば「適当にやっておいて」は人には伝わりますが、コンピュータには伝わりません。</p>
    <p>道案内の例で考えてみましょう。「まっすぐ進んで、2つ目の交差点を右」のように、順序立てて具体的に伝える必要があります。プログラミングも同じで、「何を」「どの順番で」やるかを、コンピュータのルールに合わせて書いていきます。</p>
    <div class="diagram">
      <div class="diagram-flow">
        <div class="step"><div class="num">1</div>まっすぐ進む</div>
        <div class="diagram-arrow">→</div>
        <div class="step"><div class="num">2</div>2つ目を右</div>
        <div class="diagram-arrow">→</div>
        <div class="step"><div class="num">3</div>到着!</div>
      </div>
      <div class="diagram-caption">プログラムも「①→②→③」のように、順番に処理が実行されていく</div>
    </div>
    `,
    `
    <h3>なぜPythonを使うのか</h3>
    <p>世の中にはたくさんのプログラミング言語があります(Python, JavaScript, Java など)。それぞれ得意な分野が違いますが、基本的な考え方(変数・条件分岐・繰り返し・関数など)はどの言語でも共通しています。</p>
    <p>今回は、文法がシンプルで初めての人でも読みやすい <code>Python</code>(パイソン)を使って、その「共通する考え方」を身につけていきます。ここで学んだ考え方は、将来ほかの言語や業務システムに触れるときにもそのまま活かせます。</p>
    `,
    `
    <h3>はじめの一歩: print()</h3>
    <p>まずは、画面に文字を表示する <code>print()</code> という命令を使ってみましょう。</p>
    <pre>print("こんにちは")</pre>
    <p>このように書くと、画面に <code>こんにちは</code> と表示されます。</p>
    <p>表示したい文字(これを「文字列」と呼びます)は、前後を <code>"</code>(ダブルクオート)で囲むのがルールです。囲み忘れるとエラーになります。</p>
    <div class="diagram">
      <div class="diagram-row">
        <div class="diagram-box">
          <div class="diagram-label">書いたコード</div>
          <div class="diagram-value">print("こんにちは")</div>
        </div>
        <div class="diagram-arrow">→</div>
        <div class="diagram-box teal">
          <div class="diagram-label">画面の表示</div>
          <div class="diagram-value">こんにちは</div>
        </div>
      </div>
      <div class="diagram-caption">print()に書いた文字が、そのまま画面に出てくる</div>
    </div>
    `,
    `
    <h3>よくある質問</h3>
    <div class="qa"><div class="q">Q. 行の最後にセミコロン(;)は必要?</div><div>A. Pythonでは不要です。1行1つの指示、と考えて改行するだけでOKです。</div></div>
    <div class="qa"><div class="q">Q. 日本語の文字も表示できる?</div><div>A. できます。print("こんにちは")のように、そのままダブルクオートで囲めば表示されます。</div></div>
    <div class="qa"><div class="q">Q. エラーが出たら壊れた?</div><div>A. 壊れていません。エラーは「ここが間違っていますよ」と教えてくれる合図です。書き直せば何度でもやり直せるので、恐れずにどんどん試してみましょう。</div></div>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li>プログラミング = コンピュータへの、順序立てた具体的な指示</li>
      <li><code>print(&quot;表示したい文字&quot;)</code> で画面に文字を表示できる</li>
      <li>文字列は <code>&quot;</code>(ダブルクオート)で囲む</li>
    </ul>
    <p>ここまでの内容を使って、次は実際に手を動かしてみましょう。分からなくなったら、いつでもこの講義に戻って見返せます。</p>
    `,
  ],

  taskHtml: `<code>print()</code> を使って、画面に <strong>Hello, Python!</strong> と表示してみましょう。`,

  starterCode: `print("ここを書き変えてみよう")`,

  hint: `print("Hello, Python!") のように、表示したい文字をダブルクオートで囲んで書きます。カンマや大文字小文字も含めて、そのまま同じ文字にしてください。`,

  solutionCode: `print("Hello, Python!")`,

  expectedOutput: "Hello, Python!",
});

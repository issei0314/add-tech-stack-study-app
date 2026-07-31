registerLesson({
  id: "06-for-loop",
  order: 6,
  title: "繰り返し(for)",

  slides: [
    `
    <h3>同じ処理を繰り返す</h3>
    <p>「1から5まで表示する」というプログラムを、これまでの知識で書くと <code>print(1)</code> <code>print(2)</code> ... と5行書く必要があります。10000まで表示したいと言われたら大変です。</p>
    <p>コンピュータは「同じことを繰り返す」のが得意です。その仕組みが <strong>繰り返し(ループ)</strong> です。今回は <code>for</code> 文を使います。</p>
    <div class="diagram">
      <div class="diagram-flow">
        <div class="step">処理を実行</div>
        <div class="diagram-arrow">→</div>
        <div class="step">次の値へ</div>
        <div class="diagram-arrow">→</div>
        <div class="step">最後まで<br>繰り返す</div>
      </div>
    </div>
    `,
    `
    <h3>for文とrange()</h3>
    <pre>for i in range(1, 6):
    print(i)</pre>
    <p>これで <code>1 2 3 4 5</code> が1行ずつ表示されます。<code>range(1, 6)</code> は「1から6の手前まで(つまり1,2,3,4,5)」という意味です。</p>
    <p><strong>終わりの数字は含まれない</strong>という点が、初めての人が最初に戸惑うポイントです。<code>range(1, 6)</code> は6を含みません。</p>
    <p><code>i</code> は繰り返しのたびに変わる変数で、名前は自由につけられますが、慣習的に <code>i</code> がよく使われます。</p>
    `,
    `
    <h3>range()のバリエーション</h3>
    <pre>range(5)        # 0, 1, 2, 3, 4 (0から始まり5を含まない)
range(1, 6)     # 1, 2, 3, 4, 5
range(0, 10, 2) # 0, 2, 4, 6, 8 (2つ飛びで増える)</pre>
    <p><code>range()</code> に渡す数字を変えるだけで、繰り返す回数や増え方を自由にコントロールできます。</p>
    `,
    `
    <h3>よくある質問</h3>
    <div class="qa"><div class="q">Q. range(5) はなぜ0から始まるの?</div><div>A. Pythonでは多くの場面で0から数え始めるのが基本ルールです。慣れるまでは戸惑いますが、慣習として覚えてしまいましょう。</div></div>
    <div class="qa"><div class="q">Q. forの中の処理はどこまで?</div><div>A. インデントされている行すべてが、繰り返しの対象になります。インデントが元に戻った行からは、繰り返しの外の処理になります。</div></div>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li><code>for 変数 in range(...):</code> で繰り返し処理ができる</li>
      <li><code>range(a, b)</code> は a から b の手前まで</li>
      <li>インデントされた部分が繰り返される</li>
    </ul>
    <p>次は、実際にrangeを使って数字を表示してみましょう。</p>
    `,
  ],

  taskHtml: `<code>for</code> と <code>range()</code> を使って、<strong>1から5まで</strong>を1行ずつ表示してください。`,

  starterCode: `# for i in range(...): の形で書いてみよう
`,

  hint: `for i in range(1, 6): の次の行をインデントして print(i) と書きます。6まで表示したいなら、rangeの2番目の数字は「表示したい最後の数+1」にします。`,

  solutionCode: `for i in range(1, 6):
    print(i)`,

  expectedOutput: "1\n2\n3\n4\n5",
});

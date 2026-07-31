registerLesson({
  id: "11-functions",
  order: 11,
  title: "関数の基本",

  slides: [
    `
    <h3>処理をまとめて名前をつける</h3>
    <p>プログラムが長くなると、同じような処理を何度も書くことが増えてきます。そんなとき、処理をひとまとめにして「名前」をつけておけば、必要なときにその名前を呼ぶだけで済みます。これが <strong>関数</strong> です。</p>
    <p>料理のレシピをイメージしてみましょう。「カレーの作り方」という手順をまとめておけば、毎回「材料を切って、炒めて、煮て...」と書かなくても「カレーを作る」と言うだけで済みます。関数はプログラムにおけるレシピのようなものです。</p>
    `,
    `
    <h3>関数の作り方: def</h3>
    <pre>def add(a, b):
    result = a + b
    return result

print(add(3, 4))   # -> 7</pre>
    <ul>
      <li><code>def 関数名(引数):</code> で関数を定義する</li>
      <li><code>a</code> や <code>b</code> のような、関数に渡す値を <strong>引数(ひきすう)</strong> と呼ぶ</li>
      <li><code>return</code> で、関数の呼び出し元に結果を返す</li>
    </ul>
    <div class="diagram">
      <div class="diagram-row">
        <div class="diagram-box"><div class="diagram-label">呼び出す</div><div class="diagram-value">add(3, 4)</div></div>
        <div class="diagram-arrow">→</div>
        <div class="diagram-box teal"><div class="diagram-label">戻り値</div><div class="diagram-value">7</div></div>
      </div>
    </div>
    `,
    `
    <h3>print() と return の違い</h3>
    <p>初めのうちによく混同されるのが、<code>print()</code> と <code>return</code> の違いです。</p>
    <ul>
      <li><code>print()</code>: 画面に文字を表示するだけ。値を他の場所で使うことはできない</li>
      <li><code>return</code>: 関数の「結果」として値を渡す。その値を変数に入れたり、別の計算に使ったりできる</li>
    </ul>
    <pre>def add(a, b):
    return a + b

result = add(3, 4)   # resultに7が入る
print(result * 2)    # -> 14 (戻り値をさらに計算に使える)</pre>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li><code>def 関数名(引数):</code> で処理をまとめられる</li>
      <li><code>return</code> で結果を関数の外に返せる</li>
      <li>戻り値は変数に入れたり、そのまま計算に使ったりできる</li>
    </ul>
    <p>次は、実際に2つの数を足す関数を作ってみましょう。</p>
    `,
  ],

  taskHtml: `2つの数を受け取って合計を返す関数 <code>add(a, b)</code> を定義し、<code>add(3, 4)</code> の結果を表示してください。`,

  starterCode: `def add(a, b):
    # ここにreturnを書こう


print(add(3, 4))
`,

  hint: `関数の中で return a + b と書きます。インデントを忘れないようにしましょう。`,

  solutionCode: `def add(a, b):
    return a + b

print(add(3, 4))`,

  expectedOutput: "7",
});

registerLesson({
  id: "18-algorithm-sort",
  order: 18,
  title: "アルゴリズム的思考②: 並べ替え",

  slides: [
    `
    <h3>「順序を整える」という問題</h3>
    <p>ランキング表示や、日付順の並び替えなど、「データを一定の順序に整える」処理はさまざまな場面で必要になります。これを <strong>並べ替え(ソート)</strong> と呼びます。</p>
    <p>並べ替えのアルゴリズム自体はいくつも種類がありますが、まずは「Pythonに用意されている機能を正しく使えること」を目標にします。</p>
    `,
    `
    <h3>sort() で並べ替える</h3>
    <pre>numbers = [5, 2, 9, 1, 7]
numbers.sort()
print(numbers)   # -> [1, 2, 5, 7, 9]</pre>
    <p><code>.sort()</code> は、リストの中身を小さい順(昇順)に並べ替えます。もとのリストの内容そのものが書き換わる点に注意してください。</p>
    <pre>numbers.sort(reverse=True)
print(numbers)   # -> [9, 7, 5, 2, 1]</pre>
    <p><code>reverse=True</code> を指定すると、大きい順(降順)に並べ替えられます。</p>
    `,
    `
    <h3>よくある質問</h3>
    <div class="qa"><div class="q">Q. 文字列のリストも並べ替えられる?</div><div>A. できます。あいうえお順・アルファベット順のような形で並べ替えられます。</div></div>
    <div class="qa"><div class="q">Q. 元の順番を残しておきたい場合は?</div><div>A. <code>sorted(numbers)</code> という、元のリストを変えずに「並べ替えた新しいリスト」を作る方法もあります。用途に応じて使い分けます。</div></div>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li>並べ替え(ソート)は「データを一定の順序に整える」処理</li>
      <li><code>.sort()</code> で昇順に、<code>.sort(reverse=True)</code> で降順に並べ替えられる</li>
    </ul>
    <p>次は、実際にリストを並べ替えてみましょう。</p>
    `,
  ],

  taskHtml: `<code>numbers = [5, 2, 9, 1, 7]</code> を <strong>昇順(小さい順)</strong> に並べ替えて表示してください。`,

  starterCode: `numbers = [5, 2, 9, 1, 7]
# sort()を使って並べ替え、printしよう
`,

  hint: `numbers.sort() のあとに print(numbers) を書きます。`,

  solutionCode: `numbers = [5, 2, 9, 1, 7]
numbers.sort()
print(numbers)`,

  expectedOutput: "[1, 2, 5, 7, 9]",
});

registerLesson({
  id: "08-lists",
  order: 8,
  title: "リストの基本",

  slides: [
    `
    <h3>複数のデータをまとめて扱う</h3>
    <p>これまでは変数1つに値を1つだけ入れていました。しかし「クラス全員の点数」のように、複数のデータをまとめて扱いたい場面はよくあります。そこで使うのが <strong>リスト</strong> です。</p>
    <pre>fruits = ["りんご", "バナナ", "みかん"]
print(fruits)</pre>
    <p><code>[ ]</code>(角括弧)で囲み、値を <code>,</code>(カンマ)で区切って並べます。</p>
    `,
    `
    <h3>要素の取り出し方(インデックス)</h3>
    <p>リストの中の1つ1つの値には、先頭から <strong>0, 1, 2, ...</strong> という番号(インデックス)がついています。</p>
    <div class="diagram">
      <div class="diagram-row">
        <div class="diagram-box"><div class="diagram-label">[0]</div><div class="diagram-value">りんご</div></div>
        <div class="diagram-box"><div class="diagram-label">[1]</div><div class="diagram-value">バナナ</div></div>
        <div class="diagram-box"><div class="diagram-label">[2]</div><div class="diagram-value">みかん</div></div>
      </div>
      <div class="diagram-caption">インデックスは0から始まる</div>
    </div>
    <pre>fruits = ["りんご", "バナナ", "みかん"]
print(fruits[0])   # -> りんご
print(fruits[1])   # -> バナナ</pre>
    `,
    `
    <h3>len() で要素数を調べる</h3>
    <pre>fruits = ["りんご", "バナナ", "みかん"]
print(len(fruits))   # -> 3</pre>
    <p><code>len()</code> はリストの中に値がいくつ入っているかを教えてくれます。繰り返し処理と組み合わせるときによく使います。</p>
    `,
    `
    <h3>よくある質問</h3>
    <div class="qa"><div class="q">Q. インデックスに大きすぎる数字を指定したら?</div><div>A. エラー(IndexError)になります。リストの要素数を超えた番号は存在しないためです。</div></div>
    <div class="qa"><div class="q">Q. マイナスの番号は使える?</div><div>A. 使えます。<code>fruits[-1]</code> のように書くと「最後の要素」を取り出せます。</div></div>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li>リストは <code>[値1, 値2, ...]</code> で複数の値をまとめて扱える</li>
      <li>先頭から0,1,2...の番号(インデックス)で要素を取り出せる</li>
      <li><code>len()</code> で要素数が分かる</li>
    </ul>
    <p>次は、実際にリストから値を取り出してみましょう。</p>
    `,
  ],

  taskHtml: `<code>fruits = ["りんご", "バナナ", "みかん"]</code> というリストを作り、<strong>2番目の要素("バナナ")</strong>を表示してください。`,

  starterCode: `fruits = ["りんご", "バナナ", "みかん"]
# インデックスを使って"バナナ"を表示しよう
`,

  hint: `"バナナ"は先頭から数えて2番目ですが、インデックスは0から始まるので、fruits[1] になります。`,

  solutionCode: `fruits = ["りんご", "バナナ", "みかん"]
print(fruits[1])`,

  expectedOutput: "バナナ",
});

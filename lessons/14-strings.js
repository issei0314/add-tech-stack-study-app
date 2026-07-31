registerLesson({
  id: "14-strings",
  order: 14,
  title: "文字列操作",

  slides: [
    `
    <h3>文字列もいろいろ加工できる</h3>
    <p>実務のデータには、"2024-07-09"のような日付や、"田中太郎"のような氏名など、文字列がそのまま扱われる場面がたくさんあります。Pythonには文字列を加工するための機能(メソッド)が用意されています。</p>
    `,
    `
    <h3>split(): 分割する</h3>
    <pre>date = "2024-07-09"
parts = date.split("-")
print(parts)         # -> ['2024', '07', '09']
print(parts[1])       # -> 07</pre>
    <p><code>.split("区切り文字")</code> を使うと、指定した文字で分割してリストにできます。日付やCSVのようなデータを扱うときによく使います。</p>
    `,
    `
    <h3>replace(): 置き換える</h3>
    <pre>text = "こんにちは、田中さん"
new_text = text.replace("田中", "佐藤")
print(new_text)   # -> こんにちは、佐藤さん</pre>
    <p><code>.replace("元の文字", "新しい文字")</code> で、文字列の一部を置き換えられます。</p>
    `,
    `
    <h3>f文字列: 変数を埋め込む</h3>
    <p>変数の値を文字列の中に埋め込みたいときは、文字列の前に <code>f</code> をつけ、<code>{ }</code> の中に変数を書きます。</p>
    <pre>name = "田中"
age = 25
print(f"私は{name}です。{age}歳です。")
# -> 私は田中です。25歳です。</pre>
    <p><code>+</code> で文字列をつなげる方法もありますが、f文字列の方が読みやすく、実務でも広く使われています。</p>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li><code>.split("区切り文字")</code> で文字列を分割してリストにできる</li>
      <li><code>.replace("元", "新")</code> で文字列の一部を置き換えられる</li>
      <li><code>f"...{変数}..."</code> で変数を文字列に埋め込める</li>
    </ul>
    <p>次は、日付の文字列を分割してみましょう。</p>
    `,
  ],

  taskHtml: `<code>text = "2024-07-09"</code> を <code>"-"</code> で分割し、リストの<strong>2番目の要素(月の部分)</strong>を表示してください。`,

  starterCode: `text = "2024-07-09"
# splitで分割して、月の部分を表示しよう
`,

  hint: `parts = text.split("-") のあと、月は先頭から2番目、つまりインデックス1なので print(parts[1]) と書きます。`,

  solutionCode: `text = "2024-07-09"
parts = text.split("-")
print(parts[1])`,

  expectedOutput: "07",
});

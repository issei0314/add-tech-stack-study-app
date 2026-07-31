registerLesson({
  id: "13-dictionaries",
  order: 13,
  title: "辞書(dict)の基本",

  slides: [
    `
    <h3>「キー」と「値」のペアでデータを扱う</h3>
    <p>リストは「順番」でデータを管理していましたが(0番目, 1番目, ...)、名簿カードのように「名前」「年齢」というラベルをつけてデータを管理したいときは <strong>辞書(dict)</strong> を使います。</p>
    <pre>person = {"name": "田中", "age": 25}
print(person)</pre>
    <p><code>{ }</code>(波括弧)で囲み、<code>キー: 値</code> の形で書きます。</p>
    `,
    `
    <h3>値の取り出し方</h3>
    <pre>person = {"name": "田中", "age": 25}
print(person["name"])   # -> 田中
print(person["age"])    # -> 25</pre>
    <p>リストのように番号(インデックス)を使うのではなく、<strong>キー(名前)</strong> を使って値を取り出します。</p>
    <div class="diagram">
      <div class="diagram-row">
        <div class="diagram-box"><div class="diagram-label">キー</div><div class="diagram-value">"name"</div></div>
        <div class="diagram-arrow">→</div>
        <div class="diagram-box teal"><div class="diagram-label">値</div><div class="diagram-value">"田中"</div></div>
      </div>
    </div>
    `,
    `
    <h3>値の追加・変更</h3>
    <pre>person = {"name": "田中", "age": 25}
person["age"] = 26          # 値を変更
person["city"] = "東京"     # 新しいキーを追加
print(person)</pre>
    <p>すでにあるキーに新しい値を入れると更新、まだないキーに値を入れると新しく追加されます。</p>
    `,
    `
    <h3>よくある質問</h3>
    <div class="qa"><div class="q">Q. 存在しないキーを指定するとどうなる?</div><div>A. エラー(KeyError)になります。タイプミスがないか確認しましょう。</div></div>
    <div class="qa"><div class="q">Q. リストと辞書、どう使い分ける?</div><div>A. 「順番に並んだ同じ種類のデータ」ならリスト(例: 点数の一覧)、「名前つきの複数の項目をまとめた1つのデータ」なら辞書(例: 1人分のプロフィール)が向いています。</div></div>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li>辞書は <code>{"キー": 値, ...}</code> の形でデータをまとめる</li>
      <li><code>辞書名["キー"]</code> で値を取り出す</li>
      <li>キーを使って値の追加・変更ができる</li>
    </ul>
    <p>次は、実際に辞書を作って値を取り出してみましょう。</p>
    `,
  ],

  taskHtml: `<code>person = {"name": "佐藤", "age": 30}</code> という辞書を作り、<code>person["name"]</code> を表示してください。`,

  starterCode: `person = {"name": "佐藤", "age": 30}
# person["name"] を表示しよう
`,

  hint: `print(person["name"]) のように、キーをダブルクオートで囲んで角括弧に入れます。`,

  solutionCode: `person = {"name": "佐藤", "age": 30}
print(person["name"])`,

  expectedOutput: "佐藤",
});

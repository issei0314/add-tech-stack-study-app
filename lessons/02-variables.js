registerLesson({
  id: "02-variables",
  order: 2,
  title: "変数とデータの種類",

  knowledgeCheck: {
    title: "変数と型、どのくらい知っている？",
    intro: "今は分からなくても問題ありません。3問の結果を使って、どこから確認するか決めましょう。",
    reviewSlide: 2,
    questions: [
      {
        prompt: 'name = "田中" の「変数名」はどれ？',
        options: ["name", "田中", "わからない"],
        answer: 0,
      },
      {
        prompt: '"100" はどの種類のデータ？',
        options: ["数値", "文字列", "わからない"],
        answer: 1,
      },
      {
        prompt: '"3" + "4" の結果はどれ？',
        options: ["7", "34", "わからない"],
        answer: 1,
      },
    ],
  },

  slides: [
    `
    <h3>変数とは何か</h3>
    <p><strong>変数</strong>とは、値を入れておく「箱」のようなものです。箱に名前をつけて、そこに値を保存できます。</p>
    <pre>name = "田中"
age = 25
print(name)
print(age)</pre>
    <p>ここでは <code>name</code> という箱に文字列 <code>"田中"</code> を、<code>age</code> という箱に数値 <code>25</code> を入れています。<code>=</code> は「代入する(箱に入れる)」という意味で、数学の「等しい」とは違うので注意してください。</p>
    <div class="diagram">
      <div class="diagram-row">
        <div class="diagram-box">
          <div class="diagram-label">箱の名前: name</div>
          <div class="diagram-value">"田中"</div>
        </div>
        <div class="diagram-box purple">
          <div class="diagram-label">箱の名前: age</div>
          <div class="diagram-value">25</div>
        </div>
      </div>
      <div class="diagram-caption">それぞれ違う名前の「箱」に、値が入っているイメージ</div>
    </div>
    `,
    `
    <h3>変数名のルール</h3>
    <ul>
      <li>英字・数字・アンダースコア(<code>_</code>)が使える</li>
      <li>数字から始めることはできない(<code>1name</code> はNG)</li>
      <li>日本語も技術的には使えますが、実務では英語の名前をつけるのが一般的です</li>
    </ul>
    <p>また、<code>x</code> や <code>y</code> のような意味のない名前より、<code>age</code>(年齢)や <code>price</code>(価格)のように、何を入れているか分かる名前をつけると、後で見返したときに読みやすくなります。</p>
    `,
    `
    <h3>「型」を知らなくても大丈夫</h3>
    <p><strong>型</strong>とは、コンピュータが「その値をどう扱うか」を決める種類のことです。最初から型の名前を暗記する必要はありません。まずは、同じ見た目でも扱い方が違うことを知りましょう。</p>
    <p>Pythonでは「変数の箱に型が固定される」というより、<strong>箱に入っている値が型を持つ</strong>と考えると分かりやすくなります。</p>
    <ul>
      <li><code>"100"</code>: 文字としての100。商品コードや電話番号のように、計算しないデータに向いています</li>
      <li><code>100</code>: 数としての100。価格や個数のように、計算するデータに向いています</li>
    </ul>
    <pre>price_text = "100"
print(type(price_text))       # 文字列(str)

price = int(price_text)       # 文字列を整数へ変換
print(type(price))            # 整数(int)
print(price + 50)             # 150</pre>
    <p><code>type()</code> を使うと型を確認できます。<code>int()</code> は整数へ、<code>str()</code> は文字列へ変換します。実際の入力画面では数字も文字列として届くことがあるため、正しい型への変換は業務システムでも重要です。</p>
    <div class="beginner-note"><strong>分からなくなったら</strong><br>値が <code>""</code> で囲まれているかを最初に見てください。囲まれていれば文字列、囲まれていない数字は数値です。</div>
    `,
    `
    <h3>データの種類(型)</h3>
    <p>Pythonでよく使うデータの種類はこの3つです。</p>
    <ul>
      <li><code>文字列 (str)</code>: <code>"こんにちは"</code> のようにダブルクオートで囲んだもの</li>
      <li><code>数値 (int / float)</code>: <code>10</code> や <code>3.5</code> のような数</li>
      <li><code>真偽値 (bool)</code>: <code>True</code> か <code>False</code> のどちらか</li>
    </ul>
    <p>注意したいのが、見た目が似ている文字列の数字と、本当の数値の違いです。</p>
    <pre>print("3" + "4")   # -> 34 (文字列の連結)
print(3 + 4)       # -> 7  (数値の足し算)</pre>
    <p><code>"3"</code> はダブルクオートで囲まれているので文字列扱いになり、<code>+</code> は「くっつける」という意味に変わります。</p>
    <div class="diagram">
      <div class="diagram-row">
        <div class="diagram-box teal">
          <div class="diagram-label">文字列 + 文字列</div>
          <div class="diagram-value">"3" + "4" = "34"</div>
        </div>
        <div class="diagram-box purple">
          <div class="diagram-label">数値 + 数値</div>
          <div class="diagram-value">3 + 4 = 7</div>
        </div>
      </div>
      <div class="diagram-caption">見た目は同じ「3」「4」でも、型が違うと結果が変わる</div>
    </div>
    `,
    `
    <h3>変数の再代入</h3>
    <p>変数は一度作った後も、新しい値を入れ直すことができます。</p>
    <pre>x = 1
print(x)   # -> 1
x = 2
print(x)   # -> 2</pre>
    <p>同じ名前の変数にもう一度値を入れると、前の値は上書きされてなくなります。</p>
    `,
    `
    <h3>よくある質問</h3>
    <div class="qa"><div class="q">Q. 変数名は日本語でもいい?</div><div>A. 技術的には可能ですが、実務では基本的に英語の名前を使います。</div></div>
    <div class="qa"><div class="q">Q. 数字を"（ダブルクオート）で囲むとどうなる?</div><div>A. 文字列として扱われます。見た目は数字でも、計算に使おうとするとエラーになったり、思わぬ結果(連結)になったりします。</div></div>
    <div class="qa"><div class="q">Q. 同じ名前の変数を2回作ったらどうなる?</div><div>A. 後に代入した値で上書きされます。前の値は残りません。</div></div>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li>変数は値を入れておく箱。<code>名前 = 値</code> で作る</li>
      <li>文字列・数値・真偽値など、データには種類(型)がある</li>
      <li>見た目が数字でも <code>""</code> で囲めば文字列になる</li>
    </ul>
    <p>次は、実際に変数を使って計算をしてみましょう。</p>
    `,
  ],

  taskHtml: `文字列の数字 <code>"10"</code> と <code>"3"</code> が変数 <code>x</code>・<code>y</code> に入っています。<code>int()</code> で数値へ変換し、足し算の結果 <strong>13</strong> を表示してください。`,

  starterCode: `x = "10"
y = "3"
# xとyをint()で数値に変換してから足し算しよう
`,

  hint: `int(x) と書くと、文字列の "10" を数値の 10 に変換できます。print(int(x) + int(y)) の形を試してみましょう。`,

  solutionCode: `x = "10"
y = "3"
print(int(x) + int(y))`,

  expectedOutput: "13",
});

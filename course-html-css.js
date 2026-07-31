(function () {
  const req = window.courseRequirement;
  addStudyCourse("html-css", { version: "v2", runtime: "html", editorLabel: "HTML / CSS", runLabel: "プレビューする" }, [
    {
      title: "HTML文書の構造",
      stage: "画面構造",
      impact: ["ブラウザが読める文書を作る", "headには設定、bodyには利用者が見る内容を書きます。"],
      slides: [
        `<h3>HTMLは「内容の役割」をブラウザへ伝える</h3>
        <p>HTML（HyperText Markup Language）は、Webページに何が書かれていて、それぞれがどんな役割を持つかを表すための言語です。計算や条件分岐を行うプログラミング言語ではなく、文章や画像を<strong>構造化するマークアップ言語</strong>です。</p>
        <p>たとえば、大きな文字にしたいから見出しを使うのではありません。「このページ全体の見出しだから<code>h1</code>」「説明文だから<code>p</code>」というように、見た目ではなく意味で要素を選びます。</p>
        <pre>&lt;h1&gt;申請一覧&lt;/h1&gt;
&lt;p&gt;未処理の申請は3件です。&lt;/p&gt;</pre>
        <p>意味の合ったHTMLは、人だけでなく検索エンジンや音声読み上げソフトにも内容を正しく伝えやすくなります。</p>`,
        `<h3>HTML文書の基本となる骨組み</h3>
        <pre>&lt;!doctype html&gt;
&lt;html lang="ja"&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8"&gt;
    &lt;title&gt;申請一覧&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;申請一覧&lt;/h1&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
        <ul>
          <li><code>&lt;!doctype html&gt;</code>: 現代のHTMLとして解釈してもらうための宣言</li>
          <li><code>&lt;html lang="ja"&gt;</code>: 文書全体と、その主な言語が日本語であることを表す</li>
          <li><code>&lt;head&gt;</code>: 文字コードやページ名など、文書についての設定を書く</li>
          <li><code>&lt;body&gt;</code>: 見出しや本文など、ブラウザ画面に表示する内容を書く</li>
        </ul>`,
        `<h3>要素は開始タグ・内容・終了タグでできている</h3>
        <pre>&lt;p&gt;申請内容を入力してください。&lt;/p&gt;</pre>
        <p>この全体を「<code>p</code>要素」と呼びます。<code>&lt;p&gt;</code>が開始タグ、中央が内容、<code>&lt;/p&gt;</code>が終了タグです。終了タグには要素名の前に<code>/</code>が付きます。</p>
        <p><code>meta</code>のように内容を挟まない要素には終了タグがありません。一方、<code>h1</code>や<code>p</code>は内容を挟むため、必ず対応する終了タグまで書きます。</p>
        <div class="qa"><div class="q">Q. h1は文字を大きくするタグ?</div><div>A. 本来の役割は「ページの中心となる見出し」を示すことです。文字の大きさや色は、後で学ぶCSSで変更します。</div></div>`,
        `<h3>headとbodyを使い分ける</h3>
        <p><code>head</code>には、利用者へ直接見せる文章ではなく、ブラウザが文書を扱うための情報を書きます。<code>title</code>はブラウザのタブやブックマーク名に使われ、<code>meta charset="utf-8"</code>は日本語などを正しく表示するための文字コードを指定します。</p>
        <p><code>body</code>には、利用者が読む見出し、文章、リンク、画像、フォームなどを置きます。迷ったときは「ページの設定か、画面に見せたい内容か」で判断しましょう。</p>
        <pre>&lt;head&gt;&lt;title&gt;タブに出る名前&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;&lt;h1&gt;画面内に出る見出し&lt;/h1&gt;&lt;/body&gt;</pre>`,
        `<h3>よくあるミスと今回のまとめ</h3>
        <div class="qa"><div class="q">Q. 日本語が文字化けするのはなぜ?</div><div>A. <code>&lt;meta charset="utf-8"&gt;</code>がない、またはファイルの保存形式と指定が合っていない可能性があります。このコースではUTF-8を使います。</div></div>
        <div class="qa"><div class="q">Q. タグを閉じ忘れても表示されたけれど、そのままでよい?</div><div>A. ブラウザが推測して表示することはありますが、意図しない入れ子やレイアウト崩れの原因になります。開始タグと終了タグを一組で確認しましょう。</div></div>
        <ul>
          <li>HTMLは内容の意味と構造を表す</li>
          <li><code>head</code>には文書の設定、<code>body</code>には表示内容を書く</li>
          <li>見出しには<code>h1</code>、段落には<code>p</code>のように役割に合う要素を選ぶ</li>
        </ul>`,
      ],
      taskHtml: "基本構造を保ち、見出し「備品申請」と説明文を追加してください。",
      starterCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><title>備品申請</title></head>
<body>
  <!-- h1とpを追加 -->
</body>
</html>`,
      hint: "bodyの中へh1要素とp要素を書きます。",
      solutionCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><title>備品申請</title></head>
<body>
  <h1>備品申請</h1>
  <p>申請内容を入力してください。</p>
</body>
</html>`,
      expectedOutput: "プレビューを更新しました",
      requirements: [
        req(["<!doctype html", "<html", "<head", "<body"], "HTML文書の基本構造を残してください。"),
        req(["<h1", "備品申請", "<p"], "見出しと説明文を追加してください。"),
      ],
    },
    {
      title: "タグ・属性・入れ子を読む",
      stage: "画面構造",
      impact: ["既存HTMLの親子関係を読む", "開始タグと終了タグ、属性、字下げを確認して変更場所を見つけます。"],
      slides: [
        `<h3>タグ・要素・属性の違い</h3>
        <pre>&lt;a href="/applications" class="menu-link"&gt;申請一覧&lt;/a&gt;</pre>
        <p><code>a</code>はリンクを表す要素名です。開始タグの中にある<code>href</code>や<code>class</code>を<strong>属性</strong>と呼び、要素へ追加情報を与えます。</p>
        <ul><li><code>href="/applications"</code>: リンクを選んだときの移動先</li><li><code>class="menu-link"</code>: CSSなどから要素を識別する名前</li><li><code>申請一覧</code>: 利用者が画面で読む内容</li></ul>
        <p>属性は通常、<code>属性名="値"</code>の形で開始タグの中に書きます。</p>`,
        `<h3>入れ子は親子関係を表す</h3>
        <pre>&lt;section&gt;
  &lt;h2&gt;未処理&lt;/h2&gt;
  &lt;p&gt;3件あります。&lt;/p&gt;
&lt;/section&gt;</pre>
        <p><code>section</code>が親要素、内側の<code>h2</code>と<code>p</code>が子要素です。同じ親を持つ<code>h2</code>と<code>p</code>は兄弟要素です。</p>
        <p>親子関係は画面のまとまりやCSSの適用範囲を決めます。内側へ入るたびに半角スペース2つなどで字下げすると、対応する終了タグを追いやすくなります。</p>`,
        `<h3>正しい順番でタグを閉じる</h3>
        <p>後から開始した要素を先に閉じるのが基本です。箱の中に箱を入れたら、内側の箱から閉じると考えましょう。</p>
        <pre>&lt;!-- 正しい --&gt;
&lt;p&gt;詳細は&lt;a href="/help"&gt;ヘルプ&lt;/a&gt;を確認してください。&lt;/p&gt;

&lt;!-- 誤り --&gt;
&lt;p&gt;詳細は&lt;a href="/help"&gt;ヘルプ&lt;/p&gt;&lt;/a&gt;</pre>
        <p>ブラウザが誤りを補正して表示する場合もありますが、期待した構造とは限りません。字下げとタグ名を確認する習慣が大切です。</p>`,
        `<h3>既存HTMLを読む手順</h3>
        <ol><li><code>body</code>内の大きなまとまりを探す</li><li><code>main</code>や<code>section</code>から変更対象の親を見つける</li><li>開始タグから対応する終了タグまでを確認する</li><li><code>class</code>や<code>href</code>など必要な箇所だけを変更する</li><li>プレビューでほかの部分が崩れていないか確認する</li></ol>
        <p>既存画面の修正では、全部を書き直さず、親要素を目印に変更範囲を絞る方が安全です。</p>`,
        `<h3>よくある質問と今回のまとめ</h3>
        <div class="qa"><div class="q">Q. classとidはどう違う?</div><div>A. classは同じ役割の複数要素に付けられます。idはページ内で一意の要素を識別するときに使います。</div></div>
        <div class="qa"><div class="q">Q. href="#"のままでよい?</div><div>A. #は現在のページ内を指す仮のリンクです。移動先が決まっているなら、<code>/applications</code>のように正しいURLへ置き換えます。</div></div>
        <ul><li>属性は開始タグ内で要素へ追加情報を与える</li><li>入れ子は親子関係を表し、内側から順に閉じる</li><li>字下げを揃えると既存HTMLの構造を読みやすい</li></ul>`,
      ],
      taskHtml: "sectionの中にh2とpを入れ、リンク先を<code>/applications</code>に変更してください。",
      starterCode: `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"></head><body>
<section><!-- h2とpを追加 --></section>
<a href="#">申請一覧へ</a>
</body></html>`,
      hint: "section内へh2とpを書き、hrefを/applicationsへ変更します。",
      solutionCode: `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"></head><body>
<section><h2>未処理</h2><p>3件あります。</p></section>
<a href="/applications">申請一覧へ</a>
</body></html>`,
      expectedOutput: "プレビューを更新しました",
      requirements: [req(["<section", "<h2", "<p", "/applications"], "section内の見出し・本文とリンク先を設定してください。")],
    },
    {
      title: "意味のある要素とフォーム",
      stage: "入力画面",
      impact: ["業務データの入口を作る", "main・form・labelを使い、構造と入力項目の意味を明確にします。"],
      slides: [
        `<h3>意味のある要素で画面の役割を分ける</h3>
        <p><code>div</code>は汎用的な箱ですが、HTMLには内容の役割を名前で示せる<strong>セマンティック要素</strong>があります。</p>
        <ul><li><code>header</code>: ページや区画の導入部分</li><li><code>nav</code>: 主なナビゲーション</li><li><code>main</code>: そのページ固有の中心的な内容</li><li><code>section</code>: 見出しを持つ内容のまとまり</li><li><code>footer</code>: 補足情報など</li></ul>
        <p>適切な要素を使うと、人にも音声読み上げなどの支援技術にも画面構造が伝わります。通常、ページ全体の<code>main</code>は1つにします。</p>`,
        `<h3>formは入力から送信までをまとめる</h3>
        <p><code>form</code>は、利用者が入力したデータをひとまとまりとして送信する領域です。中には入力欄、選択欄、説明、送信ボタンなどを置きます。</p>
        <pre>&lt;form&gt;
  &lt;label for="amount"&gt;金額&lt;/label&gt;
  &lt;input id="amount" name="amount" type="number"&gt;
  &lt;button type="submit"&gt;申請する&lt;/button&gt;
&lt;/form&gt;</pre>
        <p><code>type="submit"</code>のボタンでフォーム送信が行われます。HTMLはデータの入口を作り、実際の保存処理はPHPなどへつなげます。</p>`,
        `<h3>labelと入力欄を正しく対応させる</h3>
        <pre>&lt;label for="reason"&gt;申請理由&lt;/label&gt;
&lt;textarea id="reason" name="reason"&gt;&lt;/textarea&gt;</pre>
        <p><code>label</code>の<code>for</code>と入力欄の<code>id</code>を同じ値にすると、ラベルをクリックして入力欄へ移動できます。音声読み上げでも「何の入力欄か」が伝わります。</p>
        <p><code>id</code>は画面上の要素を識別し、<code>name</code>は送信データの項目名になります。役割が違うため、実務では両方を設定します。</p>`,
        `<h3>内容に合う入力部品と属性を選ぶ</h3>
        <ul><li><code>input type="text"</code>: 1行の短い文字</li><li><code>input type="number"</code>: 金額や個数などの数値</li><li><code>select</code>と<code>option</code>: 決められた候補から選択</li><li><code>textarea</code>: 理由や備考など複数行の文章</li><li><code>required</code>: 未入力で送信できない必須項目</li></ul>
        <p>データの種類に合う部品を選ぶと、スマートフォンのキーボードやブラウザの入力チェックも活用できます。</p>`,
        `<h3>よくあるミスと今回のまとめ</h3>
        <div class="qa"><div class="q">Q. placeholderがあればlabelは不要?</div><div>A. placeholderは入力すると消えます。入力例の補助には使えますが、項目名を示すlabelの代わりにはなりません。</div></div>
        <div class="qa"><div class="q">Q. requiredを付ければ入力値は安全?</div><div>A. 入力漏れは減らせますが、値の正しさや安全性は保証しません。サーバー側でも必ず検証します。</div></div>
        <ul><li>意味のある要素でページ構造を説明する</li><li><code>form</code>内に入力部品と送信ボタンをまとめる</li><li><code>for</code>と<code>id</code>を対応させ、<code>name</code>で送信項目名を付ける</li></ul>`,
      ],
      taskHtml: "申請者名・金額・理由を入力して送信できるフォームを作ってください。",
      starterCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><title>経費申請</title></head>
<body>
<main>
  <h1>経費申請</h1>
  <!-- formを追加 -->
</main>
</body>
</html>`,
      hint: "form内にlabelとinputを置き、理由にはtextareaを使います。",
      solutionCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><title>経費申請</title></head>
<body>
<main>
  <h1>経費申請</h1>
  <form>
    <label for="name">申請者名</label><input id="name" name="name">
    <label for="amount">金額</label><input id="amount" name="amount" type="number">
    <label for="reason">理由</label><textarea id="reason" name="reason"></textarea>
    <button type="submit">申請する</button>
  </form>
</main>
</body>
</html>`,
      expectedOutput: "プレビューを更新しました",
      requirements: [
        req(["<main", "<form", "<label", "<input", "<textarea", "<button"], "main・form・label・入力部品・buttonを使ってください。"),
        req(["name=", "amount", "reason"], "送信用の項目名を設定してください。"),
      ],
    },
    {
      title: "CSSの選び方と余白",
      stage: "見た目の基本",
      impact: ["対象を選んで読みやすくする", "セレクター、色、余白、境界線を一つずつ確認します。"],
      slides: [
        `<h3>CSSはHTMLの見た目を担当する</h3>
        <p>HTMLが意味と構造を表すのに対し、CSSは色、文字サイズ、余白、配置などを指定します。役割を分けることで、HTMLを保ったままデザインを変更できます。</p>
        <pre>.notice {
  color: #5f4300;
  background: #fff7df;
}</pre>
        <p><code>.notice</code>が<strong>セレクター</strong>、<code>color</code>が<strong>プロパティ</strong>、<code>#5f4300</code>が<strong>値</strong>です。プロパティと値をコロンでつなぎ、末尾にセミコロンを書きます。</p>`,
        `<h3>セレクターで装飾する対象を選ぶ</h3>
        <pre>h1 { color: #23324d; }       /* h1要素 */
.notice { padding: 12px; }  /* class="notice" */
#main-title { margin: 0; }  /* id="main-title" */</pre>
        <p>要素名は該当するすべての要素、ドットは同じclass、<code>#</code>は同じidを持つ要素を選びます。繰り返し使う部品の装飾にはclassが向いています。</p>
        <p>class名は<code>red-box</code>のような見た目ではなく、<code>notice</code>のように役割が分かる名前にすると変更に強くなります。</p>`,
        `<h3>要素を四角い箱として考える</h3>
        <p>CSSでは、要素を「内容・内側余白・境界線・外側余白」の4層を持つ箱として考えます。これを<strong>ボックスモデル</strong>と呼びます。</p>
        <ul><li><code>padding</code>: 内容と境界線の間</li><li><code>border</code>: 箱の境界線</li><li><code>margin</code>: ほかの要素との間</li><li><code>background</code>: 内容とpadding部分の背景</li></ul>
        <pre>.notice {
  padding: 12px;
  border: 1px solid #e6c56a;
  margin-bottom: 16px;
}</pre>`,
        `<h3>重なったルールは優先順位で決まる</h3>
        <p>同じ要素の同じプロパティに複数の指定があると、セレクターの具体性や書かれた順番で適用結果が決まります。これがCascading（段階的に重なる）という名前の由来です。</p>
        <pre>p { color: #333; }
.notice { color: #9a6700; }</pre>
        <p><code>class="notice"</code>の段落には、より具体的な<code>.notice</code>の色が適用されます。思った見た目にならないときは、ほかのCSSに上書きされていないかも確認します。</p>`,
        `<h3>よくあるミスと今回のまとめ</h3>
        <div class="qa"><div class="q">Q. CSSを書いたのに変わらないのはなぜ?</div><div>A. HTMLのclass名とセレクター、コロン・セミコロン・波かっこを確認します。<code>class="notice"</code>に対応するのは<code>.notice</code>です。</div></div>
        <div class="qa"><div class="q">Q. marginとpaddingはどちらを使う?</div><div>A. 箱の内側を広げるならpadding、隣の箱との間隔を空けるならmarginです。</div></div>
        <ul><li>CSSは「セレクター { プロパティ: 値; }」で書く</li><li>共通の見た目にはclassセレクターを使う</li><li>余白はボックスモデルの内側と外側を区別する</li></ul>`,
      ],
      taskHtml: "noticeクラスへ内側余白、背景色、境界線を設定してください。",
      starterCode: `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><style>
.notice { /* padding・background・borderを追加 */ }
</style></head><body><p class="notice">未入力の項目があります。</p></body></html>`,
      hint: "padding: 12px; background: #fff7df; border: 1px solid #e6c56a;を追加します。",
      solutionCode: `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><style>
.notice { padding: 12px; background: #fff7df; border: 1px solid #e6c56a; }
</style></head><body><p class="notice">未入力の項目があります。</p></body></html>`,
      expectedOutput: "プレビューを更新しました",
      requirements: [req([".notice", "padding:", "background:", "border:"], "noticeへ余白・背景色・境界線を設定してください。")],
    },
    {
      title: "CSSとFlexbox",
      stage: "見た目と配置",
      impact: ["情報を読みやすく配置する", "余白・境界線・横並びをCSSのルールとして定義します。"],
      slides: [
        `<h3>通常の配置とレイアウトの目的</h3>
        <p>HTML要素は、何も指定しなければ基本的に文書の上から下へ並びます。文章として読むには自然ですが、カードや操作ボタンを横に並べたい画面では、配置を制御する仕組みが必要です。</p>
        <p>Flexboxは、同じ親要素の中にある子要素を<strong>一方向</strong>へ並べ、間隔や位置を調整するためのCSSレイアウトです。メニュー、ボタン列、カード列のような「横一列または縦一列」の配置に向いています。</p>
        <pre>&lt;div class="cards"&gt;
  &lt;article class="card"&gt;備品購入&lt;/article&gt;
  &lt;article class="card"&gt;研修参加&lt;/article&gt;
&lt;/div&gt;</pre>`,
        `<h3>親をFlexコンテナにする</h3>
        <pre>.cards {
  display: flex;
  gap: 12px;
}</pre>
        <p><code>display: flex</code>を指定した<code>.cards</code>が<strong>Flexコンテナ</strong>、その直下にある<code>.card</code>が<strong>Flexアイテム</strong>になります。横並びにしたいカード自身ではなく、カードをまとめる親へ指定する点が重要です。</p>
        <p><code>gap</code>はアイテム同士の間隔です。各カードへ個別にmarginを付けるより、親で間隔を一括管理できます。</p>`,
        `<h3>並ぶ方向と位置を調整する</h3>
        <pre>.toolbar {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}</pre>
        <ul><li><code>flex-direction</code>: 横方向の<code>row</code>か縦方向の<code>column</code>か</li><li><code>justify-content</code>: 並ぶ方向に沿った位置や余白</li><li><code>align-items</code>: 並ぶ方向と交差する方向の位置</li><li><code>gap</code>: 子要素同士の間隔</li></ul>
        <p>まず方向を決めると、justifyとalignがどちらの軸を操作するか理解しやすくなります。</p>`,
        `<h3>カードの幅と折り返しを考える</h3>
        <pre>.cards { display: flex; gap: 12px; flex-wrap: wrap; }
.card { flex: 1 1 200px; }</pre>
        <p><code>flex: 1</code>をカードへ指定すると、利用できる幅をカード同士で分け合います。<code>flex-wrap: wrap</code>を親へ指定すると、幅が足りないときに次の行へ折り返せます。</p>
        <p>今回の課題では3枚を同じ幅で横並びにします。実務では画面が狭くなる可能性も考え、折り返すか、後で学ぶメディアクエリで配置を変えるかを選びます。</p>`,
        `<h3>よくあるミスと今回のまとめ</h3>
        <div class="qa"><div class="q">Q. display: flexを書いたのにカード内の文字しか変わらない?</div><div>A. Flexboxが並べるのは指定した要素の「直下の子」です。横に並べたいカードを囲む親要素へ指定できているか確認します。</div></div>
        <div class="qa"><div class="q">Q. gapとpaddingの違いは?</div><div>A. gapはカード同士の間隔、paddingは各カードの境界線と中身の間隔です。</div></div>
        <ul><li>Flexboxは一方向の配置に向いている</li><li>親に<code>display: flex</code>、子に幅の設定を行う</li><li>方向、位置、間隔を別々のプロパティで調整する</li></ul>`,
      ],
      taskHtml: "3つの申請カードをFlexboxで横並びにし、カードを装飾してください。",
      starterCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><style>
/* .cardsと.cardを装飾 */
</style></head>
<body><main>
<h1>申請一覧</h1>
<div class="cards">
  <article class="card">備品購入</article>
  <article class="card">研修参加</article>
  <article class="card">交通費</article>
</div>
</main></body>
</html>`,
      hint: ".cardsにdisplay: flexとgap、.cardにpaddingとborderを指定します。",
      solutionCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><style>
body { font-family: sans-serif; padding: 24px; }
.cards { display: flex; gap: 12px; }
.card { flex: 1; padding: 16px; border: 1px solid #dfe3eb; border-radius: 8px; }
</style></head>
<body><main>
<h1>申請一覧</h1>
<div class="cards">
  <article class="card">備品購入</article>
  <article class="card">研修参加</article>
  <article class="card">交通費</article>
</div>
</main></body>
</html>`,
      expectedOutput: "プレビューを更新しました",
      requirements: [req(["<style", "display: flex", "gap:", ".card", "padding:", "border:"], "Flexboxとカード装飾をCSSへ追加してください。")],
    },
    {
      title: "Gridとレスポンシブ",
      stage: "見た目と配置",
      impact: ["画面幅に合わせて配置を変える", "PCとスマートフォンの両方で読みやすい画面を作ります。"],
      slides: [
        `<h3>Gridは行と列を使うレイアウト</h3>
        <p>CSS Gridは、要素を<strong>行と列の二方向</strong>で配置する仕組みです。Flexboxがメニューやボタン列のような一方向の並びを得意とするのに対し、Gridはカード一覧や画面全体の区画のような格子状の配置に向いています。</p>
        <p>どちらが上位ということではありません。「一列の並びを整えたいならFlexbox」「列をそろえた二次元の配置ならGrid」を最初の目安にしましょう。</p>
        <pre>&lt;main class="grid"&gt;
  &lt;article class="card"&gt;申請A&lt;/article&gt;
  &lt;article class="card"&gt;申請B&lt;/article&gt;
&lt;/main&gt;</pre>`,
        `<h3>列の数と幅を定義する</h3>
        <pre>.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}</pre>
        <p><code>grid-template-columns</code>は列の構成を指定します。<code>1fr</code>は利用できる幅の1区画分で、<code>repeat(3, 1fr)</code>は同じ幅の列を3つ作るという意味です。</p>
        <p><code>1fr 2fr</code>なら幅を1対2に分けられます。固定値だけでなく、利用可能な幅を比率で分けられるのがGridの便利な点です。</p>`,
        `<h3>レスポンシブ対応が必要な理由</h3>
        <p>PCで読みやすい3列のカードも、幅の狭いスマートフォンでそのまま3列にすると、文字が細く折り返され操作しづらくなります。画面幅に応じて配置や余白を変える設計を<strong>レスポンシブWebデザイン</strong>と呼びます。</p>
        <p>実端末の幅だけでなく、ブラウザのウィンドウを狭めた場合や画面を分割した場合にも対応できます。内容を削るのではなく、同じ内容を読みやすい配置へ組み替えることが基本です。</p>
        <pre>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</pre>
        <p>このmeta要素も、スマートフォンで画面幅を正しく扱うために必要です。</p>`,
        `<h3>メディアクエリで条件付きのCSSを書く</h3>
        <pre>@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}</pre>
        <p><code>max-width: 600px</code>は「表示領域が600px以下なら」という条件です。条件に合うときだけ内側のCSSが適用され、3列が1列へ上書きされます。</p>
        <p>境界となる600pxはすべてのサイトに共通の正解ではありません。カードの内容が窮屈になる幅を実際に確認して決めます。</p>`,
        `<h3>確認手順と今回のまとめ</h3>
        <ol><li>広い画面で3列とgapを確認する</li><li>プレビュー幅をゆっくり狭くする</li><li>600px以下で1列へ変わることを確認する</li><li>横スクロールや読みにくい折り返しがないか確認する</li></ol>
        <div class="qa"><div class="q">Q. @mediaは元のCSSを消す?</div><div>A. 消しません。通常のCSSへ条件内のCSSを追加・上書きします。そのため、変更したいプロパティだけを書けます。</div></div>
        <ul><li>Gridは行と列を使う二次元レイアウト</li><li><code>fr</code>で利用可能な幅を比率分割できる</li><li>メディアクエリで画面幅に応じて列数を変える</li></ul>`,
      ],
      taskHtml: "PCでは3列、600px以下では1列になるカード一覧を作ってください。",
      starterCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><style>
.grid { gap: 12px; }
.card { padding: 16px; border: 1px solid #ddd; }
/* Gridと600px以下の設定を追加 */
</style></head>
<body><main class="grid">
<article class="card">申請A</article><article class="card">申請B</article><article class="card">申請C</article>
</main></body>
</html>`,
      hint: "display: grid、repeat(3, 1fr)、@mediaを使います。",
      solutionCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><style>
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.card { padding: 16px; border: 1px solid #ddd; }
@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }
</style></head>
<body><main class="grid">
<article class="card">申請A</article><article class="card">申請B</article><article class="card">申請C</article>
</main></body>
</html>`,
      expectedOutput: "プレビューを更新しました",
      requirements: [req(["display: grid", "grid-template-columns", "@media", "max-width"], "Gridとメディアクエリを設定してください。")],
    },
    {
      title: "既存画面の小さな修正",
      stage: "コードを読む",
      impact: ["変更箇所を探して直す", "白紙から書かず、既存コードのclassとCSSを対応させて修正します。"],
      slides: [
        `<h3>実務では「新しく作る」より「読んで直す」ことが多い</h3>
        <p>既存画面の修正では、自分が書いていないHTMLやCSSを安全に変更する力が必要です。最初から書き直すと、見えない仕様やほかの画面で使うスタイルまで壊す可能性があります。</p>
        <p>まず依頼を「対象・現在・変更後・条件」に分けます。今回なら「<code>cards</code>を、常時の1列から通常2列へ変更し、500px以下だけ1列へ戻す」です。</p>
        <p>作業前に完成形を言葉にすると、変更が必要なプロパティを絞り込めます。</p>`,
        `<h3>HTMLから関連するCSSをたどる</h3>
        <pre>&lt;div class="cards"&gt;
  &lt;div class="card"&gt;申請A&lt;/div&gt;
&lt;/div&gt;</pre>
        <p>まず対象要素の<code>class="cards"</code>を確認し、CSSから同じ名前の<code>.cards</code>を探します。複数のclassがある場合は、それぞれのルールを確認します。</p>
        <pre>.cards { gap: 10px; }
.card { padding: 12px; border: 1px solid #ddd; }</pre>
        <p><code>.cards</code>は一覧全体の配置、<code>.card</code>は1枚ごとの見た目を担当しています。今回はカードの装飾を変えず、親の配置だけを変更します。</p>`,
        `<h3>必要な宣言を小さく追加する</h3>
        <pre>.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}</pre>
        <p>既存の<code>gap</code>を残し、Gridを有効にする宣言と2列の定義だけを追加します。関係のない色や余白まで変更しないことが、安全な修正の基本です。</p>
        <p>同じclass名が別の場所でも使われている場合は、変更がほかの画面へ影響しないかも確認します。必要なら親のclassを含めて適用範囲を限定します。</p>`,
        `<h3>通常表示と条件付き表示を別々に確認する</h3>
        <pre>@media (max-width: 500px) {
  .cards { grid-template-columns: 1fr; }
}</pre>
        <ol><li>500pxより広い幅で2列になるか</li><li>500pxちょうどと、それより狭い幅で1列になるか</li><li>カードの内容や境界線が変わっていないか</li><li>横スクロールなど新しい崩れがないか</li></ol>
        <p>「変更後が動く」だけでなく、「変更していない部分が以前どおり」も確認して修正完了です。</p>`,
        `<h3>よくあるミスと今回のまとめ</h3>
        <div class="qa"><div class="q">Q. 新しいCSSを末尾へ足すだけでもよい?</div><div>A. 動く場合はありますが、同じルールが各所に散ると保守しにくくなります。まず既存のセレクターを探し、責任を持つ場所へ追記します。</div></div>
        <div class="qa"><div class="q">Q. 変更箇所が分からないときは?</div><div>A. 画面の文字やclass名など固有の手掛かりを検索し、HTMLの親子関係からCSSへたどります。</div></div>
        <ul><li>依頼を対象・結果・条件へ分解する</li><li>HTMLのclassとCSSセレクターを対応させる</li><li>必要な箇所だけ変更し、通常幅と狭い幅の両方を確認する</li></ul>`,
      ],
      taskHtml: "cardsを2列のGridにし、500px以下では1列へ変更してください。",
      starterCode: `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
.cards { gap: 10px; }
.card { padding: 12px; border: 1px solid #ddd; }
</style></head><body>
<div class="cards"><div class="card">申請A</div><div class="card">申請B</div></div>
</body></html>`,
      hint: ".cardsへdisplay: gridと2列指定を追加し、@media内で1列へ戻します。",
      solutionCode: `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.card { padding: 12px; border: 1px solid #ddd; }
@media (max-width: 500px) { .cards { grid-template-columns: 1fr; } }
</style></head><body>
<div class="cards"><div class="card">申請A</div><div class="card">申請B</div></div>
</body></html>`,
      expectedOutput: "プレビューを更新しました",
      requirements: [req(["display: grid", "grid-template-columns", "@media", "max-width"], "2列のGridと500px以下の1列表示を追加してください。")],
    },
    {
      title: "完成課題・申請画面",
      stage: "完成課題",
      impact: ["入力できる業務画面を完成させる", "HTML・フォーム・CSS・レスポンシブ対応を一つにまとめます。"],
      slides: [
        `<h3>完成課題で作るもの</h3>
        <p>申請者、種別、金額、理由を入力できる経費申請画面を完成させます。今回はブラウザに表示される画面部分を担当し、入力値の保存や承認処理は次のJavaScript・PHP・SQLへつなげる想定です。</p>
        <p>画面を作るときは、最初から装飾を考えるのではなく、まず「誰が・何を入力し・どの操作で送信するか」を整理します。必要な情報がそろってからHTML構造、最後にCSSの順で組み立てます。</p>
        <ul><li>入力する人: 経費を申請する利用者</li><li>必要なデータ: 申請者・種別・金額・理由</li><li>主な操作: 内容を入力して「申請する」を押す</li></ul>`,
        `<h3>HTMLの完成条件を確認する</h3>
        <ul><li><code>main</code>でページ固有の内容を示す</li><li><code>form</code>で入力項目と送信操作をまとめる</li><li>各項目に内容の分かる<code>label</code>を付ける</li><li>データに合う<code>input</code>、<code>select</code>、<code>textarea</code>を使う</li><li>送信する値へ<code>name</code>を付け、必須項目へ<code>required</code>を付ける</li></ul>
        <p>見た目が完成していても、ラベルやnameがなければ、使いにくくデータも扱いづらいフォームになります。プレビューだけでなくコードの意味も確認しましょう。</p>`,
        `<h3>CSSを役割ごとに読む</h3>
        <pre>main { max-width: 720px; margin: auto; padding: 24px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
input, select, textarea { padding: 10px; border: 1px solid #cfd5df; }</pre>
        <p><code>main</code>は画面全体の読みやすい幅、<code>.form-grid</code>は入力項目の配置、入力部品のルールは操作しやすさと境界を担当します。</p>
        <p>CSSを「ページ」「配置」「部品」の役割に分けて読むと、修正対象を見つけやすくなります。今回は完成済みの装飾を保ち、レスポンシブ部分を仕上げます。</p>`,
        `<h3>狭い画面で1列へ切り替える</h3>
        <pre>@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}</pre>
        <p>広い画面では入力項目を2列にして一覧性を高め、600px以下では1列にして各入力欄の幅を確保します。メディアクエリは元のGridを作り直すのではなく、列の定義だけを上書きします。</p>
        <p><code>meta name="viewport"</code>がheadにあることも確認してください。これがないと、スマートフォンで想定した画面幅として判定されない場合があります。</p>`,
        `<h3>完成前チェックと次のステップ</h3>
        <ol><li>すべての入力項目に分かる名前がある</li><li>キーボードのTabキーで自然な順番に移動できる</li><li>広い画面では2列、600px以下では1列になる</li><li>文字や入力欄が画面外へはみ出さない</li><li>送信ボタンが操作だと分かる見た目になっている</li></ol>
        <div class="qa"><div class="q">Q. このフォームだけでデータは保存される?</div><div>A. まだ保存されません。HTMLは入力画面、JavaScriptは画面上の動作、PHPなどはサーバー処理、SQLはデータ保存というように役割をつなげて完成します。</div></div>
        <ul><li>意味のあるHTML、使いやすいフォーム、読みやすいCSSを統合する</li><li>広い画面と狭い画面の両方で確認する</li><li>完成後はJavaScriptやサーバー処理へ発展できる</li></ul>`,
      ],
      taskHtml: "レスポンシブな経費申請フォームを完成させてください。",
      starterCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body { font-family: sans-serif; background: #f4f6fa; padding: 24px; }
main { max-width: 720px; margin: auto; background: white; padding: 24px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
label { display: grid; gap: 5px; font-weight: 700; }
input, select, textarea { padding: 10px; border: 1px solid #cfd5df; }
button { margin-top: 18px; padding: 11px 18px; }
/* TODO: 600px以下でform-gridを1列にする */
</style></head>
<body><main><h1>経費申請</h1>
<form><div class="form-grid">
<label>申請者<input name="name" required></label>
<label>種別<select name="type"><option>備品</option><option>交通費</option></select></label>
<label>金額<input name="amount" type="number" required></label>
<label>理由<textarea name="reason" required></textarea></label>
</div><button type="submit">申請する</button></form>
</main></body>
</html>`,
      hint: "HTMLと入力部品のCSSは完成済みです。@media (max-width: 600px)の中でform-gridを1列にする部分だけ追加します。",
      solutionCode: `<!doctype html>
<html lang="ja">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body { font-family: sans-serif; background: #f4f6fa; padding: 24px; }
main { max-width: 720px; margin: auto; background: white; padding: 24px; border-radius: 12px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
label { display: grid; gap: 5px; font-weight: 700; }
input, select, textarea { padding: 10px; border: 1px solid #cfd5df; border-radius: 6px; }
.wide { grid-column: 1 / -1; }
button { margin-top: 18px; padding: 11px 18px; border: 0; background: #2f6fed; color: white; }
@media (max-width: 600px) { .form-grid { grid-template-columns: 1fr; } .wide { grid-column: auto; } }
</style></head>
<body><main><h1>経費申請</h1>
<form><div class="form-grid">
<label>申請者<input name="name" required></label>
<label>種別<select name="type"><option>備品</option><option>交通費</option></select></label>
<label>金額<input name="amount" type="number" required></label>
<label class="wide">理由<textarea name="reason" required></textarea></label>
</div><button type="submit">申請する</button></form>
</main></body></html>`,
      expectedOutput: "プレビューを更新しました",
      successMessage: "HTML/CSSの申請画面が完成しました。",
      requirements: [
        req(["<main", "<form", "<label", "<input", "<select", "<textarea", "<button"], "完成課題に必要なHTML要素が不足しています。"),
        req(["display: grid", "@media", "grid-template-columns", "padding:", "border:"], "Grid・レスポンシブ・入力部品の装飾を完成させてください。"),
      ],
      runLabel: "完成画面を確認する",
    },
  ]);
})();

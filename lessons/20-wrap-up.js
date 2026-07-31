registerLesson({
  id: "20-wrap-up",
  order: 20,
  title: "総まとめ・振り返り",

  slides: [
    `
    <h3>お疲れさまでした</h3>
    <p>全20回、ここまで本当にお疲れさまでした。プログラミング未経験の状態から、変数・条件分岐・繰り返し・関数・リスト・辞書・エラー処理・アルゴリズム的な考え方まで、幅広い内容に取り組んできました。</p>
    <p>最後に、これまでの内容を振り返ってみましょう。</p>
    `,
    `
    <h3>学んできたことの一覧</h3>
    <ul>
      <li>第1〜3回: print文、変数、演算子(プログラミングの基本操作)</li>
      <li>第4〜5回: 条件分岐(if / elif / else)</li>
      <li>第6〜10回: 繰り返し(for / while)とリスト、集計プログラム</li>
      <li>第11〜12回: 関数(処理をまとめて再利用する)</li>
      <li>第13〜15回: 辞書、文字列操作、エラー処理</li>
      <li>第16〜19回: 集計レポート、探索・並べ替え、総合演習</li>
    </ul>
    <p>1つ1つは小さな知識ですが、組み合わせることで、それなりに実用的なプログラムが書けるようになっています。</p>
    `,
    `
    <h3>次は「中級」ではなく、作りたいものから選ぶ</h3>
    <p>文法をすべて暗記してから次へ進む必要はありません。コードの流れを読み、分からない用語を図鑑や公式資料で調べ、小さく動作確認できれば、実務技術を学び始められます。</p>
    <ul>
      <li><strong>業務Webシステム</strong>: HTML/CSS・JavaScript・SQL・PHP・Laravel</li>
      <li><strong>動きのあるフロントエンド</strong>: HTML/CSS・JavaScript・GSAP</li>
      <li><strong>データ処理の自動化</strong>: Python・SQLと、目的に合うライブラリ</li>
    </ul>
    <p>レベル名ではなく、「何を作りたいか」から次の技術を選びましょう。</p>
    `,
    `
    <h3>これから学ぶときのヒント</h3>
    <ul>
      <li><strong>エラーは友達</strong>: エラーメッセージをよく読む習慣が、一番の近道です</li>
      <li><strong>小さく試す</strong>: 大きなプログラムを一気に書かず、1行ずつ動作を確認しながら進める</li>
      <li><strong>分からない言葉は検索する</strong>: 「Python 〇〇 とは」で検索すると、たいてい解説が見つかります</li>
      <li><strong>写経も立派な学習</strong>: 参考になるコードを、まずは真似して書いてみるのも効果的です</li>
    </ul>
    `,
    `
    <h3>ここから作れる業務ツール</h3>
    <p>最後は、自分が興味を持った業務テーマを小さなプログラムにします。たとえば、次のような処理は今までの知識だけでも作れます。</p>
    <ul>
      <li><strong>売上レポート</strong>: 金額の一覧から合計や平均を計算して表示する</li>
      <li><strong>在庫チェック</strong>: 在庫数を確認し、少ない商品に「要発注」と表示する</li>
      <li><strong>申請チェック</strong>: 入力された金額や文字を業務ルールに沿って判定する</li>
    </ul>
    <p>ここで作るのはシステムの中で動く処理です。次にHTML/CSS・JavaScript・SQLなどをつなげると、入力画面やデータ保存を備えた業務システムへ発展させられます。</p>
    `,
  ],

  goalProjects: {
    "sales-report": {
      projectTitle: "売上集計レポート",
      taskHtml: `
        <p>4件の売上データを受け取り、<code>create_report(sales)</code> 関数で件数・合計・平均を計算してください。</p>
        <p>完成条件は、次の3行が正確に出力されることです。</p>
        <pre>売上件数: 4
売上合計: 500
平均売上: 125</pre>
        <p>ここで作るのは、将来Web画面やデータベースから呼び出す<strong>売上集計機能の中身</strong>です。</p>
      `,
      starterCode: `sales = [
    {"product": "ペン", "amount": 120},
    {"product": "ノート", "amount": 180},
    {"product": "消しゴム", "amount": 80},
    {"product": "定規", "amount": 120},
]

def create_report(sales):
    total = 0
    for sale in sales:
        # saleから金額を取り出してtotalへ足そう
        pass

    count = len(sales)
    average = total // count
    print("売上件数:", count)
    print("売上合計:", total)
    print("平均売上:", average)

create_report(sales)
`,
      hint: `forの中で sale["amount"] をtotalへ加算します。合計は「今のtotalに今回の金額を足す」と考えます。`,
      solutionCode: `sales = [
    {"product": "ペン", "amount": 120},
    {"product": "ノート", "amount": 180},
    {"product": "消しゴム", "amount": 80},
    {"product": "定規", "amount": 120},
]

def create_report(sales):
    total = 0
    for sale in sales:
        total += sale["amount"]

    count = len(sales)
    average = total // count
    print("売上件数:", count)
    print("売上合計:", total)
    print("平均売上:", average)

create_report(sales)`,
      expectedOutput: `売上件数: 4
売上合計: 500
平均売上: 125`,
      successMessage: "売上集計の処理が完成しました。ゴール達成です。",
    },
    "inventory-check": {
      projectTitle: "要発注商品の抽出",
      taskHtml: `
        <p>商品一覧を受け取り、<code>find_reorder_items(products)</code> 関数で在庫が5個未満の商品名だけを抽出してください。</p>
        <p>完成条件は、次の3行が正確に出力されることです。</p>
        <pre>要発注:
ノート
消しゴム</pre>
        <p>ここで作るのは、将来在庫管理画面から呼び出す<strong>発注判定機能の中身</strong>です。</p>
      `,
      starterCode: `products = [
    {"name": "ペン", "stock": 10},
    {"name": "ノート", "stock": 3},
    {"name": "消しゴム", "stock": 2},
    {"name": "定規", "stock": 8},
]

def find_reorder_items(products):
    reorder_items = []
    for product in products:
        # 在庫が5個未満なら商品名をreorder_itemsへ追加しよう
        pass
    return reorder_items

print("要発注:")
for name in find_reorder_items(products):
    print(name)
`,
      hint: `product["stock"] が5より小さいかifで判定し、該当した product["name"] をappend()します。`,
      solutionCode: `products = [
    {"name": "ペン", "stock": 10},
    {"name": "ノート", "stock": 3},
    {"name": "消しゴム", "stock": 2},
    {"name": "定規", "stock": 8},
]

def find_reorder_items(products):
    reorder_items = []
    for product in products:
        if product["stock"] < 5:
            reorder_items.append(product["name"])
    return reorder_items

print("要発注:")
for name in find_reorder_items(products):
    print(name)`,
      expectedOutput: `要発注:
ノート
消しゴム`,
      successMessage: "在庫チェックの処理が完成しました。ゴール達成です。",
    },
    "form-validation": {
      projectTitle: "申請内容のルール判定",
      taskHtml: `
        <p>申請1件を受け取り、<code>check_application(application)</code> 関数で「金額が10万円以下」かつ「理由が空ではない」場合だけ合格にしてください。</p>
        <p>完成条件は、次の4行が正確に出力されることです。</p>
        <pre>確認結果:
田中: OK
佐藤: NG
鈴木: NG</pre>
        <p>ここで作るのは、将来申請フォームから呼び出す<strong>入力チェック機能の中身</strong>です。</p>
      `,
      starterCode: `applications = [
    {"name": "田中", "amount": 80000, "reason": "備品購入"},
    {"name": "佐藤", "amount": 50000, "reason": ""},
    {"name": "鈴木", "amount": 120000, "reason": "研修費"},
]

def check_application(application):
    # 金額と理由の2つの条件を確認してTrueかFalseを返そう
    return False

print("確認結果:")
for application in applications:
    result = "OK" if check_application(application) else "NG"
    print(application["name"] + ":", result)
`,
      hint: `application["amount"] <= 100000 と application["reason"] != "" を and でつなぎ、その結果をreturnします。`,
      solutionCode: `applications = [
    {"name": "田中", "amount": 80000, "reason": "備品購入"},
    {"name": "佐藤", "amount": 50000, "reason": ""},
    {"name": "鈴木", "amount": 120000, "reason": "研修費"},
]

def check_application(application):
    return application["amount"] <= 100000 and application["reason"] != ""

print("確認結果:")
for application in applications:
    result = "OK" if check_application(application) else "NG"
    print(application["name"] + ":", result)`,
      expectedOutput: `確認結果:
田中: OK
佐藤: NG
鈴木: NG`,
      successMessage: "申請チェックの処理が完成しました。ゴール達成です。",
    },
  },

  taskHtml: `トップページで選んだゴールに対応する完成課題へ取り組みます。指定された出力テストに合格すると、ゴール達成として記録されます。`,

  starterCode: `# 例: 在庫チェックツール
product = "ノート"
stock = 3

if stock < 5:
    print(product, "は要発注です")
else:
    print(product, "の在庫は十分です")

# 数字や商品名、判定条件を変えて自分のツールにしてみよう
`,

  hint: `最初は例をそのまま実行して構いません。慣れたらリストとforで複数商品を調べたり、売上金額の合計を計算したりしてみましょう。文法的に間違いがなければ内容は自由です。`,

  solutionCode: `products = [
    {"name": "ペン", "stock": 10},
    {"name": "ノート", "stock": 3},
    {"name": "消しゴム", "stock": 2},
]

for product in products:
    if product["stock"] < 5:
        print(product["name"], "は要発注です")`,
});

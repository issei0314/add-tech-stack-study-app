(function () {
  const req = window.courseRequirement;
  addStudyCourse("sql", { version: "v2", runtime: "sql", editorLabel: "SQL", runLabel: "クエリを確認する" }, [
    {
      title: "SELECTで列を取り出す",
      stage: "基本抽出",
      impact: ["必要な列だけを見る", "テーブル全体ではなく、確認したい項目を明示して取得します。"],
      slides: [
        `<h3>SELECTとFROM</h3><pre>SELECT name, stock
FROM products;</pre><p>SELECTの後に列名、FROMの後にテーブル名を書きます。</p>`,
        `<h3>練習用products</h3><pre>id | name | stock | price
1 | ペン | 10 | 120
2 | ノート | 3 | 180
3 | 消しゴム | 2 | 80</pre><p>固定の練習データに対して句をチェックし、抽出結果を表示します。</p>`,
      ],
      taskHtml: "productsからname列とstock列を取得してください。",
      starterCode: `SELECT *
FROM products;`,
      hint: "*をname, stockへ置き換えます。",
      solutionCode: `SELECT name, stock
FROM products;`,
      expectedOutput: `name | stock
ペン | 10
ノート | 3
消しゴム | 2`,
      requirements: [req(["select", "name", "stock", "from products"], "productsからnameとstockをSELECTしてください。")],
    },
    {
      title: "列名と別名を読む",
      stage: "基本抽出",
      impact: ["抽出結果の見出しを分かりやすくする", "ASで結果列へ業務上の名前を付けます。"],
      slides: [
        `<h3>列を明示する</h3><p><code>*</code>ではなく必要な列を書くと、何を取得するSQLか読みやすくなります。</p>`,
        `<h3>ASで別名を付ける</h3><pre>SELECT name AS product_name
FROM products;</pre><p>元のテーブルは変えず、結果の見出しだけを変えます。</p>`,
      ],
      taskHtml: "name列をproduct_name、stock列をcurrent_stockという別名で取得してください。",
      starterCode: `SELECT name, stock
FROM products;`,
      hint: "各列の後ろへAS product_name、AS current_stockを追加します。",
      solutionCode: `SELECT name AS product_name, stock AS current_stock
FROM products;`,
      expectedOutput: `product_name | current_stock
ペン | 10
ノート | 3
消しゴム | 2`,
      requirements: [req(["select", "name as product_name", "stock as current_stock", "from products"], "2つの列へASで別名を付けてください。")],
    },
    {
      title: "WHEREで条件を絞る",
      stage: "条件抽出",
      impact: ["対象データだけを抽出する", "在庫不足や期限超過など、業務条件に合う行だけを取得します。"],
      slides: [
        `<h3>WHERE</h3><pre>SELECT name, stock
FROM products
WHERE stock &lt; 5;</pre>`,
        `<h3>複数条件</h3><p><code>AND</code>は両方、<code>OR</code>はいずれか、<code>IN</code>は候補のどれかに一致する条件です。</p>`,
      ],
      taskHtml: "stockが5未満の商品名と在庫数を抽出してください。",
      starterCode: `SELECT name, stock
FROM products
WHERE stock = 5;`,
      hint: "=を<へ変更します。",
      solutionCode: `SELECT name, stock
FROM products
WHERE stock < 5;`,
      expectedOutput: `name | stock
ノート | 3
消しゴム | 2`,
      requirements: [req(["select", "name", "stock", "from products", "where", "stock", "< 5"], "WHERE stock < 5を指定してください。")],
    },
    {
      title: "AND・OR・LIKEで条件を組み合わせる",
      stage: "条件抽出",
      impact: ["複数の検索条件を表す", "状態と金額の両方、または名前の部分一致などをSQLで指定します。"],
      slides: [
        `<h3>ANDとOR</h3><pre>WHERE stock &lt; 5 AND price &gt;= 100</pre><p>ANDは両方、ORはいずれかを満たす条件です。</p>`,
        `<h3>LIKE</h3><pre>WHERE name LIKE '%ノート%'</pre><p><code>%</code>は前後に別の文字があってもよい、という意味です。</p>`,
      ],
      taskHtml: "stockが5未満、かつnameに「ノート」を含む商品を取得してください。",
      starterCode: `SELECT name, stock
FROM products
WHERE stock < 5;`,
      hint: "WHEREの後へAND name LIKE '%ノート%'を追加します。",
      solutionCode: `SELECT name, stock
FROM products
WHERE stock < 5
  AND name LIKE '%ノート%';`,
      expectedOutput: `name | stock
ノート | 3`,
      requirements: [req(["select", "from products", "where stock < 5", "and", "name like", "%ノート%"], "在庫条件と名前の部分一致をANDでつないでください。")],
    },
    {
      title: "ORDER BYとLIMIT",
      stage: "並べ替え",
      impact: ["重要なデータを上位から見る", "金額順・期限順に並べ、必要な件数だけを取得します。"],
      slides: [
        `<h3>並べ替え</h3><pre>ORDER BY price DESC</pre><p>ASCは昇順、DESCは降順です。</p>`,
        `<h3>件数を制限する</h3><pre>LIMIT 3;</pre><p>DB製品によってはTOPやFETCHを使います。</p>`,
      ],
      taskHtml: "priceの高い順に並べ、上位3件のnameとpriceを取得してください。",
      starterCode: `SELECT name, price
FROM products
ORDER BY price ASC;`,
      hint: "ASCをDESCへ変更し、LIMIT 3を追加します。",
      solutionCode: `SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 3;`,
      expectedOutput: `name | price
ノート | 180
ペン | 120
消しゴム | 80`,
      requirements: [req(["select", "name", "price", "from products", "order by price desc", "limit 3"], "priceの降順とLIMIT 3を指定してください。")],
    },
    {
      title: "GROUP BYで集計する",
      stage: "集計",
      impact: ["分類ごとの合計を作る", "部門別・商品別の件数や金額をレポート向けに集計します。"],
      slides: [
        `<h3>集計関数</h3><ul><li>COUNT: 件数</li><li>SUM: 合計</li><li>AVG: 平均</li><li>MAX / MIN: 最大・最小</li></ul>`,
        `<h3>GROUP BY</h3><pre>SELECT category, SUM(amount) AS total
FROM sales
GROUP BY category;</pre>`,
      ],
      taskHtml: "salesをcategoryごとにまとめ、amountの合計をtotalとして取得してください。",
      starterCode: `SELECT category, amount
FROM sales;`,
      hint: "SUM(amount) AS totalとGROUP BY categoryを追加します。",
      solutionCode: `SELECT category, SUM(amount) AS total
FROM sales
GROUP BY category;`,
      expectedOutput: `category | total
文具 | 500
備品 | 1200`,
      requirements: [req(["select", "category", "sum(amount)", "as total", "from sales", "group by category"], "SUM(amount)とGROUP BY categoryを指定してください。")],
    },
    {
      title: "JOINで2つの表を結ぶ",
      stage: "複数テーブル",
      impact: ["IDから商品名を取得する", "売上のproduct_idと商品マスタのidを結び、別々の情報を一つの結果にします。"],
      slides: [
        `<h3>結ぶ条件</h3><pre>FROM sales
JOIN products
  ON sales.product_id = products.id</pre>`,
        `<h3>どの表の列か明示する</h3><pre>SELECT products.name, sales.amount</pre><p>同じ列名があり得るため、表名.列名の形で読みます。</p>`,
      ],
      taskHtml: "salesとproductsを結び、商品名と売上金額を取得してください。",
      starterCode: `SELECT products.name, sales.amount
FROM sales
-- JOINとONを追加`,
      hint: "JOIN products ON sales.product_id = products.idを追加します。",
      solutionCode: `SELECT products.name, sales.amount
FROM sales
JOIN products ON sales.product_id = products.id;`,
      expectedOutput: `name | amount
ペン | 240
ノート | 180
消しゴム | 80`,
      requirements: [req(["products.name", "sales.amount", "from sales", "join products", "on sales.product_id = products.id"], "salesとproductsをproduct_idとidで結んでください。")],
    },
    {
      title: "完成課題・JOIN売上レポート",
      stage: "完成課題",
      impact: ["商品別の売上レポートを作る", "別テーブルを結び、商品別売上を高い順に抽出します。"],
      slides: [
        `<h3>JOIN</h3><pre>FROM sales
JOIN products ON sales.product_id = products.id</pre><p>売上の外部キーと商品マスタの主キーを結びます。</p>`,
        `<h3>完成クエリの流れ</h3><ol><li>JOINで商品名を付ける</li><li>GROUP BYで商品ごとにまとめる</li><li>SUMで合計する</li><li>ORDER BYで高い順にする</li></ol>`,
      ],
      taskHtml: "商品名と売上合計totalを取得し、totalの降順に並べてください。",
      starterCode: `SELECT products.name, SUM(sales.amount) AS total
FROM sales
JOIN products ON sales.product_id = products.id
GROUP BY products.name
-- TODO: totalの高い順に並べる`,
      hint: "JOIN・SUM・GROUP BYは完成済みです。最後にORDER BY total DESCを追加します。",
      solutionCode: `SELECT products.name, SUM(sales.amount) AS total
FROM sales
JOIN products ON sales.product_id = products.id
GROUP BY products.name
ORDER BY total DESC;`,
      expectedOutput: `name | total
備品セット | 1200
ペン | 240
ノート | 180
消しゴム | 80`,
      successMessage: "商品別売上レポートのSQLが完成しました。",
      requirements: [
        req(["products.name", "sum(sales.amount)", "as total", "from sales", "join products", "on sales.product_id = products.id", "group by products.name", "order by total desc"], "JOIN・SUM・GROUP BY・ORDER BYを使ってレポートSQLを完成させてください。"),
      ],
      runLabel: "完成クエリを確認する",
    },
  ]);
})();

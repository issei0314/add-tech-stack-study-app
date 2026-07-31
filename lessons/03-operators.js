registerLesson({
  id: "03-operators",
  order: 3,
  title: "演算子と式",

  slides: [
    `
    <h3>算術演算子</h3>
    <p>Pythonでは、計算のための記号(演算子)がいくつか用意されています。</p>
    <pre>a = 7
b = 2
print(a + b)   # 足し算 -> 9
print(a - b)   # 引き算 -> 5
print(a * b)   # かけ算 -> 14
print(a / b)   # 割り算(小数) -> 3.5
print(a // b)  # 割り算(商だけ、小数を切り捨て) -> 3
print(a % b)   # 割り算の余り -> 1</pre>
    `,
    `
    <h3>「割る」の3つの意味の違い</h3>
    <p>お菓子が30個あって、4人で分けるところを想像してください。</p>
    <ul>
      <li><code>30 / 4</code> → <strong>7.5</strong>(ちょうどきっちり分けるとしたら1人あたりの数)</li>
      <li><code>30 // 4</code> → <strong>7</strong>(1人に配れる個数。余りは考えない)</li>
      <li><code>30 % 4</code> → <strong>2</strong>(7個ずつ配った後に余る個数)</li>
    </ul>
    <div class="diagram">
      <div class="diagram-groups-wrap">
        <div>
          <div class="diagram-group"><span class="quantity-number">7</span><span class="quantity-unit">個</span></div>
          <div class="diagram-group-label">1人目: 7個</div>
        </div>
        <div>
          <div class="diagram-group"><span class="quantity-number">7</span><span class="quantity-unit">個</span></div>
          <div class="diagram-group-label">2人目: 7個</div>
        </div>
        <div>
          <div class="diagram-group"><span class="quantity-number">7</span><span class="quantity-unit">個</span></div>
          <div class="diagram-group-label">3人目: 7個</div>
        </div>
        <div>
          <div class="diagram-group"><span class="quantity-number">7</span><span class="quantity-unit">個</span></div>
          <div class="diagram-group-label">4人目: 7個</div>
        </div>
        <div>
          <div class="diagram-group remainder"><span class="quantity-number">2</span><span class="quantity-unit">個</span></div>
          <div class="diagram-group-label">余り: 2個</div>
        </div>
      </div>
      <div class="diagram-caption">30個のお菓子を4人で分けると、1人7個ずつで2個余る(30 // 4 = 7, 30 % 4 = 2)</div>
    </div>
    <p>実務でも「〇個ずつのグループに分ける」「〇で割り切れるか判定する」といった場面で、<code>//</code> と <code>%</code> はよく使われます。</p>
    `,
    `
    <h3>比較演算子</h3>
    <p>値どうしを比べるための演算子もあります。結果は真偽値(<code>True</code> / <code>False</code>)になります。</p>
    <pre>a = 7
b = 2
print(a == b)  # 等しいか -> False
print(a != b)  # 等しくないか -> True
print(a > b)   # aはbより大きいか -> True
print(a >= b)  # aはb以上か -> True</pre>
    <p><strong>注意</strong>: <code>=</code>(1つ)は「代入」、<code>==</code>(2つ)は「比較」です。見た目が似ていますが役割が全く違うので、初めのうちは混同しやすいポイントです。</p>
    `,
    `
    <h3>よくある質問</h3>
    <div class="qa"><div class="q">Q. 10 / 3 の結果はどうなる?</div><div>A. 3.333333... のような小数になります。割り切れない場合も、Pythonは自動的に小数で表してくれます。</div></div>
    <div class="qa"><div class="q">Q. a = b と a == b はどう違う?</div><div>A. a = b は「bの値をaに代入する」という指示です。a == b は「aとbが等しいかどうか」を確認するだけで、値は変わりません。</div></div>
    <div class="qa"><div class="q">Q. % は「パーセント」の意味?</div><div>A. プログラミングでは「割り算の余りを求める」演算子として使います。パーセント表示とは別の意味なので注意してください。</div></div>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li><code>+ - * /</code> は普通の四則演算</li>
      <li><code>//</code> は商(切り捨て)、<code>%</code> は余り</li>
      <li><code>==</code> は比較、<code>=</code> は代入。役割が違う</li>
    </ul>
    <p>次は、この中から「余り(%)」を実際に使ってみましょう。</p>
    `,
  ],

  taskHtml: `変数 <code>a</code> に <strong>15</strong>、変数 <code>b</code> に <strong>4</strong> を代入し、<strong>aをbで割った余り</strong>を <code>print()</code> で表示してください。`,

  starterCode: `a = 15
b = 4
# 余りを求めて表示してみよう
`,

  hint: `余りを求める演算子は %(パーセント記号)です。print(a % b) の形で書きます。`,

  solutionCode: `a = 15
b = 4
print(a % b)`,

  expectedOutput: "3",
});

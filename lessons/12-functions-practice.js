registerLesson({
  id: "12-functions-practice",
  order: 12,
  title: "関数の活用",

  slides: [
    `
    <h3>関数は何度でも呼び出せる</h3>
    <p>関数は一度作れば、何度でも(違う引数で)呼び出せます。</p>
    <pre>def area(width, height):
    return width * height

print(area(6, 7))    # -> 42
print(area(10, 3))   # -> 30
print(area(2, 2))    # -> 4</pre>
    <p>1つの関数を作っておくだけで、いろいろな幅・高さの面積を計算できます。これが関数の便利さです。</p>
    `,
    `
    <h3>関数の中で他の変数を使う</h3>
    <p>関数の中では、受け取った引数だけでなく、新しい変数を作って計算に使うこともできます。</p>
    <pre>def tax_included_price(price):
    tax = price * 0.1
    total = price + tax
    return total

print(tax_included_price(1000))   # -> 1100.0</pre>
    <p>このように、関数の中は「小さなプログラム」だと考えると分かりやすいです。引数を受け取り、必要な計算をして、<code>return</code> で結果を返す、という流れです。</p>
    `,
    `
    <h3>関数を組み合わせて使う</h3>
    <p>ある関数の中で、別の関数を呼び出すこともできます。</p>
    <pre>def add(a, b):
    return a + b

def add_three(a, b, c):
    return add(a, b) + c

print(add_three(1, 2, 3))   # -> 6</pre>
    <p>小さな関数を組み合わせて、大きな処理を作っていく。これはプログラミングの基本的な考え方の1つです。</p>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li>1つの関数を、違う引数で何度も呼び出せる</li>
      <li>関数の中では自由に変数を使って計算できる</li>
      <li>関数の中から別の関数を呼び出すこともできる</li>
    </ul>
    <p>次は、面積を計算する関数を実際に作ってみましょう。</p>
    `,
  ],

  taskHtml: `幅と高さを受け取って面積を返す関数 <code>area(width, height)</code> を定義し、<code>area(6, 7)</code> の結果を表示してください。`,

  starterCode: `def area(width, height):
    # ここにreturnを書こう


print(area(6, 7))
`,

  hint: `関数の中で return width * height と書きます。`,

  solutionCode: `def area(width, height):
    return width * height

print(area(6, 7))`,

  expectedOutput: "42",
});

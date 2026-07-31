registerLesson({
  id: "17-algorithm-search",
  order: 17,
  title: "アルゴリズム的思考①: 探索",

  slides: [
    `
    <h3>アルゴリズムとは</h3>
    <p><strong>アルゴリズム</strong>とは、簡単に言えば「問題を解くための手順」のことです。ここまで学んできた <code>if</code> や <code>for</code> は、まさにアルゴリズムを組み立てるための道具でした。今回は、その道具を使って「探す」という典型的な問題を考えてみます。</p>
    `,
    `
    <h3>リストから値を探す(線形探索)</h3>
    <p>「このリストの中に、探している値があるかどうか」を調べるには、先頭から順番に1つずつ確認していく方法があります。これを <strong>線形探索</strong> と呼びます。</p>
    <pre>numbers = [4, 8, 15, 16, 23, 42]
target = 23
found = False

for n in numbers:
    if n == target:
        found = True

if found:
    print("見つかった")
else:
    print("見つからなかった")</pre>
    <p><code>found</code> という「見つかったかどうか」を記録する変数を用意し、繰り返しの中で条件に合えば <code>True</code> に変える、という考え方がポイントです。</p>
    `,
    `
    <h3>実務での考え方</h3>
    <p>実際のプログラムでは <code>if target in numbers:</code> のように、もっと簡単に書ける便利な機能も用意されています。ただ、今回はまず「コンピュータがどうやって探しているか」という仕組みそのものを体験することが目的です。仕組みを理解しておくと、便利な機能を使うときも中身をイメージしながら使えるようになります。</p>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li>アルゴリズムとは「問題を解くための手順」</li>
      <li>先頭から順番に確認していく探し方を線形探索と呼ぶ</li>
      <li>「見つかったかどうか」を記録する変数を用意するのが定番パターン</li>
    </ul>
    <p>次は、実際にリストの中から値を探すプログラムを書いてみましょう。</p>
    `,
  ],

  taskHtml: `<code>numbers = [4, 8, 15, 16, 23, 42]</code> の中に <strong>23</strong> が含まれているかどうかを調べ、含まれていれば <strong>"見つかった"</strong>、含まれていなければ <strong>"見つからなかった"</strong> を表示してください。`,

  starterCode: `numbers = [4, 8, 15, 16, 23, 42]
target = 23
found = False

# forとifを使って、targetがあるかどうか調べよう

if found:
    print("見つかった")
else:
    print("見つからなかった")
`,

  hint: `for n in numbers: の中で if n == target: found = True と書きます。`,

  solutionCode: `numbers = [4, 8, 15, 16, 23, 42]
target = 23
found = False

for n in numbers:
    if n == target:
        found = True

if found:
    print("見つかった")
else:
    print("見つからなかった")`,

  expectedOutput: "見つかった",
});

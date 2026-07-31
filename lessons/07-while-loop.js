registerLesson({
  id: "07-while-loop",
  order: 7,
  title: "繰り返し(while)・break / continue",

  slides: [
    `
    <h3>「〇回」ではなく「〇まで」繰り返す</h3>
    <p><code>for</code> は「決まった回数」を繰り返すのに向いています。一方で、「合計が100を超えるまで」のように、<strong>何回繰り返すか事前に分からない</strong>場合は <code>while</code> 文を使います。</p>
    <pre>count = 0
while count < 5:
    print(count)
    count = count + 1</pre>
    <p><code>while 条件:</code> は「条件が成り立っている間、繰り返す」という意味です。</p>
    `,
    `
    <h3>whileで「合計」を計算する</h3>
    <p>whileのとても典型的な使い方が、繰り返しながら数を積み上げていく「合計」の計算です。合計を入れる変数を先に <code>0</code> で用意しておき、繰り返しのたびに足していきます。</p>
    <pre>total = 0
count = 1
while count <= 5:
    total = total + count   # 今のtotalにcountを足す
    count = count + 1        # 次の数へ進める
print(total)   # -> 15 (1+2+3+4+5)</pre>
    <p><code>total = total + count</code> は「今の <code>total</code> に <code>count</code> を足した結果を、あらためて <code>total</code> に入れ直す」という意味です。これを繰り返すことで、<code>total</code> がどんどん増えていきます。</p>
    <p>この「合計用の箱を0で用意して、繰り返しで足し込む」という形は、これから何度も出てくる大切なパターンです。今回の課題も、この数字を変えるだけで解けます。</p>
    `,
    `
    <h3>注意: 無限ループ</h3>
    <p><code>while</code> を使うときに一番気をつけたいのが、<strong>条件がずっと成り立ち続けてしまい、処理が永遠に終わらなくなること</strong>(無限ループ)です。</p>
    <pre># 危険な例(絶対に実行しないこと!)
count = 0
while count < 5:
    print(count)
    # count を増やす処理を書き忘れている!</pre>
    <p>この例では <code>count</code> が増えないので、条件が永遠に成り立ち続け、プログラムが止まらなくなります。<code>while</code> を書くときは、必ず「いつか条件が成り立たなくなるように、条件に関わる変数を更新する処理」を入れましょう。</p>
    `,
    `
    <h3>break と continue</h3>
    <p>繰り返しの途中で、条件を待たずに処理を変えたいときに使います。</p>
    <ul>
      <li><code>break</code>: 繰り返しをそこで<strong>強制終了</strong>する</li>
      <li><code>continue</code>: その回の残りをスキップして、<strong>次の繰り返しに進む</strong></li>
    </ul>
    <pre>count = 0
while True:
    if count >= 5:
        break
    print(count)
    count = count + 1</pre>
    <p>この例では <code>while True:</code>(常に成り立つ条件)にしつつ、<code>if</code> と <code>break</code> で終了のタイミングを制御しています。</p>
    `,
    `
    <h3>今回のまとめ</h3>
    <ul>
      <li><code>while 条件:</code> は「条件が成り立つ間」繰り返す</li>
      <li>条件に関わる変数を更新し忘れると無限ループになる</li>
      <li><code>break</code> で繰り返しを中断、<code>continue</code> でその回だけスキップできる</li>
      <li>「合計用の箱を0で用意 → 繰り返しで足し込む」で合計を計算できる</li>
    </ul>
    <p>次は、whileを使って合計を計算するプログラムを書いてみましょう。</p>
    `,
  ],

  taskHtml: `<code>while</code> を使って、<strong>1から10までの合計</strong>(1+2+3+…+10)を計算し、その結果を <code>print()</code> で表示してください。講義の「whileで合計を計算する」の例と、数字を変えるだけで解けます。`,

  starterCode: `total = 0   # 合計を入れる箱(最初は0)
count = 1   # 1から数え始める
# count が10以下の間、total に count を足しながらくり返そう

`,

  hint: `while count <= 10: の中で total = total + count と count = count + 1 を行い、繰り返しが終わったあと(インデントを戻して)に print(total) を書きます。`,

  solutionCode: `total = 0
count = 1
while count <= 10:
    total = total + count
    count = count + 1
print(total)`,

  expectedOutput: "55",
});

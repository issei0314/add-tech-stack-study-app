window.LESSON_CHECKS={
"01-intro":["print()の役割は？",["文字や結果を表示する","条件を分岐する","並べ替える"],0,"print()は値を画面へ出力します。"],
"03-operators":["10 % 3 の結果は？",["3","1","0.3"],1,"%は割り算の余りです。"],
"04-branching":["条件が成り立つときだけ処理する構文は？",["for","if","def"],1,"ifは条件で処理を分けます。"],
"05-branching-review":["複数条件を上から調べる組み合わせは？",["if / elif / else","for / while","try / except"],0,"if、elif、elseで複数の分岐を表せます。"],
"06-for-loop":["一覧の各要素へ同じ処理をするのは？",["if","for","return"],1,"forは値を順番に処理します。"],
"07-while-loop":["whileを安全に終えるために必要なのは？",["条件がFalseになる更新","必ずリストを作る","printを2回書く"],0,"条件を更新しないと無限ループになります。"],
"08-lists":["リストの最初の位置は？",["0","1","-0"],0,"位置は0から始まります。"],
"09-list-operations":["リスト末尾へ追加するメソッドは？",["add()","append()","push()"],1,"append()で末尾へ追加します。"],
"10-review-project1":["条件に合う件数の数え方は？",["合うたびcountを1増やす","毎回0に戻す","文字列へ変える"],0,"0から始め、条件に合うたび加算します。"],
"11-functions":["関数を定義するキーワードは？",["func","def","return"],1,"Pythonではdefを使います。"],
"12-functions-practice":["returnの役割は？",["結果を呼び出し元へ返す","繰り返す","エラーを無視する"],0,"returnは関数の結果を返します。"],
"13-dictionaries":["辞書のnameを取得する書き方は？",["data[0]","data[\"name\"]","data.name()"],1,"辞書はキーを指定します。"],
"14-strings":["前後の空白を除くメソッドは？",["strip()","split()","sort()"],0,"strip()で前後の空白を除けます。"],
"15-exceptions":["例外へ対応する構文は？",["try / except","if / elif","for / in"],0,"tryで試し、exceptで例外へ対応します。"],
"16-review-project2":["合計と件数を求める考え方は？",["繰り返しながら蓄積する","最初だけ使う","文字列にする"],0,"forの中で合計と件数を更新します。"],
"17-algorithm-search":["線形探索の探し方は？",["先頭から順番に比較","中央から探す","ランダムに選ぶ"],0,"各要素を順番に調べます。"],
"18-algorithm-sort":["リスト自体を昇順にするメソッドは？",["find()","sort()","order()"],1,"list.sort()で並べ替えます。"],
"19-final-exercise":["総合課題の安全な進め方は？",["小さく実行確認する","最後まで実行しない","エラーを読まない"],0,"小さく確認すると原因を見つけやすくなります。"],
"20-wrap-up":["次の技術を選ぶ基準は？",["作りたいものに必要か","名前が難しいか","全文法を暗記したか"],0,"目的から必要な技術を選びます。"]
};
window.createDefaultKnowledgeCheck=lesson=>{const q=window.LESSON_CHECKS[lesson.id];if(!q)return null;return{title:"理解度チェック",intro:"今の理解を確認する1問です。間違えても進捗には影響しません。",questions:[{prompt:q[0],options:[...q[1],"わからない"],answer:q[2],explanation:q[3]}],reviewSlide:0};};

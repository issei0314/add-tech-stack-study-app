// ============================================================
// modules.js — ポータルに並べる学習モジュール(技術スタック)の一覧
//
// 技術スタックを増やしたいときは、この配列に1件足すだけでOK。
//   status: "available"   … 受講可能(カードをクリックするとコースが始まる)
//           "coming-soon" … 準備中(カードは表示されるがクリックできない)
//
// 現在は "python" のみ実際のレッスン(lessons/*.js)が用意されている。
// 新しい技術スタックを受講可能にするときは、レッスン群を用意したうえで
// status を "available" に変更する。
// ============================================================

window.MODULES = [
  {
    id: "python",
    title: "Python",
    kind: "プログラミング言語",
    tagline: "基礎を理解し、コードを読めるようになる",
    description:
      "変数・条件分岐・繰り返し・関数・データ操作を通して、既存コードの流れを読み、図鑑や公式資料で調べながら小さな修正ができる力を身につけます。",
    outcome: "業務ロジックを読み、調べ、変更し、動作を確かめられる",
    skills: ["コードを読む", "調べて試す", "データ集計", "条件による判定", "エラーへの対応"],
    monogram: "Py",
    accent: "#3b76f0",
    status: "available",
  },
  {
    id: "html-css",
    title: "HTML / CSS",
    kind: "マークアップ・スタイル",
    tagline: "Web画面の構造と見た目を読み解く",
    description:
      "Webページの構造をつくるHTMLと、装飾するCSS。すべてのWeb制作の土台であり、JavaScriptを学ぶ前の第一歩です。",
    outcome: "申請フォームと一覧画面を、意味のあるHTMLとレスポンシブCSSで組み立てられる",
    skills: ["HTMLの構造", "フォーム", "CSS", "Flexbox・Grid", "レスポンシブ"],
    monogram: "Web",
    accent: "#d9622b",
    status: "available",
  },
  {
    id: "javascript",
    title: "JavaScript",
    kind: "プログラミング言語",
    tagline: "Web画面の処理を読み、動きをつける",
    description:
      "HTML/CSSで組んだページに、動きや対話的な機能を加える言語。Web制作の3ステップ目です(HTML/CSSの理解が前提)。",
    outcome: "データを処理し、検索・絞り込みのできるWeb画面を作れる",
    skills: ["変数と型", "条件分岐", "配列", "関数", "DOM操作", "イベント"],
    monogram: "JS",
    accent: "#d9a72b",
    status: "available",
  },
  {
    id: "sql",
    title: "SQL・データ抽出",
    kind: "データベース言語",
    tagline: "データベースから必要な情報を取り出す",
    description:
      "業務データの集計・抽出で使うSQL。Azureなどクラウド上のデータベース(Azure SQL Database 等)を扱う土台にもなる、実務直結のスキルです。",
    outcome: "条件・並び順・集計・結合を使い、必要な業務データを抽出できる",
    skills: ["SELECT", "WHERE", "ORDER BY", "GROUP BY", "JOIN", "集計"],
    monogram: "SQL",
    accent: "#2f9e7d",
    status: "available",
  },
  {
    id: "php",
    title: "PHP",
    kind: "プログラミング言語",
    tagline: "Webシステムのサーバー処理を理解する",
    description:
      "リクエスト、フォーム処理、データベース連携など、Laravelで業務Webシステムを作るための言語とコードの読み方を学びます。",
    outcome: "フォーム入力を受け取り、検証して結果を返すPHP処理を読んで書ける",
    skills: ["変数と配列", "条件分岐", "繰り返し", "関数", "フォーム処理", "入力検証"],
    monogram: "PHP",
    accent: "#777bb4",
    status: "available",
  },
  {
    id: "laravel",
    title: "Laravel",
    kind: "PHPフレームワーク",
    tagline: "業務Webシステムを組み立てる",
    description:
      "ルーティング、画面、データベース、認証などを組み合わせ、保守しやすい業務システムを作るためのフレームワークです。",
    monogram: "Lv",
    accent: "#ef4444",
    status: "coming-soon",
  },
  {
    id: "gsap",
    title: "GSAP",
    kind: "JavaScriptライブラリ",
    tagline: "伝わるモーションを設計する",
    description:
      "Web画面の要素を滑らかに動かし、状態変化や操作結果を分かりやすく伝えるためのアニメーションライブラリです。",
    monogram: "Gs",
    accent: "#62a814",
    status: "coming-soon",
  },
];

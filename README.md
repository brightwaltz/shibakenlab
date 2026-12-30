# 柴田研究室サイト（玉川大学 工学部 ソフトウェアサイエンス学科）

このリポジトリは、**サービス情報学研究室（柴田健一）** の公式サイトのソースです。
本番は GitHub Pages 上で `https://brightwaltz.github.io/shibakenlab/` として配信されます。
`main` ブランチへの push をトリガーに GitHub Actions が自動デプロイします。

このリポジトリは Claude Code（Anthropic）を使って作っています。

---

## サイトの位置づけ

- フレームワークは使わず **HTML + 素の CSS + JSX（ブラウザ Babel）** で構成。
- 主宰本人が Claude と GitHub だけで継続的に更新できるよう、編集ポイントは **`assets/js/data.js` と `assets/css/style.css`** に集約。文言はコードではなく `data.js` にあります。
- 手元ではビルド不要。`python -m http.server` で即プレビュー可能。公開する写しだけ、デプロイのときに軽くします（後述の「[公開時の軽量化](#公開時の軽量化)」）。
- トップの最初の画面は、絵が主役の **「織りかけの朝」**。字は 1 行だけです。後述の「[最初の画面](#最初の画面-織りかけの朝)」を参照。

---

## ファイル構成

```
shibakenlab/                       # ← このリポジトリ。リポジトリ直下が公開ルート
├─ index.html                      # 1 ページ完結のホームページ（全セクション）
├─ README.md                       # この運用マニュアル
├─ llms.txt                        # AI 向けのサイト要約（自動生成。手で編集しない）
├─ robots.txt / sitemap.xml        # SEO 用
├─ scripts/
│  ├─ build-llms.mjs               # data.js から llms.txt を生成（デプロイ時にも実行）
│  ├─ build-site.mjs               # 公開する写しを軽くする（デプロイ時だけ実行）
│  └─ og-image.html                # SNS 用の画像の元（1200×630 で撮る）
├─ .github/workflows/deploy.yml    # GitHub Pages への自動デプロイ
├─ assets/
│  ├─ css/
│  │  └─ style.css                 # 全スタイル（CSS Custom Properties でテーマ切替）
│  ├─ js/
│  │  ├─ data.js                   # i18n, 業績, 研究テーマ, ニュース, インフォグラフィック, 最初の画面の文
│  │  ├─ tweaks-panel.jsx          # 右下「Tweaks」パネルの共通シェル
│  │  ├─ loom.js                   # 最初の画面の絵（WebGL 2。JSX ではない素の JS）
│  │  ├─ hero-loom.jsx             # 最初の画面と、そのすぐ下の 5 枚の布（既定）
│  │  ├─ hero-field.jsx            # 前の図「Personal Field」（Canvas 2D。Tweaks で選んだときだけ出る）
│  │  ├─ hero.jsx                  # Three.js の 3 種類（粒子/幾何/流体。Tweaks で選んだときだけ three.js を読む）
│  │  ├─ ask-ai.jsx                # 「AI に聞く」— 外部 AI へのリンク集
│  │  ├─ research-map.jsx          # D3 フォースグラフ
│  │  ├─ sections.jsx              # 研究方針 / 研究 / 卒業研究 / 業績 / 主宰 / アクセス / 更新情報 / お問い合わせ
│  │  └─ app.jsx                   # トップレベル：Nav・言語切替・Tweaks・スクロール演出
│  └─ images/
│     ├─ loom/                     # 最初の画面の静止画・型紙・5 枚の布
│     └─ infographics/
│        └─ 01-llm-learning-planner.png   # 卒研インフォグラフィック（NotebookLM 出力）
└─ news/                           # （将来）Markdown ベースのニュース個別ページ用フォルダ
```

> 現バージョンでは News はトップページ内に直接埋め込んでいます。記事数が増えたら `news/` 配下の Markdown を index.json 経由でロードする構成に拡張可能です（下記の運用フローに該当）。

---

## ローカルでの確認

リポジトリ直下で：

```bash
python3 -m http.server 8000
```

ブラウザで `http://localhost:8000/` を開くと、`index.html` が読み込まれます。
本番（`https://brightwaltz.github.io/shibakenlab/`）でも同じファイル一式がそのまま動きます — すべて相対パスで書かれているため。

---

## デプロイ（GitHub Actions による自動公開）

このリポジトリには `.github/workflows/deploy.yml` が含まれており、**`main` ブランチへ push されるたびに GitHub Pages へ自動デプロイ** されます。

1. ローカルで編集 → `git commit` → `git push origin main`
2. https://github.com/brightwaltz/shibakenlab/actions でワークフローの進行を確認
3. デプロイ成功後、`https://brightwaltz.github.io/shibakenlab/` に反映されます（通常 30 秒〜2 分）

初回のみ、リポジトリの **Settings → Pages → Build and deployment → Source** を `GitHub Actions` に設定する必要があります（ワークフロー側で `enablement: true` を指定しているため、自動で有効化されることもあります）。

### デプロイから除外されるもの

ワークフローの「Stage site」ステップで、本番に出さないディレクトリ／ファイルを除外しています。**ローカルには残るがサイトには出ない**ものは以下：

- `research_infographic/` — NotebookLM 出力の原寸 PNG（合計 60MB 強）。実際に表示するのは `assets/images/infographics/` 配下に置いた最適化版。
- `screenshots/` — 開発時の動作確認画像。
- `uploads/` — 一時アップロード置き場。
- `README.md` / `.github/` / `.claude/` / `scripts/` — 運用ドキュメントと開発ツール設定、ビルドスクリプト。

加えて、ワークフローは次の 3 つを自動で行ってからアップロードします。

- `scripts/build-llms.mjs` を実行して `llms.txt` を生成（コミットし忘れても本番の内容がずれない）
- `sitemap.xml` の `<lastmod>` をデプロイ時の日付に書き換え
- `scripts/build-site.mjs` で、公開する写しを軽くする（次の節）

### 公開時の軽量化

ブラウザの Babel（圧縮後 640KB）で JSX を変換する今の作りは、手元では手軽ですが、スマートフォンの回線では見出しが出るまで 9 秒ほどかかっていました。`scripts/build-site.mjs` は、公開する写し（`_site`）に対してだけ次の 5 つを行い、これを 1〜2 秒にします。リポジトリのファイルは変えません。

1. `index.html` が指す CDN のファイルを取り、`integrity` と照合して写しに同梱する（研究マップだけが使う D3 は、図が近づくか、ページを読み終えるまで読まない）
2. ブラウザで使うのと同じ Babel・同じ設定で、JSX を先に変換しておく（Babel は配らない）
3. ページの HTML を、日本語と英語の両方で書き込んでおく（JS が届く前から、選んだ言語で文字が読め、届くと同じ中身で動き出す）
4. 自分の JS と CSS の URL に、中身から決まる印（`?v=…`）を付ける。GitHub Pages のファイルは 10 分間ブラウザに残るので、印が無いと、更新した直後に古い `data.js` と新しいページが組み合わさって真っ白になることがある
5. 大きい 2 本の JS（react-dom と `data.js`）を、書体より先に取りに行かせる（`fetchpriority`）。日本語の書体は約 950KB あり、付けないと、遅い回線では文字が見えてから 5 秒ほど、押しても反応しない

照合・変換・書き込みのどれかに失敗すると公開は止まり、前の版が残ります。CDN のファイルの版を上げるときは `index.html` の URL と `integrity` を一緒に変えてください。手元で公開用の写しを見るには：

```bash
mkdir -p /tmp/_site && rsync -a --exclude=.git --exclude=research_infographic ./ /tmp/_site/
node scripts/build-site.mjs /tmp/_site && python3 -m http.server 8001 -d /tmp/_site
```

---

## 最初の画面 (織りかけの朝)

トップの第一画面は、布が織り上がっていく絵です。織られるのは、研究の技術を使う 5 つの場面（VR と住まい、グラフ文書と学び合い、画像認識とサンゴ、症例データと鍼灸、パーソナル AI と学習計画）です。約 37 秒で一回りします。
画面の字は「暮らしに溶け込むAI」の 1 行だけ。見出し「あなたを理解し、…」は、すぐ下の「研究方針」の頭にあります。

- 絵を押すと、次の場面へ進みます。指やカーソルでなぞると、布が波打ちます。右下の印で止められます。
- その下の **5 枚の布** は、それぞれの研究のカードへの入口です。札は「技術」と「現場」の 2 段です。
- `assets/js/loom.js` が canvas に描き、`assets/js/hero-loom.jsx` が画面に置きます。
- canvas の下に同じ絵の静止画（`cloth-pc.webp`・`cloth-sp.webp`）を敷いてあります。WebGL 2 の無い端末、通信量を抑える設定、描画が切れたときは、これが見えます。動きを減らす設定では、1 コマ目で止まります。
- 遅い機種では、描く細かさが自動で下がります。

### 直すとき

- 文言：`assets/js/data.js` の `window.LAB_I18N.{ja,en}.hero`（`word` が画面の 1 行、`alt` は読み上げ用）、`window.LAB_HEADLINE`（見出し。句の境目でだけ改行します）、`window.LAB_LOOM_FIVE`（5 枚の札。`tech` が技術、`place` が現場。`id` は研究のカードと同じ）。
- 色と置き方：`assets/js/loom.js` の `SCN`（`dye` が経糸の染め、`pal` が緯糸の色）。人の動きは `xr.png` などの連続コマ、寝台や魚などの小物は `props.png`、手すり・グラフ文書の札・障子などはシェーダが描きます。変えたら、静止画・5 枚の布（`scene-<id>.webp`）・SNS 用の画像も撮り直してください。
- 絵のファイル（`assets/images/loom/`）を差し替えるときは、名前も変えてください。絵には版の印が付かないので、同じ名前だと、しばらく古い絵が出ることがあります。

見出しを変えるときは、`index.html` の説明文も直します。

### SNS 用の画像

`assets/images/og-image.jpg`（日本語）と `og-image-en.jpg`（英語）は、`scripts/og-image.html`（英語は `?lang=en`）を、手元のサーバーで 1200×630 で開いて撮ったものです。

### 前の図に戻すとき

前のヒーロー（触れる図解「Personal Field」、`assets/js/hero-field.jsx`）と、Three.js の 3 種類（`assets/js/hero.jsx`）は、削除していません。
`assets/js/app.jsx` の `TWEAK_DEFAULTS.heroMode` を `"loom"` から `"field"` に変えると戻ります。見くらべるだけなら、URL の末尾に `?tweaks` を付けて（例：`https://brightwaltz.github.io/shibakenlab/?tweaks`）右下の **Tweaks** から選べます。このボタンは訪問者には見えません。
図の文言は `window.LAB_FIELD` と `window.LAB_I18N.{ja,en}.hero.field` にあります。

### 変更するときの注意

- **必ずブラウザで実際にマウントさせて確認してください。** ブラウザ側の Babel は `const` を `var` に落とすため、宣言順の誤りが TDZ エラーにならず `undefined` として走り、React 18 はルートごと巻き戻して**ページ全体が真っ白**になります。構文チェックだけでは捕まりません。
- **分割代入の残り（`{ a, ...rest }`）を、ほかのファイルで新しく使わないでください。** Babel が作る補助の変数（`_excluded`）が大域に置かれ、`sections.jsx` の同じ名前の物と上書きし合って、ボタンの中の文字が消えます。

---

## 見た目を直すとき

`.claude/skills/site-design-ja/SKILL.md` に、触らないもの（見出しの言葉・配色：最初の画面だけ紺、本文は明るい地）、文字の大きさの下限（12px）、書体、スマホのメニューなどの決まりと、直すときの手順（診断の一覧 → 見本 → 了承 → 直す）が書いてあります。Claude Code でこのリポジトリを開いて「見た目を直して」と頼むと、このスキルが使われます。

---

## コンテンツの更新方法

### 1) ニュース記事を追加する

`assets/js/data.js` の `window.LAB_NEWS` 配列の **先頭に** エントリを追加します。

```js
window.LAB_NEWS = [
  {
    slug: "2026-06-15-new-collab",          // 日付-スラッグ
    date: "2026-06-15",
    tags: ["collab", "research"],
    titleJa: "新しい共同研究を開始しました",
    titleEn: "Starting a new joint study with …",
    bodyJa: "本文（日本語）…",
    bodyEn: "Body (English)…",
  },
  // … 既存のエントリはそのまま下に残す
];
```

将来、Markdown ファイルを `news/` フォルダに置く方式に切り替える場合は、
`news/2026-06-15-new-collab.md` を front-matter 付きで作成 → CI で `news/index.json` を生成 → 同じ JS から fetch する流れになります。

### 2) Publications（業績）について

全件は **researchmap が一次ソース** です。サイトには、`window.LAB_PUBLICATIONS` のうち `pick` を付けた代表の成果だけを、研究課題（`window.LAB_PROJECTS`）と一緒に出します。件数は `window.LAB_RECORD_COUNTS`、その年月は i18n の `pubs.asOf` で直します。その間に researchmap への大きな CTA カードを表示しています（`assets/js/sections.jsx` の `Publications()` で実装）。新しい論文は、まず researchmap に足します。代表の成果に出したいときだけ、`LAB_PUBLICATIONS` に足して `pick`（日英の種別と 1 文）を付けます。入れ替えるときは、外すほうの `pick` を消します。著者に学生がいるものは `authors` を書きません。

> 参考: サイト内に旧版の「種別フィルタ＋検索＋年フィルタ付き業績リスト」を復活させたい場合は、`window.LAB_PUBLICATIONS` のデータが残っているので、`Publications()` を従来版に差し戻すだけで動きます。

### 3) インフォグラフィックを追加する（年度ごとにグループ表示）

1. `assets/images/infographics/` に PNG / JPG を追加（**WebP 推奨**）。
2. `window.LAB_INFOGRAPHICS` の末尾にエントリを追加。**`year` フィールド** で 年度（FY）が決まり、表示時は同じ年度の作品が 1 つのグループにまとまります（年度は降順）。
   ```js
   {
     src: "assets/images/infographics/02-xxx.png",
     titleJa: "（日本語タイトル）",
     titleEn: "(English title)",
     sumJa: "（日本語の一言要約）",
     sumEn: "(One-line summary in English)",
     year: 2024,            // ← 年度。2024 と書けば「2024年度」グループに表示
   },
   ```
3. 1500px 程度の長辺サイズに圧縮しておくと体験が滑らかです。

### 4) 研究の技術・現場・プロジェクトの更新

- 4 つの技術：`window.LAB_THEMES`。最後の 1 つは、データの流れの図が付いた幅広のカードになります。
- 現場の見出し：`window.LAB_PLACES`。プロジェクトの一覧は、この順に分かれて並びます。
- プロジェクト：`window.LAB_PROJECTS_LIST`。`place` に現場の `id`、`tech` に使う技術の `id` を書きます（無ければ `[]`）。

研究マップの、技術とプロジェクトを結ぶ線は `tech` から自動で引かれます。技術やプロジェクトを足したり消したりしたときは、`window.LAB_GRAPH` の点（`nodes`）も合わせてください。

### 5) 連絡先・プロフィール

`window.LAB_BIO` を編集。所属・経歴・委員と受賞（`record`）・外部リンクなどはここに集約しています。

Contact の節のボタン（問い合わせ窓口 https://brightwaltz.github.io/contact/ と researchmap）は `assets/js/sections.jsx` の `Contact` に書いています。問い合わせは窓口サイトの Google フォームで受け、メールアドレスはこのサイトに載せません。

### 6) 言語切替の文言

`window.LAB_I18N` の `ja` / `en` キーを編集します。

---

## 「AI に聞く」と llms.txt

訪問者が普段使っている AI（ChatGPT / Claude / Gemini / Perplexity）に、この研究室の
公開情報を読ませて質問してもらう仕組みです。**サーバも API キーも使いません。**
GitHub Pages のような静的ホスティングでそのまま動き、費用もかかりません。

やっていることは 2 つだけです。

1. サイトが **`/llms.txt`**（研究室の要約を機械可読にした 1 ファイル）を公開する
2. 「AI に聞く」のボタンは、プロンプトを URL に埋めた **ただのリンク**

```
ChatGPT     https://chatgpt.com/?q={prompt}&hints=search
Claude      https://claude.ai/new?q={prompt}
Gemini      https://www.google.com/search?udm=50&q={prompt}   ← Google AI モード
Perplexity  https://www.perplexity.ai/search?q={prompt}
```

プロンプトは「まず `llms.txt` を読んでから答えてください」で始まります。AI 側が
自分で取りに行けるので、こちらは本文を送りつける必要がありません。

### llms.txt は自動生成

`llms.txt` は **手で編集しないでください。** `assets/js/data.js` から生成しています。

```bash
node scripts/build-llms.mjs      # llms.txt を書き出す
```

内容（研究方針・研究テーマ・プロジェクトの一覧・卒研インフォグラフィック・更新情報・アクセス・
外部リンク）はすべて `data.js` が出どころなので、サイト本体を更新すれば要約も追随します。
デプロイ時にも同じスクリプトが走るため、生成物のコミットを忘れても本番はずれません。

### 文言・送り先の編集

- `window.LAB_I18N.{ja,en}.sections.askai` — ボタン名、3 つの入口（`intents`）、注意書き
- `window.LAB_ASKAI.sources` — プロンプトに添える外部ソース（researchmap / 大学公式教員ページ /
  GitHub / Portfolio）
- `window.LAB_ASKAI.providers` — 送り先。`tpl` の `{q}` が URL エンコード済みプロンプトに置換されます

### 設計上の注意

- 訪問者の入力はどこにも保存しません。開いた先の AI サービスに渡るだけです。
- URL 長は日本語 1 文字あたり約 9 バイトに膨らみます。現状は約 2,500 文字で、
  4 サービスとも問題なく開きます（Google は 1 万文字超まで受け付けることを実測で確認）。
  `intents` の文面を大幅に長くするときは、この点だけ気にしてください。
- ボタンは右下に浮かびます（`?tweaks` で Tweaks トリガを出しているときは、その真上に積みます）。絵に重ならないように、最初の画面を過ぎてから現れます。

---

## デザイントークン（色・余白）

CSS Custom Properties で全てコントロールしています（`assets/css/style.css` 冒頭）：

| 変数 | 役割 | 既定値 |
| --- | --- | --- |
| `--c-primary` | 玉川ネイビー | `#0B2C5C` |
| `--c-deep` | 深い紺 | `#061838` |
| `--c-ui` / `--c-on-ui` | ボタン・押された状態・フォーカスの色と、その上の文字 | `#0B2C5C / #FFFFFF` |
| `--c-a1` / `--c-a2` / `--c-a3` | 種類を分ける色（研究マップの凡例など） | `#2E6E8E / #0B2C5C / #6A5AA5` |
| `--c-bg / --c-bg-2` | 本文の地（明るい） | `#F3F5F8` |
| `--c-surface` | カード・パネル | `#FFFFFF` |
| `--c-ink` | 文字 | `#15213A` |

最初の画面（`#home`）と、その上に重なっている間のナビだけは、同じ変数を紺の組（地 `#0B2C5C`、文字 `#F2F5FA`）に置き換えています。グラデーションと光彩は使いません。織りの絵の色は `loom.js` が持ちます。

ユーザーは右下の **Tweaks** パネルから 4 つのパレット（Tamagawa Night / Linear Cool / Vercel Mono / Ember Glow）を切り替え、Hero モード（`loom` / `field` / 粒子 / 幾何 / 流体）も即時に試せます。気に入った組み合わせは Tweaks の値が `assets/js/app.jsx` の `TWEAK_DEFAULTS` ブロックに自動保存されます。

記録の種類の色は `#home` の `--c-cat-0`〜`--c-cat-4` から取っています。Tweaks のパレット（開発用）は `--c-a1`〜`--c-a3` などを書き換えますが、地の色は `style.css` が持ちます。

---

## Claude へのお願いプロンプト集

このサイトに対して、Claude に依頼する際のサンプル文です。日本語でそのままコピペできます。

### A. ニュース記事を1本追加してほしいとき

> `assets/js/data.js` の `window.LAB_NEWS` の先頭に次の内容で記事を追加してください。slug は `YYYY-MM-DD-{半角英数字のスラッグ}` 形式でお願いします。
> ```
> 日付: 2026-06-15
> タグ: research, collab
> タイトル(日): 新しい共同研究プロジェクト「○○○」を開始しました
> タイトル(英): Launching a new collaboration project "○○○"
> 本文(日): （ここに 2〜3 文。共同研究先と狙い、開始時期）
> 本文(英): （同じ内容を英訳）
> ```

### B. 業績を 1 件追加してほしいとき

> 次の論文を `window.LAB_PUBLICATIONS` の先頭に追加してください。researchmap の URL も link に入れてください。tags は `pai/graphdoc/learn/sense/service` から関連するものを 1〜2 個。
> ```
> 年: 2026
> 種別: paper （論文）/ proc （国際会議）/ misc / award のいずれか
> 査読: あり/なし
> 筆頭: はい/いいえ
> タイトル: …
> 著者: …（researchmap の表記をそのままコピー。学生がいるときは書かない）
> 代表の成果に出す: はい（`pick` の 1 文も書く）/いいえ
> 掲載: 雑誌名 巻(号) ページ
> researchmap URL: https://researchmap.jp/brightwaltz/published_papers/…
> ```

### C. 卒業研究インフォグラフィックを 1 枚追加したいとき

> 添付の画像を `assets/images/infographics/` にコミットし、`window.LAB_INFOGRAPHICS` の末尾にエントリを追加してください。タイトルと一言要約は次のとおりです：
> ```
> 日: …
> 英: …
> 要約(日): …
> 要約(英): …
> 年: 2025
> ```

### D. 研究テーマを 1 つ追加したいとき

> `window.LAB_THEMES` に次のテーマを追加してください。アイコンは `brain-circuit / graph / compass / waveform / compass-rose` から選択。研究マップ（`window.LAB_GRAPH`）にも対応するノードと、既存テーマとの関連リンクを追加してください。カードはいま「3 枚＋幅広の 1 枚」に並べているので、`style.css` の `.theme` の幅も見直してください。
> ```
> id: …
> 短い名前（日・英）: …
> 日題: …
> 日サブ: …
> 日本文: …
> 英題: …
> 英サブ: …
> 英本文: …
> キーワード: ["…", "…"]
> ```

### E. 配色 / アクセントカラーを変更したい / 試したい

> `Tweaks` パネルの「Palette」を `Linear Cool` に切り替えた状態の見栄えをスクリーンショットで確認したいです。気に入ったら、`assets/js/app.jsx` の `TWEAK_DEFAULTS.palette` を `linear-cool` に固定してください。Hero モードもあわせて比較したいので、`doc`（既定）・`field`・`geometry` の見比べ用の静止画を 3 枚お願いします。

### G. 「AI に聞く」の入口や文言を直したいとき

> `assets/js/data.js` の `window.LAB_I18N.ja.sections.askai`（英語は `en` 側）を編集してください。
> `llms.txt` は自動生成なので直接触らず、必要なら `scripts/build-llms.mjs` を直してから
> `node scripts/build-llms.mjs` を実行してください。
> ```
> 直したい入口: 例）「配属を考えている学生として」→ …
> 送り先の追加/削除: 例）Copilot を足す（URL テンプレートも）
> ```

### F. 最初の画面の文言を直したいとき

> `assets/js/data.js` の `LAB_I18N.{ja,en}.hero.word`（1 行の字）、`LAB_HEADLINE`（見出し）、`LAB_LOOM_FIVE`（5 枚の札。技術と現場の 2 段）を編集してください。英語（`en` 側）も同じ意味になるよう揃えてください。変更後は、ローカルサーバを立ててブラウザで実際に描画されること（`#root` にマウントされ、コンソールエラーが無いこと）まで確認してからコミットしてください。
> ```
> 直したい字: 例）「暮らしに溶け込むAI」→ …
> 直したい名前: 例）5 枚の「学び合い」→ …
> ```

---

## 確認が必要な項目（TODO）

サイト内に `<!-- TODO -->` コメントで残してあります：

- 学生メンバーの掲載枠（現状は主宰のみ。新年度に随時更新予定）。
- ニュース個別ページのレンダラ（記事数が増えてから検討）。

---

## ライセンス / クレジット

- コンテンツ著作権: 柴田研究室 / 玉川大学
- フレームワーク: React 18, Three.js, D3.js（手元では CDN ロード、公開時は同梱）。最初の画面は WebGL 2 で、ライブラリを使わずに描いています。
- 最初の画面の人の形: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox)（MIT License、`assets/images/loom/LICENSE-rocketbox.md`）から起こしました。
- フォント: Geist, Noto Sans JP（Google Fonts）

不明点や追加要望は、リポジトリの Issue または主宰までご連絡ください。

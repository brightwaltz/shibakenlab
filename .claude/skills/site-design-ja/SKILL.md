---
name: site-design-ja
description: このリポジトリ（柴田研究室のサイト）の見た目を直す・監査するときに使う。elayadesign の redesign-existing-projects と landing-page-design を、日本語の研究室サイト向けに読み替えた版。研究室サイトの見た目の決まり（触らないもの、文字の大きさの下限、書体、スマホのメニュー）と、直すときの手順を定める。
---

# サイトのデザイン（研究室サイト版）

元にしたのは次の 2 つです（どちらも MIT ライセンス）。本文は `references/` にそのまま置いてあります。

- `references/redesign-audit.md`：[elayadesign/redesign-skill](https://github.com/elayadesign/redesign-skill) の `redesign-existing-projects`。既存サイトの監査項目と、直す順番
- `references/visual-system.md`：[elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) の `landing-page-design` の Part B（見た目の規則）

## 手順（必ずこの順で）

1. `references/redesign-audit.md` の項目で点検し、**直す前に診断の一覧を先生に見せる**。先生が不要な項目を外す。
2. 直す範囲が決まったら、**最初の画面だけの見本**（1440×900 と 390×844）を見せて了承を得る。
3. 元の構成と文言を残したまま、的を絞って直す。作り直さない。モチーフや演出を新しく足さない。
4. ブラウザで実際に表示させて確かめる（README の「変更するときの注意」）。`#root` に描画され、コンソールにエラーがないこと。

## 触らないもの

元のスキルの規則と食い違っても、次は変えない。研究室サイトの個性そのものだからです。

- 見出しの言葉「あなたを理解し、暮らしに溶け込むAIを、研究する。」と、最初の画面「織りかけの朝」（`assets/js/loom.js` と `hero-loom.jsx`。2026-12-26 に先生が 5 案から選び、12-30 に 5 場面を研究の技術が見える絵に替えた）。**最初の画面は絵が主役で、字は 1 行だけ。字を足さない**
- 配色（2026-11 の案A）：最初の画面（`#home`）だけ玉川ネイビー `#0B2C5C` の地。それ以外は明るい地 `#F3F5F8` に紺の文字 `#15213A`。UI のアクセントは紺（`--c-ui`）1 色だけ。多くの色を使うのは、最初の画面の織りの絵と、すぐ下の 5 枚の布だけ。グラデーションと光彩は使わない
- 文言の置き場（`assets/js/data.js`）と、`llms.txt` を自動で作る仕組み
- 「AI に聞く」

## このサイトの値

- **書体**：欧文は Geist、和文は Noto Sans JP（2026-10 に Inter から替えた）。`font-family: "Geist", "Noto Sans JP", …` の順に書く
- **文字の大きさの下限は 12px**。`--type-micro` は 12px。これより小さい文字を作らない
- **動きの曲線**：`--ease-out`（`cubic-bezier(.2, .7, .2, 1)`）と `--ease-in-out` にそろっている。新しい曲線を足さない
- **メニュー**：最初の画面の上では、どの幅でも研究室名と右上の印だけ。押すと右から板が開く（スマホは全画面）。最初の画面を過ぎると、PC では項目が横に並ぶ。横スクロールの帯にしない
- **Tweaks**：URL に `?tweaks` を付けたときだけ右下に出る。訪問者には見せない
- **最初の画面の組み**は、CSS だけで決める（JS で幅を見ると、公開版に書き込んだ HTML と食い違って跳ねる）。canvas の中の構図は loom.js が canvas の縦横比で決める
- **ナビ**：幅 1080px 以下では研究室の名前を隠して印だけにする（項目が折れるのを防ぐ）

## 研究室サイトでしないこと（2026-10 のポートフォリオで却下された点）

- 名前の語呂（brightwaltz）や音楽のモチーフを、見せ方の発想に使わない
- 研究との関係が説明できない飾りを足さない
- Awwwards 型の採点を、先生の判断の代わりにしない

## クレジット

`references/` の 2 ファイルは Elaya（elayadesign）の作品で、MIT ライセンスです。ライセンスの全文は `references/LICENSE-*` にあります。taste-skill（Leon Lin、MIT）から翻案した部分も含みます。

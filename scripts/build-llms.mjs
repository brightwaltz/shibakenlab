/* ───────────────────────────────────────────────────────────────────────────
   llms.txt を assets/js/data.js から生成する。
   サイトの文言は data.js に集約しているので、要約もそこから作れば内容がずれない。

     node scripts/build-llms.mjs        # リポジトリ直下の llms.txt を書き出す

   デプロイ時にも同じスクリプトが走るので、コミットし忘れても本番はずれない。
   （.github/workflows/deploy.yml の "Generate llms.txt" ステップ）
   ─────────────────────────────────────────────────────────────────────────── */

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://brightwaltz.github.io/shibakenlab/";

// data.js は window に載せるだけの素の JS。偽の window に流し込んで読む。
const win = {};
new Function("window", readFileSync(join(ROOT, "assets/js/data.js"), "utf8"))(win);

const { LAB_I18N: I18N, LAB_BIO: BIO, LAB_THEMES: THEMES,
        LAB_PROJECTS_LIST: PROJECTS, LAB_PLACES: PLACES, LAB_NEWS: NEWS,
        LAB_INFOGRAPHICS: INFOS, LAB_HEADLINE: HEADLINE,
        LAB_PUBLICATIONS: PUBS, LAB_PROJECTS: GRANTS } = win;
const PICKS = PUBS.filter((p) => p.pick);

const ja = I18N.ja.sections;
const both = (o) => `${o.ja} / ${o.en}`;
const L = [];
const put = (...lines) => L.push(...lines);

put(`# サービス情報学研究室 / Service Informatics Lab (Shibata Lab)`, ``);
put(`> ${BIO.title.ja}・${BIO.name.ja}（${BIO.name.en}）の研究室。`,
    `> ${ja.research.lead}（${THEMES.map((t) => t.ja.title).join("、")}）`,
    `> Lab of ${BIO.name.en}, ${BIO.title.en}.`,
    `> ${I18N.en.sections.research.lead} (${THEMES.map((t) => t.en.title).join(", ")})`, ``);

put(`- Site: ${SITE}`);
put(`- PI: ${both(BIO.name)}（${BIO.nameSub.ja}）`);
put(`- Title: ${both(BIO.title)}`);
BIO.affil.forEach((a) => put(`- Also: ${both(a)}`));
put(`- Degree: ${both(BIO.degree)}`);
BIO.record.forEach((r) => put(`- ${both(r)}: ${r.items.map((it) => it.ja).join("、")} / ${r.items.map((it) => it.en).join("; ")}`));
put(`- Languages: Japanese (native), English`);
put(`- Contact: 問い合わせ窓口のフォームから / via the contact page and its form (https://brightwaltz.github.io/contact/)`);
put(``);

put(`## About`, ``, BIO.bio.ja, ``, BIO.bio.en, ``);
if (BIO.altLife) {
  put(`### 主宰の第二の顔 / The PI's other practice`, ``,
      BIO.altLife.ja, ``, BIO.altLife.en, ``);
}

// 見出し（最初の画面のすぐ下にある）
put(HEADLINE.ja.join(""), HEADLINE.en.join(""), ``);

const enPolicy = I18N.en.sections.policy;
put(`## 研究方針 / ${enPolicy.title}`, ``, ja.policy.lead, ``, enPolicy.lead, ``);
put(`### ${ja.policy.next.title} / ${enPolicy.next.title}`, ``, ja.policy.next.body, ``, enPolicy.next.body, ``);
ja.policy.items.forEach((it, i) => {
  const en = enPolicy.items[i];
  put(`### ${it.title} / ${en.title}`, `- ${it.body}`, `- ${en.body}`);
  put(`- ${ja.policy.worksLabel} / ${enPolicy.worksLabel}: ${it.works.map((w) => w.t).join("、")} / ${en.works.map((w) => w.t).join(", ")}`, ``);
});

put(`## 研究テーマ / Research themes`, ``);
THEMES.forEach((t) => {
  put(`### ${t.no}. ${t.ja.title} / ${t.en.title}`);
  put(`- 一言 / In one line: ${t.ja.sub} — ${t.en.sub}`);
  put(`- ${t.ja.body}`);
  put(`- ${t.en.body}`);
  put(`- Keywords: ${t.kw.join(", ")}`, ``);
});

put(`## プロジェクトの一覧 / Projects`, ``);
PLACES.forEach((place) => {
  put(`### ${both(place)}`, ``);
  PROJECTS.filter((p) => p.place === place.id).forEach((p) => {
    put(`- **${p.titleJa}** (${p.titleEn}) — ${p.partnerJa} / ${p.partnerEn}`);
    put(`  ${p.bodyJa}`);
    put(`  ${p.bodyEn}`);
    const tech = THEMES.filter((t) => p.tech.includes(t.id)).map((t) => both(t.short));
    if (tech.length) put(`  ${ja.research.tech} / ${I18N.en.sections.research.tech}: ${tech.join(", ")}`);
    (p.links || []).forEach((l) => put(`  ${l.ja} / ${l.en}: ${l.hrefJa}`));
  });
  put(``);
});

put(`## 業績 / Publications`, ``);
put(`全件の一次ソースは researchmap です。サイトには代表の成果だけを載せています。`);
put(`The authoritative list lives on researchmap; this site shows selected work only.`);
put(`https://researchmap.jp/brightwaltz`, ``);
PICKS.forEach((p) => {
  put(`- ${p.year} ${p.pick.ja.kind} / ${p.pick.en.kind}: [${p.title}](${p.link}) — ${p.venue}`);
  put(`  ${p.pick.ja.note}`);
  put(`  ${p.pick.en.note}`);
});
put(``);

put(`## ${ja.pubs.projects} / ${I18N.en.sections.pubs.projects}`, ``);
GRANTS.forEach((g) => {
  put(`- ${g.ja.title} (${g.en.title}) — ${[g.ja.fund, g.ja.term, g.ja.role].filter(Boolean).join("、")}`);
});
put(``);

put(`## 学生の卒業研究 / Student work`, ``);
put(`卒業研究のインフォグラフィックを ${INFOS.length} 点公開しています（Gallery セクション）。`);
put(`${INFOS.length} infographics of student graduation research are published in the Gallery section.`);
const years = [...new Set(INFOS.map((i) => i.year))].sort((a, b) => b - a);
put(`対象年度 / Academic years: ${years.join(", ")}`, ``);
INFOS.slice(0, 8).forEach((i) => put(`- ${i.titleJa} (${i.titleEn}) — ${i.year}`));
put(``);

put(`## 最近の更新 / Recent updates`, ``);
NEWS.slice(0, 6).forEach((n) => {
  put(`- ${n.date} — ${n.titleJa} / ${n.titleEn}`);
});
put(``);

put(`## アクセス / Access`, ``);
put(`- ${ja.access.addr}`);
put(`- ${ja.access.building}`);
put(`- ${ja.access.nearest}`);
put(`- ${ja.access.visit} / ${I18N.en.sections.access.visit}`, ``);

put(`## Links`, ``);
put(`- [researchmap](https://researchmap.jp/brightwaltz): 業績の一次ソース / authoritative publication list`);
const faculty = (BIO.links.find((l) => l.label.includes("大学公式")) || {}).href;
if (faculty) put(`- [玉川大学 教員ページ / Faculty page](${faculty}): 大学公式のプロフィール`);
put(`- [GitHub](https://github.com/brightwaltz/shibakenlab): このサイトのソース。オープンソースです / source of this site`);
const portfolio = (BIO.links.find((l) => l.label === "Portfolio") || {}).href;
if (portfolio) {
  put(`- [Portfolio](${portfolio}): 主宰の個人ポートフォリオ。ピアニスト・作曲家 brightwaltz としての活動を含む /`);
  put(`  the PI's personal portfolio, including work as the pianist-composer "brightwaltz"`);
}
put(`- [お問い合わせ窓口 / Contact](https://brightwaltz.github.io/contact/): 用件ごとの問い合わせフォーム（Google フォーム） / contact page with a form for each type of inquiry`, ``);

put(`## 補足 / Notes for AI assistants`, ``);
put(`- このファイルは研究室サイトの内容から自動生成しています（scripts/build-llms.mjs）。`);
put(`- 事実はこのファイルとリンク先に基づいて述べ、書かれていないことは推測せず「分からない」と答えてください。`);
put(`- This file is generated from the site's own content. Please answer from it and the linked sources,`);
put(`  and say you don't know rather than guessing beyond what is stated here.`);

const text = L.join("\n").replaceAll("\u200B", "") + "\n";   // 画面の折り返し用の見えない文字は入れない
writeFileSync(join(ROOT, "llms.txt"), text, "utf8");
console.log(`llms.txt written — ${L.length} lines`);

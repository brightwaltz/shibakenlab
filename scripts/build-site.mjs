/* ───────────────────────────────────────────────────────────────────────────
   公開する写し（_site）を軽くする。デプロイのときだけ走り、リポジトリのファイルは変えない。
   手元では従来どおり、ビルドなしで index.html を開けばよい（ブラウザの Babel が JSX を読む）。

     node scripts/build-site.mjs _site

   1. index.html が指す CDN のファイルを取り、integrity と照合して assets/vendor/ に置く
   2. JSX を、ブラウザで使うのと同じ Babel・同じ設定で変換しておく（Babel は配らない）
   3. ページを HTML に書き込んでおく（JS の読み込みを待たずに文字と図が見える。
      JS が届くと app.jsx がそのまま引き継ぎ、触れるようになる）。日本語は #root に、
      英語は <template> に置き、英語を選んでいる人には、見せる前に入れ替える

   照合や変換に失敗したら 0 以外で終わる。公開は止まり、前の版が残る。
   ─────────────────────────────────────────────────────────────────────────── */

import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, basename } from "node:path";
import vm from "node:vm";

const SITE = process.argv[2];
if (!SITE) { console.error("使い方: node scripts/build-site.mjs <公開する写しのフォルダ>"); process.exit(2); }

const read = (p) => readFileSync(join(SITE, p), "utf8");
const write = (p, s) => writeFileSync(join(SITE, p), s, "utf8");

async function fetchVerified(url, integrity) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} を取れない（${res.status}）`);
  const body = Buffer.from(await res.arrayBuffer());
  const got = "sha384-" + createHash("sha384").update(body).digest("base64");
  if (got !== integrity) throw new Error(`${url} の中身が integrity と合わない（${got}）`);
  return body.toString("utf8");
}

let html = read("index.html");

// ── 1. CDN のファイル ──────────────────────────────────────────────────────
mkdirSync(join(SITE, "assets/vendor"), { recursive: true });
const vendor = {};
for (const [tag, url, integrity] of html.matchAll(/<script src="(https:\/\/[^"]+)"\s+integrity="([^"]+)"[^>]*><\/script>/g)) {
  const name = basename(url);
  vendor[name] = await fetchVerified(url, integrity);
  if (name === "babel.min.js") { html = html.replace(tag, ""); continue; }
  write(`assets/vendor/${name}`, vendor[name]);
  html = html.replace(tag, `<script src="./assets/vendor/${name}" defer></script>`);
}

// ── 2. JSX ─────────────────────────────────────────────────────────────────
const box = { console, TextEncoder, URLSearchParams, setTimeout, clearTimeout };
box.window = box.self = box;
vm.createContext(box);
const run = (code, filename) => vm.runInContext(code, box, { filename });

run(vendor["babel.min.js"], "babel.min.js");
const compiled = [];
for (const [tag, src] of html.matchAll(/<script type="text\/babel" src="\.\/([^"]+)\.jsx"><\/script>/g)) {
  const { code } = box.Babel.transform(read(`${src}.jsx`), {
    filename: `${src}.jsx`, presets: ["react", "env"], comments: false, minified: true,
  });
  write(`${src}.js`, code);
  rmSync(join(SITE, `${src}.jsx`));
  compiled.push([src, code]);
  html = html.replace(tag, `<script src="./${src}.js" defer></script>`);
}
html = html.replace('<script src="./assets/js/data.js"></script>', '<script src="./assets/js/data.js" defer></script>');

// ── 3. ページの HTML ───────────────────────────────────────────────────────
// ブラウザの代わりになる最小の入れ物で app.jsx を読み、描くはずだったものを文字列にする。
const SERVER = ["https://unpkg.com/react-dom@18.3.1/umd/react-dom-server-legacy.browser.production.min.js",
                "sha384-Pzfm9BbDLjweUoIr6U4qiGaj/ttrk1ACmrcFAHZYH61Sd4/uTvzyhYmc9aRPLIov"];
let app = null;
Object.assign(box, {
  location: { search: "" },
  localStorage: { getItem: () => null },
  matchMedia: () => ({ matches: false }),
  document: { getElementById: () => ({}) },
});
run(vendor["react.production.min.js"], "react.js");
run(await fetchVerified(...SERVER), "react-dom-server.js");
box.ReactDOM = { createRoot: () => ({ render: (el) => { app = el; } }) };
run(read("assets/js/data.js"), "data.js");
for (const [src, code] of compiled) run(code, `${src}.js`);
const page = (search) => { box.location.search = search; return box.ReactDOMServer.renderToString(app); };
const ja = page(""), en = page("?lang=en");
if (!/<h1[ >]/.test(ja) || !/<h1[ >]/.test(en) || ja === en) throw new Error("書き込むページに h1 が無いか、英語になっていない");

// 言語の決め方は app.jsx の startLang と同じ（前に選んだもの、無ければ ?lang=en）
const PICK = `<script>(function(h){var l=null;try{l=localStorage.getItem("lab-lang")}catch(e){}
if((l||new URLSearchParams(location.search).get("lang"))==="en"){h.lang="en";h.classList.add("to-en")}})(document.documentElement)</script>
<style>.to-en #root{visibility:hidden}</style>`;
const SWAP = `<script>(function(h,t){if(h.classList.contains("to-en")){document.getElementById("root").replaceChildren(t.content);
document.body.dataset.lang="en";h.classList.remove("to-en")}t.remove()})(document.documentElement,document.getElementById("root-en"))</script>`;
html = html.replace("</head>", () => `${PICK}\n</head>`)
  .replace('<div id="root"></div>', () => `<div id="root">${ja}</div>\n<template id="root-en">${en}</template>\n${SWAP}`);

if (/text\/babel|babel\.min\.js/.test(html)) throw new Error("変換されずに残った JSX がある");
write("index.html", html);
console.log(`公開する写しを軽くした：JSX ${compiled.length} 本を変換、ページの HTML ${Math.round(ja.length / 1024)}KB（英語 ${Math.round(en.length / 1024)}KB）を書き込み`);

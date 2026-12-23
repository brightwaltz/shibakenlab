/* ───────────────────────────────────────────────────────────────────────────
   公開する写し（_site）を軽くする。デプロイのときだけ走り、リポジトリのファイルは変えない。
   手元では従来どおり、ビルドなしで index.html を開けばよい（ブラウザの Babel が JSX を読む）。

     node scripts/build-site.mjs _site

   1. index.html が指す CDN のファイルを取り、integrity と照合して assets/vendor/ に置く
   2. JSX を、ブラウザで使うのと同じ Babel・同じ設定で変換しておく（Babel は配らない）
   3. ページを HTML に書き込んでおく（JS の読み込みを待たずに文字と図が見える。
      JS が届くと app.jsx が同じ中身で描き直し、触れるようになる）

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
  document: { getElementById: () => null },
});
run(vendor["react.production.min.js"], "react.js");
run(await fetchVerified(...SERVER), "react-dom-server.js");
box.ReactDOM = { createRoot: () => ({ render: (el) => { app = el; } }) };
run(read("assets/js/data.js"), "data.js");
for (const [src, code] of compiled) run(code, `${src}.js`);
// 卒業研究の図は 1 枚が数 MB あるので、書き込む HTML では読ませない（JS が描き直すときに、近づいた分だけ読む）
const page = box.ReactDOMServer.renderToStaticMarkup(app).replace(/ src="(assets\/images\/infographics\/)/g, ' data-src="$1');
if (!/<h1[ >]/.test(page)) throw new Error("書き込むページに h1 が無い");
html = html.replace('<div id="root"></div>', () => `<div id="root">${page}</div>`);

if (/text\/babel|babel\.min\.js/.test(html)) throw new Error("変換されずに残った JSX がある");
write("index.html", html);
console.log(`公開する写しを軽くした：JSX ${compiled.length} 本を変換、ページの HTML ${Math.round(page.length / 1024)}KB を書き込み`);

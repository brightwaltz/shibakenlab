/* ───────────────────────────────────────────────────────────────────────────
   App composition — Nav, Hero, Section orchestration, Lang toggle, Tweaks,
   smooth scroll for in-page links, reveal-on-scroll, cursor follower.
   ─────────────────────────────────────────────────────────────────────────── */

const I18N = window.LAB_I18N;
const palettes = window.LAB_PALETTES;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "tama-night",
  "heroMode": "loom",
  "cursor": false,
  "grain": false
}/*EDITMODE-END*/;

// 右下の Tweaks ボタンは、URL に ?tweaks を付けたときだけ出す（訪問者には見せない開発用の道具）。
const SHOW_TWEAKS = new URLSearchParams(window.location.search).has("tweaks");

// 公開版は、ページの HTML を、選ばれている言語で #root に書き込んである（scripts/build-site.mjs）。
// そのときは作り直さずに引き継ぐので、入場の動きや読んでいる位置が途切れない。
const rootEl = document.getElementById("root");
const WRITTEN = !!rootEl.firstElementChild && !SHOW_TWEAKS;

// Apply a palette to the document root (CSS custom properties).
function applyPalette(id) {
  const p = palettes.find((x) => x.id === id) || palettes[0];
  const [c1, c2, c3, c4, c5] = p.colors;
  const r = document.documentElement.style;
  r.setProperty("--c-primary", c1);
  r.setProperty("--c-deep",    c2);
  r.setProperty("--c-a1",      c3);
  r.setProperty("--c-a2",      c4);
  r.setProperty("--c-a3",      c5);
  // 地の色（--c-bg / --c-bg-2）は style.css が持つ。ここでは書かない。
  // Repaint the hero scene with fresh colors.
  if (window.__refreshHeroPalette) window.__refreshHeroPalette();
  if (window.__heroFieldRefreshPalette) window.__heroFieldRefreshPalette();
}

// ── Nav ─────────────────────────────────────────────────────────────────────
// Brand mark — a tiny 3×3 mini-grid of dots that telegraphs "PDS → SLM core".
// The center dot pulses; surrounding dots use the muted ink.
function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 20 20" aria-hidden="true">
      {[
        [3, 3, 1.2], [10, 3, 1.4], [17, 3, 1.2],
        [3, 10, 1.4], [10, 10, 2.4], [17, 10, 1.4],
        [3, 17, 1.2], [10, 17, 1.4], [17, 17, 1.2],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r}
                fill={i === 4 ? "var(--c-ui)" : "var(--c-ink-3)"}
                className={i === 4 ? "brand-mark__core" : "brand-mark__dot"}
                style={i === 4 ? null : { animationDelay: `${i * 0.12}s` }}/>
      ))}
    </svg>
  );
}

function Nav({ lang, setLang }) {
  const i = I18N[lang].nav;
  const [atTop, setAtTop] = React.useState(true);     // 最初の画面の上にいる：研究室名とメニューの印だけ
  const [moved, setMoved] = React.useState(false);    // 絵が動き始めた：字が読めるように紺の地を敷く
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => {
      setAtTop(window.scrollY < document.getElementById("home").offsetHeight - 64);
      setMoved(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  // メニューの板：開いている間は背面をスクロールさせない。Esc で閉じる
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const langs = (
    <div className="nav__lang" role="group" aria-label={I18N[lang].aria.langtoggle}>
      <button aria-pressed={lang === "ja"} onClick={() => setLang("ja")}
              title="Switch to Japanese (press L)">JA</button>
      <button aria-pressed={lang === "en"} onClick={() => setLang("en")}
              title="Switch to English (press L)">EN</button>
    </div>
  );
  return (
    <>
    <header className="nav" data-at-top={atTop} data-moved={moved}>
      <a href="#home" className="nav__brand" aria-label={lang === "ja" ? "サービス情報学研究室 トップへ" : "Service Informatics Lab, top"}>
        <BrandMark />
        <span>
          {lang === "ja"
            ? <><span className="nav__univ">玉川大学 </span>サービス情報学研究室</>
            : <>Service Informatics Lab<span className="nav__univ">, Tamagawa University</span></>}
        </span>
      </a>
      <nav className="nav__menu">
        {window.LAB_SECTIONS.map((id) => <a href={`#${id}`} key={id}>{i[id]}</a>)}
      </nav>
      {langs}
      <button type="button" className="nav__burger"
              aria-expanded={open} aria-controls="nav-panel"
              aria-label={open
                ? (lang === "ja" ? "メニューを閉じる" : "Close menu")
                : (lang === "ja" ? "メニューを開く" : "Open menu")}
              onClick={() => setOpen(!open)}>
        <span></span><span></span>
      </button>
    </header>
    {/* ヘッダーの外に置く（ヘッダーの backdrop-filter の中だと全画面にならないため） */}
    <div className="nav__scrim" data-open={open} onClick={() => setOpen(false)}></div>
    <div id="nav-panel" className="nav__panel" data-open={open}
         onClick={(e) => { if (e.target.closest("a")) setOpen(false); }}>
      <nav aria-label={lang === "ja" ? "ページ内の目次" : "On this page"}>
        {["home", ...window.LAB_SECTIONS].map((id, idx) => (
          <a href={`#${id}`} key={id} style={{ "--i": idx }}>{i[id]}</a>
        ))}
      </nav>
      {langs}
    </div>
    </>
  );
}

// ── HeroSection ─────────────────────────────────────────────────────────────
// 見出しの句。配列なら句の境目にだけ改行の候補 (<wbr>) を置く。文字列はそのまま。
function phrases(text) {
  if (!Array.isArray(text)) return text;
  return text.map((p, i) => (
    <React.Fragment key={i}>{i > 0 && <wbr />}{p}</React.Fragment>
  ));
}

function HeroSection({ lang, mode }) {
  const h = I18N[lang].hero;
  const Hero = window.Hero;
  const HeroField = window.HeroField;
  const MagneticButton = window.MagneticButton;
  // "loom" は織りかけの朝 (hero-loom.jsx)。"field" は前の図 (hero-field.jsx、Canvas 2D)、
  // それ以外は従来の Three.js シーンで、どちらも ?tweaks で選んだときだけ出る。
  if (mode === "loom") return <window.HeroLoom lang={lang} />;
  const isField = mode === "field";
  return (
    <section id="home" className={"hero" + (isField ? " hero--field" : "")}>
      {isField ? (
        <HeroField lang={lang} />
      ) : (
        <div className="hero__canvas">
          <Hero mode={mode} />
        </div>
      )}
      <div className="hero__veil" />
      <div className="hero__inner">
        <div className="eyebrow reveal" data-d="0">{h.eyebrow}</div>
        <h1 className="hero__title reveal" data-d="1">
          {h.title_a}<br/><em>{phrases(h.title_b)}</em>
        </h1>
        <p className="hero__sub reveal" data-d="2">{h.sub}</p>
        <div className="hero__ctas reveal" data-d="3">
          <MagneticButton href="#research" className="btn btn--primary">
            {h.cta1} <Icon name="arrow" />
          </MagneticButton>
          <MagneticButton href="#contact" className="btn">
            {h.cta2} <Icon name="arrow" />
          </MagneticButton>
        </div>
      </div>
      <div className="hero__scroll">
        <span>{h.scroll}</span>
        <span className="bar" aria-hidden="true"></span>
      </div>
    </section>
  );
}

// ── Tweaks panel ────────────────────────────────────────────────────────────
function LabTweaks({ palette, setPalette, heroMode, setHeroMode, cursor, setCursor, grain, setGrain }) {
  const { TweaksPanel, TweakSection, TweakRadio, TweakToggle, TweakColor, TweakSelect } = window;
  const paletteOptions = palettes.map((p) => p.colors.slice(0, 5));
  const activePalette = palettes.find((p) => p.id === palette) || palettes[0];
  const onPaletteIdx = (cols) => {
    const idx = paletteOptions.findIndex((arr) => arr.join("|") === cols.join("|"));
    if (idx >= 0) setPalette(palettes[idx].id);
  };
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Theme" />
      <TweakColor
        label="Palette"
        value={activePalette.colors.slice(0, 5)}
        options={paletteOptions}
        onChange={onPaletteIdx}
      />
      <TweakSection label="Hero" />
      <TweakSelect
        label="Mode"
        value={heroMode}
        options={["loom", "field", "particles", "geometry", "fluid"]}
        onChange={setHeroMode}
      />
      <TweakSection label="Atmosphere" />
      <TweakToggle label="Cursor glow" value={cursor} onChange={setCursor} />
      <TweakToggle label="Film grain"  value={grain}  onChange={setGrain} />
    </TweaksPanel>
  );
}

// 選んだ言語を覚える。保存を禁じているブラウザでは例外になるので、覚えないだけで先へ進む。
function savedLang(next) {
  try {
    if (next) localStorage.setItem("lab-lang", next);
    return localStorage.getItem("lab-lang");
  } catch (e) { return null; }
}
// 最初の言語：前に選んだもの。無ければ URL の ?lang=en を見る（build-site.mjs の PICK も同じ順）
const startLang = () =>
  savedLang() || (new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "ja");

// ── App ─────────────────────────────────────────────────────────────────────
function App() {
  const useTweaks = window.useTweaks;
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  // Section component aliases (loaded by earlier scripts)
  const About            = window.About;
  const ResearchThemes   = window.ResearchThemes;
  const MapSection       = window.MapSection;
  const Gallery          = window.Gallery;
  const Publications     = window.Publications;
  const Access           = window.Access;
  const News             = window.News;
  const Contact          = window.Contact;
  const Footer           = window.Footer;
  const [lang, setLangState] = React.useState(startLang);
  const setLang = (l) => {
    setLangState(l);
    savedLang(l);
    document.documentElement.lang = l;
    document.body.setAttribute("data-lang", l);
  };
  React.useEffect(() => {
    document.documentElement.lang = lang;
    document.body.setAttribute("data-lang", lang);
    // Swap OG image to the locale-specific one so social shares match
    // ?lang=en pages.
    const ogPng = document.querySelector('meta[property="og:image"]');
    const twPng = document.querySelector('meta[name="twitter:image"]');
    const url   = lang === "en"
      ? "https://brightwaltz.github.io/shibakenlab/assets/images/og-image-en.jpg"
      : "https://brightwaltz.github.io/shibakenlab/assets/images/og-image.jpg";
    if (ogPng) ogPng.setAttribute("content", url);
    if (twPng) twPng.setAttribute("content", url);
  }, [lang]);

  // Apply palette + grain + cursor settings from tweaks
  React.useEffect(() => {
    applyPalette(tw.palette);
  }, [tw.palette]);
  React.useEffect(() => {
    document.body.style.setProperty("--grain-on", tw.grain ? "1" : "0");
    const bg = document.querySelector(".stage-bg");
    if (bg) bg.style.setProperty("--grain-display", tw.grain ? "block" : "none");
  }, [tw.grain]);

  // Keyboard shortcut: L toggles language.  Ignored when the user is typing
  // in a form field.
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key && e.key.toLowerCase() !== "l") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return;
      setLang(lang === "ja" ? "en" : "ja");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lang]);

  // Reading progress bar (top edge).  Updated on scroll/resize.
  React.useEffect(() => {
    const el = document.getElementById("read-progress");
    if (!el) return;
    const update = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const t = docH > 0 ? Math.min(1, window.scrollY / docH) : 0;
      el.style.transform = `scaleX(${t})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Scroll-driven scene morph for the Hero particles.
  //   morph = 0  → PDS scattered shell
  //   morph = 1  → graph rings
  //   morph = 2  → SLM core (collapsed)
  // Drives the shared `window.__heroScrollMorph` variable that hero.jsx reads.
  React.useEffect(() => {
    const hero = document.querySelector(".hero");
    const update = () => {
      const h = hero?.offsetHeight || window.innerHeight;
      const y = Math.max(0, window.scrollY);
      // 0 at the top of hero, 1 at the bottom; multiply by 2 for the two-stage morph.
      const t = Math.min(1, y / (h * 0.95)) * 2;
      window.__heroScrollMorph = t;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Cursor glow
  React.useEffect(() => {
    const el = document.getElementById("cursor-glow");
    if (!el) return;
    // 動きを減らす設定と、指で触る端末では出さない（追う相手のカーソルが無い）
    const still = window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches;
    if (!tw.cursor || still) { el.style.display = "none"; return; }
    el.style.display = "block";
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let cx = tx, cy = ty;
    let raf = 0;
    // 追いついたらループを止め、次にカーソルが動いたら回し直す
    const loop = () => {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      el.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); };
    window.addEventListener("pointermove", onMove);
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, [tw.cursor]);

  // Reveal-on-scroll
  //   開いた時点で画面に入っている物はそのまま見せ、残りを隠してから、見張りを始める。
  React.useLayoutEffect(() => {
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in", "is-still");
    });
    document.documentElement.classList.add("js-reveal");
  }, []);

  //   Uses IntersectionObserver where possible, plus a viewport-rect sweep on
  //   scroll (instant scrolls don't always re-trigger IO callbacks in all engines).
  React.useEffect(() => {
    const sweep = () => {
      document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        const margin = window.innerHeight * 0.08;
        if (r.top < window.innerHeight - margin && r.bottom > 0) {
          el.classList.add("is-in");
        }
      });
    };
    window.__sweepReveals = sweep;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const t0 = setTimeout(sweep, 200);
    const t1 = setTimeout(sweep, 700);
    // Heartbeat sweep: catches throttled/backgrounded contexts where IO
    // callbacks don't trigger.
    const heartbeat = setInterval(sweep, 1500);
    const onVis = () => { if (document.visibilityState === "visible") sweep(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("scroll", sweep, { passive: true });
    return () => {
      io.disconnect();
      clearTimeout(t0); clearTimeout(t1);
      clearInterval(heartbeat);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", sweep);
      delete window.__sweepReveals;
    };
  }, []);

  // Native smooth scroll for anchor links — Lenis was removed in favor of
  // native scrolling for snappier feel and broader compatibility.
  React.useEffect(() => {
    const onClick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // 別のタブで開く操作は、ブラウザに任せる
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);   // 「戻る」で、押した所へ戻れるように
      // 出現の前の物は下へずらしてあるので、そのずれを含まない offsetTop で測る
      let y = -parseFloat(getComputedStyle(target).scrollMarginTop);
      for (let n = target; n; n = n.offsetParent) y += n.offsetTop;
      window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      // 焦点も行き先へ移す（キーボードの次の Tab が、押したリンクの所へ戻らないように）
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      if (target.matches("[data-project-id], [data-theme-id]")) window.flashCard(target);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <a href="#home" className="skip-link">
        {lang === "ja" ? "本文へスキップ" : "Skip to content"}
      </a>
      <div className="read-progress" aria-hidden="true">
        <div className="read-progress__bar" id="read-progress"></div>
      </div>
      <div className="stage-bg" aria-hidden="true"></div>
      <div className="cursor" id="cursor-glow" aria-hidden="true"></div>
      <Nav lang={lang} setLang={setLang} />
      <main>
        <HeroSection lang={lang} mode={tw.heroMode} />
        <window.Policy lang={lang} />
        <ResearchThemes lang={lang} />
        <MapSection lang={lang} />
        <Gallery lang={lang} />
        <Publications lang={lang} />
        <About lang={lang} />
        <Access lang={lang} />
        <News lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <window.AskAI lang={lang} />
      <LabTweaks
        palette={tw.palette}
        setPalette={(v) => setTweak("palette", v)}
        heroMode={tw.heroMode}
        setHeroMode={(v) => setTweak("heroMode", v)}
        cursor={tw.cursor}
        setCursor={(v) => setTweak("cursor", v)}
        grain={tw.grain}
        setGrain={(v) => setTweak("grain", v)}
      />
      {SHOW_TWEAKS && <TweaksTrigger />}
    </>
  );
}

// Floating button that opens the Tweaks panel on the deployed site.
// (The panel itself only opens via postMessage; in the editor host the
//  toolbar provides the toggle, but on production we surface it ourselves.)
function TweaksTrigger() {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const onMsg = (e) => {
      const ty = e?.data?.type;
      if (ty === "__edit_mode_dismissed") setOpen(false);
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);
  const toggle = () => {
    const next = !open;
    setOpen(next);
    window.postMessage(
      { type: next ? "__activate_edit_mode" : "__deactivate_edit_mode" },
      "*"
    );
  };
  return (
    <button
      type="button"
      className="tweaks-trigger"
      onClick={toggle}
      aria-pressed={open}
      aria-label="デザイン調整パネルを開く"
      title="Tweaks — 色・3Dモードを切り替え"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="2"
           strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="2"/>
        <path d="M6 8v12M6 2v2"/>
        <circle cx="12" cy="14" r="2"/>
        <path d="M12 16v4M12 2v10"/>
        <circle cx="18" cy="9" r="2"/>
        <path d="M18 11v9M18 2v5"/>
      </svg>
      <span>Tweaks</span>
    </button>
  );
}

window.App = App;
if (WRITTEN) ReactDOM.hydrateRoot(rootEl, <App />);
else ReactDOM.createRoot(rootEl).render(<App />);

/* ───────────────────────────────────────────────────────────────────────────
   HeroDoc — 最初の画面。研究方針を「グラフ文書」で書く。

   見出しの句から線が下り、関係の語（なぜなら／だから／ただし／そのために／
   たとえば）を通って、次の文へ届く。図が本文なので、飾りの線は 1 本も無い。

     文を選ぶ   その文の道筋だけが残り、5 人それぞれでは何になるかが出る
     人を選ぶ   その人では、方針の 4 つの文が何になるかが出る
     もう一度選ぶ・Esc・「全体に戻る」で元に戻る

   組みは 2 つ（横長の画面と縦長の画面）あり、切り替えは style.css の @media だけで
   行う。ここで画面の幅を見ると、公開版に書き込んだ HTML と食い違って組みが跳ねる。
   何も保存せず、外へも送らない。

   文言とデータは data.js（LAB_I18N.*.hero と LAB_HERO_DOC）、見た目は style.css。
   ─────────────────────────────────────────────────────────────────────────── */
(function () {
  const { useState, useEffect, useRef, useCallback } = React;
  const ENTER_MS = 2100;   // 入場の長さ（style.css の .gd.is-enter と合わせる）
  const D = window.LAB_HERO_DOC;

  // 句の境目でだけ改行する
  const Lines = ({ parts }) => parts.map((p, i) => (
    <React.Fragment key={i}>{i > 0 && " "}<span className="gd__ln">{p}</span></React.Fragment>
  ));
  // 「|」は改行してよい所。区切りのある文は、そこでだけ折り返す
  const Br = ({ t }) => (t.includes("|") ? t.split("|").map((p, i) => (
    <React.Fragment key={i}>{i > 0 && <wbr />}<span className="gd__nb">{p}</span></React.Fragment>
  )) : t);

  // 選んだときに出てくる中身だけ、ふわっと出す。はじめから在る物には付けない（入場の後で瞬くため）
  let ready = false;
  const Soft = ({ as: Tag = "div", className, mute, children }) => {
    const [late] = useState(ready);
    return <Tag className={className + (late ? " is-late" : "")} aria-hidden={mute}>{children}</Tag>;
  };

  // 記録の種類。色だけに頼らず、名前を添える
  const Kind = ({ k, lang }) => (
    <i className="gd__kind" style={{ "--k": `var(--c-cat-${D.kinds[k].c})` }}>{D.kinds[k][lang]}</i>
  );
  // 言葉のある記録が、支えの理由になったもの
  const reasons = (c) => c.day.filter((r) => r[2]);
  // 方針の文 id が、この人 c では何になるか
  const Case = ({ c, id, lang }) => (id !== "how" ? <Br t={c[id][lang]} /> : reasons(c).map(([t, k, ja, en]) => (
    <span className="gd__rec" key={t}><Kind k={k} lang={lang} /> {lang === "ja" ? ja : en}</span>
  )));

  const Time = ({ c }) => <><b className="gd__time">{c.at}</b> </>;

  // その人の一日（左の端が 0 時、右の端が 24 時）。四角が記録、白い印が AI の支え。
  // 支えの理由になった記録にだけ色が付き、線で支えに結ばれる
  const X = (t) => { const [h, m] = t.split(":").map(Number); return 6 + (h + m / 60) * 9.5; };
  function Day({ c }) {
    const at = X(c.at), from = reasons(c).map(([t]) => X(t));
    return (
      <div className="gd__day" aria-hidden="true">
        <svg viewBox="0 0 240 36">
          <path d="M0 29.5H240" />
          <path d={`M${Math.min(at, ...from)} 3.5H${Math.max(at, ...from)}` + from.map((x) => `M${x} 3.5V25`).join("")} />
          {c.day.map(([t, k, on]) => (on
            ? <rect key={t} x={X(t) - 4.5} y="25" width="9" height="9" fill={`var(--c-cat-${D.kinds[k].c})`} />
            : <rect key={t} x={X(t) - 2.5} y="27" width="5" height="5" className="gd__off" />))}
          <path className="gd__at" d={`M${at} 3V25`} />
          <rect className="gd__at" x={at - 5.5} y="24" width="11" height="11" />
        </svg>
        <b className="gd__tick" style={{ left: `${at / 2.4}%` }}>{c.at}</b>
      </div>
    );
  }

  function HeroDoc({ lang }) {
    const T = window.LAB_I18N[lang].hero;
    const [sel, setSel] = useState(null);        // { t: "s"（文） | "c"（人）, id }
    const [enter, setEnter] = useState(true);
    const lastRef = useRef(null);

    useEffect(() => {
      ready = true;
      const id = setTimeout(() => setEnter(false), ENTER_MS);
      // 前の図（hero-field.jsx）が、訪問者のブラウザに残した記録。見る所も消す所も無くなったので消す
      try { localStorage.removeItem("lab-field-profile"); } catch (e) {}
      return () => clearTimeout(id);
    }, []);

    const isS = !!sel && sel.t === "s", isC = !!sel && sel.t === "c";
    const pick = (t, id) => (e) => {
      lastRef.current = e.currentTarget;
      setEnter(false);
      setSel((s) => (s && s.t === t && s.id === id ? null : { t, id }));
    };
    const reset = useCallback(() => {
      setSel(null);
      if (lastRef.current && lastRef.current.isConnected) lastRef.current.focus({ preventScroll: true });
    }, []);
    useEffect(() => {
      if (!sel) return;
      const onKey = (e) => { if (e.key === "Escape") reset(); };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [sel, reset]);

    // 道筋に残る文。ただし → そのために は 1 本の道
    const onS = (id) => !isS || sel.id === id || (sel.id === "but" && id === "how") || (sel.id === "how" && id === "but");
    const cur = isC ? D.cases.find((c) => c.id === sel.id) : null;
    const cellId = isS ? sel.id : "why";

    const sentence = (id, child) => {
      const s = D.sentences.find((x) => x.id === id);
      const open = isS && sel.id === id;
      return (
        <li key={id} className={`gd__s gd__s--${id}`} data-on={onS(id)} data-open={open}>
          <div className="gd__stem">
            <span className="gd__rel">{s.rel[lang]}</span>
            <span className="gd__ext" aria-hidden="true"></span>
          </div>
          <div className="gd__txt">
            <button type="button" className="gd__btn" aria-expanded={open} onClick={pick("s", id)}>
              <span className="gd__sent"><Lines parts={s[lang]} /></span>
            </button>
            <p className="gd__under gd__name"><a href={s.href}>{s.name[lang]}</a></p>
            {cur && <Soft className="gd__under gd__now" key={cur.id} mute={true}><Case c={cur} id={id} lang={lang} /></Soft>}
            {open && (
              <ul className="gd__list">
                {D.cases.map((c) => (
                  <li key={c.id}><span className="gd__who">{c.who[lang]}</span> <Case c={c} id={id} lang={lang} /></li>
                ))}
              </ul>
            )}
            {child}
          </div>
        </li>
      );
    };

    return (
      <section id="home" className="hero hero--doc" data-lang={lang}>
        <div className={`gd${enter ? " is-enter" : ""}`} data-hero-figure="" data-sel={sel ? sel.t : ""}>
          <div className="gd__sheet">
            <div className="gd__head">
              <p className="gd__from"><span>{T.from[0]}</span> <span>{T.from[1]}</span></p>
              {sel
                ? <button type="button" className="gd__back" onClick={reset}>{T.back}</button>
                : <p className="gd__hint">{T.hint}</p>}
            </div>
            <h1 className="gd__h1">
              {D.title[lang].map(([t, k]) => (
                <span key={k} className={`gd__ph gd__ph--${k}`} data-on={k === "eg" ? !isS : onS(k)}>{t}</span>
              ))}
            </h1>
            <p className="gd__sr">{T.srDoc}</p>
            <ul className="gd__doc">
              {sentence("why")}
              {sentence("so")}
              {sentence("but", <ul className="gd__sub">{sentence("how")}</ul>)}
              <li className="gd__s gd__s--eg">
                <div className="gd__stem"><span className="gd__rel">{D.eg[lang]}</span></div>
                <ul className="gd__cases">
                  {D.cases.map((c, i) => {
                    const open = isC && sel.id === c.id;
                    return (
                      <li key={c.id} className="gd__c" style={{ "--i": i }} data-on={!isC || open} data-open={open}>
                        <button type="button" className="gd__btn" aria-expanded={open} onClick={pick("c", c.id)}>
                          <span className="gd__who">{c.who[lang]}{T.of}</span>{" "}
                          <span className="gd__what">{c.what[lang]}</span>
                        </button>
                        <Day c={c} />
                        {open ? (
                          <Soft as="dl" className="gd__case">
                            {["why", "how", "but"].map((id) => (
                              <div key={id} className="gd__dup"><dt>{T.k[id]}</dt><dd>{id === "why" && <Time c={c} />}<Case c={c} id={id} lang={lang} /></dd></div>
                            ))}
                            <div><dt>{T.k.research}</dt><dd><Br t={c.research[lang]} /></dd></div>
                            <div className="gd__dup"><dt>{T.k.with}</dt><dd><Br t={c.with[lang]} /></dd></div>
                            <div><dd><a className="gd__go" href={c.href}>{T.toWork}</a></dd></div>
                          </Soft>
                        ) : (
                          <Soft className="gd__cell" key={cellId}>
                            <Time c={c} />
                            <Case c={c} id={cellId} lang={lang} />
                          </Soft>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            </ul>
            <div className="gd__foot">
              <p className="gd__hint">{T.hint}</p>
              <p className="gd__links"><a href="#research">{T.cta1}</a><a href="#contact">{T.cta2}</a></p>
              <p className="gd__notes">
                <span><span className="gd__lgd">{T.legend}</span> <span className="gd__key">{Object.keys(D.kinds).map((k) => <Kind key={k} k={k} lang={lang} />)}</span></span>{" "}
                <span>{T.fiction}</span> <span>{T.form}</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }
  window.HeroDoc = HeroDoc;
})();

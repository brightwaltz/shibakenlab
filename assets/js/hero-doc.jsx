/* ───────────────────────────────────────────────────────────────────────────
   HeroDoc — 最初の画面。研究方針を「グラフ文書」で書く。

   見出しの句から線が下り、関係の語（なぜなら／だから／ただし／そのために）を通って
   方針の 4 つの文へ届く。「たとえば」の先は、架空の 5 人の一日。横が時刻で、
   開いた人では、どの記録を理由に、いつ支え、何を渡すかが言葉で読める。

     人を選ぶ   その人の一日が開く（はじめは 1 人目が開いている）
     文を選ぶ   その文が 5 人それぞれでは何になるかが並ぶ。もう一度選ぶか Esc で戻る

   組みは 2 つ（横長の画面と縦長の画面）あり、切り替えは style.css の @media だけで
   行う。ここで画面の幅を見ると、公開版に書き込んだ HTML と食い違って組みが跳ねる。
   何も保存せず、外へも送らない。

   文言とデータは data.js（LAB_I18N.*.hero と LAB_HERO_DOC）、見た目は style.css。
   ─────────────────────────────────────────────────────────────────────────── */
(function () {
  const { useState, useEffect, useLayoutEffect, useRef } = React;
  const ENTER_MS = 2600;   // 入場の長さ（style.css の .gd.is-enter と合わせる）
  const D = window.LAB_HERO_DOC;

  // 句の境目でだけ改行する
  const Lines = ({ parts }) => parts.map((p, i) => (
    <React.Fragment key={i}>{i > 0 && " "}<span className="gd__ln">{p}</span></React.Fragment>
  ));
  // 「|」は改行してよい所。区切りのある文は、そこでだけ折り返す
  const Br = ({ t }) => (t.includes("|") ? t.split("|").map((p, i) => (
    <React.Fragment key={i}>{i > 0 && <wbr />}<span className="gd__nb">{p}</span></React.Fragment>
  )) : t);

  const color = (k) => ({ "--k": `var(--c-cat-${D.kinds[k].c})` });
  // 一日の中の位置（0 時が 0、24 時が 100）
  const X = (t) => { const [h, m] = t.split(":").map(Number); return +((h + m / 60) / 0.24).toFixed(2); };
  // 言葉のある記録が、支えの理由になったもの
  const reasons = (c) => c.day.filter((r) => r[2]);

  // 方針の文 id が、この人 c では何になるか
  const Case = ({ c, id, lang }) => {
    if (id === "how") return reasons(c).map(([t, k, ja, en]) => (
      <span className="gd__rec" key={t} style={color(k)}>{lang === "ja" ? ja : en}</span>
    ));
    return <>{id === "why" && <><b>{c.at}</b> </>}<Br t={c[id][lang]} /></>;
  };

  // その人の一日の線。小さな四角が記録、白い印が AI の支え。
  // 理由になった記録にだけ色が付き、線で支えに結ばれる
  function Day({ c }) {
    const xs = [...reasons(c).map(([t]) => X(t)), X(c.at)];
    return (
      <div className="gd__day" aria-hidden="true" style={{ "--from": Math.min(...xs), "--to": Math.max(...xs) }}>
        {c.day.map(([t, k, on]) => <i key={t} className={on ? "is-why" : ""} style={{ "--x": X(t), ...(on ? color(k) : {}) }} />)}
        <b style={{ "--x": X(c.at) }}><span>{c.at}</span></b>
      </div>
    );
  }

  function HeroDoc({ lang }) {
    const T = window.LAB_I18N[lang].hero;
    const [who, setWho] = useState(D.cases[0].id);   // 開いている人
    const [say, setSay] = useState(null);            // 選んでいる方針の文
    const [enter, setEnter] = useState(true);
    const lastRef = useRef(null);                    // 戻ったときに焦点を返すボタン
    const heldRef = useRef(null);                    // 押したボタンと、そのときの高さ

    useEffect(() => {
      const id = setTimeout(() => setEnter(false), ENTER_MS);
      // 前の図（hero-field.jsx）が、訪問者のブラウザに残した記録。見る所も消す所も無くなったので消す
      try { localStorage.removeItem("lab-field-profile"); } catch (e) {}
      return () => clearTimeout(id);
    }, []);

    // 上で開いていた物が閉じると、押したボタンが上へ逃げる。描き直した直後に、同じ高さへ戻す
    const hold = (e) => { heldRef.current = [e.currentTarget, e.currentTarget.getBoundingClientRect().top]; };
    useLayoutEffect(() => {
      if (!heldRef.current) return;
      const [el, top] = heldRef.current;
      heldRef.current = null;
      const d = el.getBoundingClientRect().top - top;
      if (d < 0) window.scrollBy({ top: d, behavior: "instant" });
    }, [who, say]);

    const pickWho = (id) => (e) => { hold(e); setEnter(false); setSay(null); setWho(!say && who === id ? null : id); };
    const pickSay = (id) => (e) => { hold(e); lastRef.current = e.currentTarget; setEnter(false); setSay(say === id ? null : id); };
    const back = () => {
      setSay(null);
      if (lastRef.current && lastRef.current.isConnected) lastRef.current.focus({ preventScroll: true });
    };
    useEffect(() => {
      if (!say) return;
      // ほかの節を読んでいる人の焦点は動かさない（Safari は、押したボタンに焦点を移さず body のままにする）
      const onKey = (e) => {
        const a = document.activeElement;
        if (e.key === "Escape" && (a === document.body || a.closest("#home"))) back();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [say]);

    // 道筋に残る文。ただし → そのために は 1 本の道
    const on = (id) => !say || say === id || (say === "but" && id === "how") || (say === "how" && id === "but");

    const sentence = (id, child) => {
      const s = D.sentences.find((x) => x.id === id), open = say === id;
      return (
        <li key={id} className={`gd__s gd__s--${id}`} data-on={on(id)} data-open={open}>
          <span className="gd__rel">{s.rel[lang]}</span>
          <div className="gd__txt">
            <button type="button" className="gd__btn" aria-expanded={open} onClick={pickSay(id)}>
              <span className="gd__sent"><Lines parts={s[lang]} /></span>
            </button>
            <p className="gd__name"><a href={s.href}>{s.link[lang]}</a></p>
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
        <div className={`gd${enter ? " is-enter" : ""}`} data-hero-figure="" data-say={say || ""}>
          <div className="gd__sheet">
            <p className="gd__from"><span>{T.from[0]}</span> <span>{T.from[1]}</span></p>
            <h1 className="gd__h1">
              {D.title[lang].map(([t, k]) => (
                <span key={k} className={`gd__ph gd__ph--${k}`} data-on={k === "eg" ? !say : on(k)}>{t}</span>
              ))}
            </h1>
            <p className="gd__sr">{T.srDoc}</p>
            <ul className="gd__doc">
              {sentence("why")}
              {sentence("so")}
              {sentence("but", <ul className="gd__sub">{sentence("how")}</ul>)}
              <li className="gd__s gd__s--eg">
                <span className="gd__rel">{D.eg[lang]}</span>
                <div className="gd__fig">
                  <div className="gd__cap">
                    <p className="gd__fic">{T.days}</p>
                    <p className="gd__hours" aria-hidden="true">{T.hours.map((h, i) => <React.Fragment key={h}><span style={{ "--x": i * 25 }}>{h}</span><i style={{ "--x": i * 25 }} /></React.Fragment>)}</p>
                  </div>
                  <ul className="gd__cases">
                    {D.cases.map((c, i) => {
                      const open = !say && who === c.id, rs = reasons(c);
                      return (
                        <li key={c.id} className="gd__c" style={{ "--i": i }} data-open={open}>
                          <button type="button" className="gd__btn" aria-expanded={open} onClick={pickWho(c.id)}>
                            <span className="gd__who">{c.who[lang]}{T.of}</span>{" "}
                            <span className="gd__what">{c.what[lang]}</span>
                          </button>
                          <Day c={c} />
                          {say && <p className="gd__cell" key={say}><Case c={c} id={say} lang={lang} /></p>}
                          <dl className="gd__more">
                            <div className="gd__why">
                              <dt style={{ "--n": 3 - rs.length }}>{T.k.how}</dt>
                              <dd><ul>{rs.map(([t, k, ja, en], n) => (
                                <li key={t} style={{ ...color(k), "--x": X(t), "--n": n + 3 - rs.length }}><time>{t}</time> <span>{lang === "ja" ? ja : en}</span></li>
                              ))}</ul></dd>
                            </div>
                            <div className="gd__help">
                              <dt>{T.k.why}</dt>
                              <dd><p style={{ "--x": X(c.at) }}><Case c={c} id="why" lang={lang} /></p></dd>
                            </div>
                            <div className="gd__give">
                              <dt>{T.k.but}</dt>
                              <dd><Case c={c} id="but" lang={lang} /></dd>
                            </div>
                            <div className="gd__src">
                              <dt>{T.k.research[0]}{c.what[lang]}{T.k.research[1]}</dt>
                              <dd><span className="gd__res"><Br t={c.research[lang]} /></span> <span className="gd__with"><Br t={c.with[lang]} /></span> <a href={c.href}>{T.toWork}</a></dd>
                            </div>
                          </dl>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            </ul>
            <div className="gd__foot">
              <p className="gd__hint">{say ? <button type="button" className="gd__back" onClick={back}>{T.back}</button> : <Br t={T.hint} />}</p>
              <p className="gd__key">{Object.keys(D.kinds).map((k) => <span key={k} style={color(k)}>{D.kinds[k][lang]}</span>)}</p>
              <p className="gd__note">{T.note}</p>
              <p className="gd__links"><a href="#research">{T.cta1}</a><a href="#contact">{T.cta2}</a></p>
            </div>
          </div>
        </div>
      </section>
    );
  }
  window.HeroDoc = HeroDoc;
})();

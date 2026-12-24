/* ───────────────────────────────────────────────────────────────────────────
   HeroDoc — 最初の画面。研究方針を「グラフ文書」で書く。

   見出しの句から線が下り、関係の語（なぜなら／だから／ただし／そのために）を通って
   方針の 4 つの文へ届く。「たとえば」の先は、架空の 5 人の一日。横が時刻で、どの人の行でも
   AI がいつ何をするかが読める。開いた人では、その理由と、渡す物と、もとの研究も読める。

     人を選ぶ   その人の一日が開く（はじめは 1 人目が開いている）
     文を選ぶ   その文が 5 人それぞれでは何になるかが並ぶ。もう一度選ぶか Esc で戻る

   組みは 2 つ（横長の画面と縦長の画面）あり、切り替えは style.css の @media と
   @container だけで行う。ここで画面の幅を見ると、公開版に書き込んだ HTML と食い違って組みが跳ねる。
   何も保存せず、外へも送らない。

   文言とデータは data.js（LAB_I18N.*.hero と LAB_HERO_DOC）、見た目は style.css。
   ─────────────────────────────────────────────────────────────────────────── */
(function () {
  const { useState, useEffect, useLayoutEffect, useRef } = React;
  const ENTER_MS = 2600;   // 入場の長さ（style.css の .gd.is-enter と合わせる）
  const ROWS = ".gd__s:not(.gd__s--eg), .gd__cap, .gd__c, .gd__read, .gd__links";   // 開け閉めで位置が変わる物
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
  // 理由の言葉は、線のすぐ上に立てる。右の言葉か、その縦線に掛かるときだけ、1 段上げる（段は下から
  // 0, 1, 2）。幅は字数からの見積もりで、線がいちばん短いとき（文字 25 個分）でも重ならないようにする
  const AXIS = 25;
  const levels = (c, lang) => {
    const right = [];   // 右にある言葉の [位置, 段]
    for (const [t, , ja, en] of reasons(c).reverse()) {
      const x = (X(t) / 100) * AXIS, end = x + 0.6 + (lang === "ja" ? ja.length : en.length * 0.46);
      let l = 0;
      while (right.some(([x2, l2]) => l2 >= l && x2 < end)) l++;
      right.unshift([x, l]);
    }
    return right.map(([, l]) => l);
  };

  // 方針の文 id が、この人 c では何になるか
  const Case = ({ c, id, lang }) => {
    // 間の空白は折り返す所。無いと、Firefox では 3 つの理由が 1 行のまま右へはみ出す
    if (id === "how") return reasons(c).map(([t, k, ja, en]) => (
      <React.Fragment key={t}><span className="gd__rec" style={color(k)}>{lang === "ja" ? ja : en}</span> </React.Fragment>
    ));
    return <>{id === "why" && <><b>{c.at}</b> </>}<Br t={c[id][lang]} /></>;
  };

  // その人の一日の線。6 時間ごとに目盛りがあり、小さな四角が記録、白い四角が AI の支え。
  // 理由になった記録にだけ色が付き、線で支えに結ばれる
  function Day({ c }) {
    const xs = [...reasons(c).map(([t]) => X(t)), X(c.at)];
    return (
      <div className="gd__day" aria-hidden="true" style={{ "--from": Math.min(...xs), "--to": Math.max(...xs) }}>
        {[0, 25, 50, 75, 100].map((x) => <span key={x} style={{ "--x": x }} />)}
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
    const sheetRef = useRef(null);
    const heldRef = useRef(null);                    // 押したボタンと、押す前の並び
    const movesRef = useRef([]);                     // 動いている途中の物

    useEffect(() => {
      const id = setTimeout(() => setEnter(false), ENTER_MS);
      // 前の図（hero-field.jsx）が、訪問者のブラウザに残した記録。見る所も消す所も無くなったので消す
      try { localStorage.removeItem("lab-field-profile"); } catch (e) {}
      return () => clearTimeout(id);
    }, []);

    // 上で開いていた物が閉じると、押したボタンが上へ逃げる。描き直した直後に、同じ高さへ戻す。
    // ページの一番上にいて戻しきれない分は、前の位置から動かして見せ、目で追えるようにする
    const tops = () => new Map([...sheetRef.current.querySelectorAll(ROWS)].map((el) => [el, el.getBoundingClientRect().top]));
    const hold = (e) => { heldRef.current = [e.currentTarget, e.currentTarget.getBoundingClientRect().top, tops()]; };
    useLayoutEffect(() => {
      if (!heldRef.current) return;
      const [btn, top, before] = heldRef.current;
      heldRef.current = null;
      movesRef.current.forEach((m) => m.cancel());
      const d = btn.getBoundingClientRect().top - top;
      if (d < 0) window.scrollBy({ top: d, behavior: "instant" });
      movesRef.current = [];
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const easing = getComputedStyle(btn).getPropertyValue("--ease-out");
      tops().forEach((y, el) => {
        const from = before.get(el) - y;
        if (Math.abs(from) > 1) movesRef.current.push(el.animate({ transform: [`translateY(${from}px)`, "none"] }, { duration: 320, easing }));
      });
    }, [who, say]);

    const pickWho = (id) => (e) => { hold(e); setEnter(false); setSay(null); setWho(!say && who === id ? null : id); };
    const pickSay = (id) => (e) => { hold(e); lastRef.current = e.currentTarget; setEnter(false); setSay(say === id ? null : id); };
    const back = () => {
      setSay(null);
      if (lastRef.current && lastRef.current.isConnected) lastRef.current.focus({ preventScroll: true });
    };
    useEffect(() => {
      if (!say) return;
      // ほかの節を読んでいる人の焦点は動かさない。Safari は、押したボタンに焦点を移さず body のままにする
      // ので、そのときは最初の画面が見えているかで決める
      const onKey = (e) => {
        const a = document.activeElement, home = document.getElementById("home");
        if (e.key === "Escape" && (home.contains(a) || (a === document.body && home.getBoundingClientRect().bottom > 0))) back();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [say]);

    // 道筋に残る文。ただし → そのために は 1 本の線でつながっている
    const on = (id) => !say || say === id || (say === "but" && id === "how") || (say === "how" && id === "but");

    const sentence = (s) => {
      const open = say === s.id;
      return (
        <li key={s.id} className={`gd__s gd__s--${s.id}`} data-on={on(s.id)} data-open={open}>
          <span className="gd__rel">{s.rel[lang]}</span>
          <div className="gd__txt">
            <button type="button" className="gd__btn" aria-expanded={open} onClick={pickSay(s.id)}>
              <span className="gd__sent"><Lines parts={s[lang]} /></span>{" "}
              <span className="gd__cmp">{s.compare[lang]}</span>
            </button>
            {open && (
              <ul className="gd__list">
                {D.cases.map((c) => (
                  <li key={c.id}><span className="gd__who">{c.who[lang]}</span> <Case c={c} id={s.id} lang={lang} /></li>
                ))}
              </ul>
            )}
            {open && <p className="gd__name"><span aria-hidden="true">{s.compare[lang]}</span> <a href={s.href}>{s.link[lang]}</a></p>}
          </div>
        </li>
      );
    };

    return (
      <section id="home" className="hero hero--doc" data-lang={lang}>
        <div className={`gd${enter ? " is-enter" : ""}`} data-hero-figure="" data-say={say || ""}>
          <div className="gd__sheet" ref={sheetRef}>
            <p className="gd__from"><span>{T.from[0]}</span> <span>{T.from[1]}</span></p>
            <h1 className="gd__h1">
              {D.title[lang].map(([t, k]) => (
                <span key={k} className={`gd__ph gd__ph--${k}`} data-on={on(k)}>{t}</span>
              ))}
            </h1>
            <p className="gd__sr">{T.srDoc}</p>
            <ul className="gd__doc">
              {D.sentences.map(sentence)}
              <li className="gd__s gd__s--eg">
                <span className="gd__rel">{D.eg[lang]}</span>
                <div className="gd__fig">
                  <div className="gd__cap">
                    <p className="gd__fic">{say
                      ? <button type="button" className="gd__back" onClick={back}>{T.back}</button>
                      : <>{T.days} <span className="gd__hint" aria-hidden="true">{T.hint}</span></>}</p>
                    <p className="gd__hours" aria-hidden="true">{T.hours.map((h, i) => <span key={h} style={{ "--x": i * 25 }}>{h}</span>)}</p>
                  </div>
                  <ul className="gd__cases">
                    {D.cases.map((c, i) => {
                      const open = !say && who === c.id, lv = levels(c, lang);
                      return (
                        <li key={c.id} className="gd__c" style={{ "--i": i, "--rows": Math.max(...lv) + 1 }} data-open={open}>
                          <button type="button" className="gd__btn" aria-expanded={open} onClick={pickWho(c.id)}>
                            <span className="gd__who">{c.who[lang]}{T.of}</span>{" "}
                            <span className="gd__what">{c.what[lang]}</span>
                          </button>
                          <Day c={c} />
                          {!open && <p className="gd__one" style={{ "--x": X(c.at) }}><span><Case c={c} id="why" lang={lang} /></span></p>}
                          {say && <p className="gd__cell" key={say}><Case c={c} id={say} lang={lang} /></p>}
                          <dl className="gd__more">
                            <div className="gd__why">
                              <dt>{T.k.how}</dt>
                              <dd><ul>{reasons(c).map(([t, k, ja, en], n) => (
                                <li key={t} style={{ ...color(k), "--x": X(t), "--n": n, "--l": lv[n] }}><time>{t}</time> <i className="gd__sr">{D.kinds[k][lang]}</i> <span>{lang === "ja" ? ja : en}</span></li>
                              ))}</ul></dd>
                            </div>
                            <div className="gd__help">
                              <dt>{T.k.why}</dt>
                              <dd style={{ "--x": X(c.at) }}><p><Case c={c} id="why" lang={lang} /></p></dd>
                            </div>
                            <div className="gd__give">
                              <dt>{T.k.but}</dt>
                              <dd><Case c={c} id="but" lang={lang} /></dd>
                            </div>
                            <div className="gd__src">
                              <dt>{T.k.so}</dt>
                              <dd><a href={c.href}><Br t={c.research[lang]} /></a> <span className="gd__with"><Br t={c.with[lang]} /></span></dd>
                            </div>
                          </dl>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="gd__read">
                    <ul className="gd__key" aria-label={T.key}>{Object.keys(D.kinds).map((k) => <li key={k} style={color(k)}>{D.kinds[k][lang]}</li>)}</ul>
                    <p className="gd__note"><Br t={T.note} /></p>
                  </div>
                </div>
              </li>
            </ul>
            <p className="gd__links"><a href="#research">{T.cta1}</a><a href="#contact">{T.cta2}</a></p>
          </div>
        </div>
      </section>
    );
  }
  window.HeroDoc = HeroDoc;
})();

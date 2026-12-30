/* ───────────────────────────────────────────────────────────────────────────
   HeroLoom — 最初の画面。布が織り上がり、その中で研究の 5 つの場面が動く。字は 1 行だけ。
   LoomFive — その布の 5 枚。研究のカードへの入口（研究方針の節の頭に置く）。札は「技術」と「現場」の 2 段。

   絵は loom.js が canvas に描く。下に同じ絵の静止画を敷いてあり、描けない端末、通信量を
   抑える設定、描画が切れたときは、それが見える。動きを減らす設定では 1 コマ目で止まる。
   文言は data.js（LAB_I18N.*.hero と LAB_LOOM_FIVE）、見た目は style.css の .loom と .five。
   ─────────────────────────────────────────────────────────────────────────── */
(function () {
  const { useState, useEffect, useRef } = React;
  const DIR = "./assets/images/loom/";
  const media = (q) => window.matchMedia(q).matches;

  function HeroLoom({ lang }) {
    const h = window.LAB_I18N[lang].hero;
    const canvas = useRef(null), loom = useRef(null);
    const [take, setTake] = useState(0);      // 描画が切れたら、新しい canvas で描き直す（2 回まで）
    const [ready, setReady] = useState(false);
    const [on, setOn] = useState(false);

    useEffect(() => {
      // 前の図解がブラウザに残した記録を消す
      try { localStorage.removeItem("lab-field-profile"); } catch (e) { /* 保存を禁じている設定 */ }
    }, []);

    useEffect(() => {
      if (navigator.connection && navigator.connection.saveData) return;
      let gone = false, retry = 0;
      const lost = () => {
        setReady(false);
        if (take < 2) retry = setTimeout(() => setTake(take + 1), 1200);
      };
      window.createLoom(canvas.current, { dir: DIR, still: media("(prefers-reduced-motion: reduce)"), lost })
        .then((l) => {
          if (gone) { l.pause(); return; }
          loom.current = l;
          setOn(l.on);
          setReady(true);
        }, (e) => console.warn(e));
      return () => {
        gone = true;
        clearTimeout(retry);
        if (loom.current) loom.current.pause();
        loom.current = null;
      };
    }, [take]);

    const press = (act) => () => {
      if (!loom.current) return;
      act(loom.current);
      setOn(loom.current.on);
    };

    return (
      <section id="home" className="loom" data-ready={ready} aria-label={window.LAB_I18N[lang].nav.home}>
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet={DIR + "cloth-sp.webp"} />
          <img src={DIR + "cloth-pc.webp"} alt={h.alt} fetchpriority="high" />
        </picture>
        <canvas key={take} ref={canvas} aria-hidden="true" onClick={press((l) => l.next())}></canvas>
        <p className="loom__word">{h.word}</p>
        {ready && (
          <button type="button" className="loom__play" aria-label={on ? h.pause : h.play}
                  onClick={press((l) => (l.on ? l.pause() : l.play()))}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d={on ? "M4 3h3.4v12H4zM10.6 3H14v12h-3.4z" : "M5 3l10 6-10 6z"} />
            </svg>
          </button>
        )}
      </section>
    );
  }

  function LoomFive({ lang }) {
    return (
      <ul className="five">
        {window.LAB_LOOM_FIVE.map((f) => (
          <li key={f.id}>
            <a href={`#p-${f.id}`}>
              <img src={`${DIR}scene-${f.id}.webp`} width="560" height="796" alt="" loading="lazy" decoding="async" />
              <span><small>{f[lang].tech}</small> {f[lang].place}</span>
            </a>
          </li>
        ))}
      </ul>
    );
  }

  window.HeroLoom = HeroLoom;
  window.LoomFive = LoomFive;
})();

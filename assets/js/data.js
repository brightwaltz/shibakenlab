/* ─────────────────────────────────────────────────────────────────────────
   Lab data: i18n strings, research themes, publications, news, infographics.
   Pure data — no React. Attached to window so all scripts can read.
   Edit publications.json / news front matter and re-paste into this file,
   or migrate to JSON fetch later. See README for workflow.
   ───────────────────────────────────────────────────────────────────────── */

// ── i18n ────────────────────────────────────────────────────────────────────
// ナビ・スマホのメニュー・フッターの並び（節の id。名前は LAB_I18N の nav）
window.LAB_SECTIONS = ["policy", "research", "map", "gallery", "publications", "about", "access", "news", "contact"];

window.LAB_I18N = {
  ja: {
    nav: {
      home: "トップ",
      policy: "研究方針",
      research: "研究",
      map: "研究マップ",
      gallery: "卒業研究",
      publications: "業績",
      about: "教員紹介",
      access: "アクセス",
      news: "更新情報",
      contact: "お問い合わせ",
    },
    hero: {
      // 最初の画面 (hero-loom.jsx)。画面に出る字は word だけ。alt と pause・play は読み上げ用。
      word: "暮らしに溶け込むAI",
      alt: "織りかけの布。朝日を背に、VR 端末を着けた人が、家の階段の手すりを指している。",
      pause: "動きを止める",
      play: "動かす",
      cta1: "研究テーマを見る",
      cta2: "お問い合わせ",
      // ここから下は、前の図 (hero-field.jsx) と 3D で使う。いまは ?tweaks で選んだときだけ出る。
      eyebrow: "サービス情報学研究室 / Service Informatics Lab",
      title_a: "あなたを理解し、",
      // 狭い画面では「｜」の位置（配列の区切り）でだけ改行する。語の途中では切らない。
      title_b: ["暮らしに", "溶け込む", "AIを、", "研究する。"],
      sub: "パーソナルデータと小さな AI が、\n本人の手で扱える社会へ。",
      scroll: "Scroll",
      // ヒーロー図解 (hero-field.jsx) のラベル。説明文ではなく、図の部品名。
      field: {
        you: "あなた",
        ai: "小さな AI",
        ring: "あなたが決める境界",
        consent: "同意して渡す",
        summary: "要約だけが出る",
        learned: "理解した断片",
        forget: "忘れる",
        peek: "保存されている内容",
        peekClose: "閉じる",
        storeEmpty: "まだ何も保存していません。",
        storeAll: "これが、このブラウザに保存されている全てです。",
        visits: "訪問回数",
        local: "サーバには何も送っていません。学習はこのブラウザの中だけです。",
        // 保存パネルの説明。「何が・なぜ・何に使うか」「保存しないもの」
        storeWhy:
          "小さな AI が、あなたのカーソルの近くにあった断片の種類を数えたものです。" +
          "数字は、その種類の近くにいた時間の目安（秒）。" +
          "次に来たとき、どの種類の断片から理解を始めるかがこれで決まります。",
        storeNot: "保存しないもの：カーソルの位置、見たページ、日時、あなたを特定する情報。",
        legend: "粒の色 = 暮らしのデータの種類",
        about: "この図について",
        tabHow: "仕組み",
        tabStore: "保存されているもの",
        tabResearch: "研究との関係",
        guideClose: "閉じる",
        next: "次へ",
        prev: "前へ",
        // 図の各部分が、研究室のどのテーマに対応するか
        research: [
          { k: "Personal Data & Personal AI",
            t: "中心の「あなた」と、そばを離れない小さな AI。分散パーソナルデータストア（PDS）に本人のデータを置き、小規模言語モデル（SLM）を本人専属の AI として動かす設計を研究しています。" },
          { k: "同意とガバナンス",
            t: "境界に開く同意ゲート。誰に・何を・どこまで渡すかを本人が決められる仕組みを、実際の現場で設計し検証しています。" },
          { k: "Graph-Document",
            t: "理解した断片の間に残る線。考えを構造化して再利用できる形にし、学習支援や RAG の入出力品質につなげる研究です。" },
          { k: "現場での実証",
            t: "教育・介護・地域は、研究室が実際に関わっている領域です。大学教育と学び直し、認知症ケアと在宅環境の計測、地域コミュニティのサービス設計。" },
        ],
        researchNote: "この図は、研究の主張を最小の形で動かしてみたものです。",
        researchCta: "研究プロジェクトを見る",
        // 同意フローの途中で粒に添える語
        flowConsent: "同意",
        flowSummary: "要約だけ",
        flowSupport: "支援",
        // 「仕組み」の案内。図の部品を順に指す
        steps: [
          { at: "core",   t: "中心はあなた。周りに漂う粒は、暮らしの中で生まれるデータの断片です。" },
          { at: "legend", t: "粒の色は断片の種類。学び・暮らし・からだ・会話・予定の 5 つ。凡例に触れると、その種類だけが浮かびます。" },
          { at: "ai",     t: "小さな AI はカーソルを追い、近くの断片に触れて、それが何かを理解していきます。" },
          { at: "edge",   t: "理解した断片どうしは線でつながり、以後いっしょに動きます。これが消えずに残る知識です。" },
          { at: "ring",   t: "この線があなたの決める境界。内側のデータは、あなたの許可なしには出ていきません。" },
          { at: "svc",    t: "教育・介護・地域は外の支援サービス。押すと境界に同意のゲートが開き、要約だけを渡して支援が返ります。" },
          { at: "store",  t: "学習の結果はこのブラウザにだけ保存。「保存されている内容」で中身を確認でき、「忘れる」で消せます。" },
        ],
        aria: "パーソナルデータと小さな AI の関係を示すインタラクティブ図解",
        sr:
          "中心にあなた本人、その周囲を囲む「あなたが決める境界」の内側に暮らしのデータ断片が漂います。" +
          "小さな AI がポインタを追って断片に触れ、触れた断片の間にグラフ構造が残ります。" +
          "教育・介護・地域のサービスを選ぶと境界に同意のゲートが開き、要約が一粒だけ外へ出て支援が返ります。" +
          "学習内容はサーバへは送られず、このブラウザの中にだけ保存されます。" +
          "「保存されている内容」で実際に保存されているものを表示でき、「忘れる」で消去できます。" +
          "矢印キーで小さな AI を動かせます。",
      },
    },
    sections: {
      // 研究方針。リードは研究室紹介（2026-06-14）の先生の文。works は、その方針で進めている研究
      // （画面には出さず、llms.txt に載る）。
      policy: {
        kicker: "01 — Approach",
        title: "研究方針",
        lead:
          "柴田研究室では、社会に存在する多様なサービス（福祉サービスや教育サービスなど）を、ソフトウェアの力でアップデートするための研究に取り組んでいます。" +
          "近年の ICT の進展によって、多様で大量のパーソナルデータ（個人に関する情報）を柔軟に扱えるようになったことから、" +
          "人と環境に最適化した、現場で役立つ支援サービスの研究開発を進めています。",
        // これからの方向。先生の「パーソナル AI と人間が共学する未来」（人工知能 41(1), 2026）から。
        // 「共学」は男女共学と読まれるので、「一緒に学ぶ」と書く。
        next: {
          title: "これからの方向",
          body:
            "便利になるほど、人は考えることを AI に任せがちになる。目指すのは、正解を渡すのではなく、問いを引き出し、人と一緒に学ぶ AI だ。" +
            "個人のデータは本人の手元に置き、小規模言語モデルで動かす。学校や医療、地域の現場で確かめながら作っていく。",
        },
        worksLabel: "この方針で進めている研究",
        items: [
          {
            id: "sovereign",
            title: "本人主権の、データへ。",
            body: "誰のものでもなかったパーソナルデータを、本人の手に戻す。分散 PDS と同意設計を、研究の前提条件にする。",
            works: [
              { t: "パーソナルデータ分散管理アプリ", href: "#p-pds-app" },
              { t: "手元の LLM で答える子育て相談", href: "#p-parenting" },
            ],
          },
          {
            id: "personal",
            title: "個人最適化を、現場で。",
            body: "実験室の中ではなく、教育・介護・地域コミュニティ。実際に人が暮らす場所で、Personal AI を機能させる。",
            works: [
              { t: "個人に合わせた学習計画の支援", href: "#p-study" },
              { t: "視覚障害者向けの買い物支援", href: "#p-shopping" },
              { t: "作業療法士のための住空間評価", href: "#p-housing" },
            ],
          },
          {
            id: "visible",
            title: "見える思考、再利用できる知。",
            body: "Graph-Document による思考の構造化と協働編集。学んだことが消えずに残り、次の学びの足場になる環境を。",
            works: [
              { t: "グラフ文書を一緒に作る学習", href: "#p-graphdoc" },
              { t: "見分ける根拠を示すサンゴの学習", href: "#p-coral" },
            ],
          },
        ],
      },
      research: {
        kicker: "02 — Research",
        title: "研究プロジェクト",
        lead: "パーソナルデータ × AI × XR で、一人ひとりに寄り添う支援サービスをつくる研究です。柱になる技術は 4 つあります。",
        projects: "現場ごとのプロジェクト",
        projectsSub: "4 つの技術を使う現場ごとに並べています。大学の教員紹介にある 3 つの柱（社会・教育連携 AI、人を支える AI アプリ、マルチモーダル・XR センシング）の研究は、すべてこの中にあります。",
        tech: "使う技術",
        figure: "卒業研究の図を見る",
      },
      map: {
        kicker: "03 — Research Map",
        title: "研究のつながりを、グラフで見る",
        hint: "ノードをドラッグ・クリックして探索",
        aria: "研究テーマ・キーワード・論文・プロジェクトのつながりを示す図",
        legend: { theme: "テーマ", keyword: "キーワード", work: "論文・プロジェクト" },
      },
      gallery: {
        kicker: "04 — Gallery",
        title: "卒業研究\u200Bインフォグラフィック",   // \u200B＝狭い画面で折ってよい所
        sub: "学生の卒業研究を NotebookLM で再構成した可視化アーカイブ",
      },
      pubs: {
        kicker: "05 — Publications",
        title: "業績",
        all: "すべて",
        year: "年で絞る",
        search: "検索（タイトル・著者）",
        empty: "該当する業績が見つかりませんでした。",
        types: { paper: "論文", proc: "国際会議", misc: "解説/予稿", award: "受賞" },
        peer: "査読有",
        first: "筆頭",
        co: "共著",
        sub: "代表の成果と、関わっているプロジェクト。全件は researchmap にあります。",
        picks: "代表の成果",
        projects: "関わっているプロジェクト",
        counts: { paper: "論文", misc: "MISC", award: "受賞", grant: "研究課題" },
        asOf: "2026 年 11 月時点",
      },
      access: {
        kicker: "07 — Access",
        title: "ラボへのアクセス",
        addr: "〒194-8610 東京都町田市玉川学園 6-1-1",
        building: "玉川大学 STREAM Hall2019",
        nearest: "小田急線「玉川学園前」駅 徒歩約 15 分",
        visit: "訪問の前に、お問い合わせからご一報ください。",
      },
      about: { kicker: "06 — About", title: "主宰について" },
      news: { kicker: "08 — News", title: "更新情報" },
      // 外部 AI に、この研究室について尋ねてもらうための文言。
      // 送信先は普通のリンク。API も鍵も使わない（llms.txt を読ませる方式）。
      askai: {
        btn: "AI に聞く",
        title: "この研究室について AI に聞く",
        lead: "お使いの AI に、この研究室の公開情報を読ませて質問できます。",
        intentLabel: "どの立場で聞きますか",
        intents: [
          {
            id: "know",
            label: "研究室のことを知りたい",
            ask: "この研究室が何を研究し、何を大事にしているのかを、初めて知る人にも分かるようにまとめてください。",
          },
          {
            id: "collab",
            label: "共同研究・取材を検討している",
            ask: "どんな共同研究や取材に応じられそうか、専門領域と進行中のプロジェクトから具体的に挙げてください。連絡の取り方も教えてください。",
          },
          {
            id: "student",
            label: "配属を考えている学生として",
            ask: "この研究室で学べること、取り組める卒業研究の例、あると良い素養を、学部生に向けて説明してください。",
          },
        ],
        freeLabel: "自由に質問を書く（任意）",
        freePlaceholder: "例：LiDAR を使った在宅環境の研究について詳しく",
        send: "送る先",
        note: "外部の AI サービスが新しいタブで開きます。回答は AI によるもので、正確とは限りません。",
        close: "閉じる",
      },
      contact: {
        kicker: "09 — Contact",
        title: "共同研究・取材・進学相談",
        body:
          "研究・教育・社会実装に関するご相談、共同研究やメディア取材からのご連絡を歓迎します。",
        cta: "お問い合わせ",
      },
    },
    foot: {
      src: "Source on GitHub",
      tama: "玉川大学 工学部 ソフトウェアサイエンス学科",
      crafted: "Crafted with care, 2026.",
    },
    aria: {
      langtoggle: "言語切替",
      lightbox: "拡大画像",
      prev: "前へ",
      next: "次へ",
      close: "閉じる",
    },
  },
  en: {
    nav: {
      home: "Home",
      policy: "Approach",
      research: "Research",
      map: "Map",
      gallery: "Gallery",
      publications: "Publications",
      about: "About",
      access: "Access",
      news: "News",
      contact: "Contact",
    },
    hero: {
      word: "AI woven into everyday life",
      alt: "A half-woven cloth. With the sunrise behind them, a person in a VR headset points at the handrail of a staircase in a house.",
      pause: "Pause the animation",
      play: "Play the animation",
      cta1: "See research",
      cta2: "Get in touch",
      eyebrow: "Service Informatics Lab / Tamagawa University",
      title_a: "We research AI that understands you",
      title_b: "and blends into everyday life.",
      sub: "Personal data and small AI, returned to the hands of the person.",
      scroll: "Scroll",
      field: {
        you: "You",
        ai: "Small AI",
        ring: "the boundary you set",
        consent: "share with consent",
        summary: "summary only",
        learned: "understood",
        forget: "Forget",
        peek: "What is stored",
        peekClose: "Close",
        storeEmpty: "Nothing is stored yet.",
        storeAll: "That is everything stored in this browser.",
        visits: "Visits",
        local: "Nothing is sent to a server. This learning lives in your browser.",
        storeWhy:
          "The small AI counted which kinds of fragments were near your pointer. " +
          "Each number is roughly how long you stayed near that kind (seconds). " +
          "On your next visit it decides which kind the AI starts understanding first.",
        storeNot: "Not stored: pointer positions, pages viewed, dates, or anything that identifies you.",
        legend: "dot colour = kind of everyday data",
        about: "About this diagram",
        tabHow: "How it works",
        tabStore: "What is stored",
        tabResearch: "The research",
        guideClose: "Close",
        next: "Next",
        prev: "Back",
        research: [
          { k: "Personal Data & Personal AI",
            t: "You at the centre, with a small AI that never leaves your side. We study distributed Personal Data Stores holding your own data, with small language models running as an AI that belongs to you." },
          { k: "Consent and governance",
            t: "The gate that opens in the boundary. We design and test, in real settings, arrangements where the person decides who receives what, and how much." },
          { k: "Graph-Document",
            t: "The lines that stay between understood fragments. Structuring thought so it can be reused — for learning support, and for the input and output quality of RAG." },
          { k: "Fieldwork",
            t: "Education, care and community are the settings the lab actually works in: higher and recurrent education, dementia care and in-home sensing, and service design for local communities." },
        ],
        researchNote: "This diagram is the smallest working form of what the lab argues.",
        researchCta: "See the research",
        flowConsent: "consent",
        flowSummary: "summary only",
        flowSupport: "support",
        steps: [
          { at: "core",   t: "You are at the centre. The drifting dots are fragments of data from everyday life." },
          { at: "legend", t: "Colour is the kind of fragment: learning, daily life, body, conversation, plans. Hover the legend to lift one kind." },
          { at: "ai",     t: "The small AI follows your pointer, touches nearby fragments, and works out what they are." },
          { at: "edge",   t: "Fragments it understands link up and move together from then on — knowledge that stays." },
          { at: "ring",   t: "This line is the boundary you set. Nothing inside leaves without your permission." },
          { at: "svc",    t: "Education, care and community are outside services. Press one: a consent gate opens, only a summary goes out, and support comes back." },
          { at: "store",  t: "What it learned is kept in this browser only. ‘What is stored’ shows it; Forget erases it." },
        ],
        aria: "Interactive diagram of personal data and a small AI",
        sr:
          "You sit at the centre; fragments of everyday data drift inside the boundary you set. " +
          "A small AI follows the pointer, touches fragments, and the structure it finds stays as a graph. " +
          "Choosing education, care or community opens a consent gate in the boundary: a single summary leaves, " +
          "and support returns. Nothing is sent to a server — what it learns is stored in this browser alone. " +
          "\u2018What is stored\u2019 shows exactly what is held, and Forget erases it. " +
          "Arrow keys move the small AI.",
      },
    },
    sections: {
      policy: {
        kicker: "01 — Approach",
        title: "Our approach",
        lead:
          "We work on updating the many services that already exist in society, such as welfare and education, with software. " +
          "Now that large and varied personal data can be handled flexibly, we research and develop support services " +
          "that are optimized for people and their environments, and that are useful in the field.",
        next: {
          title: "Where we are heading",
          body:
            "The more convenient AI becomes, the easier it is to leave the thinking to it. We aim for AI that draws out questions and learns together with people, rather than handing over answers. " +
            "Personal data stays with the person, and small language models do the work. We keep testing what we build in schools, in healthcare and in local communities.",
        },
        worksLabel: "Research guided by this principle",
        items: [
          {
            id: "sovereign",
            title: "Data, returned to the person.",
            body: "Personal data shouldn't belong to anyone but the person it's about. We make distributed PDS and consent design the precondition of every research thread.",
            works: [
              { t: "Distributed personal-data app", href: "#p-pds-app" },
              { t: "Parenting support on a local LLM", href: "#p-parenting" },
            ],
          },
          {
            id: "personal",
            title: "Personalization, in the field.",
            body: "Not in the lab, but in classrooms, eldercare homes, and local communities. We make Personal AI work in the places where people actually live.",
            works: [
              { t: "Study planning for each learner", href: "#p-study" },
              { t: "Shopping support for people with visual impairments", href: "#p-shopping" },
              { t: "Home assessment for occupational therapists", href: "#p-housing" },
            ],
          },
          {
            id: "visible",
            title: "Thinking made visible, knowledge made reusable.",
            body: "Graph-Documents as a substrate for visible reasoning and shared learning. What was thought once should remain — to scaffold what comes next.",
            works: [
              { t: "Learning by composing graph documents together", href: "#p-graphdoc" },
              { t: "Coral identification that shows its evidence", href: "#p-coral" },
            ],
          },
        ],
      },
      research: {
        kicker: "02 — Research",
        title: "Research projects",
        lead: "We combine personal data, AI and XR to build support services that fit each person. Four technologies carry the work.",
        projects: "Projects by field",
        projectsSub: "Grouped by the places where we use the four technologies. The three pillars on the university's faculty page (AI with schools and communities, AI apps that support people, and multimodal and XR sensing) are all covered here.",
        tech: "Technologies",
        figure: "See the graduation-research figure",
      },
      map: {
        kicker: "03 — Research Map",
        title: "An interactive map of what we study",
        hint: "Drag nodes · click to focus",
        aria: "Map of how themes, keywords, papers and projects connect",
        legend: { theme: "Theme", keyword: "Keyword", work: "Paper / Project" },
      },
      gallery: {
        kicker: "04 — Gallery",
        title: "Student research infographics",
        sub: "Visual recaps of undergraduate theses, re-structured with NotebookLM",
      },
      pubs: {
        kicker: "05 — Publications",
        title: "Publications",
        all: "All",
        year: "Year",
        search: "Search (title / author)",
        empty: "No publications match your filters.",
        types: { paper: "Journal", proc: "Conference", misc: "Article / preprint", award: "Award" },
        peer: "Peer-reviewed",
        first: "First author",
        co: "Co-author",
        sub: "Selected work and the projects we take part in. The full record is on researchmap.",
        picks: "Selected work",
        projects: "Projects we take part in",
        counts: { paper: "Papers", misc: "MISC", award: "Awards", grant: "Grants" },
        asOf: "As of November 2026",
      },
      access: {
        kicker: "07 — Access",
        title: "Visiting the lab",
        addr: "6-1-1 Tamagawagakuen, Machida, Tokyo 194-8610, Japan",
        building: "School of Engineering, Dept. of Software Science, Tamagawa Univ.",
        nearest: "≈15 min walk from Tamagawagakuen-mae Sta. (Odakyu Line)",
        visit: "Please contact ahead before visiting.",
      },
      about: { kicker: "06 — About", title: "About the PI" },
      news: { kicker: "08 — News", title: "News" },
      askai: {
        btn: "Ask an AI",
        title: "Ask an AI about this lab",
        lead: "Send the lab's public information to your AI of choice and ask it anything.",
        intentLabel: "Where are you coming from?",
        intents: [
          {
            id: "know",
            label: "I want to know about the lab",
            ask: "Summarize what this lab researches and what it seems to care about, for someone encountering it for the first time.",
          },
          {
            id: "collab",
            label: "I'm considering collaboration or an interview",
            ask: "From their expertise and current projects, suggest concretely what kind of joint research or interview they could take on, and how to get in touch.",
          },
          {
            id: "student",
            label: "I'm a student thinking of joining",
            ask: "Explain what a student can learn here, examples of graduation research they could pursue, and what background helps.",
          },
        ],
        freeLabel: "Add your own question (optional)",
        freePlaceholder: "e.g. tell me more about the LiDAR in-home sensing work",
        send: "Send to",
        note: "Opens an external AI service in a new tab. Answers come from the AI and may be wrong.",
        close: "Close",
      },
      contact: {
        kicker: "09 — Contact",
        title: "Collaborate, interview, or apply",
        body:
          "We welcome inquiries about joint research, interviews, and prospective students who want to join the lab.",
        cta: "Contact",
      },
    },
    foot: {
      src: "Source on GitHub",
      tama: "School of Engineering, Tamagawa University",
      crafted: "Crafted with care, 2026.",
    },
    aria: {
      langtoggle: "Toggle language",
      lightbox: "Enlarged image",
      prev: "Previous",
      next: "Next",
      close: "Close",
    },
  },
};

// ── Bio / about content (bilingual) ─────────────────────────────────────────
window.LAB_BIO = {
  name: { ja: "柴田 健一", en: "Kenichi Shibata" },
  nameSub: { ja: "シバタ ケンイチ", en: "Shibata Kenichi, Ph.D." },
  title: {
    ja: "玉川大学 工学部 ソフトウェアサイエンス学科 講師",
    en: "Lecturer, Dept. of Software Science, Tamagawa University",
  },
  affil: [
    {
      ja: "玉川大学 学術研究所 K-16一貫教育研究センター（兼任）",
      en: "Tamagawa Academic Research Institute, K-16 Education Research Center (concurrent)",
    },
    {
      ja: "理化学研究所 革新知能統合研究センター (AIP) 客員研究員",
      en: "Visiting Researcher, RIKEN Center for AIP",
    },
  ],
  degree: {
    ja: "博士（情報学）静岡大学大学院 2017",
    en: "Ph.D. in Informatics, Shizuoka University Graduate School, 2017",
  },
  bio: {
    ja:
      "「本人主権のパーソナルデータ」と「個人最適化型支援サービス」をテーマに、教育・介護・地域コミュニティの現場で研究と実証を重ねてきました。近年は、LiDAR と VR を使った在宅環境の評価、グラフ文書による協働学習、小規模言語モデル（SLM）を使うパーソナル AI、鍼灸院の症例データベースに取り組んでいます。",
    en:
      "I work on user-sovereign personal data and individually-optimized support services, with field trials across education, eldercare and community design. Recent work covers home assessment with LiDAR and VR, collaborative learning with graph documents, Personal AI built on small language models, and a case database for acupuncture clinics.",
  },
  // 学会などの委員と受賞（researchmap の委員歴・受賞に合わせる。新しい順）
  record: [
    {
      ja: "委員", en: "Service",
      items: [
        { ja: "人工知能学会 編集委員（2025 年〜）", en: "Editorial board, The Japanese Society for Artificial Intelligence (2025–)" },
        { ja: "情報処理学会 高齢社会デザイン研究会 運営委員（2023 年〜）", en: "Steering committee, IPSJ SIG on Aged Society Design (2023–)" },
        { ja: "産業日本語研究会 文書作成支援分科会 委員（2021 年〜）", en: "Member, document authoring support subcommittee, Technical Japanese study group (2021–)" },
      ],
    },
    {
      ja: "受賞", en: "Awards",
      items: [
        { ja: "ヒューマンインタフェース学会 論文賞（2025 年、共著）", en: "Paper Award, Human Interface Society (2025, co-author)" },
        { ja: "人工知能学会 学生奨励賞（2013 年・2015 年）", en: "Student Incentive Award, The Japanese Society for Artificial Intelligence (2013, 2015)" },
        { ja: "静岡大学 創造科学技術大学院長賞（2013 年）", en: "Dean's Award, Graduate School of Science and Technology, Shizuoka University (2013)" },
      ],
    },
  ],
  links: [
    { label: "researchmap", href: "https://researchmap.jp/brightwaltz" },
    { label: "Portfolio", href: "https://brightwaltz.github.io/portfolio/" },
    { label: "大学公式 / Faculty page", href: "https://www.tamagawa.ac.jp/college_of_engineering/teachers/detail/209shibata.html" },
    { label: "Strikingly", href: "https://brightwaltz.mystrikingly.com/" },
  ],
  // 第二の顔：音楽家 brightwaltz として活動 — ポートフォリオより
  altLife: {
    ja:
      "ピアニスト・作曲家「brightwaltz」としても活動。落合陽一氏の映像作品や環境省・新潟県の公式映像、ゲーム作品などに楽曲提供。2026 年はナカダリオ監督のイマーシブ作品『Nox』（第 83 回ヴェネチア国際映画祭 Venice Immersive Competition 正式選出）で音楽を担当。",
    en:
      "Active in parallel as pianist/composer “brightwaltz” — credits include works by Yoichi Ochiai, official films by Japan's Ministry of the Environment and Niigata Prefecture, and several published games. In 2026, brightwaltz composed the music for Rio Nakada's immersive XR work “Nox”, an official selection of the Venice Immersive Competition at the 83rd Venice International Film Festival.",
  },
};

// ── 研究の柱になる 4 つの技術 ───────────────────────────────────────────────
//   最後の 1 つは、図（sections.jsx の PaiDiagram）の付いた幅広のカードになる。
//   short は、プロジェクトの「使う技術」に出す短い名前。
window.LAB_THEMES = [
  {
    id: "sense",
    no: "T1",
    icon: "waveform",
    short: { ja: "XR・計測", en: "XR & sensing" },
    ja: {
      title: "XR と空間の計測",
      sub: "測った家に、VR 端末で入って確かめる。",
      body: "LiDAR で住まいを 3D に写し取り、VR 端末でその中に入って評価する。退院後の住まいについて、離れた場所にいる人どうしで話し合うための使い方も研究している。音声・映像・動きを組み合わせて人の状態を捉える研究は、働く人のエンゲージメント評価や認知症ケアで行ってきた。"
    },
    en: {
      title: "XR & Spatial Sensing",
      sub: "Scan a home, then step inside it with a VR headset.",
      body: "We capture homes in 3D with LiDAR and assess them from the inside with a VR headset. We also study how people in different places can use the same scan to discuss a patient's home after discharge. Our work on reading people's states from audio, video and movement has covered engagement at work and dementia care."
    },
    kw: ["XR", "VR", "LiDAR", "Multimodal Sensing"],
  },
  {
    id: "graphdoc",
    no: "T2",
    icon: "graph",
    short: { ja: "グラフ文書", en: "Graph documents" },
    ja: {
      title: "グラフ文書",
      sub: "考えや知識の関係を、図で表す文書。",
      body: "グラフ文書は、考えや知識の関係を、マインドマップのような図で表す。何人かで一緒に作ると、互いの考えを見比べながら理解を整理できる。教育の現場で使って確かめ、社会人の学び直しや、生成 AI に渡す資料（RAG）への応用も研究している。"
    },
    en: {
      title: "Graph Documents",
      sub: "Documents that draw how ideas connect.",
      body: "A graph document shows the relations between ideas as a diagram, much like a mind map. Composing one together lets people compare their thinking and sort out what they understand. We test it in education and study its use in recurrent education and as source material for generative AI (RAG)."
    },
    kw: ["Graph Documents", "Collaboration", "Critical Thinking", "RAG"],
  },
  {
    id: "pai",
    no: "T3",
    icon: "brain-circuit",
    short: { ja: "パーソナル AI", en: "Personal AI" },
    ja: {
      title: "パーソナル AI",
      sub: "その人の特性や予定に合わせて支える AI。",
      body: "得意・不得意や予定を踏まえて、その人に合う手助けを考える AI。学習計画の支援や子育ての相談で試作してきた。手元で動く小規模言語モデルを使い、個人の情報を外に出さずに支える形を目指している。"
    },
    en: {
      title: "Personal AI",
      sub: "AI that works around your traits and your schedule.",
      body: "AI that considers a person's strengths, weaknesses and plans, and works out the help that suits them. We have built prototypes for study planning and parenting support. With small language models that run locally, we aim to support people without sending their personal information elsewhere."
    },
    kw: ["Personal AI", "SLM", "LLM", "Local LLM"],
  },
  {
    id: "pds",
    no: "T4",
    icon: "compass-rose",
    short: { ja: "パーソナルデータ", en: "Personal data" },
    ja: {
      title: "パーソナルデータの\u200B利活用",
      sub: "本人が管理し、同意した分だけ使う。",
      body: "自分のデータを自分で持ち、誰に、何のために、どこまで渡すかを本人が決める。そのための分散型パーソナルデータストア（PDS）と、同意の仕組みを研究している。データは本人が同意した範囲で、パーソナル AI や地域の見守りなどの支援サービスに使う。"
    },
    en: {
      title: "Putting Personal Data to Use",
      sub: "Managed by the person, used only as they agree.",
      body: "People keep their own data and decide who receives it, for what, and how much. We research the decentralized Personal Data Stores (PDS) and the consent design this needs. Within the agreed range, the data serves Personal AI and support services such as community care for older people."
    },
    kw: ["PDS", "Consent", "Privacy by Design", "Governance"],
  },
];

// ── 見出しと、5 枚の布 (hero-loom.jsx) ──────────────────────────────────────
// LAB_HEADLINE   研究方針の見出し。句ごとに分けてあり、句の境目でだけ改行する。
// LAB_LOOM_FIVE  最初の画面で織っている 5 つの場面。札は「技術」と「現場」の 2 段。
//                id は研究のカード（LAB_PROJECTS_LIST）と同じで、絵は assets/images/loom/scene-<id>.webp。
window.LAB_HEADLINE = {
  ja: ["あなたを理解し、", "暮らしに溶け込む", "AIを、研究する。"],
  en: ["We research AI ", "that understands you ", "and blends into everyday life."],
};
window.LAB_LOOM_FIVE = [
  { id: "housing",     ja: { tech: "VR・LiDAR", place: "住まい" },       en: { tech: "VR and LiDAR", place: "Homes" } },
  { id: "graphdoc",    ja: { tech: "グラフ文書", place: "学び合い" },    en: { tech: "Graph documents", place: "Learning together" } },
  { id: "coral",       ja: { tech: "画像認識", place: "サンゴ" },        en: { tech: "Image recognition", place: "Corals" } },
  { id: "acupuncture", ja: { tech: "症例データ", place: "鍼灸" },        en: { tech: "Case data", place: "Acupuncture" } },
  { id: "study",       ja: { tech: "パーソナル AI", place: "学習計画" }, en: { tech: "Personal AI", place: "Study plans" } },
];

// ── 研究の現場 ──────────────────────────────────────────────────────────────
//   プロジェクトの一覧は、この現場ごとに分けて並ぶ。
window.LAB_PLACES = [
  { id: "home",        ja: "住まい・リハビリ", en: "Homes and rehabilitation" },
  { id: "learning",    ja: "学び・学び直し",   en: "Learning" },
  { id: "coral",       ja: "サンゴ",           en: "Corals" },
  { id: "acupuncture", ja: "鍼灸",             en: "Acupuncture" },
  { id: "community",   ja: "地域の見守り",     en: "Community care" },
  { id: "life",        ja: "暮らしの支援",     en: "Everyday life" },
  { id: "work",        ja: "仕事と地域",       en: "Work and communities" },
  { id: "music",       ja: "音楽",             en: "Music" },
];

// ── Active research projects (rendered after LAB_THEMES, grouped by place) ──
//   Compact entries: partner / context tag, title, 1–3 sentence body, keywords.
//   place は LAB_PLACES の id。tech は使う技術（LAB_THEMES の id。無ければ []）で、
//   研究マップの線にもなる。links は任意（{ ja, en, hrefJa, hrefEn }）、
//   figure は任意（卒業研究の図。LAB_INFOGRAPHICS の src のファイル名）。
window.LAB_PROJECTS_LIST = [
  {
    id: "housing",
    place: "home",
    tech: ["sense"],
    partnerJa: "作業療法士の大学教員と共同研究",
    partnerEn: "Joint research with an occupational therapy faculty member",
    titleJa: "VR と AI を活用した、作業療法士のための住空間評価支援",
    titleEn: "Home assessment for occupational therapists with VR and AI",
    bodyJa:
      "LiDAR で 3D モデル化した住空間を VR で体験し、見ている場所について AI とマルチモーダルに対話できる支援ツールを開発。退院後の住まいについて、離れた場所にいる人どうしで話し合うための使い方も研究している（2026 年に学会で発表）。",
    bodyEn:
      "A support tool for exploring a LiDAR-scanned home in VR while talking with a multimodal AI about what is in view. We also study its use in reaching agreement remotely on a patient's home after discharge (presented in 2026).",
    kw: ["LiDAR", "VR", "Occupational Therapy"],
    figure: "03-vr-ai-housing-eval.png",
  },
  {
    id: "dementia-care",
    place: "home",
    tech: [],
    partnerJa: "作業療法士の大学教員との共同研究",
    partnerEn: "Joint research with occupational therapy faculty",
    titleJa: "認知症ケアを学ぶ人の、つまずきを見つける",
    titleEn: "Finding where learners of dementia care get stuck",
    bodyJa:
      "認知症ケアを学ぶ人がどこでつまずくかを、書いた文章から自然言語処理で見つける研究。作業療法士 13 名と学生 11 名の記述を比べると、学び始めの人は、本人に残っている力や社会とのつながりを見落としやすかった。2024 年の論文で、2025 年にヒューマンインタフェース学会の論文賞を受けた。",
    bodyEn:
      "We use natural language processing on written descriptions to find where people learning dementia care get stuck. Comparing 13 occupational therapists with 11 students showed that beginners tend to overlook a person's remaining abilities and social connections. The 2024 paper received the Human Interface Society's paper award in 2025.",
    kw: ["Dementia", "NLP", "Occupational Therapy"],
  },
  {
    id: "graphdoc",
    place: "learning",
    tech: ["graphdoc"],
    partnerJa: "国際会議論文（2023・2024）",
    partnerEn: "Conference papers, 2023 and 2024",
    titleJa: "グラフ文書を一緒に作る学習の支援",
    titleEn: "Learning by composing graph documents together",
    bodyJa:
      "何人かで 1 つのグラフ文書を編集し、考えのつながりを見せ合いながら学ぶ環境を作っている。協働で作ると効率がよく、余分な手間をかけずに批判的思考力が高まることを、2024 年の論文で報告した。社会人のグループでも文章と比べ、自分たちの作った文書への満足度が高く、ほかの人の文書も理解しやすい可能性が見えてきた。鍼灸師向けのオンライン学習での使い方も検討している。",
    bodyEn:
      "An environment where several people edit one graph document and learn by showing each other how their ideas connect. Our 2024 paper reported that composing together is efficient and strengthens critical-thinking skills at no extra cost. Trials with groups of working adults suggest that, compared with plain text, they are more satisfied with what they make and find one another's documents easier to understand. We are also looking at online learning for acupuncturists.",
    kw: ["Graph Documents", "Collaboration", "Critical Thinking"],
  },
  {
    id: "study",
    place: "learning",
    tech: ["pai"],
    partnerJa: "2025 年度 卒業研究",
    partnerEn: "Graduation research, FY2025",
    titleJa: "個人に合わせた学習計画の支援",
    titleEn: "Study planning for each learner",
    bodyJa:
      "得意・不得意や集中しやすい時間帯などの個人特性と、カレンダーの予定を LLM が合わせて読み、「いつ、何をするか」を具体的な時間帯まで提案するシステム。",
    bodyEn:
      "An LLM reads personal traits, such as strengths and hours of best focus, together with the calendar, and proposes what to do and when, down to the time slot.",
    kw: ["LLM", "Personal Traits", "Calendar"],
    figure: "01-llm-learning-planner.png",
  },
  {
    id: "coral",
    place: "coral",
    tech: ["sense"],
    partnerJa: "玉川学園中学部 サンゴ研究部と連携",
    partnerEn: "With the Tamagawa Gakuen Coral Research Club",
    titleJa: "サンゴ養殖支援サービスアプリの開発",
    titleEn: "Coral aquaculture support app",
    bodyJa:
      "沖縄県伊江島のサンゴを学園の水槽で育てる部員と一緒に、育成の記録とサンゴの学びを支える研究。写真から種を推定し、その根拠を示しながら見分け方を学べるアプリや、スマートフォンの LiDAR で 1 株ずつ 3D に記録する方法を作っている。2026 年は台湾サンゴ礁国際会議と日本サンゴ礁学会で発表した。",
    bodyEn:
      "With club members who raise corals from Ie Island, Okinawa, in the school's tanks, we support growth records and learning: an app that suggests the species from a photo and shows the evidence, and a way to record each colony in 3D with a smartphone's LiDAR. In 2026 we presented at the Taiwan International Symposium on Coral Reefs and the Japanese Coral Reef Society.",
    kw: ["Education", "Image Recognition", "LiDAR"],
    links: [
      { ja: "共同研究サイト", en: "Project site", hrefJa: "https://brightwaltz.github.io/coral/", hrefEn: "https://brightwaltz.github.io/coral/en.html" },
    ],
    figure: "11-coral-id-system.png",
  },
  {
    id: "acupuncture",
    place: "acupuncture",
    tech: ["pds"],
    partnerJa: "鍼灸師・鍼灸院との共同研究",
    partnerEn: "Joint research with acupuncturists and their clinics",
    titleJa: "鍼灸院の症例データベースと、患者の実態調査",
    titleEn: "A case database and patient surveys in acupuncture clinics",
    bodyJa:
      "鍼灸院を訪れた筋骨格痛の患者の症例を、電子システムで同じ形に記録して集め、臨床研究や教育に使える基盤を作っている。患者のうつや不安の状態も、鍼灸師と共同で調べてきた（学会発表 2022〜2025 年）。2026 年の論文では、10 の鍼灸院に通う 470 人について報告した。将来は AI で症状を分類することも見据え、記録の形をそろえている。",
    bodyEn:
      "We collect cases of musculoskeletal pain from acupuncture clinics in one shared electronic format, as a basis for clinical research and education. With acupuncturists we have also surveyed depression and anxiety among patients (conference reports 2022–2025); our 2026 paper reports on 470 people visiting 10 clinics. The records are structured so that AI could classify symptoms in the future.",
    kw: ["Clinical", "Database", "Acupuncture", "Survey"],
  },
  {
    id: "pds-app",
    place: "community",
    tech: ["pds"],
    partnerJa: "南アルプス市での事例研究（iOS・Android・macOS 対応）",
    partnerEn: "Case study in Minami-Alps City (iOS, Android, macOS)",
    titleJa: "自分のデータを自分で管理し、地域の見守りに役立てるアプリ",
    titleEn: "An app for managing your own data, to support community care",
    bodyJa:
      "自分のデータを記録し、誰に、何のために見せるかを自分で決めるアプリ。読めるのは同意した相手だけで、いつ使われたかも後から確かめられる。地域で高齢者を見守る活動に役立てる研究を進め、南アルプス市での活動を事例研究として 2026 年に論文にした。半年の実証で専門家への相談は 14 件にとどまり、アプリに加えて、対面の機会と運営側からの声かけが要ると分かった。将来は、パーソナル AI がこのデータをもとに手助けする形につなげる。",
    bodyEn:
      "Record your own data and decide who may see it and for what. Only those you agreed to can read it, and you can check later when it was used. We study how the app can help communities watch over their older residents, and a case study of the activity in Minami-Alps City, Yamanashi, was published as a paper in 2026. In six months only 14 consultations reached the specialists, which showed that the app also needs face-to-face occasions and outreach from the organizers. In the future, a Personal AI will draw on this data to help you.",
    kw: ["PDS", "Consent", "Aging Society", "Flutter"],
  },
  {
    id: "parenting",
    place: "life",
    tech: ["pai", "pds"],
    partnerJa: "関連団体と連携",
    partnerEn: "With partner organizations",
    titleJa: "パーソナル情報を活用した対話型の子育て支援",
    titleEn: "Conversational parenting support using personal information",
    bodyJa:
      "子どもの年齢や通っている園など、個別の状況に合わせた回答を 24 時間提供する対話型 AI システム。個人情報を守るため、ローカル LLM と RAG で実装。",
    bodyEn:
      "A conversational AI that answers around the clock according to each family's situation, such as the child's age and nursery. To protect personal information it runs on a local LLM with RAG.",
    kw: ["Local LLM", "RAG", "Parenting"],
    figure: "08-parenting-ai-architecture.png",
  },
  {
    id: "shopping",
    place: "life",
    tech: ["pai"],
    partnerJa: "当事者の方々と連携",
    partnerEn: "With people who have visual impairments",
    titleJa: "視覚障害者向けの買い物支援アプリ",
    titleEn: "Shopping support for people with visual impairments",
    bodyJa:
      "買い物の前に、在庫の確認と買い物リストづくりを音声の対話だけで行うアプリ「LisTalk」を開発。店内での商品の購入を、物体認識（YOLO）と音声案内で支援するアプリも開発。",
    bodyEn:
      "LisTalk checks what is at home and makes the shopping list by voice alone, before the trip. We also built an app that supports in-store shopping with object recognition (YOLO) and voice guidance.",
    kw: ["YOLO", "Voice", "Accessibility"],
    figure: "16-vi-shopping-support.png",
  },
  {
    id: "manawakari",
    place: "life",
    tech: ["pai"],
    partnerJa: "LINE 公式アカウント「ものわかりの良い上司」",
    partnerEn: "LINE bot “The Understanding Boss”",
    titleJa: "気軽に相談できる共感型 AI ボット",
    titleEn: "Empathetic conversational bot for everyday worries",
    bodyJa:
      "学生や利用者の悩みを柔らかく受け止め、共感的に返答する AI エージェント。LINE を窓口に ChatGPT で自然な対話を実現。公開アカウントとして配信中。",
    bodyEn:
      "An always-on LINE bot that listens to small worries and responds empathetically. ChatGPT powers the conversation; deployed as a public LINE account.",
    kw: ["LINE", "Empathy", "ChatGPT", "Mental Wellness"],
  },
  {
    id: "heroic",
    place: "work",
    tech: ["sense"],
    partnerJa: "株式会社 HEROIC 共同研究",
    partnerEn: "Joint research with HEROIC, Inc.",
    titleJa: "マルチモーダルセンシングによる人的資本エンゲージメント評価",
    titleEn: "Engagement assessment via multimodal sensing for human-capital visualization",
    bodyJa:
      "企業の競争力と持続成長の源泉となる「人的資本」のエンゲージメントを、生体・行動・環境センシング情報から定量評価する手法を開発。人材戦略や投資判断に活用できる新しいフレームワークの構築を目指す。",
    bodyEn:
      "Develops a method to quantitatively assess the engagement of human capital — a key driver of corporate competitiveness — by combining biometric, behavioral and environmental sensing into a single framework usable for HR strategy and investment decisions.",
    kw: ["Engagement", "Multimodal", "Human Capital"],
  },
  {
    id: "sawaru",
    place: "work",
    tech: ["sense"],
    partnerJa: "東京藝術大学 × 萩 × 筑波技術大学 × 玉川大学（2026）",
    partnerEn: "Tokyo Univ. of the Arts × Hagi × Tsukuba Tech × Tamagawa (2026)",
    titleJa: "「さわるかたち みるかたち」展",
    titleEn: "“Forms to Touch, Forms to See” exhibition",
    bodyJa:
      "地域中核事業 J-PEAKS「視覚・聴覚障がい × AI × アート」の一環として、山口県・萩市の明倫学舎で開催された展覧会に協力者として参画。3D プリント・センシングを用いた触れる造形を通じ、萩焼の新たな可能性と多様な人々のつながりを探った（2026.3.29–4.29）。",
    bodyEn:
      "Joined as a collaborator in the J-PEAKS regional initiative “Accessibility × AI × Art” exhibition at Meirin Gakusha, Hagi. Through 3D-printed and sensor-driven tactile pieces, the project explored new dimensions of Hagi-yaki ceramics with a diverse audience (29 Mar – 29 Apr 2026).",
    kw: ["Accessibility", "Art × AI", "3D Print", "Hagi-yaki"],
  },
  {
    id: "arcade",
    place: "work",
    tech: [],
    partnerJa: "ゲームセンター企業 連携アプリ",
    partnerEn: "Arcade-operator collaboration",
    titleJa: "LINE × ChatGPT による現場トラブル即時解決",
    titleEn: "On-site troubleshooting via LINE × ChatGPT",
    bodyJa:
      "店舗内 QR コードから LINE 経由で AI にアクセスし、ChatGPT がトラブルシュートを対話的に支援する仕組み。現場スタッフの負担を軽減しつつ、利用者の満足度を高める設計。",
    bodyEn:
      "QR codes in arcades open a LINE bot that walks users through troubleshooting via ChatGPT — reducing on-floor staff load while raising customer satisfaction.",
    kw: ["LINE", "ChatGPT", "Field Ops", "QR"],
  },
  {
    id: "match",
    place: "work",
    tech: [],
    partnerJa: "企業マッチング対話システム",
    partnerEn: "Enterprise–user matching dialog",
    titleJa: "RAG × LINE による最適マッチング",
    titleEn: "LINE-fronted matching with RAG",
    bodyJa:
      "LINE をフロントに、ChatGPT / Claude による推論を Azure AI Search の RAG で補強。企業情報とユーザ希望を文脈検索し、適合度の高い提案を生成することで人材・サービス・製品のマッチング効率を高める。",
    bodyEn:
      "A LINE-fronted dialog system that combines ChatGPT/Claude reasoning with Azure AI Search–based retrieval-augmented generation, surfacing high-fit matches across talent, services and products.",
    kw: ["RAG", "Azure AI Search", "LINE", "Matching"],
  },
  {
    id: "nox",
    place: "music",
    tech: ["sense"],
    partnerJa: "XR 作品（2026）",
    partnerEn: "XR work, 2026",
    titleJa: "イマーシブ作品『Nox』の音楽",
    titleEn: "Music for the immersive work “Nox”",
    bodyJa:
      "ナカダリオ監督の XR 作品『Nox』で、柴田が brightwaltz の名義で音楽を担当した。第 83 回ヴェネチア国際映画祭の Venice Immersive Competition に正式選出され、高雄国際映画祭の XR コンペティション部門などにも選ばれた。",
    bodyEn:
      "Shibata composed the music, as brightwaltz, for Rio Nakada's XR work “Nox”, an official selection of the Venice Immersive Competition at the 83rd Venice International Film Festival. It was also selected for the XR competition at the Kaohsiung Film Festival, among others.",
    kw: ["XR", "Immersive", "Music"],
  },
];

// ── Research-map graph (node-link, for D3 force) ────────────────────────────
window.LAB_GRAPH = {
  nodes: [
    // theme nodes (4)
    { id: "sense", group: "theme", ja: "XR と空間の計測", en: "XR & Sensing" },
    { id: "graphdoc", group: "theme", ja: "グラフ文書", en: "Graph Documents" },
    { id: "pai", group: "theme", ja: "パーソナル AI", en: "Personal AI" },
    { id: "pds", group: "theme", ja: "パーソナルデータ", en: "Personal Data" },
    // keyword nodes
    { id: "kw-pds", group: "keyword", ja: "PDS（分散管理）", en: "PDS" },
    { id: "kw-slm", group: "keyword", ja: "小規模言語モデル", en: "SLM" },
    { id: "kw-consent", group: "keyword", ja: "同意", en: "Consent" },
    { id: "kw-rag", group: "keyword", ja: "RAG", en: "RAG" },
    { id: "kw-llm", group: "keyword", ja: "LLM", en: "LLM" },
    { id: "kw-line", group: "keyword", ja: "LINE", en: "LINE" },
    { id: "kw-xr", group: "keyword", ja: "XR・VR", en: "XR / VR" },
    { id: "kw-lidar", group: "keyword", ja: "LiDAR", en: "LiDAR" },
    { id: "kw-dementia", group: "keyword", ja: "認知症", en: "Dementia" },
    { id: "kw-eng", group: "keyword", ja: "エンゲージメント", en: "Engagement" },
    { id: "kw-recur", group: "keyword", ja: "学び直し", en: "Recurrent Edu." },
    { id: "kw-collab", group: "keyword", ja: "協働", en: "Collaboration" },
    { id: "kw-acc", group: "keyword", ja: "アクセシビリティ", en: "Accessibility" },
    // paper nodes
    { id: "p-slmpai", group: "paper", ja: "SLM とパーソナル AI ’25", en: "SLM × PAI '25" },
    { id: "p-graph24", group: "paper", ja: "グラフ文書の協働作成 ’24", en: "Graph-Doc '24" },
    { id: "p-class24", group: "paper", ja: "生成 AI の授業デザイン ’24", en: "Gen-AI Class '24" },
    { id: "p-elder", group: "paper", ja: "高齢者の地域交流 ’25", en: "Elder SNS '25" },
    { id: "p-care", group: "paper", ja: "認知症の多視点観察 ’17", en: "Dementia obs. '17" },
    { id: "p-care24", group: "paper", ja: "認知症ケアの学び ’24", en: "Dementia edu. '24" },
    { id: "p-minami26", group: "paper", ja: "見守りの事例研究 ’26", en: "Community care '26" },
    { id: "p-acu26", group: "paper", ja: "鍼灸院の患者調査 ’26", en: "Acupuncture '26" },
    { id: "p-coral26", group: "paper", ja: "サンゴの学びの連携 ’26", en: "Coral edu. '26" },
    // project nodes (active projects from LAB_PROJECTS_LIST + KAKEN grants)
    { id: "p-heroic", group: "project", ja: "人的資本エンゲージメント", en: "HEROIC Engagement" },
    { id: "p-coral", group: "project", ja: "サンゴの学習支援", en: "Coral × AI" },
    { id: "p-sawaru", group: "project", ja: "さわるかたち展 ’26", en: "Sawaru Art '26" },
    { id: "p-arcade", group: "project", ja: "ゲームセンター支援", en: "Arcade LINE" },
    { id: "p-match", group: "project", ja: "企業マッチング", en: "Matching RAG" },
    { id: "p-manawakari", group: "project", ja: "LINE の相談ボット", en: "LINE Wellness" },
    { id: "p-pds-app", group: "project", ja: "PDS アプリと見守り", en: "PDS app for care" },
    { id: "p-acupuncture", group: "project", ja: "鍼灸の症例 DB", en: "Acupuncture DB" },
    { id: "p-study", group: "project", ja: "学習計画の支援", en: "Study planning" },
    { id: "p-parenting", group: "project", ja: "子育て相談", en: "Parenting support" },
    { id: "p-shopping", group: "project", ja: "買い物支援", en: "Shopping support" },
    { id: "p-housing", group: "project", ja: "住空間評価", en: "Home assessment" },
    { id: "p-dementia-care", group: "project", ja: "認知症ケアの学び", en: "Dementia care learning" },
    { id: "p-graphdoc", group: "project", ja: "グラフ文書の学び合い", en: "Graph-Doc learning" },
    { id: "p-nox", group: "project", ja: "音楽：Nox ’26", en: "Music: Nox '26" },
    { id: "p-lidar", group: "project", ja: "科研費：在宅の LiDAR", en: "KAKEN: LiDAR Home" },
    { id: "p-recur", group: "project", ja: "科研費：グラフ文書", en: "KAKEN: Graph-Doc" },
  ],
  links: [
    // 技術 ↔ プロジェクト（各プロジェクトの tech から作る）
    ...window.LAB_PROJECTS_LIST.flatMap((p) => p.tech.map((t) => [t, `p-${p.id}`])),
    // 技術 ↔ キーワード・論文・科研費
    ["sense", "kw-xr"], ["sense", "kw-lidar"], ["sense", "kw-dementia"], ["sense", "kw-eng"],
    ["sense", "p-care"], ["sense", "p-lidar"],
    ["graphdoc", "kw-collab"], ["graphdoc", "kw-rag"], ["graphdoc", "kw-recur"],
    ["graphdoc", "p-graph24"], ["graphdoc", "p-recur"],
    ["pai", "kw-slm"], ["pai", "kw-llm"], ["pai", "p-slmpai"], ["p-class24", "kw-llm"],
    ["pds", "kw-pds"], ["pds", "kw-consent"], ["pds", "p-elder"],
    // プロジェクト ↔ キーワードなど
    ["p-housing", "kw-xr"], ["p-housing", "kw-lidar"], ["p-housing", "p-lidar"],
    ["p-nox", "kw-xr"], ["p-coral", "kw-lidar"], ["p-heroic", "kw-eng"],
    ["p-graphdoc", "kw-collab"], ["p-graphdoc", "p-graph24"], ["p-graphdoc", "p-recur"],
    ["p-study", "kw-llm"], ["p-parenting", "kw-rag"], ["p-parenting", "kw-llm"],
    ["p-shopping", "kw-acc"], ["p-sawaru", "kw-acc"],
    ["p-arcade", "kw-line"], ["p-arcade", "kw-llm"],
    ["p-match", "kw-line"], ["p-match", "kw-rag"], ["p-match", "kw-llm"],
    ["p-manawakari", "kw-line"], ["p-manawakari", "kw-llm"],
    ["p-pds-app", "kw-pds"], ["p-pds-app", "kw-consent"], ["p-pds-app", "p-elder"],
    ["p-dementia-care", "kw-dementia"], ["p-dementia-care", "p-care24"],
    ["p-pds-app", "p-minami26"], ["p-acupuncture", "p-acu26"], ["p-coral", "p-coral26"],
    // 4 つの技術どうし
    ["sense", "graphdoc"], ["graphdoc", "pai"], ["pai", "pds"], ["pds", "sense"],
  ].map(([s, t]) => ({ source: s, target: t })),
};

// ── Publications (selected; sourced from researchmap) ───────────────────────
// NOTE: 現バージョンでは researchmap への CTA カードに統一しているため、
// このリストはサイト内ではレンダリングしていません。将来一覧表示に戻すなら、
// sections.jsx の Publications() を旧版に差し戻してください。
// pick を付けたものが「代表の成果」として、この並びのまま画面に出る。入れ替えは pick を付け外しする。
//   pick.ja / pick.en = { kind: 種類, note: 何が分かったか（1 文）}。titleEn は公式の英題があるときだけ。
//   学生が著者にいるものは authors を書かず、researchmap に任せる。
window.LAB_PUBLICATIONS = [
  {
    year: 2026, type: "paper", peer: true,
    title: "南アルプス市におけるパーソナルデータアプリを活用した高齢者見守り活動の事例研究",
    titleEn: "A Study on Utilizing a Personal Data Application for Elderly Monitoring System in Minami Alps City",
    authors: "津村 育子, 柴田 健一, 高橋 温志",
    venue: "情報社会学会誌 21(1) 45–56",
    tags: ["pai", "service"],
    link: "https://infosocio.org/archives/paper/vol21no1-4",
    pick: {
      ja: { kind: "研究ノート", note: "51 人が参加した見守りの実証から、アプリに加えて、対面の機会と運営側からの声かけが要ることを示した。" },
      en: { kind: "Research note", note: "A trial with 51 participants showed that an app needs face-to-face contact and active outreach alongside it." },
    },
  },
  {
    year: 2026, type: "paper", peer: true,
    title: "Mental Health Profiles in Community Acupuncture Clinics in Japan: A Multicenter Exploratory Cross-Sectional Study",
    venue: "Medical Acupuncture",
    tags: ["sense"],
    link: "https://doi.org/10.1177/19336586261489226",
    pick: {
      ja: { kind: "論文", note: "10 の鍼灸院に通う 470 人について、うつと不安の状態を調べた。" },
      en: { kind: "Journal", note: "A survey of depression and anxiety among 470 patients at 10 acupuncture clinics." },
    },
  },
  {
    year: 2026, type: "proc", peer: true, first: true,
    title: "Coral Reef Conservation and Science Education Through A School–university Partnership: Hands-on Aquaculture, AI-based Species Identification, and Digital Learning Support",
    venue: "3rd Taiwan International Symposium on Coral Reefs",
    tags: ["learn", "sense"],
    link: "https://researchmap.jp/brightwaltz/published_papers/55000149",
    pick: {
      ja: { kind: "国際会議", note: "中学生と大学生が一緒に、サンゴの養殖と、AI を使った種の見分けの学習に取り組む。" },
      en: { kind: "Conference", note: "Junior high and university students work together on coral aquaculture and AI-supported species identification." },
    },
  },
  {
    year: 2026, type: "misc", peer: true,
    title: "VRとLiDARを活用した在宅環境評価および遠隔合意形成支援システムの構築",
    venue: "第31回日本バーチャルリアリティ学会大会",
    tags: ["sense"],
    link: "https://researchmap.jp/brightwaltz/misc/55001619",
    pick: {
      ja: { kind: "学会発表", note: "LiDAR で写し取った家に VR で入り、離れた場所にいる人どうしで住まいを確かめ、話し合う。" },
      en: { kind: "Talk", note: "People in different places enter a LiDAR scan of a home in VR, check it and discuss it together." },
    },
  },
  {
    year: 2025, type: "proc", peer: true, first: true,
    title: "Health Literacy, Privacy Concerns, and Digital-Recommendation Engagement in Forming Local Hobby Circles among Japanese Older Adults",
    authors: "Kenichi Shibata, Ikuko Tsumura, Koiti Hasida",
    venue: "BSA Medical Sociology Conference 2025",
    tags: ["pai", "sense"],
    link: "https://researchmap.jp/brightwaltz/published_papers/51799937",
  },
  {
    year: 2025, type: "proc", peer: true,
    title: "An Attempt at Self-Analysis and Structuring Leading to Remission in Bipolar II Disorder",
    authors: "Mana Yonekura, Kenichi Shibata, Yuto Matsuura",
    venue: "27th Annual Conference of the International Society for Bipolar Disorders",
    tags: ["graphdoc"],
    link: "https://researchmap.jp/brightwaltz/published_papers/51799941",
  },
  {
    year: 2025, type: "proc", peer: true,
    title: "Charting the future: An experimental investigation of a chart tool's potential to support science fiction prototyping workshops",
    authors: "Tomoya Minegishi, Miwa Nishinaka, Kenichi Shibata, Kenji Nakamura, Dohjin Miyamoto, Atsuya Fujimoto, Hirotaka Osawa",
    venue: "Social Sciences & Humanities Open, 12, 102258",
    tags: ["graphdoc", "service"],
    link: "https://researchmap.jp/brightwaltz/published_papers/51799949",
  },
  {
    year: 2025, type: "paper", first: true,
    title: "小規模言語モデルによるパーソナル AI の展望",
    authors: "柴田 健一, 松原 勇介, 橋田 浩一",
    venue: "人工知能 40(3) 337–344",
    tags: ["pai"],
    link: "https://doi.org/10.11517/jjsai.40.3_337",
    pick: {
      ja: { kind: "解説", note: "手元で動く小規模言語モデルで、その人の文脈に合わせて支えるパーソナル AI を展望した。" },
      en: { kind: "Review article", note: "An outlook on personal AI that runs on small local language models and works within each person's context." },
    },
  },
  {
    year: 2024, type: "paper", peer: true,
    title: "作業療法的思考に基づく認知症支援者教育プログラムの構築に向けた学習者のつまづき評価システムの検証",
    titleEn: "Validation of a Learner's Stumbling Assessment System in Constructing an Education Program for Experts of Dementia Care based on Occupational Therapy Thinking",
    authors: "川﨑 一平, 丸山 大智, 石川 翔吾, 柴田 健一, 寺村 晃, 桐山 伸也",
    venue: "ヒューマンインタフェース学会論文誌 26(4) 379–390",
    tags: ["learn", "sense"],
    link: "https://www.jstage.jst.go.jp/article/his/26/4/26_379/_article/-char/ja",
    pick: {
      ja: { kind: "論文（学会論文賞）", note: "認知症ケアを学ぶ人がどこでつまずくかを、書いた文章から見つける仕組みを確かめた。" },
      en: { kind: "Journal (Paper Award)", note: "Tested a way to find, from what learners write, where people studying dementia care stumble." },
    },
  },
  {
    year: 2024, type: "proc", peer: true,
    title: "Collaborative Graph-Document Composition is Efficient and Enhances Critical-Thinking Skills Without Extra Cost",
    authors: "Kôiti Hasida, Zilian Zhang, Zifan Yao, V. V. Karilas, Shitao Fang, Kuanghuan Tan, Kenichi Shibata, Yusuke Matsubara",
    venue: "Lecture Notes in Computer Science 462–466",
    tags: ["graphdoc", "learn"],
    link: "https://doi.org/10.1007/978-3-031-71291-3_39",
    pick: {
      ja: { kind: "国際会議", note: "グラフ文書を一緒に作ると、文章で作るより効率がよく、高校の授業では批判的思考力も高まった。" },
      en: { kind: "Conference", note: "Writing graph documents together was more efficient than writing text, and improved critical thinking in high school classes." },
    },
  },
  {
    year: 2024, type: "proc", peer: true,
    title: "A Study on Empowering Elderly Communities with Social Networking Services for Secure Aging in Place",
    authors: "Ikuko Tsumura, Kenichi Shibata, Atsushi Takahashi, Koiti Hasida",
    venue: "BERA Conference & WERA Focal Meeting 2024",
    tags: ["pai", "service"],
    link: "https://researchmap.jp/brightwaltz/published_papers/48651701",
  },
  {
    year: 2024, type: "proc", peer: true, first: true,
    title: "A Study on Online Local Community Design to Improve Health Literacy of the Elderly — Minami Alps City",
    authors: "Kenichi Shibata, Ikuko Tsumura, Koiti Hasida",
    venue: "BSA Annual Conference 2024",
    tags: ["pai", "sense"],
    link: "https://researchmap.jp/brightwaltz/published_papers/48651695",
  },
  {
    year: 2024, type: "paper", peer: true, first: true,
    title: "文章生成 AI を活用した授業デザインの提案と実践",
    authors: "柴田 健一",
    venue: "玉川大学工学部紀要 (59) 19–25",
    tags: ["learn"],
    link: "https://researchmap.jp/brightwaltz/published_papers/46953479",
  },
  {
    year: 2023, type: "proc", peer: true, first: true,
    title: "Information Sharing Environment with Self-Management of Personal Data by Decentralized PDS for Supporting the Elderly",
    authors: "Kenichi Shibata, Ikuko Tsumura, Koiti Hasida",
    venue: "BSA Annual Conference 2023",
    tags: ["pai", "service"],
    link: "https://researchmap.jp/brightwaltz/published_papers/46851065",
  },
  {
    year: 2023, type: "proc", peer: true, first: true,
    title: "Collaborative Learning Support Environment Utilizing Graph Documents",
    authors: "Kenichi Shibata, Shuichi Aono",
    venue: "RISP International Workshop on Nonlinear Circuits, Communications and Signal Processing (NCSP)",
    tags: ["graphdoc", "learn"],
    link: "https://researchmap.jp/brightwaltz/published_papers/46851055",
  },
  {
    year: 2017, type: "paper", peer: true,
    title: "介護関係者の多視点観察情報に基づく認知症評価システム",
    authors: "柴田 健一, 石川 翔吾, 玉井 顯, 竹林 洋一",
    venue: "ヒューマンインタフェース学会論文誌 19(1) 41–50",
    tags: ["sense"],
    link: "https://researchmap.jp/brightwaltz/published_papers/18860911",
  },
  {
    year: 2016, type: "proc", peer: true,
    title: "Interprofessional Collaborative System to Raise Awareness and Understanding of Dementia using an Action Observation Method",
    authors: "Kenichi Shibata, Naoki Kamiya, Shogo Ishikawa, Hideki Ueno, Akira Tamai, Yoichi Takebayashi",
    venue: "AAAI Spring Symposia 2016",
    tags: ["sense"],
    link: "https://researchmap.jp/brightwaltz/published_papers/46850954",
  },
  {
    year: 2015, type: "award",
    title: "学生奨励賞:「認知症ケアにおける AOS を活用した介護スタッフと家族のための情報共有」",
    authors: "柴田 健一",
    venue: "人工知能学会",
    tags: ["sense"],
    link: "https://researchmap.jp/brightwaltz/awards/1784266",
  },
  {
    year: 2013, type: "award",
    title: "創造科学技術大学院長賞",
    authors: "柴田 健一",
    venue: "静岡大学創造科学技術大学院",
    tags: [],
    link: "https://researchmap.jp/brightwaltz/awards/1718550",
  },
];

// ── 関わっているプロジェクト ────────────────────────────────────────────────
// 業績の節の下に並ぶ。科研費の題は KAKEN の正式な題に合わせる。
window.LAB_PROJECTS = [
  {
    ja: { fund: "科研費 基盤研究 (C)", title: "LiDARによって3次元化した在宅環境情報の臨床利用に関する研究", term: "2024〜2026 年度", role: "研究分担者（代表：京都橘大学 川﨑一平）" },
    en: { fund: "JSPS KAKENHI (C)", title: "Study on the Clinical Utilization of 3D-modeled Home Environment Information by LiDAR", term: "FY2024–2026", role: "Co-investigator (PI: Ippei Kawasaki, Kyoto Tachibana University)" },
    href: "https://kaken.nii.ac.jp/grant/KAKENHI-PROJECT-24K14393/",
  },
  {
    ja: { fund: "科研費 若手研究", title: "リカレント教育のためのグラフ文書を用いたデータ駆動型の学習環境構築", term: "2023〜2025 年度（終了）", role: "研究代表者" },
    en: { fund: "JSPS KAKENHI, Early-Career Scientists", title: "A data-driven learning environment with graph documents for recurrent education", term: "FY2023–2025 (completed)", role: "Principal investigator" },
    href: "https://kaken.nii.ac.jp/grant/KAKENHI-PROJECT-23K17020/",
  },
  {
    ja: { fund: "小原國芳教育学術奨励基金", title: "サンゴ保全活動を高度化するための支援アプリ開発", term: "2025 年〜", role: "玉川学園中学部 サンゴ研究部と連携" },
    en: { fund: "Kuniyoshi Obara Education and Research Fund, Tamagawa", title: "Support apps for advancing coral conservation", term: "2025–", role: "With the Tamagawa Gakuen Coral Research Club" },
  },
  {
    ja: { fund: "共同研究", title: "開業鍼灸院の患者実態調査と、筋骨格痛の症例データベース", term: "2021 年〜", role: "鍼灸師・鍼灸院と共同" },
    en: { fund: "Joint research", title: "Patient surveys and a musculoskeletal pain case database at acupuncture clinics", term: "2021–", role: "With acupuncturists and their clinics" },
  },
  {
    ja: { fund: "共同研究", title: "人的資本可視化のためのマルチモーダルセンシング", role: "株式会社 HEROIC と共同" },
    en: { fund: "Joint research", title: "Multimodal sensing to visualize human capital", role: "With HEROIC, Inc." },
  },
  {
    ja: { fund: "理化学研究所 革新知能統合研究センター", title: "個人が自分で管理する、分散型パーソナルデータの研究", term: "2023 年〜", role: "客員研究員" },
    en: { fund: "RIKEN Center for Advanced Intelligence Project", title: "Decentralized personal data managed by each person", term: "2023–", role: "Visiting scientist" },
  },
];

// researchmap の件数。直すときは i18n の pubs.asOf の年月も合わせる。
window.LAB_RECORD_COUNTS = { paper: 26, misc: 88, award: 4, grant: 6 };

// ── Infographics gallery ────────────────────────────────────────────────────
// Each item belongs to a 年度 (FY).  Items are grouped by year in the UI;
// add a new image by dropping a file into assets/images/infographics/ and
// appending a row here with the matching year.
window.LAB_INFOGRAPHICS = [
  {
    src: "assets/images/infographics/01-llm-learning-planner.png",
    titleJa: "LLM で「いつ、何を」を自動解決",
    titleEn: "LLM-driven adaptive study planner",
    sumJa: "個人特性 × Google カレンダーを ChatGPT Atlas と統合し、学習計画達成率を有意に向上 (p<0.05)。",
    sumEn: "Integrates personal traits × Google Calendar with ChatGPT Atlas; significantly raises plan-completion rate (p<0.05).",
    year: 2025,
  },
  {
    src: "assets/images/infographics/02-study-planner-overview.png",
    titleJa: "個別最適化学習計画支援システムの全体像",
    titleEn: "Adaptive study planner — system overview",
    sumJa: "学習者の個別特性に応じて計画を立案・伴走する AI 支援システムの構成と狙い。",
    sumEn: "End-to-end overview of an AI study-planner that adapts to each learner's traits and habits.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/03-vr-ai-housing-eval.png",
    titleJa: "VR × AI による住環境評価",
    titleEn: "VR × AI housing-environment assessment",
    sumJa: "VR 空間内のセンシングと AI 解析で、住環境の快適性・安全性を定量評価する取り組み。",
    sumEn: "Quantitative comfort and safety assessment of living spaces via VR sensing and AI analysis.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/04-vr-ai-housing-eval-detail.png",
    titleJa: "VR × AI 住環境評価 — 処理フロー詳細",
    titleEn: "VR × AI housing assessment — detailed pipeline",
    sumJa: "ユーザー入力から評価結果出力までの処理パイプラインを段階別に整理。",
    sumEn: "Step-by-step processing pipeline from user input to evaluation output.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/05-vr-ai-housing-proposal.png",
    titleJa: "VR × AI 住環境 — 改善提案までの拡張",
    titleEn: "VR × AI housing — from evaluation to suggestions",
    sumJa: "評価で終わらず、AI による住環境改善案の自動提案までを射程に入れた拡張版。",
    sumEn: "Extends beyond evaluation: AI auto-suggests concrete improvements to the living space.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/06-chatbot-tone-experiment.png",
    titleJa: "チャットボットの口調比較 — 検証実験",
    titleEn: "Chatbot tone — comparative experiment",
    sumJa: "口調の違いがユーザー体験・印象に与える影響を実験的に検証。",
    sumEn: "Experimentally tests how different chatbot tones shape user experience and perception.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/07-chatbot-tone-analysis.png",
    titleJa: "チャットボット口調 — 比較分析",
    titleEn: "Chatbot tone — analytical study",
    sumJa: "実験結果から、目的・相手別に最適な口調パターンを統計的に分析。",
    sumEn: "Statistical analysis surfacing tone patterns optimal for each purpose and user.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/08-parenting-ai-architecture.png",
    titleJa: "次世代 AI 子育て支援システム — 仕組み",
    titleEn: "Next-gen AI parenting support — architecture",
    sumJa: "家庭内データと専門知見を統合した子育てパートナー AI のアーキテクチャ。",
    sumEn: "Architecture of a parenting-partner AI that integrates household data with expert knowledge.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/09-parenting-ai-system.png",
    titleJa: "次世代 AI 育児支援システム",
    titleEn: "Next-gen AI childcare support",
    sumJa: "発達段階に応じたアドバイス・記録・気づきの可視化を一元化。",
    sumEn: "Unifies developmental-stage advice, daily logs, and insight visualization.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/10-personal-data-parenting-ai.png",
    titleJa: "パーソナルデータを活用した子育て AI",
    titleEn: "Parenting AI powered by personal data",
    sumJa: "本人主権のパーソナルデータをもとに、家庭ごとに最適化された助言を生成。",
    sumEn: "Generates family-specific guidance grounded in user-sovereign personal data.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/11-coral-id-system.png",
    titleJa: "AI によるサンゴ同定学習システム",
    titleEn: "AI-driven coral identification learning system",
    sumJa: "画像認識 AI を用いてサンゴ種の同定を学習できる教育支援システム。観察体験のなかで自然に知識が育つ設計を狙う。",
    sumEn: "Uses image-recognition AI to help students learn coral-species identification through hands-on observation.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/12-coral-id-overview.png",
    titleJa: "サンゴ同定学習システム — 全体像",
    titleEn: "Coral identification — system overview",
    sumJa: "サンゴ同定学習システムの構成要素・データフロー・学習体験を俯瞰的に整理。",
    sumEn: "End-to-end overview of the components, data flow, and learning experience behind the coral identification system.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/13-listalk-shopping.png",
    titleJa: "「LisTalk」買い物支援アプリの開発",
    titleEn: "LisTalk — shopping-assistant app",
    sumJa: "音声入力と AI 対話を組み合わせ、必要なものを「話すだけ」で記録・整理できる買い物支援アプリ。",
    sumEn: "Combines voice input with conversational AI so users can record and organise what they need just by speaking.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/14-group-engagement.png",
    titleJa: "グループ対話のエンゲージメント可視化",
    titleEn: "Visualizing engagement in group conversations",
    sumJa: "発話量・相槌・視線などのマルチモーダル指標から、グループ対話の盛り上がりや関与度を時系列で可視化。",
    sumEn: "Visualizes the flow of engagement over time using multimodal indicators — speaking turns, back-channels, gaze.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/15-emotional-intensity.png",
    titleJa: "心の熱量を可視化する分析手法",
    titleEn: "Quantifying emotional intensity",
    sumJa: "テキスト・声・行動データを統合し、その人の「心の熱量」（情動の強さ）を解析する手法の検討。",
    sumEn: "Fuses textual, vocal and behavioural signals to quantify a person's emotional intensity.",
    year: 2025,
  },
  {
    src: "assets/images/infographics/16-vi-shopping-support.png",
    titleJa: "視覚障害者向け買い物支援アプリ",
    titleEn: "Shopping-support app for the visually impaired",
    sumJa: "商品認識・読み上げ・店内ナビゲーションを統合し、視覚障害のあるユーザーがひとりで買い物を完結できる体験を設計。",
    sumEn: "Combines product recognition, audio descriptions and in-store navigation so visually-impaired users can shop independently.",
    year: 2025,
  },
  // <!-- TODO: タイトル・要約は仮置きです。各卒業研究の正式タイトルと
  //     主要な貢献に合わせて主宰側でレビュー・修正してください。 -->
];

// ── News (front-matter normalized) ──────────────────────────────────────────
// Add a new entry by copying the shape; the most recent goes first.
// link は任意。フッターの「最終更新」は、先頭の date を使う。
window.LAB_NEWS = [
  {
    slug: "2026-12-30-loom-scenes",
    date: "2026-12-30",
    tags: ["site"],
    titleJa: "最初の画面の 5 つの場面を新しくしました",
    titleEn: "The home page has five new scenes.",
    bodyJa: "VR で確かめる住まい、グラフ文書での学び合い、サンゴの画像認識、鍼灸院の症例データ、学習計画を支えるパーソナル AI。研究で使う技術が見える場面に替えました。研究の紹介も、4 つの技術と、それを使う現場ごとに並べ直しています。",
    bodyEn: "A home explored in VR, learning with graph documents, image recognition for corals, case data from acupuncture clinics, and a Personal AI for study plans: the scenes now show the technologies we use. The research section is also reorganized into four technologies and the fields where we use them.",
  },
  {
    slug: "2026-12-26-home-loom",
    date: "2026-12-26",
    tags: ["site"],
    titleJa: "トップページを新しくしました",
    titleEn: "The home page has a new first screen.",
    bodyJa: "布が織り上がるなかで、5 つの暮らしが動きます。子育て・買い物・サンゴ・住まい・学びは、どれも研究室で進めている研究です。",
    bodyEn: "Five scenes of everyday life move inside a cloth as it is woven: parenting, shopping, corals, home and study. Each one is a project in our lab.",
  },
  {
    slug: "2026-12-10-coral-site",
    date: "2026-12-10",
    tags: ["coral", "collab"],
    titleJa: "サンゴの共同研究サイトを公開しました",
    titleEn: "The coral research site is open.",
    bodyJa:
      "玉川学園中学部サンゴ研究部との共同研究をまとめたサイトを公開しました。部員が量ったサンゴの育ちの記録、3D での記録、種を見分けて学ぶアプリ、学会での発表を載せています。",
    bodyEn:
      "A site for our joint research with the Tamagawa Gakuen Coral Research Club is now public: growth records weighed by club members, 3D records, the species-learning app, and conference presentations.",
    link: { ja: "サンゴの共同研究サイト", en: "Coral research site", hrefJa: "https://brightwaltz.github.io/coral/", hrefEn: "https://brightwaltz.github.io/coral/en.html" },
  },
  {
    slug: "2026-11-08-coral-reef-society",
    date: "2026-11-08",
    tags: ["coral", "talk"],
    titleJa: "日本サンゴ礁学会で、サンゴの研究を 3 件発表しました",
    titleEn: "Three talks at the Japanese Coral Reef Society meeting.",
    bodyJa: "3D モデルを使ったサンゴの観察、養殖で株を切り分ける大きさ、中学生が AI と一緒に外国語の論文を読む学びの実践です。玉川学園中学部サンゴ研究部と一緒に進めています。",
    bodyEn: "The topics were observing corals with 3D models, the best size for cutting colonies in aquaculture, and junior high school students reading foreign-language papers together with AI. We work on these with the Tamagawa Gakuen Coral Research Club.",
  },
  {
    slug: "2026-10-minami-alps-paper",
    date: "2026-10",
    tags: ["paper", "pds"],
    titleJa: "地域の見守りの事例研究が、情報社会学会誌に載りました",
    titleEn: "Our case study on community care is published.",
    bodyJa: "南アルプス市で、パーソナルデータのアプリを高齢者の見守りに使った研究です。アプリに加えて、対面の機会と運営側からの声かけが要ることを示しました。",
    bodyEn: "The study used a personal data app to help watch over older residents in Minami-Alps City. It showed that the app also needs face-to-face occasions and outreach from the organizers.",
    link: { ja: "論文を読む", en: "Read the paper", hrefJa: "https://infosocio.org/archives/paper/vol21no1-4", hrefEn: "https://infosocio.org/archives/paper/vol21no1-4" },
  },
  {
    slug: "2026-09-16-acupuncture-paper",
    date: "2026-09-16",
    tags: ["paper", "acupuncture"],
    titleJa: "鍼灸院の患者調査が、Medical Acupuncture に載りました",
    titleEn: "Our survey of acupuncture patients is published in Medical Acupuncture.",
    bodyJa: "10 の鍼灸院に通う 470 人について、うつと不安の状態を調べた研究です。鍼灸師と共同で行いました。",
    bodyEn: "With acupuncturists, we surveyed depression and anxiety among 470 people visiting 10 clinics in Japan.",
    link: { ja: "論文を読む", en: "Read the paper", hrefJa: "https://doi.org/10.1177/19336586261489226", hrefEn: "https://doi.org/10.1177/19336586261489226" },
  },
  {
    slug: "2026-09-08-field-guide",
    date: "2026-09-08",
    tags: ["site", "personal-ai", "consent"],
    titleJa: "トップの図解に「この図について」を追加しました",
    titleEn: "The hero diagram can now explain itself.",
    bodyJa:
      "図だけでは伝わりにくかった部分を、押したときだけ開く 1 枚のパネルにまとめました。" +
      "「仕組み」は図の部品を 7 段階で順に指し、「保存されているもの」は端末に実際に保存されている中身をその場で表示します。" +
      "「研究との関係」では、図の各部分が Personal AI・同意設計・Graph-Document・現場での実証のどれに対応するかを示しています。" +
      "静止時は何も開かず、関心のある方だけが読み進められる作りです。",
    bodyEn:
      "What the picture alone could not say now lives in a single panel that opens only when you ask for it. " +
      "\u2018How it works\u2019 walks through the parts in seven steps; \u2018What is stored\u2019 prints what is actually held on your device; " +
      "and \u2018The research\u2019 maps each part of the figure onto Personal AI, consent design, Graph-Document, and our fieldwork. " +
      "Nothing is open at rest, so you can simply look and scroll on.",
  },
  {
    slug: "2026-09-07-vr-society",
    date: "2026-09-07",
    tags: ["talk", "xr"],
    titleJa: "VR と LiDAR を使った住まいの評価を、日本バーチャルリアリティ学会で発表しました",
    titleEn: "Home assessment with VR and LiDAR, at the Virtual Reality Society of Japan.",
    bodyJa: "LiDAR で写し取った家に VR で入り、離れた場所にいる人どうしで住まいを確かめ、話し合うシステムです。",
    bodyEn: "The system lets people in different places enter a LiDAR-scanned home in VR, check it and discuss it together.",
  },
  {
    slug: "2026-09-06-personal-field",
    date: "2026-09-06",
    tags: ["site", "pds", "personal-ai"],
    titleJa: "トップページを、触って確かめられる図解に刷新しました",
    titleEn: "A new home page you can touch and check.",
    bodyJa:
      "研究の主張を文章で説明する代わりに、動く機構そのものをトップに置きました。" +
      "中心にあなた、それを囲む「あなたが決める境界」、内側を漂う暮らしのデータ断片、" +
      "カーソルに寄り添って断片を理解していく小さな AI、理解した断片の間に残る線。" +
      "周縁の教育・介護・地域を選ぶと境界に同意のゲートが開き、要約が一粒だけ外へ出て支援が返ります。" +
      "学習内容はサーバへは送られず、閲覧しているブラウザの中にだけ保存され、「忘れる」でいつでも消去できます。",
    bodyEn:
      "Instead of describing what the lab argues, the home page now runs it. " +
      "You sit at the centre, inside a boundary you set; fragments of everyday data drift within it; " +
      "a small AI follows your pointer, understands fragments, and leaves a graph behind. " +
      "Choosing education, care or community opens a consent gate: a single summary leaves, and support returns. " +
      "Nothing is sent to a server \u2014 what it learns is stored in your browser alone, and Forget erases it.",
  },
  {
    slug: "2026-06-taiwan-coral",
    date: "2026-06",
    tags: ["coral", "talk"],
    titleJa: "台湾サンゴ礁国際会議で発表しました",
    titleEn: "We presented at the Taiwan International Symposium on Coral Reefs.",
    bodyJa: "中学生と大学生が一緒に取り組む、サンゴの養殖と、AI を使った種の見分けの学習について報告しました。",
    bodyEn: "We reported on junior high school and university students growing corals together and learning to identify species with AI.",
  },
  {
    slug: "2026-05-27-launch",
    date: "2026-05-27",
    tags: ["site", "lab"],
    titleJa: "研究室公式サイトを公開しました",
    titleEn: "The lab website is now live.",
    bodyJa:
      "サービス情報学研究室の公式サイトを公開しました。研究テーマ、最新の業績、卒業研究のインフォグラフィック、訪問アクセス情報を一望できるように再設計しています。サイトのソースは GitHub で公開しています。",
    bodyEn:
      "We launched the official site of the Service Informatics Lab. It centralizes our research themes, latest publications, student infographics, and access information. The site is open-source on GitHub.",
  },
];

// ── Ask an AI (ask-ai.jsx) ──────────────────────────────────────────────────
// llms.txt を読ませたうえで質問を投げる、ただのリンク集。サーバも API 鍵も不要。
// providers の tpl 内の {q} が、URL エンコード済みプロンプトに置き換わる。
window.LAB_ASKAI = {
  llms: "https://brightwaltz.github.io/shibakenlab/llms.txt",
  site: "https://brightwaltz.github.io/shibakenlab/",
  sources: [
    { label: "researchmap", href: "https://researchmap.jp/brightwaltz" },
    { label: "玉川大学 教員ページ", href: "https://www.tamagawa.ac.jp/college_of_engineering/teachers/detail/209shibata.html" },
    { label: "GitHub", href: "https://github.com/brightwaltz/shibakenlab" },
    { label: "Portfolio", href: "https://brightwaltz.github.io/portfolio/" },
  ],
  providers: [
    { id: "chatgpt",    label: "ChatGPT",    tpl: "https://chatgpt.com/?q={q}&hints=search" },
    { id: "claude",     label: "Claude",     tpl: "https://claude.ai/new?q={q}" },
    { id: "gemini",     label: "Gemini",     tpl: "https://www.google.com/search?udm=50&q={q}", note: "Google AI モード" },
    { id: "perplexity", label: "Perplexity", tpl: "https://www.perplexity.ai/search?q={q}" },
  ],
};

// ── Hero field (hero-field.jsx) ─────────────────────────────────────────────
// 図解の語彙。カテゴリは暮らしのデータ種別、サービスは研究の実証フィールド。
// hue は アクセント色ランプ (a1 → a2 → a3) 上の位置 0..1。
// angDesk は場の中心から見たサービスの方位（度）。狭幅ではリング下に一列に並ぶ。
window.LAB_FIELD = {
  categories: [
    { id: "learn", ja: "学び",     en: "Learning",     hue: 0.00 },
    { id: "life",  ja: "暮らし",   en: "Daily life",   hue: 0.25 },
    { id: "body",  ja: "からだ",   en: "Body",         hue: 0.50 },
    { id: "talk",  ja: "会話",     en: "Conversation", hue: 0.75 },
    { id: "plan",  ja: "予定",     en: "Plans",        hue: 1.00 },
  ],
  // cats = 要約に含まれる種類。支援が返ると、この種類の断片が明るくなる。
  // does = 押したとき何が起きるか（hover で表示）。
  services: [
    { id: "edu", ja: "教育", en: "Education", angDesk: -58, cats: ["learn", "plan"],
      does: { ja: "学びと予定の要約から、次に学ぶことを提案する",
              en: "suggests what to learn next from a summary of learning and plans" } },
    { id: "care", ja: "介護", en: "Care", angDesk: 0, cats: ["body", "life"],
      does: { ja: "からだと暮らしの要約から、見守りを調整する",
              en: "adjusts care from a summary of body and daily life" } },
    { id: "community", ja: "地域", en: "Community", angDesk: 58, cats: ["talk", "life"],
      does: { ja: "会話と暮らしの要約から、地域の場を案内する",
              en: "points to local places from a summary of conversation and daily life" } },
  ],
};

// ── Palettes (used by Tweaks) ───────────────────────────────────────────────
// Each palette stores: [primary, deep, accent1, accent2, accent3]
window.LAB_PALETTES = [
  { id: "tama-night", label: "Tamagawa Night", colors: ["#0B2C5C", "#061838", "#2E6E8E", "#0B2C5C", "#6A5AA5"] },
  { id: "linear-cool", label: "Linear Cool", colors: ["#0E1230", "#06081C", "#5EEAD4", "#7C3AED", "#A78BFA"] },
  { id: "vercel-mono", label: "Vercel Mono", colors: ["#0A0A0A", "#000000", "#FAFAFA", "#888888", "#444444"] },
  { id: "ember", label: "Ember Glow", colors: ["#221026", "#0D0612", "#FB7185", "#F59E0B", "#A855F7"] },
];

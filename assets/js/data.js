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
    // 最初の画面 (hero-doc.jsx)。見出しの句と方針の文は LAB_HERO_DOC。
    hero: {
      from: ["玉川大学 工学部", "サービス情報学研究室の研究方針"],
      days: "架空の5人の一日",                // 「たとえば」の図の題と、時刻の目盛り
      hours: ["0時", "6時", "12時", "18時", "24時"],
      hint: "＋で開きます",
      back: "架空の5人の一日に戻る",
      note: "人物も記録も架空です。|研究が目指す形を描きました。",
      key: "記録の種類と色",                 // 凡例の名前（読み上げ用）
      srDoc: "見出しから、「なぜなら」「だから」「ただし」の語で 3 つの文へつながり、「ただし」の文が「そのために」と「たとえば」へ続く文書です。「たとえば」は、架空の 5 人の一日です。人のボタンを選ぶとその人の一日が開き、文のボタンを選ぶと 5 人それぞれの場合が並びます。",
      k: { how: "理由", why: "AIの支え", but: "渡す物", so: "もとの研究" },   // 開いた人の一日に付く見出し
      of: "の",                            // 「大学3年生」の「学習計画」のように、人と中身をつなぐ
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
      // 研究方針。リードは研究室紹介（2026-06-14）の先生の文。works は、その方針で進めている研究への入口
      // （href は研究の節のカード。p-<LAB_PROJECTS_LIST の id>、t-<LAB_THEMES の id>）。
      policy: {
        kicker: "01 — Approach",
        title: "研究方針",
        lead:
          "柴田研究室では、社会に存在する多様なサービス（福祉サービスや教育サービスなど）を、ソフトウェアの力でアップデートするための研究に取り組んでいます。" +
          "近年の ICT の進展によって、多様で大量のパーソナルデータ（個人に関する情報）を柔軟に扱えるようになったことから、" +
          "人と環境に最適化した、現場で役立つ支援サービスの研究開発を進めています。",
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
              { t: "グラフ文書の協働編集", href: "#t-graphdoc" },
              { t: "見分ける根拠を示すサンゴの学習", href: "#p-coral" },
            ],
          },
        ],
      },
      research: {
        kicker: "02 — Research",
        title: "研究プロジェクト",
        projects: "プロジェクトの一覧",
        projectsSub: "上記 5 テーマを軸に、企業・地域・学内連携で進めている取り組みを、研究の 3 つの柱に分けて紹介します。",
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
      from: ["Tamagawa University, School of Engineering", "Our approach at the Service Informatics Lab"],
      days: "5 fictional people",
      hours: ["0:00", "6:00", "12:00", "18:00", "24:00"],
      hint: "Press +",
      back: "Back to the fictional five",
      note: "People and records are fictional. They show what we aim for.",
      key: "Kinds of records, by color",
      srDoc: "The headline leads to three sentences through the words because, so and but. The “but” sentence continues with “to help you decide” and “for example”. The examples are the days of five fictional people. Choose a person button to open that day, or a sentence button to compare the five.",
      k: { how: "Why", why: "AI support", but: "Shared", so: "Research" },
      of: "",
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
              { t: "Collaborative graph documents", href: "#t-graphdoc" },
              { t: "Coral identification that shows its evidence", href: "#p-coral" },
            ],
          },
        ],
      },
      research: {
        kicker: "02 — Research",
        title: "Research projects",
        projects: "Projects",
        projectsSub: "Our work with companies, communities and schools on the five themes above, grouped under the lab's three pillars.",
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
      "「本人主権のパーソナルデータ」と「個人最適化型支援サービス」をテーマに、教育・介護・地域コミュニティの現場で研究と実証を重ねてきました。近年は小規模言語モデル（SLM）とパーソナル AI、グラフ文書による思考の可視化と RAG 設計、LiDAR を用いた在宅環境センシングに取り組んでいます。",
    en:
      "I work on user-sovereign personal data and individually-optimized support services, with field trials across education, eldercare and community design. Recent threads: small language models as Personal AI, graph-document authoring for thinking & RAG, and LiDAR-based in-home sensing for clinical use.",
  },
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

// ── Research themes ─────────────────────────────────────────────────────────
window.LAB_THEMES = [
  {
    id: "pai",
    no: "T1",
    icon: "brain-circuit",
    ja: {
      title: "パーソナルデータと\u200Bパーソナル AI",
      sub: "分散 PDS と SLM が、本人に専属する。",
      body: "分散型パーソナルデータストア（PDS）に基づく個人最適化型支援サービス。本人同意とガバナンス、小規模言語モデルを核としたパーソナル AI（PAI）の社会実装設計。"
    },
    en: {
      title: "Personal Data & Personal AI",
      sub: "Decentralized PDS + small LMs, owned by the user.",
      body: "Individually-optimized services on top of distributed Personal Data Stores. Consent, governance and small language models combined into Personal AI agents fielded in real contexts."
    },
    kw: ["PDS", "PAI", "Consent", "Privacy-by-Design", "SLM"],
  },
  {
    id: "graphdoc",
    no: "T2",
    icon: "graph",
    ja: {
      title: "グラフ文書",
      sub: "考えを構造化し、再利用可能にする。",
      body: "グラフ文書の協働編集による思考の可視化と再利用。学習・研修・社内ナレッジでの構造化、RAG 入出力の品質設計を扱う。"
    },
    en: {
      title: "Graph-Document",
      sub: "Structured thinking that survives copy-paste.",
      body: "Collaborative graph-document authoring as a substrate for visible reasoning and reuse — applied to education, training, and the I/O quality of retrieval-augmented generation."
    },
    kw: ["Graph", "Collaboration", "Critical Thinking", "RAG"],
  },
  {
    id: "learn",
    no: "T3",
    icon: "compass",
    ja: {
      title: "学習支援",
      sub: "「いつ・何を」を、本人と設計する。",
      body: "大学教育・社会人学び直しのための学習支援。生成 AI を組み込んだ授業デザイン、LLM × 個人特性 × カレンダーの統合による学習計画支援。"
    },
    en: {
      title: "Learning Support",
      sub: "Designing the “when” and “what” with the learner.",
      body: "Learning support for higher and recurrent education. Class design with generative AI in the loop; LLM × personal traits × external calendar for individualized planning."
    },
    kw: ["Higher Ed", "Recurrent", "LLM-in-the-loop", "Evaluation"],
  },
  {
    id: "sense",
    no: "T4",
    icon: "waveform",
    ja: {
      title: "マルチモーダルセンシング",
      sub: "現場に馴染む、軽い計測。",
      body: "音・映像・行動データなど多視点観察から状態理解と評価を行う。LiDAR や XR デバイスによる在宅環境の 3 次元化と空間センシング、エンゲージメント評価、認知症ケアでの多職種連携支援。"
    },
    en: {
      title: "Multimodal Sensing",
      sub: "Light-weight observation that fits the field.",
      body: "Multi-perspective observation across audio, video and behavior. LiDAR- and XR-based 3-D in-home modeling and spatial sensing, engagement evaluation, and multidisciplinary support for dementia care."
    },
    kw: ["LiDAR", "XR", "Engagement", "Aging Society", "Dementia"],
  },
  {
    id: "service",
    no: "T5",
    icon: "compass-rose",
    ja: {
      title: "サービス情報学と HCI",
      sub: "技術と現場をつなぐ、サービス設計。",
      body: "Web & サービス情報学、ヒューマンインタフェース。鍼灸院での症例 DB、ゲームセンター向け対話 AI、企業マッチング RAG など、現場ドメインへの実装。"
    },
    en: {
      title: "Service Informatics & HCI",
      sub: "Service design that connects tech to the field.",
      body: "Web & service informatics with HCI. Field implementations include a case-record DB for acupuncture clinics, conversational AI for arcades, and RAG-based matching for enterprises."
    },
    kw: ["Service", "HCI", "RAG", "Field Implementation"],
  },
];

// ── 最初の画面 (hero-doc.jsx) ────────────────────────────────────────────────
// 研究方針を「グラフ文書」で書いたもの。文と文を、関係の語でつなぐ。
//   title      見出し。句ごとに分けてある（つなげると先生の見出しそのもの）。
//              2 つ目は、その句を受ける文の id（文を選ぶと、その文を受け持つ句だけが明るく残る）。
//   sentences  方針の文。rel は、前とのつながりを示す関係の語。compare は文の下の「＋」の言葉で、
//              押すと 5 人の場合が並び、link（href へ移る言葉）も出る。name は考え方の名前で、llms.txt に出る。
//   cases      「たとえば」の 5 人。why / so / but は、方針のそれぞれの文が、この人では何になるか。
//              図を開いたときは、why が「AIの支え」、but が「渡す物」になる。
//              day はその人の一日の記録（時刻, 種類, 日本語, 英語）。言葉のある記録が、支えの「理由」に
//              なったもの（3 つまで）。at は AI が支えた時刻。どちらも 1 時間 30 分以上あける
//              （近いと、スマートフォンの短い線の上で四角が重なる）。
//              research と with は、もとの研究の名前と、誰と行ったか（LAB_PROJECTS_LIST の題と連携先に
//              合わせる。1 行に収めるために、4 人目の英語の with は「共同研究」を、5 人目の with は校名を
//              略す。どちらも so にはある）。
//              href は、その研究のカード（同じ id）。
//              日本語の「|」は、改行してよい所。
//              人物と記録は架空。支えの中身は公開済みの研究の範囲。
window.LAB_HERO_DOC = {
  title: {
    ja: [["あなたを理解し、", "why"], ["暮らしに溶け込む", "so"], ["AIを、研究する。", "but"]],
    en: [["We research AI ", "but"], ["that understands you ", "why"], ["and blends into everyday life.", "so"]],
  },
  kinds: {
    learn: { ja: "学び", en: "Learning", c: 0 },
    life:  { ja: "暮らし", en: "Daily life", c: 1 },
    body:  { ja: "からだ", en: "Body", c: 2 },
    talk:  { ja: "会話", en: "Talk", c: 3 },
    plan:  { ja: "予定", en: "Plans", c: 4 },
  },
  sentences: [
    { id: "why", rel: { ja: "なぜなら", en: "because" },
      ja: ["同じ AI でも人が違えば", "支えるところが違うから。"],
      en: ["the same AI has to support", "different people in different ways."],
      name: { ja: "個人最適化", en: "Personalization" }, compare: { ja: "5人の違い", en: "How the five differ" },
      link: { ja: "個人最適化の研究", en: "Research on personalization" }, href: "#policy-personal" },
    { id: "so", rel: { ja: "だから", en: "so" },
      ja: ["学校・介護・地域の現場で", "使う人と一緒に作って確かめる。"],
      en: ["we build and test it with the people who", "use it, in schools, eldercare and communities."],
      name: { ja: "現場の研究", en: "Research in the field" }, compare: { ja: "5つの現場", en: "The five settings" },
      link: { ja: "研究テーマを見る", en: "See research" }, href: "#research" },
    { id: "but", rel: { ja: "ただし", en: "but" },
      ja: ["データは本人の手元に置き、", "使い道は本人が決める。"],
      en: ["your data should stay in your hands.", "You should decide how it is used."],
      name: { ja: "本人主権", en: "User-sovereign data" }, compare: { ja: "5人が渡す物", en: "What each one shares" },
      link: { ja: "本人主権の研究", en: "Research on returning data" }, href: "#policy-sovereign" },
    { id: "how", rel: { ja: "そのために", en: "to help you decide," },
      ja: ["AI が勧める理由を", "記録のつながりで見せる。"],
      en: ["the AI shows the reason for each suggestion,", "as links between your records."],
      name: { ja: "見える思考", en: "Visible reasoning" }, compare: { ja: "5人への理由", en: "The reasons for all five" },
      link: { ja: "見える思考の研究", en: "Research on visible reasoning" }, href: "#policy-visible" },
  ],
  eg: { ja: "たとえば", en: "for example" },
  cases: [
    { id: "student", href: "#p-study",
      who:  { ja: "大学3年生", en: "A third-year university student" },
      what: { ja: "学習計画", en: "study planning" },
      why:  { ja: "いま40分、|統計の復習を勧める", en: "Suggests 40 minutes of statistics review now" },
      so:   { ja: "学校で。|2025年度 卒業研究", en: "In school. Graduation research, FY2025" },
      but:  { ja: "大学の学習相談へ|「統計の復習を40分」だけ", en: "Only “40 min of statistics review”, with advisors" },
      at: "11:00",
      day: [["00:30", "body", "夜は眠くなる", "Sleepy at night"], ["06:30", "life"], ["07:50", "learn", "統計でつまずく", "Stuck on statistics"],
            ["09:20", "plan", "昼まで空き", "Free until noon"], ["12:40", "talk"], ["17:00", "plan"]],
      research: { ja: "個人に合わせた|学習計画の支援", en: "Study planning for each learner" },
      with: { ja: "2025年度 卒業研究", en: "Graduation research, FY2025" } },
    { id: "parent", href: "#p-parenting",
      who:  { ja: "3歳の子を育てる人", en: "The parent of a three-year-old" },
      what: { ja: "子育ての相談", en: "parenting support" },
      why:  { ja: "大泣きの相談に、|同じ年ごろの|例から答える", en: "Answers about the crying from same-age cases" },
      so:   { ja: "地域で。|関連団体と連携", en: "In the community. With partner organizations" },
      but:  { ja: "何も渡さない。|手元の小さな AI だけで|答える", en: "Nothing leaves. A small AI on their own device answers" },
      at: "22:40",
      day: [["06:20", "life"], ["08:10", "plan", "保育園へ送る", "Drop-off at nursery"], ["10:00", "plan"],
            ["17:40", "talk", "お迎えで大泣き", "Tears at pick-up"], ["19:10", "life"], ["20:50", "life"]],
      research: { ja: "パーソナル情報を|活用した|対話型の|子育て支援", en: "Conversational parenting support using personal information" },
      with: { ja: "関連団体と連携", en: "With partner organizations" } },
    { id: "shopper", href: "#p-shopping",
      who:  { ja: "視覚障害のある人", en: "Someone with a visual impairment" },
      what: { ja: "買い物", en: "shopping" },
      why:  { ja: "えびを使わない|献立に|足りない材料を、|読み上げる", en: "Reads out what is missing for a shrimp-free meal" },
      so:   { ja: "地域で。|当事者の方々と連携", en: "In the community. With people who have visual impairments" },
      but:  { ja: "お店へ|「卵、牛乳、玉ねぎ」の|リストだけ", en: "Only the list “eggs, milk, onions”, with the shop" },
      at: "15:20",
      day: [["06:50", "life", "卵はあと1個", "1 egg left"], ["09:40", "plan"], ["12:50", "body", "えびを避けて昼食", "Skips shrimp at lunch"],
            ["17:00", "plan"], ["18:50", "life"], ["21:10", "talk"]],
      research: { ja: "視覚障害者向けの|買い物支援アプリ", en: "Shopping support for people with visual impairments" },
      with: { ja: "当事者の方々と連携", en: "With people who have visual impairments" } },
    { id: "home", href: "#p-housing",
      who:  { ja: "ひとりで暮らす80代", en: "An 80-year-old living alone" },
      what: { ja: "住まい", en: "home safety" },
      why:  { ja: "住まいの3Dで、|危ない所を|作業療法士と|確かめる", en: "Finds hazards in 3D with an occupational therapist" },
      so:   { ja: "介護で。|作業療法士の|大学教員と|共同研究", en: "In eldercare. Joint research with an occupational therapy faculty member" },
      but:  { ja: "作業療法士へ|「玄関と廊下の3D」だけ", en: "Only “entrance and hall in 3D”, with the occupational therapist" },
      at: "15:00",
      day: [["04:50", "body", "暗い廊下を歩く", "Dark hallway"], ["06:30", "life"], ["08:10", "body"], ["10:30", "talk"],
            ["13:20", "body", "玄関でつまずく", "Trips at the entrance"], ["18:00", "life"]],
      research: { ja: "VR と AI を活用した、|作業療法士のための|住空間評価支援", en: "Home assessment for occupational therapists with VR and AI" },
      with: { ja: "作業療法士の|大学教員と共同研究", en: "With an occupational therapy faculty member" } },
    { id: "coral", href: "#p-coral",
      who:  { ja: "サンゴを育てる中学生", en: "A junior-high student" },
      what: { ja: "サンゴの見分け", en: "telling corals apart" },
      why:  { ja: "見分ける目印を、|写真の上に示す", en: "Marks the telling features on the photo" },
      so:   { ja: "学校で。|玉川学園中学部 |サンゴ研究部と連携", en: "In school. With the Tamagawa Gakuen Coral Research Club" },
      but:  { ja: "研究部の記録へ|「枝の写真1枚」だけ", en: "Only “one photo of the branch”, for the club’s records" },
      at: "17:20",
      day: [["07:50", "learn"], ["10:20", "life"], ["12:50", "learn", "枝の写真を撮る", "Photographs a branch"],
            ["15:40", "talk", "「この枝、何の仲間？」", "“What coral is this?”"], ["20:00", "learn"]],
      research: { ja: "サンゴ養殖支援|サービスアプリの|開発", en: "Coral aquaculture support app" },
      with: { ja: "サンゴ研究部と連携", en: "With the Coral Research Club" } },
  ],
};

// ── 研究の 3 つの柱（研究室紹介 2026-06-14 の言葉） ─────────────────────────
//   プロジェクトの一覧は、この柱ごとに分けて並ぶ。
window.LAB_PILLARS = [
  {
    id: "field",
    ja: { title: "社会・教育連携 AI", sub: "学校や現場と一緒に、実社会で使う AI を作る研究" },
    en: { title: "AI with schools and communities", sub: "Building AI for the real world together with schools and field partners" },
  },
  {
    id: "apps",
    ja: { title: "人を支える AI アプリ", sub: "生活の困りごと支援を、AI アプリとして形にする研究" },
    en: { title: "AI apps that support people", sub: "Turning support for everyday difficulties into working AI apps" },
  },
  {
    id: "sensing",
    ja: { title: "マルチモーダル・XR センシング", sub: "VR やセンサを使って、人の状態や行動を理解し支援する研究" },
    en: { title: "Multimodal and XR sensing", sub: "Using VR and sensors to understand and support people's states and actions" },
  },
];

// ── Active research projects (rendered after LAB_THEMES, grouped by pillar) ─
//   Compact entries: partner / context tag, title, 1–3 sentence body, keywords.
//   pillar は LAB_PILLARS の id。links は任意（{ ja, en, hrefJa, hrefEn }）、
//   figure は任意（卒業研究の図。LAB_INFOGRAPHICS の src のファイル名）。
window.LAB_PROJECTS_LIST = [
  {
    id: "study",
    pillar: "apps",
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
    id: "parenting",
    pillar: "apps",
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
    pillar: "apps",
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
    id: "housing",
    pillar: "sensing",
    partnerJa: "作業療法士の大学教員と共同研究",
    partnerEn: "Joint research with an occupational therapy faculty member",
    titleJa: "VR と AI を活用した、作業療法士のための住空間評価支援",
    titleEn: "Home assessment for occupational therapists with VR and AI",
    bodyJa:
      "LiDAR で 3D モデル化した住空間を VR で体験し、見ている場所について AI とマルチモーダルに対話できる支援ツールを開発。",
    bodyEn:
      "A support tool for exploring a LiDAR-scanned home in VR while talking with a multimodal AI about what is in view.",
    kw: ["LiDAR", "VR", "Occupational Therapy"],
    figure: "03-vr-ai-housing-eval.png",
  },
  {
    id: "heroic",
    pillar: "sensing",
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
    id: "coral",
    pillar: "field",
    partnerJa: "玉川学園中学部 サンゴ研究部と連携",
    partnerEn: "With the Tamagawa Gakuen Coral Research Club",
    titleJa: "サンゴ養殖支援サービスアプリの開発",
    titleEn: "Coral aquaculture support app",
    bodyJa:
      "沖縄県伊江島のサンゴを学園の水槽で育てる部員と一緒に、育成の記録とサンゴの学びを支える研究。写真から種を推定し、その根拠を示しながら見分け方を学べるアプリや、スマートフォンの LiDAR で 1 株ずつ 3D に記録する方法を作っている。",
    bodyEn:
      "With club members who raise corals from Ie Island, Okinawa, in the school's tanks, we support growth records and learning: an app that suggests the species from a photo and shows the evidence, and a way to record each colony in 3D with a smartphone's LiDAR.",
    kw: ["Education", "Image Recognition", "LiDAR"],
    links: [
      { ja: "共同研究サイト", en: "Project site", hrefJa: "https://brightwaltz.github.io/coral/", hrefEn: "https://brightwaltz.github.io/coral/en.html" },
    ],
    figure: "11-coral-id-system.png",
  },
  {
    id: "sawaru",
    pillar: "field",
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
    pillar: "field",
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
    pillar: "field",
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
    id: "manawakari",
    pillar: "apps",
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
    id: "pds-app",
    pillar: "apps",
    partnerJa: "パーソナルデータ分散管理アプリ",
    partnerEn: "Distributed personal-data management app",
    titleJa: "iOS / Android / macOS 対応の PDS クライアント",
    titleEn: "Cross-platform PDS client (Flutter)",
    bodyJa:
      "Flutter / Dart によるクロスプラットフォーム実装。ユーザ同意に基づくアクセス制御と利用履歴の可視化を備え、将来的なパーソナル AI（PAI）への接続を見据えた設計。",
    bodyEn:
      "A Flutter/Dart cross-platform client (iOS / Android / macOS) that lets individuals record and govern their own data — consent-based access control plus a visible usage log, designed to plug into future Personal AI agents.",
    kw: ["Flutter", "PDS", "Consent", "Personal AI"],
  },
  {
    id: "acupuncture",
    pillar: "field",
    partnerJa: "鍼灸院 症例データベース（国内共同研究）",
    partnerEn: "Acupuncture case database (domestic collaboration)",
    titleJa: "電子システムで筋骨格痛症例を構造化",
    titleEn: "Structured case records for musculoskeletal-pain clinics",
    bodyJa:
      "鍼灸院における症例情報を体系的に蓄積し、臨床研究や教育に資する基盤を構築。将来の自然言語処理・症状分類 AI を見据えた構造化と、現場の入力効率を両立する設計。",
    bodyEn:
      "Designs and builds a case-record database for acupuncture clinics — balancing efficient on-site input with structuring that supports future NLP- and classification-driven analysis.",
    kw: ["Clinical", "NLP-ready", "Acupuncture", "Database"],
  },
];

// ── Research-map graph (node-link, for D3 force) ────────────────────────────
window.LAB_GRAPH = {
  nodes: [
    // theme nodes (5)
    { id: "pai", group: "theme", ja: "パーソナル AI", en: "Personal AI" },
    { id: "graphdoc", group: "theme", ja: "グラフ文書", en: "Graph-Document" },
    { id: "learn", group: "theme", ja: "学習支援", en: "Learning Support" },
    { id: "sense", group: "theme", ja: "マルチモーダルセンシング", en: "Multimodal Sensing" },
    { id: "service", group: "theme", ja: "サービス情報学", en: "Service Informatics" },
    // keyword nodes
    { id: "kw-pds", group: "keyword", ja: "PDS（分散管理）", en: "PDS" },
    { id: "kw-slm", group: "keyword", ja: "小規模言語モデル", en: "SLM" },
    { id: "kw-consent", group: "keyword", ja: "同意", en: "Consent" },
    { id: "kw-rag", group: "keyword", ja: "RAG", en: "RAG" },
    { id: "kw-llm", group: "keyword", ja: "LLM", en: "LLM" },
    { id: "kw-line", group: "keyword", ja: "LINE", en: "LINE" },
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
    // project nodes (active projects from LAB_PROJECTS_LIST + KAKEN grants)
    { id: "p-heroic", group: "project", ja: "人的資本エンゲージメント", en: "HEROIC Engagement" },
    { id: "p-coral", group: "project", ja: "サンゴの学習支援", en: "Coral × AI" },
    { id: "p-sawaru", group: "project", ja: "さわるかたち展 ’26", en: "Sawaru Art '26" },
    { id: "p-arcade", group: "project", ja: "ゲームセンター支援", en: "Arcade LINE" },
    { id: "p-match", group: "project", ja: "企業マッチング", en: "Matching RAG" },
    { id: "p-manawakari", group: "project", ja: "LINE の相談ボット", en: "LINE Wellness" },
    { id: "p-pds-app", group: "project", ja: "PDS アプリ", en: "PDS App" },
    { id: "p-acupuncture", group: "project", ja: "鍼灸の症例 DB", en: "Acupuncture DB" },
    { id: "p-study", group: "project", ja: "学習計画の支援", en: "Study planning" },
    { id: "p-parenting", group: "project", ja: "子育て相談", en: "Parenting support" },
    { id: "p-shopping", group: "project", ja: "買い物支援", en: "Shopping support" },
    { id: "p-housing", group: "project", ja: "住空間評価", en: "Home assessment" },
    { id: "p-lidar", group: "project", ja: "科研費：在宅の LiDAR", en: "KAKEN: LiDAR Home" },
    { id: "p-recur", group: "project", ja: "科研費：グラフ文書", en: "KAKEN: Graph-Doc" },
  ],
  links: [
    // Personal AI
    ["pai", "kw-pds"], ["pai", "kw-slm"], ["pai", "kw-consent"],
    ["pai", "p-slmpai"], ["pai", "p-elder"], ["pai", "p-pds-app"],
    // Graph-Document
    ["graphdoc", "kw-rag"], ["graphdoc", "kw-collab"],
    ["graphdoc", "p-graph24"], ["graphdoc", "p-recur"],
    ["graphdoc", "p-match"],
    // Learning Support
    ["learn", "kw-llm"], ["learn", "kw-recur"],
    ["learn", "p-class24"], ["learn", "p-recur"],
    ["learn", "p-coral"], ["learn", "p-manawakari"],
    // Multimodal Sensing
    ["sense", "kw-lidar"], ["sense", "kw-dementia"], ["sense", "kw-eng"],
    ["sense", "p-care"], ["sense", "p-heroic"], ["sense", "p-lidar"],
    ["sense", "p-sawaru"],
    // Service Informatics
    ["service", "p-coral"], ["service", "p-acupuncture"], ["service", "p-heroic"],
    ["service", "p-arcade"], ["service", "p-match"], ["service", "p-manawakari"],
    ["service", "p-sawaru"],
    ["service", "kw-rag"], ["service", "kw-line"], ["service", "kw-acc"],
    // 研究室紹介（2026-06-14）の 4 件
    ["learn", "p-study"], ["pai", "p-study"], ["p-study", "kw-llm"],
    ["pai", "p-parenting"], ["service", "p-parenting"], ["p-parenting", "kw-rag"], ["p-parenting", "kw-llm"],
    ["service", "p-shopping"], ["sense", "p-shopping"], ["p-shopping", "kw-acc"],
    ["sense", "p-housing"], ["service", "p-housing"], ["p-housing", "kw-lidar"], ["p-housing", "p-lidar"],
    // Project ↔ keyword wiring (deeper connections so hovering reveals stack)
    ["p-heroic", "kw-eng"],
    ["p-arcade", "kw-line"], ["p-arcade", "kw-llm"],
    ["p-match", "kw-line"], ["p-match", "kw-rag"], ["p-match", "kw-llm"],
    ["p-manawakari", "kw-line"], ["p-manawakari", "kw-llm"],
    ["p-pds-app", "kw-pds"], ["p-pds-app", "kw-consent"],
    ["p-sawaru", "kw-acc"],
    // Cross-theme spine
    ["pai", "graphdoc"], ["graphdoc", "learn"], ["learn", "sense"],
    ["sense", "service"], ["service", "pai"],
  ].map(([s, t]) => ({ source: s, target: t })),
};

// ── Publications (selected; sourced from researchmap) ───────────────────────
// NOTE: 現バージョンでは researchmap への CTA カードに統一しているため、
// このリストはサイト内ではレンダリングしていません。将来一覧表示に戻すなら、
// sections.jsx の Publications() を旧版に差し戻してください。
window.LAB_PUBLICATIONS = [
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
    link: "https://researchmap.jp/brightwaltz/published_papers/50111753",
  },
  {
    year: 2024, type: "paper", peer: true,
    title: "作業療法的思考に基づく認知症支援者教育プログラムの構築に向けた学習者のつまづき評価システムの検証",
    authors: "川﨑 一平, 丸山 大智, 石川 翔吾, 柴田 健一, 寺村 晃, 桐山 伸也",
    venue: "ヒューマンインタフェース学会論文誌 26(4) 379–390",
    tags: ["learn", "sense"],
    link: "https://researchmap.jp/brightwaltz/published_papers/48651669",
  },
  {
    year: 2024, type: "proc", peer: true,
    title: "Collaborative Graph-Document Composition is Efficient and Enhances Critical-Thinking Skills Without Extra Cost",
    authors: "Kôiti Hasida, Zilian Zhang, Zifan Yao, V. V. Karilas, Shitao Fang, Kuanghuan Tan, Kenichi Shibata, Yusuke Matsubara",
    venue: "Lecture Notes in Computer Science 462–466",
    tags: ["graphdoc", "learn"],
    link: "https://researchmap.jp/brightwaltz/published_papers/48651684",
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

// ── KAKENHI / funded projects ───────────────────────────────────────────────
// window.LAB_PROJECTS = [
//   {
//     ja: { title: "リカレント教育のためのグラフ文書を用いたデータ駆動型の学習環境構築",
//           role: "代表" },
//     en: { title: "Data-driven recurrent-education environment with graph documents",
//           role: "PI" },
//     fund: "JSPS KAKENHI · 若手研究 / Grant-in-Aid for Early-Career Scientists",
//     term: "2023.04 — 2026.03",
//   },
//   {
//     ja: { title: "LiDAR によって 3 次元化した在宅環境情報の臨床利用に関する研究",
//           role: "共同研究者" },
//     en: { title: "Clinical use of 3-D in-home environment data captured by LiDAR",
//           role: "Co-I" },
//     fund: "JSPS KAKENHI · 基盤研究 (C) / Grant-in-Aid (C)",
//     term: "2024.04 — 2027.03",
//   },
// ];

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
    slug: "2026-12-24-home-graph-document",
    date: "2026-12-24",
    tags: ["site", "graph-document"],
    titleJa: "トップページを、研究方針が読める「グラフ文書」にしました",
    titleEn: "The home page now reads as a graph document.",
    bodyJa:
      "見出しの言葉から線をたどると、研究方針の 4 つの文と、架空の 5 人の一日へ続きます。" +
      "どの記録を理由に、いつ支えるかが、人によって違うことを図にしました。" +
      "人を選ぶとその人の一日が開き、文を選ぶと 5 人の違いが並びます。" +
      "研究方針と、3 つの柱にまとめた研究も、続けて読めるように並べ直しました。" +
      "前の図解がブラウザに残していた記録は、ページを開いたときに消えます。",
    bodyEn:
      "Follow the lines from the headline and you reach the four sentences of our approach, then the days of five fictional people. " +
      "The chart shows how the records behind the support, and its timing, differ from person to person. " +
      "Choose a person to open their day, or a sentence to compare all five. " +
      "The approach and the research, now grouped under three pillars, follow in the same order. " +
      "Whatever the previous diagram stored in your browser is erased when you open the page.",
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

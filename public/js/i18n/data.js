/**
 * Tim G Personal Hub - Data.
 * Split from the former monolithic i18n.js module.
 */
/**
 * i18n + shared prefs (theme, language, mobile controls).
 * Loaded before page scripts on every HTML entry.
 */
const TRANSLATIONS = {
  en: {
    meta: {
      title: "Tim G — Personal Hub",
      description:
        "Tim G — San Francisco Bay Area. Builder, photographer, erhu player, and traveler.",
    },
    skip: "Skip to content",
    a11y: {
      sections: "Sections",
      explore: "Explore",
      themeToggle: "Toggle light or dark theme",
      themeLight: "Light mode",
      themeDark: "Dark mode",
      scrollAbout: "Scroll to about",
      siteControls: "Preferences",
      selectLanguage: "Language",
      displayPrefs: "Display",
      loading: "Loading",
    },
    host: {
      label: "Project links",
      select: "Choose project host",
      main: "Main line",
      backup: "Backup line",
      cloudflare: "Cloudflare",
      github: "GitHub",
    },
    hero: {
      eyebrow: "Hi, I’m",
      note: "I make websites, take photos, and play the erhu. This is where I keep a little of each.",
      contact: "Contact",
      hearMePlay: "Hear me play",
      scroll: "Scroll",
    },
    about: {
      label: "About",
      title: "A little more about me",
      p1: "I live in the Bay Area. I like having something new to figure out, whether I'm building a project, trying something for the first time, or working on my English.",
      p2: "Psalm 23 keeps me grounded through busy seasons and reminds me of what matters most.",
      links: {
        build: "building things",
        photo: "capturing moments",
        erhu: "playing erhu",
      },
    },
    interests: {
      label: "Interests",
      title: "Interests",
      bilingual: {
        title: "Bilingual",
        desc: "Fluent in Mandarin Chinese and English",
      },
      erhu: {
        title: "Erhu",
        desc: "Traditional Chinese two-string instrument",
        learnMore: "Explore the erhu · see my performance",
      },
      photo: {
        title: "Photography",
        desc: "Finding light, frames, and quiet moments",
      },
      travel: {
        title: "Travel",
        desc: "Exploring places, cultures, and open roads",
      },
      tech: {
        title: "Tech",
        desc: "Building things that work — and feel good to use",
      },
      tt: {
        title: "Table tennis",
        desc: "Quick rallies, focus, and friendly competition",
      },
    },
    links: {
      projects: {
        label: "Projects",
        title: "Things I've built",
      },
      connect: {
        label: "Elsewhere",
        title: "Elsewhere",
      },
      featured: "Featured",
      project: "Project",
      madeByGrok: "Made by Grok",
      archived: {
        eyebrow: "A quieter shelf",
        title: "Archived Projects",
        open: "Click to view",
        close: "Close archived projects",
      },
      open: "Open project",
      travelGuide: {
        title: "USA Travel Guide",
        desc: "A curated guide to places worth visiting across the United States — built as a small web project.",
      },
      usaGallery: {
        title: "Travel Gallery",
        desc: "A photo gallery companion to the USA Travel Guide.",
      },
      japanTravelGuide: {
        title: "Japan Travel Guide",
        desc: "A curated guide to places worth visiting across Japan — built as a small web project.",
      },
      duskline: {
        title: "duskline",
        desc: "Weather, beautifully clear. Anywhere in the world.",
      },
      kit: {
        title: "Kit",
        desc: "Everyday tools in your browser. Private by design.",
      },
      nimbus: {
        title: "Nimbus",
        desc: "Cinematic native macOS weather, powered by Open-Meteo.",
      },
      folio: {
        title: "Folio",
        desc: "A local-only macOS PDF toolbox — no account, no upload.",
      },
      kiln: {
        title: "Kiln",
        desc: "Native macOS converter for files and units.",
      },
      github: "GitHub",
      githubCard: {
        contributions: "{count} contributions in {year}",
        day: "{count} on {date}",
        loading: "Loading contributions…",
        unavailable: "Contributions unavailable. Visit my GitHub profile.",
      },
      social: {
        label: "Instagram",
        sub: "@timg.ins",
        href: "https://www.instagram.com/timg.ins/",
        mode: "instagram",
      },
      duolingo: {
        label: "Duolingo",
        hint: "Scan the code in the Duolingo app to add me",
        profile: "Open profile",
        enlarge: "View full QR code",
        enlargeShort: "Enlarge",
        modalTitle: "Duolingo QR",
        close: "Close",
        qrAlt: "Duolingo QR code for Tim G, @AAPL.TimGong",
      },
    },
    footer: {
      signoff: "Thanks for stopping by.",
      contact: "Contact:",
      verse: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
      verseReference: "— 2 Timothy 1:7 (KJV)",
      built: "Personal Hub",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      legalNav: "Legal",
    },
  },

  es: {
    meta: {
      title: "Tim G — Página personal",
      description:
        "Tim G — desde el Área de la Bahía de San Francisco. Crea, fotografía, toca el erhu y viaja.",
    },
    skip: "Saltar al contenido",
    a11y: {
      sections: "Secciones",
      explore: "Explorar",
      themeToggle: "Cambiar entre tema claro y oscuro",
      themeLight: "Modo claro",
      themeDark: "Modo oscuro",
      scrollAbout: "Ir a la sección Sobre mí",
      siteControls: "Preferencias",
      selectLanguage: "Idioma",
      displayPrefs: "Apariencia",
      loading: "Cargando",
    },
    host: {
      label: "Enlaces de proyectos",
      select: "Elegir host del proyecto",
      main: "Línea principal",
      backup: "Línea de respaldo",
      cloudflare: "Cloudflare",
      github: "GitHub",
    },
    hero: {
      eyebrow: "Hola, soy",
      note: "Hago sitios web, tomo fotos y toco el erhu. Aquí reúno un poco de todo.",
      contact: "Contacto",
      hearMePlay: "Escucha cómo toco",
      scroll: "Bajar",
    },
    about: {
      label: "Sobre mí",
      title: "Un poco sobre mí",
      p1: "Vivo en el Área de la Bahía. Me gusta tener algo nuevo que aprender, ya sea al crear un proyecto, probar algo por primera vez o seguir mejorando mi inglés.",
      p2: "El Salmo 23 me mantiene con los pies en la tierra en las épocas más ajetreadas y me recuerda lo que más importa.",
      links: {
        build: "crear cosas",
        photo: "capturar momentos",
        erhu: "tocar el erhu",
      },
    },
    interests: {
      label: "Intereses",
      title: "Lo que me importa",
      bilingual: {
        title: "Bilingüe",
        desc: "Chino-estadounidense — hablo con fluidez mandarín e inglés",
      },
      erhu: {
        title: "Erhu",
        desc: "Instrumento tradicional chino de dos cuerdas",
        learnMore: "Conoce el erhu · mira mi interpretación",
      },
      photo: {
        title: "Fotografía",
        desc: "Buscar la luz, el encuadre y los momentos tranquilos",
      },
      travel: {
        title: "Viajes",
        desc: "Conocer lugares, culturas y carreteras abiertas",
      },
      tech: {
        title: "Tecnología",
        desc: "Hacer cosas que funcionen — y que se sientan bien al usarlas",
      },
      tt: {
        title: "Tenis de mesa",
        desc: "Peloteos rápidos, concentración y competencia amistosa",
      },
    },
    links: {
      projects: {
        label: "Proyectos",
        title: "Lo que he creado",
      },
      connect: {
        label: "En la red",
        title: "Dónde encontrarme y enlaces",
      },
      featured: "Destacado",
      project: "Proyecto",
      madeByGrok: "Hecho con Grok",
      archived: {
        eyebrow: "Una estantería más tranquila",
        title: "Proyectos archivados",
        open: "Ver proyectos archivados",
        close: "Cerrar proyectos archivados",
      },
      open: "Abrir proyecto",
      travelGuide: {
        title: "Guía de viaje por EE. UU.",
        desc: "Una guía de lugares que merecen la pena en Estados Unidos — un pequeño proyecto web.",
      },
      usaGallery: {
        title: "Galería de viajes",
        desc: "Una galería de fotos que acompaña a la guía de viaje por Estados Unidos.",
      },
      japanTravelGuide: {
        title: "Guía de viaje por Japón",
        desc: "Una guía de lugares que merecen la pena en Japón — un pequeño proyecto web.",
      },
      duskline: {
        title: "duskline",
        desc: "El clima, con total claridad. En cualquier parte del mundo.",
      },
      kit: {
        title: "Kit",
        desc: "Herramientas de cada día, en tu navegador. Privadas desde el diseño.",
      },
      nimbus: {
        title: "Nimbus",
        desc: "Tiempo nativo y cinematográfico para macOS, con Open-Meteo.",
      },
      folio: {
        title: "Folio",
        desc: "Caja de herramientas PDF local para macOS — sin cuenta ni subidas.",
      },
      kiln: {
        title: "Kiln",
        desc: "Conversor nativo de macOS para archivos y unidades.",
      },
      github: "GitHub",
      githubCard: {
        contributions: "{count} contribuciones en {year}",
        day: "{count} el {date}",
        loading: "Cargando contribuciones…",
        unavailable: "Contribuciones no disponibles. Visita mi perfil de GitHub.",
      },
      social: {
        label: "Instagram",
        sub: "@timg.ins",
        href: "https://www.instagram.com/timg.ins/",
        mode: "instagram",
      },
      duolingo: {
        label: "Duolingo",
        hint: "Escanea el código en la app de Duolingo para agregarme",
        profile: "Abrir perfil",
        enlarge: "Ver el código QR completo",
        enlargeShort: "Ampliar",
        modalTitle: "Código QR de Duolingo",
        close: "Cerrar",
        qrAlt: "Código QR de Duolingo de Tim G, @AAPL.TimGong",
      },
    },
    footer: {
      signoff: "Gracias por tu visita.",
      contact: "Contacto:",
      verse: "Porque no nos ha dado Dios el espíritu de temor, sino el de fortaleza, y de amor, y de templanza.",
      verseReference: "— 2 Timoteo 1:7 (RV1909)",
      built: "Personal Hub",
      privacy: "Política de privacidad",
      terms: "Condiciones de uso",
      legalNav: "Legal",
    },
  },

  zh: {
    meta: {
      title: "Tim G — 个人主页",
      description:
        "Tim G — 旧金山湾区。喜欢做项目、摄影、拉二胡，也喜欢旅行。",
    },
    skip: "跳到主要内容",
    a11y: {
      sections: "页面导航",
      explore: "探索",
      themeToggle: "切换浅色或深色主题",
      themeLight: "浅色模式",
      themeDark: "深色模式",
      scrollAbout: "滚动到关于部分",
      siteControls: "偏好设置",
      selectLanguage: "语言",
      displayPrefs: "显示",
      loading: "加载中",
    },
    host: {
      label: "项目线路",
      select: "选择项目线路",
      main: "主线",
      backup: "备用",
      cloudflare: "Cloudflare",
      github: "GitHub",
    },
    hero: {
      eyebrow: "你好，我是",
      note: "我做网站、拍照，也拉二胡。这里收集着我的一些作品和日常兴趣。",
      contact: "联系",
      hearMePlay: "听我拉二胡",
      scroll: "向下浏览",
    },
    about: {
      label: "关于",
      title: "一点自我介绍",
      p1: "我住在旧金山湾区。无论是做项目、尝试从未做过的事，还是继续学英语，我都喜欢有新的东西可以琢磨。",
      p2: "诗篇 23 让我在忙碌的日子里保持踏实，也提醒我什么最重要。",
      links: {
        build: "动手做东西",
        photo: "捕捉瞬间",
        erhu: "拉二胡",
      },
    },
    interests: {
      label: "兴趣特长",
      title: "我的爱好与特长...",
      bilingual: {
        title: "双语",
        desc: "流利的中文普通话与英语",
      },
      erhu: {
        title: "二胡",
        desc: "传统两弦乐器",
        learnMore: "探索二胡 · 查看我的演奏",
      },
      photo: {
        title: "摄影",
        desc: "寻找光线、构图与安静的瞬间",
      },
      travel: {
        title: "旅行",
        desc: "探索地方、文化与开放的道路",
      },
      tech: {
        title: "科技",
        desc: "一些实用有趣的小项目",
      },
      tt: {
        title: "乒乓球",
        desc: "快节奏的回合对抗，友好而充满乐趣的竞技",
      },
    },
    links: {
      projects: {
        label: "作品",
        title: "一些小项目",
      },
      connect: {
        label: "链接",
        title: "如何找到我 & 友情链接",
      },
      featured: "推荐",
      project: "项目",
      madeByGrok: "由 Grok 制作",
      archived: {
        eyebrow: "安静的一角",
        title: "已归档项目",
        open: "轻点以查看",
        close: "关闭已归档项目",
      },
      open: "打开项目",
      travelGuide: {
        title: "美国旅行指南",
        desc: "一份精心制作的指南 — 小型网页项目",
      },
      usaGallery: {
        title: "旅行相册",
        desc: "美国旅行指南的配套相册",
      },
      japanTravelGuide: {
        title: "日本旅行指南",
        desc: "一份关于日本值得一去之地的指南 — 小型网页项目",
      },
      duskline: {
        title: "duskline",
        desc: "天气，一目了然。遍及世界每一处。",
      },
      kit: {
        title: "Kit",
        desc: "日常工具，尽在设备端运行 — 力保隐私安全，这很Kit。",
      },
      nimbus: {
        title: "Nimbus",
        desc: "原生 macOS 天气应用，画面电影感，数据来自 Open-Meteo。",
      },
      folio: {
        title: "Folio",
        desc: "仅在本地运行的 macOS PDF 工具箱 — 无需账号，无需上传。",
      },
      kiln: {
        title: "Kiln",
        desc: "原生 macOS 转换器：文件与单位。",
      },
      github: "GitHub",
      githubCard: {
        contributions: "{year} 年共 {count} 次贡献",
        day: "{date}：{count} 次",
        loading: "正在加载贡献…",
        unavailable: "贡献数据暂不可用，请查看我的 GitHub 主页。",
      },
      social: {
        label: "微信",
        sub: "realTimGong",
        href: null,
        mode: "wechat",
      },
      duolingo: {
        label: "多邻国",
        hint: "在多邻国 App 中扫描二维码关注我",
        profile: "打开主页",
        enlarge: "查看完整二维码",
        enlargeShort: "放大",
        modalTitle: "多邻国二维码",
        close: "关闭",
        qrAlt: "Tim G 的多邻国二维码，用户名 @AAPL.TimGong",
      },
    },
    footer: {
      signoff: "谢谢你的到访。",
      contact: "联系：",
      verse: "因为　神赐给我们，不是胆怯的心，乃是刚强、仁爱、谨守的心。",
      verseReference: "— 提摩太后书 1:7（和合本）",
      built: "个人主页",
      privacy: "隐私政策",
      terms: "使用条款",
      legalNav: "法律信息",
    },
  },

  ja: {
    meta: {
      title: "Tim G — 個人ページ",
      description:
        "Tim G — サンフランシスコ・ベイエリア在住。ものづくり、写真、二胡、旅が好きです。",
    },
    skip: "本文へスキップ",
    a11y: {
      sections: "セクション",
      explore: "見てみる",
      themeToggle: "ライトとダークを切り替え",
      themeLight: "ライトモード",
      themeDark: "ダークモード",
      scrollAbout: "自己紹介へ移動",
      siteControls: "設定",
      selectLanguage: "言語",
      displayPrefs: "外観",
      loading: "読込中",
    },
    host: {
      label: "プロジェクトの接続先",
      select: "プロジェクトのホストを選択",
      main: "メイン",
      backup: "予備",
      cloudflare: "Cloudflare",
      github: "GitHub",
    },
    hero: {
      eyebrow: "こんにちは、",
      note: "ウェブサイトを作ったり、写真を撮ったり、二胡を弾いたり。ここに少しずつまとめています。",
      contact: "連絡先",
      hearMePlay: "二胡の演奏を聴く",
      scroll: "下へ",
    },
    about: {
      label: "自己紹介",
      title: "少しだけ自己紹介",
      p1: "ベイエリアに住んでいます。プロジェクトをつくるときも、初めてのことに挑戦するときも、英語を磨くときも、新しく学べることがあるとわくわくします。",
      p2: "詩篇23が忙しい時期の軸になり、いちばん大切なことを思い出させてくれます。",
      links: {
        build: "ものづくり",
        photo: "写真を撮ること",
        erhu: "二胡を弾くこと",
      },
    },
    interests: {
      label: "興味",
      title: "大切にしていること",
      bilingual: {
        title: "バイリンガル",
        desc: "中華系アメリカ人 — 中国語（普通話）と英語が話せます",
      },
      erhu: {
        title: "二胡",
        desc: "中国の伝統的な二弦楽器",
        learnMore: "二胡を知る · 演奏を観る",
      },
      photo: {
        title: "写真",
        desc: "光、構図、静かな一瞬を探すこと",
      },
      travel: {
        title: "旅",
        desc: "土地、文化、ひらけた道をめぐること",
      },
      tech: {
        title: "テクノロジー",
        desc: "ちゃんと動いて、使っていて気持ちいいものをつくる",
      },
      tt: {
        title: "卓球",
        desc: "テンポの良いラリーと集中、気軽な勝負",
      },
    },
    links: {
      projects: {
        label: "プロジェクト",
        title: "つくったもの",
      },
      connect: {
        label: "そのほか",
        title: "リンクとつながり",
      },
      featured: "注目",
      project: "プロジェクト",
      madeByGrok: "Grokで制作",
      archived: {
        eyebrow: "静かな棚",
        title: "アーカイブプロジェクト",
        open: "アーカイブプロジェクトを表示",
        close: "アーカイブプロジェクトを閉じる",
      },
      open: "開く",
      travelGuide: {
        title: "アメリカ旅行ガイド",
        desc: "アメリカのおすすめスポットをまとめた小さなウェブプロジェクト。",
      },
      usaGallery: {
        title: "旅行ギャラリー",
        desc: "アメリカ旅行ガイドの写真ギャラリー。",
      },
      japanTravelGuide: {
        title: "日本旅行ガイド",
        desc: "日本のおすすめスポットをまとめた小さなウェブプロジェクト。",
      },
      duskline: {
        title: "duskline",
        desc: "天気を、どこまでもクリアに。世界のどこにいても。",
      },
      kit: {
        title: "Kit",
        desc: "日常のツールを、すべて端末内で。プライバシーを守り抜く、それがKitらしさ。",
      },
      nimbus: {
        title: "Nimbus",
        desc: "Open-Meteoを使った、映画のようなネイティブmacOS天気アプリ。",
      },
      folio: {
        title: "Folio",
        desc: "端末内だけで動くmacOSのPDFツール。アカウント不要、アップロード不要。",
      },
      kiln: {
        title: "Kiln",
        desc: "ファイルと単位のためのネイティブmacOSコンバーター。",
      },
      github: "GitHub",
      githubCard: {
        contributions: "{year}年に{count}件のコントリビューション",
        day: "{date}：{count}件",
        loading: "読み込み中…",
        unavailable: "貢献データを取得できません。GitHubプロフィールをご覧ください。",
      },
      social: {
        label: "Instagram",
        sub: "@timg.ins",
        href: "https://www.instagram.com/timg.ins/",
        mode: "instagram",
      },
      duolingo: {
        label: "Duolingo",
        hint: "DuolingoアプリでQRコードを読み取って追加できます",
        profile: "プロフィールを開く",
        enlarge: "QRコードを大きく表示",
        enlargeShort: "拡大",
        modalTitle: "DuolingoのQRコード",
        close: "閉じる",
        qrAlt: "Tim G の Duolingo QR コード（@AAPL.TimGong）",
      },
    },
    footer: {
      signoff: "見てくれてありがとう。",
      contact: "連絡先：",
      verse: "なぜなら、神が私たちに与えてくださった聖霊は、人を恐れず、知恵と力とをみなぎらせ、人を愛し、喜んで人と共に歩むようにさせてくださる霊だからです。",
      verseReference: "— テモテへの手紙Ⅱ 1:7 (JCB)",
      built: "個人ページ",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      legalNav: "法的情報",
    },
  },
};

TRANSLATIONS["zh-Hant"] = {
  "a11y": {
    "sections": "頁面導覽",
    "explore": "探索",
    "displayPrefs": "顯示",
    "loading": "載入中",
    "scrollAbout": "捲動至關於區塊",
    "selectLanguage": "語言",
    "siteControls": "偏好設定",
    "themeDark": "深色模式",
    "themeLight": "淺色模式",
    "themeToggle": "切換淺色或深色主題"
  },
  "about": {
    "label": "關於",
    "links": {
      "build": "動手做東西",
      "erhu": "拉二胡",
      "photo": "捕捉瞬間"
    },
    "p1": "我住在舊金山灣區。無論是做專案、嘗試從未做過的事，還是繼續學英語，我都喜歡有新的東西可以琢磨。",
    "p2": "詩篇 23 讓我在忙碌的日子裡保持踏實，也提醒我什麼最重要。",
    "title": "一點自我介紹"
  },
  "footer": {
    "built": "個人主頁",
    "contact": "聯絡：",
    "legalNav": "法律資訊",
    "privacy": "隱私政策",
    "signoff": "謝謝你的到訪。",
    "terms": "使用條款",
    "verse": "因為上帝賜給我們，不是膽怯的心，乃是剛強、仁愛、謹守的心。",
    "verseReference": "— 提摩太後書 1:7（和合本）"
  },
  "hero": {
    "eyebrow": "你好，我是",
    "contact": "聯絡",
    "hearMePlay": "聽我拉二胡",
    "note": "我做網站、拍照，也拉二胡。這裡收集著我的一些作品和日常興趣。",
    "scroll": "向下瀏覽"
  },
  "host": {
    "backup": "備用",
    "cloudflare": "Cloudflare",
    "github": "GitHub",
    "label": "專案線路",
    "main": "主線",
    "select": "選擇專案線路"
  },
  "interests": {
    "bilingual": {
      "desc": "流利的中文普通話與英語",
      "title": "雙語"
    },
    "erhu": {
      "desc": "傳統兩弦樂器",
      "learnMore": "探索二胡 · 查看我的演奏",
      "title": "二胡"
    },
    "label": "興趣特長",
    "photo": {
      "desc": "尋找光線、構圖與安靜的瞬間",
      "title": "攝影"
    },
    "tech": {
      "desc": "一些實用有趣的小專案",
      "title": "科技"
    },
    "title": "我的愛好與特長...",
    "travel": {
      "desc": "探索地方、文化與開放的道路",
      "title": "旅行"
    },
    "tt": {
      "desc": "快節奏的回合對抗，友好而充滿樂趣的競技",
      "title": "乒乓球"
    }
  },
  "links": {
    "archived": {
      "close": "關閉已歸檔專案",
      "eyebrow": "安靜的一角",
      "open": "輕點以查看",
      "title": "已歸檔專案"
    },
    "connect": {
      "label": "連結",
      "title": "如何找到我 & 友情連結"
    },
    "duolingo": {
      "close": "關閉",
      "enlarge": "查看完整二維碼",
      "enlargeShort": "放大",
      "hint": "在多鄰國 App 中掃描二維碼關注我",
      "label": "多鄰國",
      "modalTitle": "多鄰國二維碼",
      "profile": "查看個人檔案",
      "qrAlt": "Tim G 的多鄰國二維碼，使用者名 @AAPL.TimGong"
    },
    "duskline": {
      "desc": "天氣，一目瞭然。遍及世界每一處。",
      "title": "duskline"
    },
    "featured": "推薦",
    "folio": {
      "desc": "僅在本地運行的 macOS PDF 工具箱 — 無需帳戶，無需上傳。",
      "title": "Folio"
    },
    "github": "GitHub",
    "githubCard": {
      "contributions": "{year} 年共 {count} 次貢獻",
      "day": "{date}：{count} 次",
      "loading": "正在載入貢獻…",
      "unavailable": "貢獻資料暫時無法載入，請查看我的 GitHub 個人頁面。"
    },
    "japanTravelGuide": {
      "desc": "一份關於日本值得一去之地的指南 — 小型網頁專案",
      "title": "日本旅行指南"
    },
    "kiln": {
      "desc": "原生 macOS 轉換器：文件與單位。",
      "title": "Kiln"
    },
    "kit": {
      "desc": "日常工具，盡在裝置端運行 — 力保隱私安全，這很Kit。",
      "title": "Kit"
    },
    "madeByGrok": "由 Grok 製作",
    "nimbus": {
      "desc": "原生 macOS 天氣應用，畫面電影感，資料來自 Open-Meteo。",
      "title": "Nimbus"
    },
    "open": "開啟專案",
    "project": "專案",
    "projects": {
      "label": "作品",
      "title": "一些小專案"
    },
    "social": {
      "href": "https://www.instagram.com/timg.ins/",
      "label": "Instagram",
      "mode": "instagram",
      "sub": "@timg.ins"
    },
    "travelGuide": {
      "desc": "一份精心製作的指南 — 小型網頁專案",
      "title": "美國旅行指南"
    },
    "usaGallery": {
      "desc": "美國旅行指南的配套相簿",
      "title": "旅行相簿"
    }
  },
  "meta": {
    "description": "Tim G — 舊金山灣區。喜歡做專案、攝影、拉二胡，也喜歡旅行。",
    "title": "Tim G — 個人主頁"
  },
  "skip": "跳到主要內容"
};

/* Small home interactions share the same five language packs. */
const HOME_DETAILS = {
  "en": {
    "rally": {
      "open": "Play a quick rally",
      "title": "pong",
      "close": "Close table tennis game",
      "court": "Pong table with your paddle below and the computer above",
      "instructions": "Move with ← →, your mouse, or drag on the table. Space serves or pauses.",
      "serve": "Serve",
      "pause": "Pause",
      "resume": "Resume",
      "again": "Play again",
      "best": "Best rally",
      "ready": "First to 5. A little match between projects.",
      "playing": "Try the paddle’s edges to angle your shots.",
      "paused": "Take your time.",
      "left": "Move paddle left",
      "right": "Move paddle right",
      "you": "You",
      "opponent": "Computer",
      "yourPoint": "Your point! {you}–{opponent}",
      "theirPoint": "Computer’s point. {you}–{opponent}",
      "won": "You win! {you}–{opponent}. Rematch?",
      "lost": "Good game. {you}–{opponent}. Try again?"
    },
    "contact": {
      "copy": "Copy email",
      "copied": "Copied!",
      "success": "Email address copied.",
      "failed": "Couldn’t copy. Select the email address to copy it."
    }
  },
  "es": {
    "rally": {
      "open": "Juega un rally rápido",
      "title": "Un poco de Pong",
      "close": "Cerrar el juego de tenis de mesa",
      "court": "Mesa de Pong: tu pala abajo y la del ordenador arriba",
      "instructions": "Muévete con ← →, el ratón o arrastrando sobre la mesa. Espacio sirve o pausa.",
      "serve": "Sacar",
      "pause": "Pausar",
      "resume": "Continuar",
      "again": "Jugar de nuevo",
      "best": "Mejor rally",
      "ready": "Gana quien llegue a 5. Una partida entre proyectos.",
      "playing": "Usa los bordes de la pala para dirigir tus golpes.",
      "paused": "Sin prisa.",
      "left": "Mover la pala a la izquierda",
      "right": "Mover la pala a la derecha",
      "you": "Tú",
      "opponent": "Ordenador",
      "yourPoint": "¡Tu punto! {you}–{opponent}",
      "theirPoint": "Punto del ordenador. {you}–{opponent}",
      "won": "¡Ganaste! {you}–{opponent}. ¿Revancha?",
      "lost": "Buena partida. {you}–{opponent}. ¿Otra?"
    },
    "contact": {
      "copy": "Copiar correo",
      "copied": "¡Copiado!",
      "success": "Dirección de correo copiada.",
      "failed": "No se pudo copiar. Selecciona la dirección para copiarla."
    }
  },
  "zh": {
    "rally": {
      "open": "来一小局乒乓球",
      "title": "来一局乒乓球",
      "close": "关闭乒乓球游戏",
      "court": "乒乓球台：你的球拍在下方，电脑在上方",
      "instructions": "用 ← →、鼠标或在球台上拖动来移动球拍。空格键发球或暂停。",
      "serve": "发球",
      "pause": "暂停",
      "resume": "继续",
      "again": "再来一局",
      "best": "最长回合",
      "ready": "先得 5 分获胜。在项目之间，来一小局。",
      "playing": "试试用球拍边缘回球，改变球的方向。",
      "paused": "慢慢来。",
      "left": "向左移动球拍",
      "right": "向右移动球拍",
      "you": "你",
      "opponent": "电脑",
      "yourPoint": "你得分了！{you}–{opponent}",
      "theirPoint": "电脑得分。{you}–{opponent}",
      "won": "你赢了！{you}–{opponent}。再来一局？",
      "lost": "不错的一局。{you}–{opponent}。再试试？"
    },
    "contact": {
      "copy": "复制邮箱",
      "copied": "已复制！",
      "success": "邮箱地址已复制。",
      "failed": "无法复制，请选中邮箱地址手动复制。"
    }
  },
  "zh-Hant": {
    "rally": {
      "open": "來一小局乒乓球",
      "title": "來一局乒乓球",
      "close": "關閉乒乓球遊戲",
      "court": "乒乓球台：你的球拍在下方，電腦在上方",
      "instructions": "用 ← →、滑鼠或在球台上拖曳來移動球拍。空白鍵發球或暫停。",
      "serve": "發球",
      "pause": "暫停",
      "resume": "繼續",
      "again": "再來一局",
      "best": "最長回合",
      "ready": "先得 5 分獲勝。在專案之間，來一小局。",
      "playing": "試試用球拍邊緣回球，改變球的方向。",
      "paused": "慢慢來。",
      "left": "向左移動球拍",
      "right": "向右移動球拍",
      "you": "你",
      "opponent": "電腦",
      "yourPoint": "你得分了！{you}–{opponent}",
      "theirPoint": "電腦得分。{you}–{opponent}",
      "won": "你贏了！{you}–{opponent}。再來一局？",
      "lost": "不錯的一局。{you}–{opponent}。再試試？"
    },
    "contact": {
      "copy": "複製信箱",
      "copied": "已複製！",
      "success": "信箱地址已複製。",
      "failed": "無法複製，請選取信箱地址手動複製。"
    }
  },
  "ja": {
    "rally": {
      "open": "ちょっとラリーしよう",
      "title": "ちょっとPong",
      "close": "卓球ゲームを閉じる",
      "court": "Pongの台：自分のラケットが下、コンピューターが上",
      "instructions": "← →、マウス、または台の上をドラッグして移動。スペースキーでサーブ・一時停止。",
      "serve": "サーブ",
      "pause": "一時停止",
      "resume": "再開",
      "again": "もう一回",
      "best": "最長ラリー",
      "ready": "先に5点取ったら勝ち。合間にひと勝負。",
      "playing": "ラケットの端で返して、角度を変えてみよう。",
      "paused": "ゆっくりどうぞ。",
      "left": "ラケットを左に動かす",
      "right": "ラケットを右に動かす",
      "you": "あなた",
      "opponent": "コンピューター",
      "yourPoint": "あなたの得点！{you}–{opponent}",
      "theirPoint": "相手の得点。{you}–{opponent}",
      "won": "あなたの勝ち！{you}–{opponent}。もう一戦？",
      "lost": "いい勝負でした。{you}–{opponent}。もう一戦？"
    },
    "contact": {
      "copy": "メールをコピー",
      "copied": "コピー済み！",
      "success": "メールアドレスをコピーしました。",
      "failed": "コピーできませんでした。メールアドレスを選択してコピーしてください。"
    }
  }
};
Object.keys(HOME_DETAILS).forEach(function (lang) {
  Object.assign(TRANSLATIONS[lang], HOME_DETAILS[lang]);
});

/* Korean copy uses a conversational tone for the hub and formal language for legal pages. */
TRANSLATIONS.ko = {
  "meta": {
    "title": "Tim G — 나의 작은 공간",
    "description": "샌프란시스코 베이 지역에 사는 Tim G. 웹사이트를 만들고, 사진을 찍고, 얼후를 연주하며 여행합니다."
  },
  "skip": "본문으로 건너뛰기",
  "a11y": {
    "sections": "주요 메뉴",
    "explore": "둘러보기",
    "themeToggle": "밝은 테마와 어두운 테마 전환",
    "themeLight": "밝은 테마",
    "themeDark": "어두운 테마",
    "scrollAbout": "소개로 이동",
    "siteControls": "환경설정",
    "selectLanguage": "언어",
    "displayPrefs": "화면 설정",
    "loading": "불러오는 중"
  },
  "host": {
    "label": "프로젝트 링크",
    "select": "프로젝트 호스팅 선택",
    "main": "기본 링크",
    "backup": "대체 링크",
    "cloudflare": "Cloudflare",
    "github": "GitHub"
  },
  "hero": {
    "eyebrow": "안녕하세요, 저는",
    "note": "웹사이트를 만들고, 사진을 찍고, 얼후를 연주해요. 그 이야기들을 조금씩 모아 두는 곳입니다.",
    "contact": "연락하기",
    "hearMePlay": "제 얼후 연주 듣기",
    "scroll": "아래로"
  },
  "about": {
    "label": "소개",
    "title": "저를 조금 더 소개할게요",
    "p1": "저는 베이 지역에 살아요. 프로젝트를 만들거나, 처음 해 보는 일에 도전하거나, 영어를 더 익힐 때처럼 새롭게 알아갈 것이 있는 걸 좋아해요.",
    "p2": "바쁜 날에도 시편 23편은 마음의 중심을 잡아 주고, 정말 소중한 것이 무엇인지 떠올리게 해 줍니다.",
    "links": {
      "build": "무언가 만드는 일",
      "photo": "순간을 사진에 담는 일",
      "erhu": "얼후 연주"
    }
  },
  "interests": {
    "label": "관심사",
    "title": "좋아하는 것들",
    "bilingual": {
      "title": "두 언어",
      "desc": "중국계 미국인으로, 중국어와 영어를 모두 편하게 사용해요"
    },
    "erhu": {
      "title": "얼후",
      "desc": "두 줄로 깊은 소리를 내는 중국 전통 현악기",
      "learnMore": "얼후 알아보기 · 제 연주 듣기"
    },
    "photo": {
      "title": "사진",
      "desc": "빛과 구도, 고요한 순간을 찾아서"
    },
    "travel": {
      "title": "여행",
      "desc": "새로운 장소와 문화, 탁 트인 길을 만나는 일"
    },
    "tech": {
      "title": "기술",
      "desc": "잘 작동하고, 쓰는 즐거움이 있는 것을 만들어요"
    },
    "tt": {
      "title": "탁구",
      "desc": "빠른 랠리, 집중, 그리고 즐거운 승부"
    }
  },
  "links": {
    "projects": {
      "label": "프로젝트",
      "title": "제가 만든 것들"
    },
    "connect": {
      "label": "다른 공간",
      "title": "다른 곳에서도 만나요"
    },
    "featured": "추천",
    "project": "프로젝트",
    "madeByGrok": "Grok으로 제작",
    "archived": {
      "eyebrow": "조용한 한쪽 책장",
      "title": "지난 프로젝트",
      "open": "둘러보기",
      "close": "지난 프로젝트 닫기"
    },
    "open": "프로젝트 열기",
    "travelGuide": {
      "title": "미국 여행 가이드",
      "desc": "미국 곳곳에서 가 볼 만한 장소를 모은 작은 웹 프로젝트입니다."
    },
    "usaGallery": {
      "title": "여행 사진첩",
      "desc": "미국 여행 가이드와 함께 둘러보는 사진 모음입니다."
    },
    "japanTravelGuide": {
      "title": "일본 여행 가이드",
      "desc": "일본 곳곳에서 가 볼 만한 장소를 모은 작은 웹 프로젝트입니다."
    },
    "duskline": {
      "title": "duskline",
      "desc": "전 세계 어디서나, 날씨를 아름답고 명료하게."
    },
    "kit": {
      "title": "Kit",
      "desc": "브라우저에서 바로 쓰는 일상 도구. 개인정보 보호를 기본으로."
    },
    "nimbus": {
      "title": "Nimbus",
      "desc": "Open-Meteo 데이터를 활용한, 영화 같은 macOS 날씨 앱."
    },
    "folio": {
      "title": "Folio",
      "desc": "기기 안에서만 작동하는 macOS PDF 도구. 가입도 업로드도 필요 없어요."
    },
    "kiln": {
      "title": "Kiln",
      "desc": "파일과 단위를 변환하는 macOS 전용 앱."
    },
    "github": "GitHub",
    "githubCard": {
      "contributions": "{year}년 기여 {count}회",
      "day": "{date}: {count}회",
      "loading": "기여 내역을 불러오는 중…",
      "unavailable": "기여 내역을 불러올 수 없어요. GitHub 프로필에서 확인해 주세요."
    },
    "social": {
      "label": "Instagram",
      "sub": "@timg.ins",
      "href": "https://www.instagram.com/timg.ins/",
      "mode": "instagram"
    },
    "duolingo": {
      "label": "Duolingo",
      "hint": "Duolingo 앱에서 코드를 스캔해 친구로 추가해 주세요",
      "profile": "프로필 열기",
      "enlarge": "QR 코드 크게 보기",
      "enlargeShort": "크게 보기",
      "modalTitle": "Duolingo QR 코드",
      "close": "닫기",
      "qrAlt": "Tim G의 Duolingo QR 코드, @AAPL.TimGong"
    }
  },
  "footer": {
    "signoff": "들러 주셔서 고마워요.",
    "contact": "연락처:",
    "verse": "하나님은 우리에게 두려워하는 마음을 주신 것이 아니라 능력과 사랑과 절제하는 마음을 주셨습니다.",
    "verseReference": "— 디모데후서 1:7 (KLB)",
    "built": "나의 작은 공간",
    "privacy": "개인정보 처리방침",
    "terms": "이용약관",
    "legalNav": "법적 안내"
  },
  "contact": {
    "copy": "이메일 복사",
    "copied": "복사했어요!",
    "success": "이메일 주소를 복사했어요.",
    "failed": "복사하지 못했어요. 이메일 주소를 선택해 직접 복사해 주세요."
  },
  "rally": {
    "open": "짧게 한 게임 할까요?",
    "title": "잠깐, 탁구 한 게임",
    "close": "탁구 게임 닫기",
    "court": "탁구 게임 코트",
    "instructions": "← →, 마우스 또는 코트 위 드래그로 움직이세요. 스페이스 키로 시작하거나 일시 정지할 수 있어요.",
    "serve": "시작하기",
    "pause": "일시 정지",
    "resume": "계속하기",
    "again": "다시 한 게임",
    "you": "나",
    "opponent": "컴퓨터",
    "best": "최고 랠리",
    "ready": "컴퓨터와 한 게임. 먼저 5점을 얻으면 이겨요.",
    "playing": "라켓 가장자리로 받아 방향을 바꿔 보세요.",
    "paused": "잠깐 쉬어 가요.",
    "yourPoint": "내 득점! {you}–{opponent}",
    "theirPoint": "컴퓨터 득점. {you}–{opponent}",
    "won": "이겼어요! {you}–{opponent}. 한 게임 더?",
    "lost": "좋은 승부였어요. {you}–{opponent}. 다시 해 볼까요?",
    "left": "라켓을 왼쪽으로 이동",
    "right": "라켓을 오른쪽으로 이동"
  }
};

/** Map BCP 47 / browser codes → our language keys */
const LANG_ALIASES = {
  en: "en",
  es: "es",
  zh: "zh",
  "zh-cn": "zh",
  "zh-hans": "zh",
  "zh-chs": "zh",
  "zh-sg": "zh",
  "zh-hans-cn": "zh",
  // Match script/region hints on a first visit; saved choices take precedence.
  "zh-hant": "zh-Hant",
  "zh-cht": "zh-Hant",
  "zh-tw": "zh-Hant",
  "zh-hk": "zh-Hant",
  "zh-mo": "zh-Hant",
  "zh-hant-sg": "zh-Hant",
  "zh-hant-tw": "zh-Hant",
  "zh-hant-hk": "zh-Hant",
  "zh-hant-mo": "zh-Hant",
  ja: "ja",
  "ja-jp": "ja",
  ko: "ko",
  "ko-kr": "ko",
};

const SUPPORTED_LANGS = ["en", "es", "zh", "zh-Hant", "ja", "ko"];
const STORAGE_KEY = "timg-lang";
const THEME_LEGACY_KEY = "timg-theme";
const THEME_SESSION_KEY = "timg-theme-session";
const PROJECT_HOST_KEY = "timg-project-host";
const HOST_CLOUDFLARE = "cloudflare";
const HOST_GITHUB = "github";
const DEFAULT_PROJECT_HOST = HOST_CLOUDFLARE;

/** Native language names shown in the custom picker (not translated). */
const LANG_OPTIONS = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "zh", label: "简体中文" },
  { code: "zh-Hant", label: "繁體中文" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
];

const RALLY_LEVEL_COPY = {
  "en": {
    "challenge": "Challenge",
    "easy": "Easy",
    "medium": "Medium",
    "hard": "Hard"
  },
  "es": {
    "challenge": "Dificultad",
    "easy": "Fácil",
    "medium": "Media",
    "hard": "Difícil"
  },
  "zh": {
    "challenge": "难度",
    "easy": "简单",
    "medium": "中等",
    "hard": "困难"
  },
  "zh-Hant": {
    "challenge": "難度",
    "easy": "簡單",
    "medium": "中等",
    "hard": "困難"
  },
  "ja": {
    "challenge": "難易度",
    "easy": "やさしい",
    "medium": "ふつう",
    "hard": "むずかしい"
  },
  "ko": {
    "challenge": "난이도",
    "easy": "쉬움",
    "medium": "보통",
    "hard": "어려움"
  }
};
Object.keys(RALLY_LEVEL_COPY).forEach(function (lang) { Object.assign(TRANSLATIONS[lang].rally, RALLY_LEVEL_COPY[lang]); });

const RALLY_RESUME_COPY = {"en": "Get ready…", "es": "Prepárate…", "zh": "准备好…", "zh-Hant": "準備好…", "ja": "準備はいい？", "ko": "준비하세요…"};
Object.keys(RALLY_RESUME_COPY).forEach(function (lang) { TRANSLATIONS[lang].rally.resuming = RALLY_RESUME_COPY[lang]; });

const DETAIL_COPY = {
  "en": [
    "Watch my performance",
    "About the erhu",
    "Couldn’t copy. You can select the WeChat ID above.",
    "Longest rally this match: {count}"
  ],
  "es": [
    "Ver mi interpretación",
    "Sobre el erhu",
    "No se pudo copiar. Puedes seleccionar el ID de WeChat de arriba.",
    "Rally más largo de la partida: {count}"
  ],
  "zh": [
    "观看我的演奏",
    "了解二胡",
    "未能复制。你可以手动选择上方的微信号。",
    "本局最长回合：{count}"
  ],
  "zh-Hant": [
    "觀看我的演奏",
    "了解二胡",
    "未能複製。你可以手動選取上方的微信號。",
    "本局最長回合：{count}"
  ],
  "ja": [
    "私の演奏を見る",
    "二胡について",
    "コピーできませんでした。上のWeChat IDを選択してコピーできます。",
    "この試合の最長ラリー：{count}"
  ],
  "ko": [
    "제 연주 보기",
    "얼후 알아보기",
    "복사하지 못했어요. 위의 WeChat ID를 직접 선택해 주세요.",
    "이번 경기 최장 랠리: {count}"
  ]
};
Object.keys(DETAIL_COPY).forEach(function (lang) {
  var words = DETAIL_COPY[lang], pack = TRANSLATIONS[lang];
  pack.interests.erhu.watch = words[0];
  pack.interests.erhu.learnMore = words[1];
  pack.links.social.copyFailed = words[2];
  pack.rally.matchLongest = words[3];
});

const RALLY_UNAVAILABLE_COPY = { en: "The table couldn’t load. Close and reopen it to try again.", es: "No se pudo cargar la mesa. Cierra y vuelve a abrir para intentarlo de nuevo.", zh: "球台暂时无法加载。请关闭后重新打开再试。", "zh-Hant": "球檯暫時無法載入。請關閉後重新開啟再試。", ja: "ゲームを読み込めませんでした。一度閉じて、もう一度開いてください。", ko: "게임을 불러오지 못했어요. 닫았다가 다시 열어 주세요." };
Object.keys(RALLY_UNAVAILABLE_COPY).forEach(function (lang) { TRANSLATIONS[lang].rally.unavailable = RALLY_UNAVAILABLE_COPY[lang]; });

/* Photography controls and gallery description. */
const PHOTO_COPY = {
  "en": {
    "view": "View my photos",
    "pause": "Pause photo slideshow",
    "resume": "Resume photo slideshow",
    "desc": "Photographs from my travels"
  },
  "es": {
    "view": "Ver mis fotos",
    "pause": "Pausar las fotos",
    "resume": "Reanudar las fotos",
    "desc": "Fotografías de mis viajes, desde paisajes costeros hasta momentos en el camino."
  },
  "zh": {
    "view": "看看我拍的照片",
    "pause": "暂停照片轮播",
    "resume": "继续照片轮播",
    "desc": "我在旅途中拍下的照片，从海岸风景到路上的日常瞬间。"
  },
  "zh-Hant": {
    "view": "看看我拍的照片",
    "pause": "暫停照片輪播",
    "resume": "繼續照片輪播",
    "desc": "我在旅途中拍下的照片，從海岸風景到路上的日常瞬間。"
  },
  "ja": {
    "view": "私の写真を見る",
    "pause": "写真の切り替えを一時停止",
    "resume": "写真の切り替えを再開",
    "desc": "海辺の風景から道中のひとこままで、旅先で撮った写真を集めました。"
  },
  "ko": {
    "view": "제가 찍은 사진 보기",
    "pause": "사진 슬라이드쇼 일시 정지",
    "resume": "사진 슬라이드쇼 다시 시작",
    "desc": "해안 풍경부터 길 위의 소소한 순간까지, 여행하며 찍은 사진들입니다."
  }
};
Object.keys(PHOTO_COPY).forEach(function (lang) {
  var copy = PHOTO_COPY[lang];
  Object.assign(TRANSLATIONS[lang].interests.photo, { view: copy.view, pause: copy.pause, resume: copy.resume });
  TRANSLATIONS[lang].links.usaGallery.desc = copy.desc;
});

/* Post content is translated only when its author supplies another version. */
const NOTES_COPY = {
  en: { title: "Notes", home: "Home", intro: "Notes by Tim G.", explore: "Explore notes", latest: "Latest note", featured: "A little update", emptyTitle: "Nothing here just yet.", emptyText: "A place for photographs, stories, and little updates.", all: "All notes", read: "Read note", rss: "Follow via RSS", original: "Written in {language}", share: "Share this note", copied: "Link copied.", copyFailed: "You can copy the link below.", openVideo: "Open video", transcript: "Transcript", newer: "Newer notes", older: "Older notes" },
  es: { title: "Notas", home: "Inicio", intro: "Pequeñas novedades, fotografías y momentos del camino.", explore: "Explorar las notas", latest: "Última nota", featured: "Una pequeña novedad", emptyTitle: "Todavía no hay notas.", emptyText: "Un lugar para fotografías, historias y pequeñas novedades.", all: "Todas las notas", read: "Leer la nota", rss: "Seguir por RSS", original: "Escrito en {language}", share: "Compartir esta nota", copied: "Enlace copiado.", copyFailed: "Puedes copiar el enlace de abajo.", openVideo: "Abrir vídeo", transcript: "Transcripción", newer: "Notas más recientes", older: "Notas anteriores" },
  zh: { title: "随记", home: "首页", intro: "一些近况、照片，还有沿途的点滴。", explore: "看看随记", latest: "最新随记", featured: "分享一点近况", emptyTitle: "这里还没有随记。", emptyText: "用来分享照片、故事和生活中的点滴。", all: "全部随记", read: "阅读随记", rss: "通过 RSS 订阅", original: "原文语言：{language}", share: "分享这篇随记", copied: "链接已复制。", copyFailed: "你可以复制下方的链接。", openVideo: "打开视频", transcript: "文字稿", newer: "较新的随记", older: "更早的随记" },
  "zh-Hant": { title: "隨記", home: "首頁", intro: "一些近況、照片，還有沿途的點滴。", explore: "看看隨記", latest: "最新隨記", featured: "分享一點近況", emptyTitle: "這裡還沒有隨記。", emptyText: "用來分享照片、故事和生活中的點滴。", all: "全部隨記", read: "閱讀隨記", rss: "透過 RSS 訂閱", original: "原文語言：{language}", share: "分享這篇隨記", copied: "連結已複製。", copyFailed: "你可以複製下方的連結。", openVideo: "開啟影片", transcript: "文字稿", newer: "較新的隨記", older: "更早的隨記" },
  ja: { title: "ノート", home: "ホーム", intro: "近況や写真、日々の小さなできごと。", explore: "ノートを読む", latest: "最新のノート", featured: "ちょっとしたお知らせ", emptyTitle: "ノートはまだありません。", emptyText: "写真や物語、日々のできごとを綴る場所です。", all: "すべてのノート", read: "ノートを読む", rss: "RSSで購読", original: "原文の言語：{language}", share: "このノートを共有", copied: "リンクをコピーしました。", copyFailed: "下のリンクをコピーできます。", openVideo: "動画を開く", transcript: "文字起こし", newer: "新しいノート", older: "以前のノート" },
  ko: { title: "노트", home: "홈", intro: "소소한 근황과 사진, 그리고 일상의 순간들.", explore: "노트 둘러보기", latest: "최근 노트", featured: "작은 소식", emptyTitle: "아직 노트가 없어요.", emptyText: "사진과 이야기, 소소한 근황을 담는 공간이에요.", all: "모든 노트", read: "노트 읽기", rss: "RSS로 구독", original: "원문 언어: {language}", share: "이 노트 공유하기", copied: "링크를 복사했어요.", copyFailed: "아래 링크를 복사할 수 있어요.", openVideo: "동영상 열기", transcript: "대본", newer: "최근 노트", older: "이전 노트" }
};
Object.keys(NOTES_COPY).forEach(function (lang) { TRANSLATIONS[lang].notes = NOTES_COPY[lang]; });
const NOTES_A11Y_COPY = {
  en: ["Read in", "Post languages", "Post link", "Notes pages"],
  es: ["Leer en", "Idiomas de la nota", "Enlace de la nota", "Páginas de notas"],
  zh: ["阅读语言", "随记语言", "随记链接", "随记分页"],
  "zh-Hant": ["閱讀語言", "隨記語言", "隨記連結", "隨記分頁"],
  ja: ["読む言語", "ノートの言語", "ノートのリンク", "ノートのページ"],
  ko: ["읽을 언어", "노트 언어", "노트 링크", "노트 페이지"]
};
Object.keys(NOTES_A11Y_COPY).forEach(function (lang) {
  var words = NOTES_A11Y_COPY[lang];
  Object.assign(TRANSLATIONS[lang].notes, { readIn: words[0], languages: words[1], postLink: words[2], pages: words[3] });
});

const NOTES_LIKE_COPY = {
  en: { like: "Like", likeCountOne: "{count} like", likeCount: "{count} likes", likeFailed: "Couldn’t update your like. Try again.", likeStorage: "Allow browser storage to like this note." },
  es: { like: "Me gusta", likeCountOne: "{count} me gusta", likeCount: "{count} me gusta", likeFailed: "No se pudo guardar tu reacción. Inténtalo de nuevo.", likeStorage: "Permite el almacenamiento del navegador para indicar que te gusta esta nota." },
  zh: { like: "点赞", likeCountOne: "{count} 个赞", likeCount: "{count} 个赞", likeFailed: "没能更新你的点赞，请重试。", likeStorage: "请允许浏览器存储数据后再点赞。" },
  "zh-Hant": { like: "按讚", likeCountOne: "{count} 個讚", likeCount: "{count} 個讚", likeFailed: "無法更新你的按讚，請再試一次。", likeStorage: "請允許瀏覽器儲存資料後再按讚。" },
  ja: { like: "いいね", likeCountOne: "いいね {count} 件", likeCount: "いいね {count} 件", likeFailed: "いいねを更新できませんでした。もう一度お試しください。", likeStorage: "いいねするには、ブラウザーのデータ保存を許可してください。" },
  ko: { like: "좋아요", likeCountOne: "좋아요 {count}개", likeCount: "좋아요 {count}개", likeFailed: "좋아요를 반영하지 못했어요. 다시 시도해 주세요.", likeStorage: "좋아요를 누르려면 브라우저의 데이터 저장을 허용해 주세요." }
};
Object.keys(NOTES_LIKE_COPY).forEach(function (lang) { Object.assign(TRANSLATIONS[lang].notes, NOTES_LIKE_COPY[lang]); });

const NOTES_FOLLOW_COPY = {
  "en": [
    "Follow updates",
    "New notes, in your own feed reader.",
    "RSS brings new posts from the sites you follow into one app. No account on this site, email address, or notifications needed.",
    "Open your preferred feed reader.",
    "Choose its option to follow a website or add a feed.",
    "Paste the address below. New notes will appear there.",
    "Feed address",
    "Copy feed link",
    "Open RSS feed",
    "Feed link copied.",
    "Select and copy the feed address above."
  ],
  "es": [
    "Seguir las novedades",
    "Las nuevas notas, en tu lector de feeds.",
    "RSS reúne las publicaciones nuevas de los sitios que sigues en una sola aplicación. No necesitas una cuenta en este sitio, correo electrónico ni notificaciones.",
    "Abre tu lector de feeds preferido.",
    "Busca la opción para seguir un sitio web o añadir un feed.",
    "Pega la dirección de abajo. Las nuevas notas aparecerán allí.",
    "Dirección del feed",
    "Copiar enlace del feed",
    "Abrir feed RSS",
    "Enlace del feed copiado.",
    "Selecciona y copia la dirección del feed de arriba."
  ],
  "zh": [
    "订阅更新",
    "在你喜欢的阅读器中查看新随记。",
    "RSS 可以将你关注的网站的新文章汇集到一个应用中。无需在本站注册、提供邮箱或开启通知。",
    "打开你喜欢的 RSS 阅读器。",
    "找到关注网站或添加订阅源的选项。",
    "粘贴下方地址，新随记就会出现在阅读器中。",
    "订阅源地址",
    "复制订阅链接",
    "打开 RSS 订阅源",
    "订阅链接已复制。",
    "请选择并复制上方的订阅源地址。"
  ],
  "zh-Hant": [
    "訂閱更新",
    "在你喜歡的閱讀器中查看新隨記。",
    "RSS 可以將你關注的網站的新文章彙整到一個應用程式中。無需在本站註冊、提供電子郵件或開啟通知。",
    "開啟你喜歡的 RSS 閱讀器。",
    "找到追蹤網站或新增訂閱來源的選項。",
    "貼上下方網址，新隨記就會出現在閱讀器中。",
    "訂閱來源網址",
    "複製訂閱連結",
    "開啟 RSS 訂閱來源",
    "訂閱連結已複製。",
    "請選取並複製上方的訂閱來源網址。"
  ],
  "ja": [
    "更新を購読",
    "新しいノートを、お使いのフィードリーダーで。",
    "RSSを使うと、フォローしているサイトの新しい記事を一つのアプリで読めます。このサイトでの登録やメールアドレス、通知の設定は不要です。",
    "お好きなフィードリーダーを開きます。",
    "サイトのフォローやフィードの追加を選びます。",
    "下のアドレスを貼り付けると、新しいノートが届きます。",
    "フィードのアドレス",
    "フィードのリンクをコピー",
    "RSSフィードを開く",
    "フィードのリンクをコピーしました。",
    "上のフィードのアドレスを選択してコピーしてください。"
  ],
  "ko": [
    "새 소식 구독",
    "새 노트를 즐겨 쓰는 피드 리더에서 만나보세요.",
    "RSS는 구독하는 웹사이트의 새 글을 한 앱에 모아줍니다. 이 사이트에 가입하거나 이메일을 입력하거나 알림을 켤 필요가 없어요.",
    "즐겨 쓰는 피드 리더를 여세요.",
    "웹사이트 구독 또는 피드 추가 메뉴를 선택하세요.",
    "아래 주소를 붙여 넣으면 새 노트가 리더에 표시됩니다.",
    "피드 주소",
    "피드 링크 복사",
    "RSS 피드 열기",
    "피드 링크를 복사했어요.",
    "위의 피드 주소를 선택해서 복사해 주세요."
  ]
};
Object.keys(NOTES_FOLLOW_COPY).forEach(function (lang) {
  ["followTitle", "followIntro", "followExplain", "followStep1", "followStep2", "followStep3", "feedAddress", "copyFeed", "openFeed", "feedCopied", "feedManual"]
    .forEach(function (key, index) { TRANSLATIONS[lang].notes[key] = NOTES_FOLLOW_COPY[lang][index]; });
});

const SIGNAL_LAB_COPY = {
  en: "Explore how sound carries data, with audio modems, Morse code, and EAS / SAME.",
  es: "Explora cómo el sonido transmite datos con módems de audio, código Morse y EAS / SAME.",
  zh: "通过音频调制解调器、摩尔斯电码和 EAS / SAME，探索声音如何传递数据。",
  "zh-Hant": "透過音訊數據機、摩斯密碼和 EAS / SAME，探索聲音如何傳遞資料。",
  ja: "音声モデム、モールス信号、EAS / SAMEを通して、音がデータを運ぶ仕組みを探る。",
  ko: "오디오 모뎀, 모스 부호, EAS / SAME으로 소리가 데이터를 전달하는 원리를 알아보세요."
};
Object.keys(SIGNAL_LAB_COPY).forEach(function (lang) {
  TRANSLATIONS[lang].links.signalLab = { title: "Signal Lab", desc: SIGNAL_LAB_COPY[lang] };
});

const NOTES_READING_COPY = {
  en: ["Back to site", "On this page", "Categories", "Projects", "Learning", "Photography", "Life", "Featured notes", "Previous note", "Next note", "Note {number} of {total}"],
  es: ["Volver al sitio", "En esta página", "Categorías", "Proyectos", "Aprendizaje", "Fotografía", "Vida", "Notas destacadas", "Nota anterior", "Nota siguiente", "Nota {number} de {total}"],
  zh: ["返回主页", "本文目录", "分类", "项目", "学习", "摄影", "生活", "精选随记", "上一篇随记", "下一篇随记", "第 {number} 篇，共 {total} 篇"],
  "zh-Hant": ["返回主頁", "本文目錄", "分類", "專案", "學習", "攝影", "生活", "精選隨記", "上一篇隨記", "下一篇隨記", "第 {number} 篇，共 {total} 篇"],
  ja: ["サイトに戻る", "このページの内容", "カテゴリー", "プロジェクト", "学び", "写真", "日々", "注目のノート", "前のノート", "次のノート", "{total} 件中 {number} 件目"],
  ko: ["사이트로 돌아가기", "이 글의 목차", "카테고리", "프로젝트", "배움", "사진", "일상", "추천 노트", "이전 노트", "다음 노트", "{total}개 중 {number}번째 노트"]
};
Object.keys(NOTES_READING_COPY).forEach(function (lang) {
  ["backToSite", "contents", "categories", "categoryProjects", "categoryLearning", "categoryPhotography", "categoryLife", "featuredNotes", "previousSlide", "nextSlide", "slideLabel"].forEach(function (key, i) { TRANSLATIONS[lang].notes[key] = NOTES_READING_COPY[lang][i]; });
});

const NOTES_STORY_COPY = { en:"Read the story", es:"Leer la historia", zh:"看看背后的故事", "zh-Hant":"看看背後的故事", ja:"制作の話を読む", ko:"만든 이야기 읽기" };
Object.keys(NOTES_STORY_COPY).forEach(function (lang) { TRANSLATIONS[lang].notes.readStory = NOTES_STORY_COPY[lang]; });

const PERSONAL_INTEREST_COPY = {
  en: ['Photos & travel', 'Photographs from places I’ve visited, from the coast to the open road.', 'Drag on the table or use the arrows to move. Tap Serve to start.'],
  es: ['Fotos y viajes', 'Fotografías de los lugares que he visitado, desde la costa hasta la carretera.', 'Arrastra sobre la mesa o usa las flechas para moverte. Toca Sacar para empezar.'],
  zh: ['摄影与旅行', '用照片记录走过的地方，从海岸到沿途的风景。', '在球台上拖动，或使用箭头移动。轻点“发球”开始。'],
  'zh-Hant': ['攝影與旅行', '用照片記錄走過的地方，從海岸到沿途的風景。', '在球桌上拖曳，或使用箭頭移動。輕點「發球」開始。'],
  ja: ['写真と旅', '海辺から旅先の道まで、訪れた場所を写真に残しています。', '台の上をドラッグするか、矢印で移動します。「サーブ」をタップして開始。'],
  ko: ['사진과 여행', '해안에서 여행길까지, 제가 다녀온 곳을 사진으로 기록해요.', '탁구대 위를 드래그하거나 화살표로 움직이세요. 서브를 눌러 시작하세요.']
};
Object.keys(PERSONAL_INTEREST_COPY).forEach(function (lang) {
  var copy = PERSONAL_INTEREST_COPY[lang];
  TRANSLATIONS[lang].interests.photo.title = copy[0];
  TRANSLATIONS[lang].interests.photo.desc = copy[1];
  TRANSLATIONS[lang].rally.touchInstructions = copy[2];
});

const NOTES_NOT_FOUND_COPY = {
  en: ['This page isn’t here.', 'The link may have changed, or the note may no longer be available.', 'Home'],
  es: ['Esta página no está aquí.', 'El enlace puede haber cambiado o la nota ya no estar disponible.', 'Inicio'],
  zh: ['这个页面不在这里。', '链接可能已更改，或这篇随记已不再公开。', '主页'],
  'zh-Hant': ['這個頁面不在這裡。', '連結可能已變更，或這篇隨記已不再公開。', '主頁'],
  ja: ['このページは見つかりません。', 'リンクが変わったか、ノートの公開が終了した可能性があります。', 'ホーム'],
  ko: ['이 페이지를 찾을 수 없어요.', '링크가 바뀌었거나 노트가 더 이상 공개되어 있지 않을 수 있어요.', '홈']
};
Object.keys(NOTES_NOT_FOUND_COPY).forEach(function (lang) {
  ['notFoundTitle', 'notFoundText', 'home'].forEach(function (key, i) { TRANSLATIONS[lang].notes[key] = NOTES_NOT_FOUND_COPY[lang][i]; });
});

// Interface labels for reusable Notes content blocks.
const NOTES_BLOCK_COPY = {
  "en": [
    "Open image",
    "Open audio",
    "Download file",
    "Copy code",
    "Code copied.",
    "Select and copy the code below.",
    "Before",
    "After",
    "Compare images",
    "Image comparison position"
  ],
  "zh": [
    "查看大图",
    "打开音频",
    "下载文件",
    "复制代码",
    "代码已复制。",
    "请选中并复制下方代码。",
    "之前",
    "之后",
    "对比图片",
    "图片对比分界位置"
  ],
  "zh-Hant": [
    "查看大圖",
    "開啟音訊",
    "下載檔案",
    "複製程式碼",
    "程式碼已複製。",
    "請選取並複製下方程式碼。",
    "之前",
    "之後",
    "比較圖片",
    "圖片比較分界位置"
  ],
  "ja": [
    "画像を開く",
    "音声を開く",
    "ファイルをダウンロード",
    "コードをコピー",
    "コードをコピーしました。",
    "下のコードを選択してコピーしてください。",
    "変更前",
    "変更後",
    "画像を比較",
    "画像の比較位置"
  ],
  "ko": [
    "이미지 열기",
    "오디오 열기",
    "파일 다운로드",
    "코드 복사",
    "코드를 복사했어요.",
    "아래 코드를 선택해서 복사해 주세요.",
    "이전",
    "이후",
    "이미지 비교",
    "이미지 비교 위치"
  ],
  "es": [
    "Abrir imagen",
    "Abrir audio",
    "Descargar archivo",
    "Copiar código",
    "Código copiado.",
    "Selecciona y copia el código de abajo.",
    "Antes",
    "Después",
    "Comparar imágenes",
    "Posición de comparación de imágenes"
  ]
};
Object.keys(NOTES_BLOCK_COPY).forEach(function (lang) {
  ["openImage", "openAudio", "downloadFile", "copyCode", "codeCopied", "codeCopyFailed", "beforeImage", "afterImage", "compareImages", "comparisonPosition"].forEach(function (key, i) { TRANSLATIONS[lang].notes[key] = NOTES_BLOCK_COPY[lang][i]; });
});

var NOTES_SEARCH_COPY = {
  en: ['Find a note', 'Search all notes', '{count} notes found', 'No matching notes.', 'Searching…', 'Search is unavailable. Browse the notes below.'],
  zh: ['查找随记', '搜索所有随记', '找到 {count} 篇随记', '没有找到相关随记。', '搜索中…', '暂时无法搜索，请浏览下方随记。'],
  'zh-Hant': ['尋找隨記', '搜尋所有隨記', '找到 {count} 篇隨記', '沒有找到相關隨記。', '搜尋中…', '暫時無法搜尋，請瀏覽下方隨記。'],
  ja: ['ノートを探す', 'すべてのノートを検索', '{count} 件のノートが見つかりました', '該当するノートはありません。', '検索中…', '検索を利用できません。下の一覧をご覧ください。'],
  ko: ['노트 찾기', '모든 노트 검색', '노트 {count}개를 찾았어요', '일치하는 노트가 없어요.', '검색 중…', '검색을 사용할 수 없어요. 아래 목록을 둘러보세요.'],
  es: ['Buscar una nota', 'Buscar en todas las notas', '{count} notas encontradas', 'No hay notas coincidentes.', 'Buscando…', 'La búsqueda no está disponible. Consulta las notas de abajo.']
};
Object.keys(NOTES_SEARCH_COPY).forEach(function (lang) {
  ['searchTitle','searchLabel','searchCount','searchEmpty','searchLoading','searchFailed'].forEach(function (key,i) { TRANSLATIONS[lang].notes[key] = NOTES_SEARCH_COPY[lang][i]; });
});

/* Public GitHub snapshots show their refresh date in the visitor’s language. */
Object.entries({en: "Updated {date}", es: "Actualizado: {date}", zh: "更新于 {date}", "zh-Hant": "更新於 {date}", ja: "更新：{date}", ko: "업데이트: {date}"}).forEach(function (entry) {
  TRANSLATIONS[entry[0]].links.githubCard.snapshot = entry[1];
});

const FEATURE_LOAD_FAILURE = {
  en: "Couldn’t open this. Try again.",
  es: "No se pudo abrir. Inténtalo de nuevo.",
  zh: "暂时无法打开，请重试。",
  "zh-Hant": "暫時無法開啟，請再試一次。",
  ja: "開けませんでした。もう一度お試しください。",
  ko: "열지 못했어요. 다시 시도해 주세요."
};
Object.keys(FEATURE_LOAD_FAILURE).forEach(function (lang) {
  TRANSLATIONS[lang].featureLoadFailed = FEATURE_LOAD_FAILURE[lang];
});

const readingLabels = {
  en: ['Close','Auto-rotate notes','1 note found','Volunteering','Community','Report','Author','Link options','Use the backup if a project won’t open.','About this photo'],
  es: ['Cerrar','Rotar notas automáticamente','1 nota encontrada','Voluntariado','Comunidad','Denunciar','Autor','Opciones de enlace','Usa la alternativa si un proyecto no se abre.','Sobre esta foto'],
  zh: ['关闭','自动轮播随记','找到 1 篇随记','志愿服务','社区','举报','作者','链接设置','如果项目无法打开，请使用备用链接。','关于这张照片'],
  'zh-Hant': ['關閉','自動輪播隨記','找到 1 篇隨記','志願服務','社區','檢舉','作者','連結設定','如果專案無法開啟，請使用備用連結。','關於這張相片'],
  ja: ['閉じる','ノートを自動で切り替える','1 件見つかりました','ボランティア','コミュニティ','報告','著者','リンク設定','開けない場合は予備のリンクをお試しください。','この写真について'],
  ko: ['닫기','노트 자동 전환','노트 1개 찾음','자원봉사','지역 사회','신고','작성자','링크 설정','열리지 않으면 예비 링크를 사용해 보세요.','사진 정보']
};
Object.entries(readingLabels).forEach(([lang, values]) => {
  const [dismiss, rotate, one, volunteer, community, report, author, label, hint, photo] = values;
  const pack = TRANSLATIONS[lang];
  const activity = {en:'Contributions',es:'Contribuciones',zh:'贡献记录','zh-Hant':'貢獻紀錄',ko:'기여 기록',ja:'活動履歴'};
  Object.assign(pack, {dismiss, photo, activity:activity[lang]});
  const closed = {en:'Comments are closed.',es:'Los comentarios están cerrados.',zh:'评论已关闭。','zh-Hant':'留言已關閉。',ko:'댓글 작성이 마감됐습니다.',ja:'コメントの受付は終了しました。'};
  Object.assign(pack.notes, {rotate, one, report, author, commentsClosed:closed[lang], categoryVolunteering: volunteer, categoryCommunity: community});
  Object.assign(pack.host, {label, hint});
});

// The About link and footer are available before the reader is downloaded.
const scriptureHeadings = {
  "en": {
    "close": "Close Psalm 23",
    "version": "New International Version · NIV (2011)",
    "title": "Psalm 23"
  },
  "es": {
    "close": "Cerrar Salmo 23",
    "version": "Reina-Valera 1909 · RV1909",
    "title": "Salmo 23"
  },
  "zh": {
    "close": "关闭诗篇 23",
    "version": "和合本 · 简体",
    "title": "诗篇 23"
  },
  "zh-Hant": {
    "close": "關閉詩篇 23",
    "version": "和合本 · 繁體",
    "title": "詩篇 23"
  },
  "ja": {
    "close": "詩篇23を閉じる",
    "version": "リビングバイブル · JCB (2016)",
    "title": "詩篇23"
  },
  "ko": {
    "close": "시편 23편 닫기",
    "version": "현대인의 성경 · KLB (1985)",
    "title": "시편 23편"
  }
};
Object.entries(scriptureHeadings).forEach(([lang, heading]) => {
  const pack = TRANSLATIONS[lang];
  pack.psalm = heading;
  pack.about.links.psalm = heading.title;
  pack.about.p2 = pack.about.p2.replace(heading.title, "{psalm}");
});

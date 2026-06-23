const frameworks = ["PAS", "BAB", "Hero's Journey"];
const styles = ["Sabri Suby", "Joseph Sugarman", "Gary Halbert", "Seth Godin"];

const locales = {
  "ja-JP": {
    name: "日本語",
    htmlLang: "ja-JP",
    strings: {
      eyebrow: "Meta Ads Copywriter Copy",
      title: "Meta広告コピーをすばやく作成。",
      subtitle: "フレームワークと文体を選び、ターゲットと商品を入力すると、そのまま使える広告コピーを生成します。",
      languageLabel: "言語",
      getStartedLabel: "開始",
      onboardingTitle: "広告コピーを作成",
      randomButton: "ランダムなフレームワーク + 文体",
      frameworkLabel: "コピーのフレームワークを選択:",
      frameworkHelp: "選び方を見る",
      styleLabel: "コピーライティングの文体を選択:",
      styleHelp: "選び方を見る",
      audienceLabel: "ターゲットオーディエンスを説明してください",
      audiencePlaceholder: "年齢、性別、地域、興味、行動、悩み、欲しい結果など...",
      productLabel: "販売する商品と独自の強みを説明してください",
      productPlaceholder: "商品名、特徴、利点、価格帯、違い、オファーなど...",
      generateButton: "Meta広告コピーを生成",
      outputTitle: "生成された広告コピー",
      copyButton: "コピー",
      closeGuide: "閉じる",
      frameworkGuideTitle: "フレームワークガイド",
      styleGuideTitle: "文体ガイド",
      selected: "選択中",
      copied: "コピーしました。",
      generating: "生成中...",
      missing: "フレームワーク、文体、ターゲット、商品情報を入力してください。",
      error: "生成できませんでした。もう一度お試しください。",
      randomSelected: "ランダムに選択しました。ターゲットと商品情報を入力してください。"
    }
  },
  "en-US": {
    name: "English",
    htmlLang: "en-US",
    strings: {
      eyebrow: "Meta Ads Copywriter Copy",
      title: "Generate Meta ad copy fast.",
      subtitle: "Choose a framework, choose a style, describe your audience and product, then generate ready-to-use ad copy.",
      languageLabel: "Language",
      getStartedLabel: "Get started",
      onboardingTitle: "Create your ad copy",
      randomButton: "Random framework + style",
      frameworkLabel: "Choose a copy framework:",
      frameworkHelp: "Help me choose",
      styleLabel: "Choose a copywriting style:",
      styleHelp: "Help me choose",
      audienceLabel: "Describe your target audience",
      audiencePlaceholder: "Demographics, location, interests, behaviors, pain points, desired outcomes...",
      productLabel: "Describe the product you're selling and its unique points",
      productPlaceholder: "Product name, features, benefits, price range, differentiators, offer...",
      generateButton: "Generate Meta ad copy",
      outputTitle: "Generated ad copy",
      copyButton: "Copy",
      closeGuide: "Close",
      frameworkGuideTitle: "Framework guide",
      styleGuideTitle: "Style guide",
      selected: "Selected",
      copied: "Copied.",
      generating: "Generating...",
      missing: "Choose a framework and style, then add audience and product details.",
      error: "Could not generate copy. Please try again.",
      randomSelected: "Random selection made. Add your target audience and product details."
    }
  },
  "es-ES": {
    name: "Español",
    htmlLang: "es",
    strings: {
      eyebrow: "Meta Ads Copywriter Copy",
      title: "Genera textos para anuncios de Meta rápido.",
      subtitle: "Elige un marco, elige un estilo, describe tu audiencia y producto, y genera textos listos para usar.",
      languageLabel: "Idioma",
      getStartedLabel: "Empezar",
      onboardingTitle: "Crea tu texto publicitario",
      randomButton: "Marco + estilo aleatorios",
      frameworkLabel: "Elige un marco de copy:",
      frameworkHelp: "Ayúdame a elegir",
      styleLabel: "Elige un estilo de copywriting:",
      styleHelp: "Ayúdame a elegir",
      audienceLabel: "Describe tu público objetivo",
      audiencePlaceholder: "Datos demográficos, ubicación, intereses, comportamientos, problemas, resultados deseados...",
      productLabel: "Describe el producto que vendes y sus puntos únicos",
      productPlaceholder: "Nombre del producto, características, beneficios, precio, diferenciadores, oferta...",
      generateButton: "Generar texto para Meta",
      outputTitle: "Texto publicitario generado",
      copyButton: "Copiar",
      closeGuide: "Cerrar",
      frameworkGuideTitle: "Guía de marcos",
      styleGuideTitle: "Guía de estilos",
      selected: "Seleccionado",
      copied: "Copiado.",
      generating: "Generando...",
      missing: "Elige un marco y estilo. Luego añade audiencia y producto.",
      error: "No se pudo generar el texto. Inténtalo de nuevo.",
      randomSelected: "Selección aleatoria hecha. Añade tu audiencia y producto."
    }
  },
  "zh-TW": {
    name: "正體中文",
    htmlLang: "zh-Hant-TW",
    strings: {
      eyebrow: "Meta Ads Copywriter Copy",
      title: "快速產生 Meta 廣告文案。",
      subtitle: "選擇框架與文案風格，描述受眾與產品，就能產生可直接使用的廣告文案。",
      languageLabel: "語言",
      getStartedLabel: "開始",
      onboardingTitle: "建立你的廣告文案",
      randomButton: "隨機框架 + 風格",
      frameworkLabel: "選擇文案框架:",
      frameworkHelp: "幫我選擇",
      styleLabel: "選擇文案風格:",
      styleHelp: "幫我選擇",
      audienceLabel: "描述你的目標受眾",
      audiencePlaceholder: "年齡、性別、地區、興趣、行為、痛點、想達成的結果...",
      productLabel: "描述你銷售的產品與獨特賣點",
      productPlaceholder: "產品名稱、功能、好處、價格範圍、差異化、優惠...",
      generateButton: "產生 Meta 廣告文案",
      outputTitle: "已產生的廣告文案",
      copyButton: "複製",
      closeGuide: "關閉",
      frameworkGuideTitle: "框架指南",
      styleGuideTitle: "風格指南",
      selected: "已選擇",
      copied: "已複製。",
      generating: "產生中...",
      missing: "請選擇框架和風格，並填寫受眾與產品資訊。",
      error: "無法產生文案。請再試一次。",
      randomSelected: "已隨機選擇。請填寫目標受眾與產品資訊。"
    }
  },
  "zh-HK": {
    name: "繁體中文",
    htmlLang: "zh-Hant-HK",
    strings: {
      eyebrow: "Meta Ads Copywriter Copy",
      title: "快速生成 Meta 廣告文案。",
      subtitle: "揀框架同文案風格，描述受眾同產品，即可生成可直接使用嘅廣告文案。",
      languageLabel: "語言",
      getStartedLabel: "開始",
      onboardingTitle: "建立你嘅廣告文案",
      randomButton: "隨機框架 + 風格",
      frameworkLabel: "選擇文案框架:",
      frameworkHelp: "幫我揀",
      styleLabel: "選擇文案風格:",
      styleHelp: "幫我揀",
      audienceLabel: "描述你嘅目標受眾",
      audiencePlaceholder: "年齡、性別、地區、興趣、行為、痛點、想達到嘅結果...",
      productLabel: "描述你銷售嘅產品同獨特賣點",
      productPlaceholder: "產品名稱、功能、好處、價格範圍、差異化、優惠...",
      generateButton: "生成 Meta 廣告文案",
      outputTitle: "已生成嘅廣告文案",
      copyButton: "複製",
      closeGuide: "關閉",
      frameworkGuideTitle: "框架指南",
      styleGuideTitle: "風格指南",
      selected: "已選擇",
      copied: "已複製。",
      generating: "生成中...",
      missing: "請選擇框架同風格，並填寫受眾同產品資料。",
      error: "未能生成文案。請再試一次。",
      randomSelected: "已隨機選擇。請填寫目標受眾同產品資料。"
    }
  },
  "zh-CN": {
    name: "简体中文",
    htmlLang: "zh-Hans-CN",
    strings: {
      eyebrow: "Meta Ads Copywriter Copy",
      title: "快速生成 Meta 广告文案。",
      subtitle: "选择框架和文案风格，描述受众和产品，即可生成可直接使用的广告文案。",
      languageLabel: "语言",
      getStartedLabel: "开始",
      onboardingTitle: "创建你的广告文案",
      randomButton: "随机框架 + 风格",
      frameworkLabel: "选择文案框架：",
      frameworkHelp: "帮我选择",
      styleLabel: "选择文案风格：",
      styleHelp: "帮我选择",
      audienceLabel: "描述你的目标受众",
      audiencePlaceholder: "年龄、性别、地区、兴趣、行为、痛点、想达成的结果……",
      productLabel: "描述你销售的产品及其独特卖点",
      productPlaceholder: "产品名称、功能、优势、价格范围、差异化、优惠……",
      generateButton: "生成 Meta 广告文案",
      outputTitle: "已生成的广告文案",
      copyButton: "复制",
      closeGuide: "关闭",
      frameworkGuideTitle: "框架指南",
      styleGuideTitle: "风格指南",
      selected: "已选择",
      copied: "已复制。",
      generating: "生成中……",
      missing: "请选择框架和风格，并填写受众与产品信息。",
      error: "无法生成文案，请重试。",
      randomSelected: "已随机选择。请填写目标受众和产品信息。"
    }
  },
  "ko-KR": {
    name: "한국어",
    htmlLang: "ko-KR",
    strings: {
      eyebrow: "Meta Ads Copywriter Copy",
      title: "Meta 광고 카피를 빠르게 생성하세요.",
      subtitle: "프레임워크와 스타일을 선택하고 타깃과 제품을 설명하면 바로 쓸 수 있는 광고 카피를 생성합니다.",
      languageLabel: "언어",
      getStartedLabel: "시작하기",
      onboardingTitle: "광고 카피 만들기",
      randomButton: "랜덤 프레임워크 + 스타일",
      frameworkLabel: "카피 프레임워크 선택:",
      frameworkHelp: "선택 도움말",
      styleLabel: "카피라이팅 스타일 선택:",
      styleHelp: "선택 도움말",
      audienceLabel: "타깃 고객을 설명하세요",
      audiencePlaceholder: "인구통계, 위치, 관심사, 행동, 문제, 원하는 결과 등...",
      productLabel: "판매하는 제품과 차별점을 설명하세요",
      productPlaceholder: "제품명, 기능, 혜택, 가격대, 차별점, 제안 등...",
      generateButton: "Meta 광고 카피 생성",
      outputTitle: "생성된 광고 카피",
      copyButton: "복사",
      closeGuide: "닫기",
      frameworkGuideTitle: "프레임워크 가이드",
      styleGuideTitle: "스타일 가이드",
      selected: "선택됨",
      copied: "복사되었습니다.",
      generating: "생성 중...",
      missing: "프레임워크와 스타일을 선택하고 타깃과 제품 정보를 입력하세요.",
      error: "카피를 생성하지 못했습니다. 다시 시도해 주세요.",
      randomSelected: "랜덤으로 선택했습니다. 타깃과 제품 정보를 입력하세요."
    }
  }
};

const frameworkGuides = {
  "ja-JP": [
    ["PAS", "Problem、Agitate、Solution の流れです。最初に悩みを明確にします。次に、その悩みを放置した時の不満や損失を強めます。最後に、商品を自然な解決策として見せます。痛みが強い商品や、問題解決型のオファーに向いています。"],
    ["BAB", "Before、After、Bridge の流れです。今の状態を見せます。次に、理想の未来を見せます。最後に、その変化を生む橋として商品を紹介します。変化、成長、時短、改善を売る時に向いています。"],
    ["Hero's Journey", "お客様を主人公にします。今の壁を見せ、変化への一歩を描き、商品をその旅を助ける道具として紹介します。感情、ブランドストーリー、長期的な願望を伝える時に向いています。"]
  ],
  "en-US": [
    ["PAS", "Problem, Agitate, Solution. Start with the pain your audience feels. Make the cost of ignoring it clear. Then present the product as the practical fix. Best for urgent problems, direct response offers, and pain-aware audiences."],
    ["BAB", "Before, After, Bridge. Show the current situation. Show the better future. Then present the product as the bridge between the two. Best for transformation, improvement, time savings, and lifestyle offers."],
    ["Hero's Journey", "Make the customer the hero. Show the challenge they face, the change they want, and the product as a tool that helps them move forward. Best for emotional brands, identity-driven offers, and bigger aspirations."]
  ],
  "es-ES": [
    ["PAS", "Problema, Agitación, Solución. Empieza con el dolor que siente la audiencia. Haz claro el coste de ignorarlo. Luego presenta el producto como la solución práctica. Ideal para problemas urgentes y ofertas de respuesta directa."],
    ["BAB", "Antes, Después, Puente. Muestra la situación actual. Muestra un futuro mejor. Luego presenta el producto como el puente entre ambos. Ideal para transformación, mejora, ahorro de tiempo y estilo de vida."],
    ["Hero's Journey", "Convierte al cliente en héroe. Muestra el reto que enfrenta, el cambio que quiere y el producto como una herramienta que le ayuda a avanzar. Ideal para marcas emocionales y aspiraciones grandes."]
  ],
  "zh-TW": [
    ["PAS", "Problem、Agitate、Solution。先指出受眾正在面對的問題。再放大忽視問題帶來的不便、損失或壓力。最後把產品呈現為實際的解決方法。適合痛點明確、需求急迫、轉換導向的產品。"],
    ["BAB", "Before、After、Bridge。先呈現現在的狀態。再呈現更理想的未來。最後把產品介紹成連接兩者的橋樑。適合強調轉變、改善、省時、生活品質的產品。"],
    ["Hero's Journey", "讓顧客成為主角。呈現他們遇到的挑戰、想達成的改變，以及產品如何幫助他們前進。適合有情感、品牌故事、身份認同或長期願望的產品。"]
  ],
  "zh-HK": [
    ["PAS", "Problem、Agitate、Solution。先指出受眾面對嘅問題。再放大忽視問題帶嚟嘅不便、損失或壓力。最後將產品呈現為實際解決方法。適合痛點明確、需求急切、轉換導向嘅產品。"],
    ["BAB", "Before、After、Bridge。先展示而家嘅狀態。再展示更理想嘅未來。最後將產品介紹成連接兩者嘅橋。適合強調轉變、改善、慳時間、生活質素嘅產品。"],
    ["Hero's Journey", "令顧客成為主角。展示佢哋面對嘅挑戰、想要嘅改變，以及產品點樣幫佢哋向前。適合有情感、品牌故事、身份認同或長遠願望嘅產品。"]
  ],
  "zh-CN": [
    ["PAS", "Problem、Agitate、Solution。先指出受众正在面对的问题。再放大忽视问题带来的不便、损失或压力。最后把产品呈现为实际的解决方法。适合痛点明确、需求迫切、转化导向的产品。"],
    ["BAB", "Before、After、Bridge。先呈现现在的状态。再呈现更理想的未来。最后把产品介绍成连接两者的桥梁。适合强调转变、改善、节省时间、提升生活品质的产品。"],
    ["Hero's Journey", "让顾客成为主角。呈现他们遇到的挑战、想要达成的改变，以及产品如何帮助他们前进。适合有情感、品牌故事、身份认同或长期目标的产品。"]
  ],
  "ko-KR": [
    ["PAS", "Problem, Agitate, Solution 흐름입니다. 먼저 고객이 느끼는 문제를 짚습니다. 그 문제를 방치했을 때의 불편과 손실을 더 선명하게 보여줍니다. 마지막으로 제품을 현실적인 해결책으로 제시합니다. 문제 해결형 제품과 전환 중심 오퍼에 적합합니다."],
    ["BAB", "Before, After, Bridge 흐름입니다. 현재 상태를 보여줍니다. 더 나은 미래를 보여줍니다. 그런 다음 제품을 두 상태를 이어주는 다리로 소개합니다. 변화, 개선, 시간 절약, 라이프스타일 제품에 적합합니다."],
    ["Hero's Journey", "고객을 주인공으로 만듭니다. 고객이 마주한 장애물, 원하는 변화, 제품이 그 여정을 돕는 방식을 보여줍니다. 감성 브랜드, 정체성 중심 오퍼, 큰 목표를 다룰 때 적합합니다."]
  ]
};

const styleGuides = {
  "ja-JP": [
    ["Sabri Suby", "強いフック、明確な痛み、直接的なベネフィットを重視します。読者の注意をすばやく取り、行動につなげます。大胆で反応重視の広告に向いています。"],
    ["Joseph Sugarman", "自然な流れで読み進めたくなる文章を作ります。好奇心を作り、次の行へ進ませます。商品の特徴を魅力的な物語として見せたい時に向いています。"],
    ["Gary Halbert", "親しみやすく、手紙のように直接語りかけます。強いオファー、具体性、シンプルな言葉を重視します。信頼感と反応を同時に作りたい時に向いています。"],
    ["Seth Godin", "短く、思想があり、ブランドらしさを大切にします。共感、差別化、意味を重視します。価値観に合う人を惹きつけたい時に向いています。"]
  ],
  "en-US": [
    ["Sabri Suby", "Punchy, direct, and conversion focused. It uses strong hooks, clear pain points, and benefit-led claims. Best for direct response ads and offers that need fast attention."],
    ["Joseph Sugarman", "Smooth, curious, and easy to keep reading. Each line pulls the reader into the next. Best for products with interesting features, stories, or a strong reason to believe."],
    ["Gary Halbert", "Personal, simple, and offer driven. It feels like a direct letter from one person to another. Best for clear offers, practical products, and trust-building copy."],
    ["Seth Godin", "Simple, thoughtful, and brand led. It focuses on meaning, identity, and standing apart. Best for mission-led brands and audiences who buy based on values."]
  ],
  "es-ES": [
    ["Sabri Suby", "Directo, contundente y enfocado en conversión. Usa ganchos fuertes, dolores claros y beneficios visibles. Ideal para anuncios de respuesta directa y ofertas que necesitan atención rápida."],
    ["Joseph Sugarman", "Fluido, curioso y fácil de seguir leyendo. Cada línea empuja hacia la siguiente. Ideal para productos con características interesantes, historias o razones fuertes para creer."],
    ["Gary Halbert", "Personal, simple y centrado en la oferta. Suena como una carta directa de una persona a otra. Ideal para ofertas claras, productos prácticos y confianza."],
    ["Seth Godin", "Simple, reflexivo y guiado por marca. Se centra en significado, identidad y diferencia. Ideal para marcas con misión y audiencias que compran por valores."]
  ],
  "zh-TW": [
    ["Sabri Suby", "直接、有力、重視轉換。使用強 hook、明確痛點與清楚利益。適合需要快速吸引注意力的直效廣告與優惠。"],
    ["Joseph Sugarman", "流暢、有好奇心、讓人想一直讀下去。每一行都帶出下一行。適合有特色、故事或強信任理由的產品。"],
    ["Gary Halbert", "個人化、簡單、以優惠為核心。像一封直接寫給讀者的信。適合清楚的優惠、實用產品與建立信任的文案。"],
    ["Seth Godin", "簡潔、有想法、重視品牌。聚焦意義、身份認同與差異化。適合有使命感的品牌，以及重視價值觀的受眾。"]
  ],
  "zh-HK": [
    ["Sabri Suby", "直接、有力、重視轉換。用強 hook、清晰痛點同明確利益。適合需要快速吸引注意力嘅直效廣告同優惠。"],
    ["Joseph Sugarman", "流暢、有好奇心、令人想繼續睇落去。每一句都帶讀者去下一句。適合有特色、故事或強信任理由嘅產品。"],
    ["Gary Halbert", "個人化、簡單、以優惠為核心。感覺似一封直接寫俾讀者嘅信。適合清晰優惠、實用產品同建立信任嘅文案。"],
    ["Seth Godin", "簡潔、有想法、重視品牌。聚焦意義、身份認同同差異化。適合有使命感嘅品牌，以及重視價值觀嘅受眾。"]
  ],
  "zh-CN": [
    ["Sabri Suby", "直接、有力、注重转化。使用强力钩子、清晰痛点与明确利益。适合需要快速吸引注意力的直效广告和优惠。"],
    ["Joseph Sugarman", "流畅、充满好奇心、让人想一直读下去。每一行都引出下一行。适合有特色、故事或强信任理由的产品。"],
    ["Gary Halbert", "个人化、简洁、以优惠为核心。像一封直接写给读者的信。适合清晰的优惠、实用产品和建立信任的文案。"],
    ["Seth Godin", "简洁、有想法、以品牌为核心。聚焦意义、身份认同与差异化。适合有使命感的品牌，以及注重价值观的受众。"]
  ],
  "ko-KR": [
    ["Sabri Suby", "강한 훅, 명확한 문제, 전환 중심 혜택을 강조합니다. 빠르게 관심을 끌고 행동으로 이어지게 합니다. 직접 반응 광고와 강한 오퍼에 적합합니다."],
    ["Joseph Sugarman", "부드럽고 호기심을 자극하며 계속 읽게 만드는 스타일입니다. 한 줄이 다음 줄을 읽게 합니다. 흥미로운 기능, 스토리, 믿을 만한 이유가 있는 제품에 적합합니다."],
    ["Gary Halbert", "개인적이고 단순하며 오퍼 중심입니다. 한 사람이 다른 사람에게 직접 보내는 편지처럼 느껴집니다. 명확한 제안, 실용 제품, 신뢰 형성에 적합합니다."],
    ["Seth Godin", "간결하고 사려 깊으며 브랜드 중심입니다. 의미, 정체성, 차별화를 강조합니다. 미션이 있는 브랜드와 가치 중심 고객에게 적합합니다."]
  ]
};

let currentLocale = detectLocale();
let selectedFramework = "";
let selectedStyle = "";
let latestOutputText = "";

const languageSelect = document.querySelector("#languageSelect");
const frameworkChoices = document.querySelector("#frameworkChoices");
const styleChoices = document.querySelector("#styleChoices");
const copyForm = document.querySelector("#copyForm");
const guidePanel = document.querySelector("#guidePanel");
const guideTitle = document.querySelector("#guideTitle");
const guideContent = document.querySelector("#guideContent");
const outputSection = document.querySelector("#outputSection");
const output = document.querySelector("#output");
const statusMessage = document.querySelector("#statusMessage");
const selectionNote = document.querySelector("#selectionNote");
const generateButton = document.querySelector("#generateButton");

function detectLocale() {
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language || "en-US"];

  for (const rawLanguage of browserLanguages) {
    const language = rawLanguage.toLowerCase();

    if (language === "zh-hk" || language.includes("hant-hk") || language.endsWith("-hk")) return "zh-HK";
    if (language === "zh-tw" || language.includes("hant-tw") || language.endsWith("-tw")) return "zh-TW";
    if (language === "zh-cn" || language.includes("hans") || language === "zh") return "zh-CN";
    if (language.startsWith("ja")) return "ja-JP";
    if (language.startsWith("ko")) return "ko-KR";
    if (language.startsWith("es")) return "es-ES";
    if (language.startsWith("en")) return "en-US";
  }

  return "en-US";
}

function t(key) {
  return locales[currentLocale].strings[key] || locales["en-US"].strings[key] || key;
}

function initializeLanguageSelect() {
  Object.entries(locales).forEach(([locale, config]) => {
    const option = document.createElement("option");
    option.value = locale;
    option.textContent = config.name;
    languageSelect.appendChild(option);
  });

  languageSelect.value = currentLocale;
}

function applyTranslations() {
  document.documentElement.lang = locales[currentLocale].htmlLang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  updateSelectionNote();
}

function renderChoices() {
  frameworkChoices.innerHTML = "";
  frameworks.forEach((framework) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `choice ${selectedFramework === framework ? "active" : ""}`;
    button.textContent = framework;
    button.addEventListener("click", () => {
      selectedFramework = framework;
      renderChoices();
      updateSelectionNote();
    });
    frameworkChoices.appendChild(button);
  });

  styleChoices.innerHTML = "";
  styles.forEach((style) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `choice ${selectedStyle === style ? "active" : ""}`;
    button.textContent = style;
    button.addEventListener("click", () => {
      selectedStyle = style;
      renderChoices();
      updateSelectionNote();
    });
    styleChoices.appendChild(button);
  });
}

function updateSelectionNote(extraMessage = "") {
  const selectedText = [
    selectedFramework ? `${t("selected")}: ${selectedFramework}` : "",
    selectedStyle ? `${t("selected")}: ${selectedStyle}` : "",
  ].filter(Boolean).join(" · ");

  selectionNote.textContent = extraMessage || selectedText;
}

function renderGuide(type) {
  const entries = type === "framework" ? frameworkGuides[currentLocale] : styleGuides[currentLocale];
  guideTitle.textContent = type === "framework" ? t("frameworkGuideTitle") : t("styleGuideTitle");
  guideContent.innerHTML = "";

  entries.forEach(([title, body]) => {
    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = body;

    guideContent.appendChild(heading);
    guideContent.appendChild(paragraph);
  });

  guidePanel.classList.remove("hidden");
  guidePanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function chooseRandom() {
  selectedFramework = frameworks[Math.floor(Math.random() * frameworks.length)];
  selectedStyle = styles[Math.floor(Math.random() * styles.length)];

  renderChoices();
  updateSelectionNote(t("randomSelected"));
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderMarkdownCopy(text) {
  return escapeHtml(text)
    .replace(/^# \*\*(Primary text:)\*\*/gm, "<h2>$1</h2>")
    .replace(/^# \*\*(Headlines:)\*\*/gm, "<h2>$1</h2>")
    .replace(/^# \*\*(Descriptions:)\*\*/gm, "<h2>$1</h2>")
    .replace(/\n/g, "<br>");
}

async function generateCopy(event) {
  event.preventDefault();

  const audience = document.querySelector("#audience").value.trim();
  const product = document.querySelector("#product").value.trim();

  if (!selectedFramework || !selectedStyle || !audience || !product) {
    outputSection.classList.remove("hidden");
    statusMessage.textContent = t("missing");
    output.innerHTML = "";
    outputSection.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  generateButton.disabled = true;
  outputSection.classList.remove("hidden");
  statusMessage.textContent = t("generating");
  output.innerHTML = "";
  outputSection.scrollIntoView({ behavior: "smooth", block: "start" });

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        framework: selectedFramework,
        style: selectedStyle,
        audience,
        product,
        locale: currentLocale,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || t("error"));
    }

    latestOutputText = data.text;
    statusMessage.textContent = "";
    output.innerHTML = renderMarkdownCopy(data.text);
  } catch (error) {
    statusMessage.textContent = error.message || t("error");
    output.innerHTML = "";
  } finally {
    generateButton.disabled = false;
  }
}

languageSelect.addEventListener("change", (event) => {
  currentLocale = event.target.value;
  applyTranslations();
  renderChoices();

  if (!guidePanel.classList.contains("hidden")) {
    guidePanel.classList.add("hidden");
  }
});

document.querySelector("#frameworkHelpButton").addEventListener("click", () => renderGuide("framework"));
document.querySelector("#styleHelpButton").addEventListener("click", () => renderGuide("style"));
document.querySelector("#closeGuideButton").addEventListener("click", () => guidePanel.classList.add("hidden"));
document.querySelector("#randomButton").addEventListener("click", chooseRandom);
document.querySelector("#copyButton").addEventListener("click", async () => {
  if (!latestOutputText) return;
  await navigator.clipboard.writeText(latestOutputText);
  statusMessage.textContent = t("copied");
});
copyForm.addEventListener("submit", generateCopy);

initializeLanguageSelect();
applyTranslations();
renderChoices();

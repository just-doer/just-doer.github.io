/*
 * 홈페이지에서 논문을 제외한 모든 수정 가능한 내용은 이 파일에서 관리합니다.
 * 따옴표와 쉼표는 지우지 말고, 확인된 공개 정보만 입력하세요.
 * 논문은 publications.js에서만 관리합니다.
 * 자주 바꾸는 항목: professor, mainCopy, aboutBio, projects, teaching.
 * GitHub 편집 화면에서 위 항목 이름을 검색하면 바로 찾을 수 있습니다.
 */
window.SITE_DATA = {
  /* 색상: "ocean"(네이비·샴페인 골드·청록), "indigo"(차콜·블루), "graphite"(흑연·실버) */
  appearance: {
    palette: "ocean",
    /* 첫 화면 추상 이미지. 실제 연구 결과나 특정 장소를 나타내지 않는 장식입니다. */
    heroArtwork: { show: true, src: "assets/images/influence-wave.webp" },
    pointerMotion: true,
    /* 잔잔한 움직임: true = 켜기, false = 끄기. 방문자의 동작 줄이기 설정을 존중합니다. */
    motionEnabled: true,
    motionPauseLabel: "Pause motion",
    motionResumeLabel: "Resume motion",
    motionReducedLabel: "Reduced motion",
    /* 장식용 일러스트입니다. 실제 반려묘 사진이나 연구실 구성원이 아닙니다. */
    cat: {
      show: true,
      src: "assets/images/lab-cat.webp"
    }
  },

  /* false = 화면에서 숨김, true = 다시 표시. 기록은 삭제되지 않습니다. */
  sectionVisibility: {
    publications: false,
    projects: false,
    teaching: false
  },

  /* 브라우저 탭과 링크 공유 미리보기 */
  page: {
    title: "Market Influence Lab | Marketing Strategy & Strategic Communication",
    description: "Market Influence Lab studies how strategic communication creates attraction, builds influence, shapes behavior, and drives diffusion across markets.",
    socialTitle: "Market Influence Lab",
    socialDescription: "We study how strategic communication creates attraction, builds influence, shapes behavior, and drives diffusion across markets.",
    socialImage: "assets/images/og-card.png",
    socialImageAlt: "Market Influence Lab — Marketing Strategy and Strategic Communication",
    twitterTitle: "Market Influence Lab",
    twitterDescription: "Marketing Strategy · Strategic Communication"
  },

  /* 연구실 이름과 상단 메뉴 */
  brand: {
    shortName: "MIL"
  },
  navigation: [
    { target: "home", label: "Home" },
    { target: "research", label: "Research" },
    { target: "publications", label: "Publications" },
    { target: "projects", label: "Projects" },
    { target: "about", label: "About" },
    { target: "teaching", label: "Teaching" },
    { target: "contact", label: "Contact" }
  ],

  /* 섹션 제목, 안내문, 버튼 문구 */
  sections: {
    hero: {
      kicker: "Marketing & communication research",
      interestsLabel: "Research interests",
      researchLinkLabel: "Explore our research",
      aboutLinkLabel: "Meet the researcher",
      domainsKicker: "Research domains",
      domainsIntroduction: "Three contexts. A shared research lens."
    },
    selectedPublications: {
      kicker: "From the publication record",
      title: "Selected Publications",
      fullRecordLinkLabel: "View the full publication record",
      loadingMessage: "Five selected publications load from the verified publication record."
    },
    research: {
      kicker: "Research",
      title: "How influence takes shape.",
      questionKicker: "Guiding question"
    },
    publications: {
      kicker: "Publications",
      title: "Publication Record",
      introduction: "Verified work is shown newest first. Use the categories below to move through the record.",
      loadingMessage: "Publication records load from the verified CV data when JavaScript is available."
    },
    projects: {
      kicker: "Projects",
      title: "Funded Research",
      introduction: "Verified externally funded research projects."
    },
    about: {
      kicker: "About"
    },
    teaching: {
      kicker: "Teaching",
      title: "Courses & Learning",
      introduction: "Current courses at Dongguk University WISE Campus."
    },
    contact: {
      kicker: "Contact",
      title: "Start a conversation.",
      introduction: "For research and academic inquiries, please get in touch by email."
    }
  },

  /* 접근성 안내문 */
  accessibility: {
    skipToMain: "Skip to main content",
    primaryNavigation: "Primary navigation",
    homeLinkSuffix: "home",
    publicationFilters: "Filter publications by category",
    profileLinks: "Academic profiles and curriculum vitae"
  },

  /* 논문 목록의 필터, 링크, 상태 문구. value 값은 바꾸지 마세요. */
  publicationUi: {
    filters: [
      { value: "All", label: "All", showsAll: true },
      { value: "International", label: "International" },
      { value: "KCI", label: "KCI" },
      { value: "Working Papers", label: "Working Papers" }
    ],
    selectedEmptyMessage: "Verified selected publications will appear here after they are added.",
    noPublicationsMessage: "No verified publications are currently listed.",
    noFilterResultsMessage: "No publications match this category.",
    noPublicationsStatus: "No verified publications have been added yet.",
    onePublicationStatus: "{count} publication shown.",
    manyPublicationsStatus: "{count} publications shown.",
    yearUnavailable: "Year pending",
    authorsUnavailable: "Authors unavailable",
    titleUnavailable: "Untitled publication",
    viewLinkLabel: "View",
    doiLinkLabel: "DOI"
  },

  /* 프로젝트·강의 등 일반 목록의 예외 문구 */
  interfaceText: {
    emailUnavailable: "Email unavailable",
    recordTitleUnavailable: "Untitled"
  },

  /* 이름, 직위, 소속, 이메일과 선택적 사진 */
  professor: {
    name: "HyunJin Lee",
    position: "Assistant Professor",
    university: "Dongguk University WISE Campus",
    department: "Department of Business Administration",
    email: "j20260020@dongguk.ac.kr",
    profilePhoto: {
      show: false,
      src: "",
      alt: ""
    }
  },
  labName: "Market Influence Lab",
  specialization: ["Marketing Strategy", "Strategic Communication"],

  /* 아래 연구 구조와 세 연구 영역은 홈페이지의 핵심 연구 내용입니다. */
  researchArchitecture: [
    {
      name: "Attraction",
      question: "What draws attention?",
      definition: "Attention, appeal, attractiveness, salience, and desirability"
    },
    {
      name: "Influence",
      question: "What shapes perception?",
      definition: "Persuasion, trust, reputation, social influence, framing, and public perception"
    },
    {
      name: "Behavior",
      question: "What moves people to act?",
      definition: "Choice, adoption, acceptance, support, visit, purchase, and avoidance"
    },
    {
      name: "Diffusion",
      question: "How do responses spread?",
      definition: "Word-of-mouth, virality, imitation, contagion, and market-level spread"
    }
  ],
  /* 홈페이지 첫 화면과 Research 영역의 소개 */
  mainCopy: "We study how strategic communication creates attraction, builds influence, shapes behavior, and drives diffusion across markets.",
  researchIntroduction: "The lab examines how market actors become salient and desirable, how influence is established, how responses take shape, and how those responses spread.",
  researchQuestion: "How do AI and digital media reshape communication, influence, behavior, and market diffusion?",
  aiScope: "AI is studied as a market and communication context—not as an exercise in algorithm or technology development.",
  researchDomains: [
    {
      name: "Digital Media & Creator Economy",
      summary: ["Digital media", "Creators", "Platforms"],
      description: "Digital media, creators, platforms, and AI-mediated communication are examined through marketing strategy and strategic communication.",
      topics: ["Creator influence", "Digital platforms", "AI-mediated communication"]
    },
    {
      name: "Place & Destination Markets",
      summary: ["Cities", "Tourism", "Regional Branding"],
      description: "Place and destination research connects attractiveness, communication, behavior, and diffusion.",
      topics: [
        "Place attractiveness",
        "Destination image",
        "City and regional branding",
        "Creator influence on places",
        "Digital word-of-mouth and visits",
        "Public perception and acceptance",
        "Risk and issue communication"
      ]
    },
    {
      name: "Maritime & Blue Economy Markets",
      summary: ["Maritime markets", "Blue economy", "Port services"],
      description: "Maritime and blue economy markets are examined through marketing and strategic communication—not vessel operations or logistics optimization.",
      topics: [
        "Maritime digital platforms",
        "Port and service choice",
        "B2B trust and reputation",
        "Smart-port technology adoption",
        "Port branding",
        "Maritime service diffusion"
      ]
    }
  ],
  /* About 소개문 */
  aboutBio: "I am a marketing scholar working at the intersection of marketing strategy and strategic communication. My research examines what makes people, messages, brands, technologies, cities, and places attractive and influential; how such influence shapes behavior; and how individual responses diffuse through markets. My research spans digital media and the creator economy, place and destination markets, and maritime and blue economy markets.",

  /* 연구 프로젝트 */
  projects: [
    {
      status: "Completed · 2024.06–2025.05 · Principal Investigator",
      title: "인플루언서 마케팅 연구 이슈 분석 및 초-준사회적 상호작용의 역할 검증: 토픽모델링과 실증 연구를 중심으로",
      description: "National Research Foundation of Korea · Humanities and Social Sciences Academic Research Professor, Type B · Project 2024S1A5B5A17040951"
    },
    {
      status: "Completed · 2018.03–2021.02 · Principal Investigator",
      title: "퍼블릭 블록체인을 활용한 마케팅 전략 연구",
      description: "National Research Foundation of Korea · Global PhD Fellowship · Project 2018H1A2A1060410"
    }
  ],
  projectsEmptyMessage: "No verified funded projects are currently listed.",
  /* 강의 */
  teaching: [
    {
      level: "Dongguk University WISE Campus",
      term: "Current",
      title: "Marketing Communication (마케팅커뮤니케이션)"
    },
    {
      level: "Dongguk University WISE Campus",
      term: "Current",
      title: "Distribution and Sales Management (유통과판매관리)"
    }
  ],
  teachingEmptyMessage: "No verified courses are currently listed.",
  /* 확인된 외부 학술 프로필과 CV */
  externalProfiles: [],
  cv: {
    label: "CV",
    url: "cv/cv.pdf",
    placeholder: false
  },
  /* Reserved for future use. No People section is rendered while this is empty. */
  people: []
};

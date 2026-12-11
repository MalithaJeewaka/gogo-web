export type Locale = "en" | "si";

/** "What do you need help with?" choices in the free business check form (pick any). */
export type NeedKey = "presence" | "ai" | "website" | "software" | "branding" | "unsure";
export type WorkCaseId = "ceylon-mart" | "serendib-direct" | "kandy-craft";
/** The four service areas (docs/GOGO DIGITAL LABS Company Overview.pdf, section 4). */
export type ServiceKey = "ai" | "software" | "marketing" | "branding";
export type PortfolioCategory = ServiceKey;
export type PostType = "carousel" | "reel" | "post" | "story";

type Three = [string, string, string];
type Four = [string, string, string, string];
type Five = [string, string, string, string, string];
type Six = [string, string, string, string, string, string];
type Seven = [string, string, string, string, string, string, string];

export interface WorkCaseCopy {
  title: string;
  category: string;
  problem: string;
  did: string;
  /** Plain sentence, no numbers: shown while the client hasn't confirmed figures. */
  outcome: string;
  /** Numeric outcome: shown only when the case is marked verified. */
  outcomeVerified?: string;
  metricsVerified?: [string, string];
  /** Concept cards only. */
  wouldDo?: string;
}

interface NavItemCopy {
  label: string;
  description: string;
}

interface BeforeAfterCopy {
  tab: string;
  beforeTitle: string;
  beforePoints: Three;
  afterTitle: string;
  afterPoints: Three;
}

interface ServiceCardCopy {
  title: string;
  problem: string;
  change: string;
  capabilities: Six;
}

interface ProcessStepCopy {
  title: string;
  when: string;
  summary: string;
  gets: [string, string];
  yourPart: string;
}

interface WhyReasonCopy {
  /** Short label for the reason picker. */
  tab: string;
  title: string;
  text: string;
  forYou: string;
  /** What the mascot says when this reason is picked. */
  tip: string;
}

export interface Dictionary {
  nav: {
    groups: { whatWeFix: string; results: string };
    items: {
      beforeAfter: NavItemCopy;
      fourThings: NavItemCopy;
      morningMessage: NavItemCopy;
      savings: NavItemCopy;
      ourWork: NavItemCopy;
    };
    howWeWork: string;
    careers: string;
    contact: string;
    freeCheck: string;
    homeAria: string;
    primaryAria: string;
    openMenu: string;
    closeMenu: string;
    toLight: string;
    toDark: string;
    currency: string;
    showMoneyIn: string;
    currencyToggleTitle: string;
    currencyLkr: string;
    currencyUsd: string;
    languageAria: string;
    /** Language switch labels. English pages show no Sinhala script. */
    langLabels: Record<Locale, string>;
    langTitles: Record<Locale, string>;
  };
  stickyBar: { aria: string; whatsapp: string };
  freeCheck: {
    button: string;
    title: string;
    description: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    countryLabel: string;
    /** Example number shown when Sri Lanka (+94) is picked. */
    phonePlaceholder: string;
    phonePlaceholderOther: string;
    businessLabel: string;
    businessPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    needLabel: string;
    needHint: string;
    needs: Record<NeedKey, string>;
    noObligation: string;
    submit: string;
    sending: string;
    successTitle: string;
    /** {phone} is replaced with the number the visitor typed. */
    successBody: string;
    whatsappNow: string;
    whatsappInstead: string;
    close: string;
    errors: {
      name: string;
      phone: string;
      phoneShort: string;
      phoneLong: string;
      business: string;
      email: string;
      network: string;
      generic: string;
    };
  };
  contact: {
    whatsappAria: string;
    callAria: string;
    emailAria: string;
  };
  mascot: {
    alt: string;
    tapAria: string;
    heroTips: string[];
    savingsTip: string;
    formTip: string;
  };
  hero: {
    /** The tagline, split so "faster" can be highlighted. */
    titleA: string;
    titleB: string;
    subtitle: string;
    /** The four service areas, in ServiceKey order. */
    chips: Four;
    primary: string;
    secondary: string;
    whatsappLine: string;
  };
  beforeAfter: {
    title: string;
    subtitle: string;
    hintDesktop: string;
    before: string;
    after: string;
    withoutGogo: string;
    withGogo: string;
    showBoth: string;
    sliderAria: string;
    switchAria: string;
    tabsAria: string;
    exampleFigures: string;
    stage: {
      /** The four scattered things that settle into one phone screen. */
      items: Four;
      phoneTitle: string;
      todaysSales: string;
      enquiries: string;
      enquiriesValue: string;
      automated: string;
      automatedValue: string;
      caption: string;
      captionBefore: string;
      play: string;
      pause: string;
      stageAria: string;
    };
    visuals: {
      ai: {
        tasks: [
          { label: string; time: string },
          { label: string; time: string },
          { label: string; time: string },
        ];
        flow: Four;
        flowNote: string;
      };
      software: {
        files: Three;
        sales: string;
        owed: string;
        enquiry: string;
        lowStock: string;
      };
      marketing: {
        lastPost: string;
        planned: string;
      };
      branding: {
        threeLogos: string;
        brandKit: string;
        kitItems: Three;
      };
    };
    services: Record<ServiceKey, BeforeAfterCopy>;
  };
  whatWeFix: {
    title: string;
    subtitle: string;
    problemLabel: string;
    changeLabel: string;
    includesLabel: string;
    exampleLabel: string;
    cards: Record<ServiceKey, ServiceCardCopy>;
    ai: {
      tabsAria: string;
      tabs: { support: string; documents: string; knowledge: string; workflows: string };
      chat: {
        askLabel: string;
        samples: [
          { q: string; a: string; lang: Locale },
          { q: string; a: string; lang: Locale },
          { q: string; a: string; lang: Locale },
        ];
        typing: string;
        checkedByPerson: string;
        customer: string;
        shop: string;
      };
      documents: {
        file: string;
        reading: string;
        /** {amount} in a value is replaced with a formatted money value. */
        fields: [{ k: string; v: string }, { k: string; v: string }, { k: string; v: string }];
        status: string;
        run: string;
      };
      knowledge: {
        question: string;
        answer: string;
        source: string;
        ask: string;
        note: string;
      };
      workflows: {
        trigger: string;
        steps: Four;
        done: string;
        run: string;
      };
    };
    software: {
      tabsAria: string;
      tabs: { website: string; store: string; dashboard: string };
      website: { name: string; headline: string; cta: string; badge: string };
      store: { product: string; inStock: string; addToCart: string; added: string };
      dashboard: { sales: string; orders: string; lowStock: string; days: Seven };
    };
    marketing: {
      switchAria: string;
      before: string;
      after: string;
      days: Seven;
      lastPost: string;
      planned: string;
      pickDay: string;
      postTypes: Record<PostType, string>;
      postTitles: Record<PostType, string>;
    };
    brand: {
      pickStyle: string;
      styles: Three;
      items: Three;
      name: string;
    };
    ctaLine: string;
  };
  briefing: {
    title: string;
    subtitle: string;
    play: string;
    replay: string;
    typing: string;
    sender: string;
    notification: string;
    pressPlay: string;
    greeting: string;
    /** {amount} is replaced with a formatted money value. */
    lines: { sales: string; lowStock: string; owed: string; approval: string };
    signOff: string;
    exampleFigures: string;
  };
  savings: {
    title: string;
    subtitle: string;
    businessHeading: string;
    costsHeading: string;
    inputs: {
      staff: string;
      hours: string;
      hourlyCost: string;
      monthlySales: string;
      losses: string;
      setupCost: string;
      monthlyCost: string;
    };
    hoursBack: string;
    perWeek: string;
    ringScale: string;
    moneySaved: string;
    paysForItself: string;
    /** {n} is replaced with a number. */
    monthsValue: string;
    notYet: string;
    disclaimer: string;
    stickyLabel: string;
    hoursShort: string;
    perMonthShort: string;
  };
  work: {
    title: string;
    subtitle: string;
    problem: string;
    whatWeDid: string;
    whatWeBuilt: string;
    whatChanged: string;
    whatItWouldDo: string;
    clientTag: string;
    conceptTag: string;
    seeAll: string;
    cases: Record<WorkCaseId, WorkCaseCopy>;
  };
  howWeWork: {
    title: string;
    subtitle: string;
    step: string;
    whatHappens: string;
    youGet: string;
    yourPart: string;
    example: string;
    stepsAria: string;
    steps: [ProcessStepCopy, ProcessStepCopy, ProcessStepCopy];
    found: { title: string; items: Three; fixFirst: string };
    weeks: { labels: Three; items: Three; feedback: string; done: string };
    checklist: { title: string; items: Three; hint: string };
    ctaLine: string;
  };
  whyUs: {
    title: string;
    subtitle: string;
    mascotTitle: string;
    mascotLine: string;
    reasonsAria: string;
    forYouLabel: string;
    reasons: [WhyReasonCopy, WhyReasonCopy, WhyReasonCopy, WhyReasonCopy, WhyReasonCopy];
    oneTeam: { center: string };
    direct: { you: string; builder: string; q: string; a: string };
    flexible: { modules: Five; yourPlan: string; /** {n} is replaced with a number. */ parts: string; hint: string };
    clear: { milestones: Three; note: string };
    worldwide: { places: Four; note: string; timeLabel: string };
  };
  freeCheckSection: {
    title: string;
    subtitle: string;
    whatsappPrefix: string;
    challengeLabel: string;
    challengePlaceholder: string;
    sendAnother: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    whatsappLine: string;
  };
  footer: {
    tagline: string;
    explore: string;
    company: string;
    getInTouch: string;
    legal: string;
    privacy: string;
    terms: string;
    rights: string;
    otherLanguage: string;
    location: string;
  };
  careers: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    facts: Three;
    workOnTitle: string;
    /** In ServiceKey order. */
    workOn: [
      { title: string; text: string },
      { title: string; text: string },
      { title: string; text: string },
      { title: string; text: string },
    ];
    togetherTitle: string;
    rolesTitle: string;
    emptyRoles: string;
    applyForRole: string;
    youWill: string;
    youHave: string;
    roleTypes: Record<"Full-time" | "Part-time" | "Internship" | "Contract", string>;
    howToApplyTitle: string;
    /** {email} is replaced with the address. */
    howToApply: string;
    copyEmail: string;
    copied: string;
    emailCv: string;
    whatsappUs: string;
    whatsappMessage: string;
    hiringStepsTitle: string;
  };
  portfolio: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filtersAria: string;
    categories: Record<PortfolioCategory, string>;
    comingSoonTitle: string;
    comingSoonText: string;
    emptyFilter: string;
    ctaTitle: string;
    ctaText: string;
    backHome: string;
  };
  // Used by sections that are off the home page while product and industry pages
  // are hidden (components/sections/products-section.tsx, industries-section.tsx,
  // bi-command-center.tsx). Rewrite in plain words when they return (brief 4.4).
  bi: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoTag: string;
    revenue: string;
    profit: string;
    collected: string;
    outstanding: string;
    actionTitle: string;
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    posTitle: string;
    posTagline: string;
    exploreCta: string;
  };
  industries: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openBlueprint: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      groups: { whatWeFix: "What we do", results: "Results" },
      items: {
        beforeAfter: {
          label: "Before and after",
          description: "See your business with and without GOGO",
        },
        fourThings: {
          label: "Our services",
          description: "AI, software and web, marketing, branding",
        },
        morningMessage: {
          label: "Your morning message",
          description: "An automated business summary every morning",
        },
        savings: {
          label: "Savings calculator",
          description: "Work out the hours and money you'd save",
        },
        ourWork: { label: "Our work", description: "Projects we've delivered" },
      },
      howWeWork: "How we work",
      careers: "Careers",
      contact: "Contact",
      freeCheck: "Free business check",
      homeAria: "GOGO Digital Labs, home",
      primaryAria: "Main menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
      currency: "Currency",
      showMoneyIn: "Show money in",
      currencyToggleTitle: "Show prices in Sri Lankan rupees or US dollars",
      currencyLkr: "Sri Lanka (LKR)",
      currencyUsd: "International (USD)",
      languageAria: "Language",
      langLabels: { en: "EN", si: "SI" },
      langTitles: { en: "English", si: "View in Sinhala" },
    },
    stickyBar: { aria: "Quick actions", whatsapp: "WhatsApp" },
    freeCheck: {
      button: "Get a free business check",
      title: "Get your free business check",
      description:
        "Tell us a little about your business and what you'd like to improve. We'll get in touch to arrange a short call, then show you where technology can save you time or win you more customers.",
      nameLabel: "Your name",
      namePlaceholder: "Your full name",
      phoneLabel: "Phone or WhatsApp number",
      countryLabel: "Country code",
      phonePlaceholder: "71 234 5678",
      phonePlaceholderOther: "Phone number",
      businessLabel: "Company or business name",
      businessPlaceholder: "Your company name",
      emailLabel: "Email (optional)",
      emailPlaceholder: "you@example.com",
      needLabel: "What do you need help with?",
      needHint: "Pick all that apply.",
      needs: {
        presence: "Increase digital presence",
        ai: "AI and automation",
        website: "Website or online store",
        software: "Custom software or app",
        branding: "Branding and design",
        unsure: "Not sure yet",
      },
      noObligation: "No obligation. We only use your details to contact you about this check.",
      submit: "Request my free check",
      sending: "Sending…",
      successTitle: "Request received",
      successBody: "We'll contact you on {phone}.",
      whatsappNow: "Chat on WhatsApp now",
      whatsappInstead: "Prefer WhatsApp? Message us",
      close: "Close",
      errors: {
        name: "Please add your name so we know who to ask for.",
        phone: "Please add a phone number so we can reach you.",
        phoneShort: "This number looks too short. Please check it.",
        phoneLong: "This number looks too long. Please check it.",
        business: "Please add your company or business name.",
        email: "This email doesn't look right. Check it, or leave it empty.",
        network:
          "We couldn't send your request. Please check your connection, or message us on WhatsApp.",
        generic: "Something went wrong. Please try again, or message us on WhatsApp.",
      },
    },
    contact: {
      whatsappAria: "Message GOGO on WhatsApp",
      callAria: "Call GOGO",
      emailAria: "Email GOGO",
    },
    mascot: {
      alt: "The GOGO mascot",
      tapAria: "Say hello to the GOGO mascot",
      heroTips: [
        "Hi! I'm GOGO.",
        "Want a free business check?",
        "Scroll down to see the before and after.",
        "Tap me again!",
      ],
      savingsTip: "Change any number and watch the result.",
      formTip: "It takes about a minute.",
    },
    hero: {
      titleA: "Build smarter.",
      titleB: "Grow faster.",
      subtitle:
        "AI and automation, custom software, websites, digital marketing and branding, from one team. We take repetitive work off your plate and help you win more customers, wherever you do business.",
      chips: ["AI & automation", "Software & web", "Digital marketing", "Branding & design"],
      primary: "Get a free business check",
      secondary: "Explore our work",
      whatsappLine: "Or WhatsApp us on",
    },
    beforeAfter: {
      title: "Your business, before and after GOGO",
      subtitle: "Pick an area and see what changes.",
      hintDesktop: "Drag the line to compare",
      before: "Before",
      after: "After",
      withoutGogo: "Without GOGO",
      withGogo: "With GOGO",
      showBoth: "Show both",
      sliderAria: "Compare your business before and after GOGO",
      switchAria: "Before or after GOGO",
      tabsAria: "Area of your business",
      exampleFigures: "Example figures",
      stage: {
        items: ["Invoices to type in", "Stock_final_v4.xlsx", "12 unread messages", "Last post: 3 weeks ago"],
        phoneTitle: "Today",
        todaysSales: "Today's sales",
        enquiries: "New enquiries",
        enquiriesValue: "8",
        automated: "Done automatically",
        automatedValue: "46 tasks",
        caption: "Everything in one place, on your phone.",
        captionBefore: "Invoices, stock, messages and posts all over the place.",
        play: "Play the animation",
        pause: "Pause the animation",
        stageAria: "Animation: scattered work comes together on one phone screen",
      },
      visuals: {
        ai: {
          tasks: [
            { label: "Copy orders into the spreadsheet", time: "2 h a day" },
            { label: "Answer “Where's my order?”", time: "40× a day" },
            { label: "Search contracts for one clause", time: "20 min each" },
          ],
          flow: ["New order email", "AI reads it", "System updated", "Customer notified"],
          flowNote: "Done in seconds. A person approves anything unusual.",
        },
        software: {
          files: ["Sales.xlsx", "Customers_old.xlsx", "Website: “Loading…”"],
          sales: "Sales this week",
          owed: "Owed to you",
          enquiry: "New enquiry from your website",
          lowStock: "Running low: 3 items",
        },
        marketing: {
          lastPost: "Last post: 23 days ago",
          planned: "This week, planned and on brand",
        },
        branding: {
          threeLogos: "3 different logos",
          brandKit: "One brand kit",
          kitItems: ["Logo", "Colours", "Guidelines"],
        },
      },
      services: {
        ai: {
          tab: "AI & automation",
          beforeTitle: "Your team spends hours on work a machine could do.",
          beforePoints: [
            "Data copied by hand between email, sheets and systems",
            "Customers wait hours for simple answers",
            "Answers buried in documents nobody can search",
          ],
          afterTitle: "AI handles the repetitive work. Your team does the rest.",
          afterPoints: [
            "Assistants answer customers and staff, day or night",
            "Documents and invoices read and filed automatically",
            "Workflows connect your apps, with people approving key steps",
          ],
        },
        software: {
          tab: "Software & web",
          beforeTitle: "A slow website and spreadsheets that don't talk to each other.",
          beforePoints: [
            "The website brings in few enquiries",
            "Sales, stock and customers in separate files",
            "Reports built by hand at month end",
          ],
          afterTitle: "A fast website and systems that work as one.",
          afterPoints: [
            "A website or online store that turns visitors into enquiries",
            "Dashboards and web apps built around how you work",
            "Everything connected, hosted securely in the cloud",
          ],
        },
        marketing: {
          tab: "Digital marketing",
          beforeTitle: "Your social pages go quiet for weeks.",
          beforePoints: [
            "Posts only when someone has time",
            "Every post looks different",
            "No plan, so no idea what works",
          ],
          afterTitle: "A steady stream of content that brings people in.",
          afterPoints: [
            "A monthly content calendar, planned ahead",
            "Posts, carousels and reels in your brand style",
            "Campaigns and ad support to reach the right people",
          ],
        },
        branding: {
          tab: "Branding & design",
          beforeTitle: "Every flyer, post and slide looks different.",
          beforePoints: [
            "People don't remember your name",
            "A different logo in every place",
            "You compete on price alone",
          ],
          afterTitle: "A brand people recognise and trust.",
          afterPoints: [
            "One logo, colour palette and type style everywhere",
            "Brand guidelines your whole team can follow",
            "Templates for posts, presentations and print",
          ],
        },
      },
    },
    whatWeFix: {
      title: "Four ways we help you build smarter and grow faster",
      subtitle: "One team for AI, software, marketing and branding. Try the example in each card.",
      problemLabel: "The problem",
      changeLabel: "What we do",
      includesLabel: "Includes",
      exampleLabel: "Try it",
      cards: {
        ai: {
          title: "AI that takes repetitive work off your team",
          problem:
            "Your team spends hours answering the same questions, copying data between tools and digging through documents.",
          change:
            "We build AI assistants, agents and automations that handle that work around the clock, connected to the tools you already use, with people approving what matters.",
          capabilities: [
            "Chatbots and support assistants",
            "Custom AI agents",
            "Workflow automation",
            "Document processing",
            "Knowledge assistants for your documents",
            "AI added to your existing apps",
          ],
        },
        software: {
          title: "Websites and software built around your business",
          problem: "A slow website, spreadsheets that don't talk to each other and reports built by hand.",
          change:
            "We design and build fast websites, online stores, web apps, SaaS products and dashboards, connected through APIs and deployed securely in the cloud.",
          capabilities: [
            "Business websites and landing pages",
            "E-commerce stores",
            "Custom web apps and SaaS",
            "Dashboards and admin panels",
            "APIs and third-party integrations",
            "Cloud deployment and maintenance",
          ],
        },
        marketing: {
          title: "Social media that keeps you visible",
          problem:
            "Your pages go quiet for weeks, every post looks different and you can't tell what's working.",
          change:
            "We plan, create and manage your social media: a monthly content calendar, posts, carousels and reels in your brand style, plus campaign creative and ad support.",
          capabilities: [
            "Social media management",
            "Content strategy and calendars",
            "Post and carousel design",
            "Reels and short videos",
            "Campaign creative",
            "Advertising support",
          ],
        },
        branding: {
          title: "A brand people recognise and trust",
          problem: "Every flyer, post and presentation looks different, so people forget your name.",
          change:
            "We create your logo, colours, typography and brand guidelines, plus the marketing materials, presentations and campaign assets that use them.",
          capabilities: [
            "Logo design",
            "Brand identity and guidelines",
            "Colour and type systems",
            "Marketing materials",
            "Business presentations",
            "Website and campaign assets",
          ],
        },
      },
      ai: {
        tabsAria: "AI examples",
        tabs: { support: "Support", documents: "Documents", knowledge: "Knowledge", workflows: "Workflows" },
        chat: {
          askLabel: "Tap a question a customer might send",
          samples: [
            {
              q: "Is the 400g pack in stock?",
              a: "Yes, 18 packs are in stock. Shall I reserve one for you?",
              lang: "en",
            },
            {
              q: "Can I change my delivery address?",
              a: "Of course. I've updated it, and you'll get a confirmation by email.",
              lang: "en",
            },
            {
              q: "Can you deliver 20 boxes to Kandy?",
              a: "Yes. I've noted 20 boxes for Kandy. Someone from our team will call you to confirm the date.",
              lang: "en",
            },
          ],
          typing: "typing…",
          checkedByPerson: "A person checks anything unusual",
          customer: "Customer",
          shop: "Your assistant",
        },
        documents: {
          file: "invoice_0425.pdf",
          reading: "Reading the invoice…",
          fields: [
            { k: "Supplier", v: "Nova Traders" },
            { k: "Amount", v: "{amount}" },
            { k: "Due date", v: "30 June" },
          ],
          status: "Filed and sent for approval",
          run: "Read the invoice",
        },
        knowledge: {
          question: "What's our refund policy for online orders?",
          answer:
            "Unused items can be returned within 14 days for a full refund. After that, we offer store credit.",
          source: "From: Customer policy.pdf, page 2",
          ask: "Ask",
          note: "Answers come from your own documents.",
        },
        workflows: {
          trigger: "New order on your website",
          steps: ["Order checked", "Invoice created", "Stock updated", "Customer gets a WhatsApp update"],
          done: "All done automatically",
          run: "Run the workflow",
        },
      },
      software: {
        tabsAria: "Software and web examples",
        tabs: { website: "Website", store: "Online store", dashboard: "Dashboard" },
        website: {
          name: "Nova Outdoors",
          headline: "Outdoor gear, delivered to your door",
          cta: "Enquire now",
          badge: "Loads fast on phones",
        },
        store: {
          product: "Trail backpack 30L",
          inStock: "In stock",
          addToCart: "Add to cart",
          added: "Added to cart",
        },
        dashboard: {
          sales: "Sales this week",
          orders: "Orders",
          lowStock: "Running low: 3 items",
          days: ["M", "T", "W", "T", "F", "S", "S"],
        },
      },
      marketing: {
        switchAria: "Without or with a content plan",
        before: "Without a plan",
        after: "With GOGO",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        lastPost: "Last post: 23 days ago",
        planned: "This week's content, planned and on brand",
        pickDay: "Tap a post to preview it",
        postTypes: { carousel: "Carousel", reel: "Reel", post: "Post", story: "Story" },
        postTitles: {
          carousel: "3 ways to save time this week",
          reel: "Behind the scenes at the studio",
          post: "New arrival: the 30L trail pack",
          story: "Weekend offer, ends Sunday",
        },
      },
      brand: {
        pickStyle: "Pick a style",
        styles: ["Bold", "Fresh", "Classic"],
        items: ["Signboard", "Social post", "Packaging"],
        name: "Nova",
      },
      ctaLine: "Not sure where to start?",
    },
    briefing: {
      title: "Every morning at 7:30, your business in one message",
      subtitle:
        "One automation we can build for you: yesterday's sales, what's running low, who owes you money and what needs your approval, before you leave home.",
      play: "Play the message",
      replay: "Play again",
      typing: "typing…",
      sender: "GOGO Business Update",
      notification: "Your business update for today",
      pressPlay: "Press play to see this morning's message.",
      greeting: "Good morning!",
      lines: {
        sales: "Yesterday's sales: {amount}",
        lowStock: "Running low: rice 5kg, sugar 1kg, coconut oil 1L",
        owed: "2 customers owe you {amount}",
        approval: "1 discount is waiting for your approval",
      },
      signOff: "Have a good day.",
      exampleFigures: "Example figures",
    },
    savings: {
      title: "See how much time and money you'd get back",
      subtitle: "Change the numbers to match your business.",
      businessHeading: "Your business",
      costsHeading: "Costs (example values, not a quote)",
      inputs: {
        staff: "Staff doing repetitive admin work",
        hours: "Hours of repetitive work per person, each week",
        hourlyCost: "Cost of one staff hour ({unit})",
        monthlySales: "Monthly sales ({unit})",
        losses: "Lost to mistakes and missing stock (%)",
        setupCost: "One-time setup cost ({unit})",
        monthlyCost: "Monthly software cost ({unit})",
      },
      hoursBack: "Hours back each week",
      perWeek: "a week",
      ringScale: "The ring is one 40-hour working week.",
      moneySaved: "Money saved each month",
      paysForItself: "Pays for itself in",
      monthsValue: "{n} months",
      notYet: "Not with these numbers",
      disclaimer:
        "An estimate to help you think, not a promise. Your real savings depend on your business.",
      stickyLabel: "Your estimate",
      hoursShort: "h a week",
      perMonthShort: "a month",
    },
    work: {
      title: "Done the GOGO way",
      subtitle:
        "What we've done for real businesses, plus one idea we built to show what's possible.",
      problem: "The problem",
      whatWeDid: "What we did",
      whatWeBuilt: "What we built",
      whatChanged: "What changed",
      whatItWouldDo: "What it would do",
      clientTag: "Client project",
      conceptTag: "Concept",
      seeAll: "See all our work",
      cases: {
        "ceylon-mart": {
          title: "Ceylon Mart",
          category: "Software: billing and stock",
          problem:
            "Three branches kept stock in separate Excel sheets, and the cash didn't add up at the end of the day.",
          did: "One billing system for all three branches, which keeps working when the internet drops.",
          outcome:
            "Stock now matches across all three branches, and staff spend much less time on end-of-day paperwork.",
          outcomeVerified:
            "Stock is 99.4% accurate across the branches, and staff save 4.5 hours of paperwork every day.",
          metricsVerified: ["99.4% stock accuracy", "4.5 hours saved a day"],
        },
        "serendib-direct": {
          title: "Serendib Direct",
          category: "AI and e-commerce",
          problem: "Customers who messaged on WhatsApp at night waited until morning for a price.",
          did: "A fast online shop with an assistant that knows what's in stock.",
          outcome: "",
          wouldDo:
            "Answer price and stock questions straight away, day or night, and pass anything unusual to a person.",
        },
        "kandy-craft": {
          title: "Kandy Craft Roasters",
          category: "Branding and website",
          problem:
            "Old packaging and mixed social media posts meant shoppers didn't recognise the coffee on the shelf.",
          did: "A new logo, colours and packaging, plus an online shop that matches.",
          outcome:
            "The brand now looks the same on the shelf, online and on social media, and more customers order again online.",
          outcomeVerified: "Repeat online orders went up 62% within 60 days of the relaunch.",
          metricsVerified: ["+62% repeat orders", "Full brand kit"],
        },
      },
    },
    howWeWork: {
      title: "From first call to launch, in three steps",
      subtitle: "Tap a step to see what happens and what you get.",
      step: "Step",
      whatHappens: "What happens",
      youGet: "What you get",
      yourPart: "Your part",
      example: "Example",
      stepsAria: "Steps",
      steps: [
        {
          title: "Discover and plan",
          when: "Days 1–3",
          summary:
            "We learn how your business works, find where technology will help most, and agree the scope, timeline and price.",
          gets: ["A short list of what's slowing you down", "A clear plan with scope, timeline and price"],
          yourPart: "Tell us how a normal week goes and what you want to achieve.",
        },
        {
          title: "Design and build",
          when: "Weekly",
          summary: "We design and build in short cycles. Every week you try real screens, not slides.",
          gets: ["Working screens to try each week", "Changes made from your feedback"],
          yourPart: "Try it and tell us what feels wrong.",
        },
        {
          title: "Launch and support",
          when: "After launch",
          summary: "We test everything, launch, train your team and stay on hand for support.",
          gets: ["A tested launch with clear handover notes", "Training for your team, and support when you need it"],
          yourPart: "Use it every day. Call us when you need us.",
        },
      ],
      found: {
        title: "What we found",
        items: [
          "Customer questions answered by hand, hours later",
          "Sales copied between three spreadsheets",
          "Social pages quiet for weeks",
        ],
        fixFirst: "Fix first: automate customer replies",
      },
      weeks: {
        labels: ["Week 1", "Week 2", "Week 3"],
        items: ["First screens, ready to try", "Your data and tools connected", "Tested, polished and ready"],
        feedback: "Your note: “Make the total bigger”",
        done: "Done",
      },
      checklist: {
        title: "Go-live checklist",
        items: ["Team trained", "Data moved and checked", "Support contact saved"],
        hint: "Tap an item to tick it.",
      },
      ctaLine: "Step 1 starts with a free business check.",
    },
    whyUs: {
      title: "Why businesses work with us",
      subtitle: "Pick a reason to see what it means for you.",
      mascotTitle: "GOGO Digital Labs",
      mascotLine: "Based in Sri Lanka, providing solutions worldwide",
      reasonsAria: "Reasons to work with GOGO",
      forYouLabel: "What it means for you",
      reasons: [
        {
          tab: "One team",
          title: "One team for AI, software, marketing and branding",
          text: "You brief one team instead of juggling separate suppliers, so your systems, website, content and brand are planned to work together.",
          forYou: "Fewer handovers, one plan, and one team responsible for the whole result.",
          tip: "Four crafts, one team!",
        },
        {
          tab: "Talk to the builders",
          title: "Talk directly to the people doing the work",
          text: "No middlemen. You speak with the designers and engineers building your project, and you try real progress every week.",
          forYou: "Quick answers, fewer misunderstandings and no surprises at the end.",
          tip: "Ask the builder directly!",
        },
        {
          tab: "Flexible scope",
          title: "Built around your needs, not a fixed package",
          text: "Start with what matters most now and add more as you grow. Every quote is based on your actual requirements.",
          forYou: "You pay for what you need, and the solution fits the way you work.",
          tip: "Pick what you need!",
        },
        {
          tab: "Clear pricing",
          title: "Clear scope, timelines and pricing",
          text: "Before we start, you'll know what's included, when it will be delivered and what it costs. Larger projects are paid in milestones you approve.",
          forYou: "No hidden costs, and you stay in control of the budget.",
          tip: "No surprises on the bill.",
        },
        {
          tab: "Worldwide",
          title: "Based in Sri Lanka, working worldwide",
          text: "We take on projects from anywhere in the world, with calls arranged around your time zone.",
          forYou: "Professional work at accessible prices, wherever you are.",
          tip: "Sri Lanka to the world!",
        },
      ],
      oneTeam: { center: "One GOGO team" },
      direct: {
        you: "You",
        builder: "Your developer",
        q: "Can the sign-up button be bigger?",
        a: "Done. The new preview is ready for you.",
      },
      flexible: {
        modules: ["Website", "AI assistant", "Dashboard", "Social media", "Brand kit"],
        yourPlan: "Your plan",
        parts: "{n} of 5 parts",
        hint: "Tap to add or remove parts",
      },
      clear: {
        milestones: ["Plan agreed", "Design approved", "Launched"],
        note: "You approve each milestone before the next one starts.",
      },
      worldwide: {
        places: ["Sri Lanka", "Sydney", "London", "New York"],
        note: "Calls arranged around your time zone.",
        timeLabel: "Local time",
      },
    },
    freeCheckSection: {
      title: "Get a free business check",
      subtitle: "Tell us what you'd like to improve. We'll show you what to do first.",
      whatsappPrefix: "Prefer WhatsApp? Message us on",
      challengeLabel: "What would you like to improve? (optional)",
      challengePlaceholder: "e.g. We answer the same customer questions all day",
      sendAnother: "Send another request",
    },
    finalCta: {
      title: "Tell us what you want to build or fix.",
      subtitle: "We'll show you where to start. The first check is free.",
      whatsappLine: "Or WhatsApp us on",
    },
    footer: {
      tagline: "AI, software, marketing and branding for growing businesses.",
      explore: "Explore",
      company: "Company",
      getInTouch: "Get in touch",
      legal: "Legal",
      privacy: "Privacy policy",
      terms: "Terms of service",
      rights: "All rights reserved.",
      otherLanguage: "View in Sinhala",
      location: "Based in Sri Lanka, working worldwide",
    },
    careers: {
      metaTitle: "Careers",
      metaDescription:
        "Work with GOGO Digital Labs on AI and automation, software and websites, digital marketing and branding. See open roles or send us your CV.",
      title: "Work with GOGO",
      subtitle:
        "We build AI solutions, software, websites, marketing and brands for growing businesses around the world. If you like solving real problems for real clients, we'd like to hear from you.",
      facts: [
        "Based in Sri Lanka, working worldwide",
        "AI, software, marketing and branding under one roof",
        "Direct contact with clients",
      ],
      workOnTitle: "What you'd work on",
      workOn: [
        {
          title: "AI and automation",
          text: "Assistants, agents, document processing and workflow automations that take repetitive work off teams.",
        },
        {
          title: "Software and web",
          text: "Websites, online stores, web apps, SaaS products, APIs and dashboards.",
        },
        {
          title: "Digital marketing",
          text: "Social media content, campaigns and content calendars that keep brands visible.",
        },
        {
          title: "Branding and design",
          text: "Logos, brand identities, guidelines and creative assets for websites and campaigns.",
        },
      ],
      togetherTitle: "How we work together",
      rolesTitle: "Open roles",
      emptyRoles:
        "We don't have open roles right now, but we're always happy to meet good people. Send us your CV and tell us what you'd like to work on.",
      applyForRole: "Apply for this role",
      youWill: "You will",
      youHave: "You have",
      roleTypes: {
        "Full-time": "Full-time",
        "Part-time": "Part-time",
        Internship: "Internship",
        Contract: "Contract",
      },
      howToApplyTitle: "How to apply",
      howToApply:
        "Email your CV (and portfolio, if you have one) to {email} with the role name in the subject.",
      copyEmail: "Copy email",
      copied: "Copied",
      emailCv: "Email your CV",
      whatsappUs: "Message us on WhatsApp",
      whatsappMessage: "Hello GOGO, I'd like to ask about working with you.",
      hiringStepsTitle: "What happens next",
    },
    portfolio: {
      metaTitle: "Our work",
      metaDescription:
        "Work by GOGO Digital Labs: AI and automation, software and websites, digital marketing and branding for growing businesses.",
      title: "Our work",
      subtitle: "Real problems we've solved for real businesses. More projects are on their way.",
      filterAll: "All",
      filtersAria: "Show work by type",
      categories: {
        ai: "AI and automation",
        software: "Software and web",
        marketing: "Digital marketing",
        branding: "Branding and design",
      },
      comingSoonTitle: "New project coming soon",
      comingSoonText: "We're preparing this story. Check back soon.",
      emptyFilter: "No projects of this type yet.",
      ctaTitle: "Want results like these?",
      ctaText: "Start with a free business check.",
      backHome: "Back to the home page",
    },
    bi: {
      eyebrow: "Live Telemetry Demo",
      title: "See your entire business at a glance.",
      subtitle:
        "Switch industries below to inspect real-time demonstration revenue, profit, and alerts.",
      demoTag: "DEMONSTRATION DATA",
      revenue: "Today's Revenue",
      profit: "Gross Profit",
      collected: "Cash Collected",
      outstanding: "Outstanding",
      actionTitle: "Action Centre",
    },
    products: {
      eyebrow: "Product Suite",
      title: "Modular software built for real impact.",
      subtitle:
        "Flagship retail POS ready today, backed by ERP, distribution, automation, and custom engineering.",
      posTitle: "Point of Sale & Retail Management",
      posTagline: "More than billing. Complete business control.",
      exploreCta: "Explore Architecture",
    },
    industries: {
      eyebrow: "12 Industry Verticals",
      title: "Different industries. One standard.",
      subtitle: "Select your sector to preview modules and outcomes.",
      openBlueprint: "Open Blueprint",
    },
  },

  si: {
    nav: {
      groups: { whatWeFix: "අපි කරන දේ", results: "ප්‍රතිඵල" },
      items: {
        beforeAfter: {
          label: "පෙර සහ පසු",
          description: "GOGO සමඟ සහ නැතිව ඔබේ ව්‍යාපාරය බලන්න",
        },
        fourThings: {
          label: "අපේ සේවා",
          description: "AI, මෘදුකාංග සහ වෙබ්, අලෙවිකරණය, සන්නාමකරණය",
        },
        morningMessage: {
          label: "ඔබේ උදෑසන පණිවිඩය",
          description: "සෑම උදෑසනකම ස්වයංක්‍රීය ව්‍යාපාර සාරාංශයක්",
        },
        savings: {
          label: "ඉතිරි කිරීම් ගණකය",
          description: "ඔබට ඉතිරි වන පැය සහ මුදල ගණනය කරන්න",
        },
        ourWork: { label: "අපේ වැඩ", description: "අප නිම කළ ව්‍යාපෘති" },
      },
      howWeWork: "අපි වැඩ කරන විදිහ",
      careers: "රැකියා",
      contact: "සම්බන්ධ වන්න",
      freeCheck: "නොමිලේ ව්‍යාපාර පරීක්ෂාව",
      homeAria: "GOGO Digital Labs, මුල් පිටුව",
      primaryAria: "ප්‍රධාන මෙනුව",
      openMenu: "මෙනුව විවෘත කරන්න",
      closeMenu: "මෙනුව වසන්න",
      toLight: "ආලෝක පෙනුමට මාරු වන්න",
      toDark: "අඳුරු පෙනුමට මාරු වන්න",
      currency: "මුදල් ඒකකය",
      showMoneyIn: "මුදල් පෙන්වන්නේ",
      currencyToggleTitle: "මිල ගණන් ශ්‍රී ලංකා රුපියල් හෝ ඇමරිකානු ඩොලර් වලින් පෙන්වන්න",
      currencyLkr: "ශ්‍රී ලංකාව (LKR)",
      currencyUsd: "ජාත්‍යන්තර (USD)",
      languageAria: "භාෂාව",
      langLabels: { en: "EN", si: "සිං" },
      langTitles: { en: "View in English", si: "සිංහල" },
    },
    stickyBar: { aria: "ඉක්මන් ක්‍රියා", whatsapp: "WhatsApp" },
    freeCheck: {
      button: "නොමිලේ ව්‍යාපාර පරීක්ෂාවක් ලබාගන්න",
      title: "ඔබේ නොමිලේ ව්‍යාපාර පරීක්ෂාව ලබාගන්න",
      description:
        "ඔබේ ව්‍යාපාරය සහ ඔබ වැඩිදියුණු කිරීමට කැමති දේ ගැන ටිකක් කියන්න. කෙටි ඇමතුමක් සකස් කරගැනීමට අපි ඔබව සම්බන්ධ කරගන්නම්. ඉන්පසු තාක්ෂණයෙන් ඔබට කාලය ඉතිරි කරගත හැකි හෝ වැඩි පාරිභෝගිකයන් දිනාගත හැකි තැන් අපි පෙන්වා දෙන්නම්.",
      nameLabel: "ඔබේ නම",
      namePlaceholder: "උදා: නිමල් පෙරේරා",
      phoneLabel: "දුරකථන හෝ WhatsApp අංකය",
      countryLabel: "රටේ කේතය",
      phonePlaceholder: "71 234 5678",
      phonePlaceholderOther: "දුරකථන අංකය",
      businessLabel: "සමාගමේ හෝ ව්‍යාපාරයේ නම",
      businessPlaceholder: "උදා: පෙරේරා ස්ටෝර්ස්",
      emailLabel: "ඊමේල් (අවශ්‍ය නම් පමණක්)",
      emailPlaceholder: "you@example.com",
      needLabel: "ඔබට උදව් අවශ්‍ය කුමකටද?",
      needHint: "අදාළ සියල්ල තෝරන්න.",
      needs: {
        presence: "ඩිජිටල් පැවැත්ම වැඩි කිරීම",
        ai: "AI සහ ස්වයංක්‍රීයකරණය",
        website: "වෙබ් අඩවියක් හෝ online සාප්පුවක්",
        software: "විශේෂිත මෘදුකාංග හෝ app",
        branding: "සන්නාමකරණය සහ නිර්මාණ",
        unsure: "තවම විශ්වාස නැහැ",
      },
      noObligation:
        "කිසිදු බැඳීමක් නැහැ. ඔබේ විස්තර භාවිත කරන්නේ මේ පරීක්ෂාව ගැන ඔබව සම්බන්ධ කරගැනීමට පමණයි.",
      submit: "මගේ නොමිලේ පරීක්ෂාව ඉල්ලන්න",
      sending: "යවමින්…",
      successTitle: "ඉල්ලීම ලැබුණා",
      successBody: "අපි ඔබව {phone} අංකයෙන් සම්බන්ධ කරගන්නම්.",
      whatsappNow: "දැන්ම WhatsApp එකෙන් කතා කරන්න",
      whatsappInstead: "WhatsApp වඩා පහසුද? පණිවිඩයක් එවන්න",
      close: "වසන්න",
      errors: {
        name: "ඔබ කවුදැයි දැනගන්න කරුණාකර ඔබේ නම ඇතුළත් කරන්න.",
        phone: "ඔබව සම්බන්ධ කරගන්න කරුණාකර දුරකථන අංකයක් ඇතුළත් කරන්න.",
        phoneShort: "මෙම අංකය කෙටි වැඩි වගේ. කරුණාකර නැවත බලන්න.",
        phoneLong: "මෙම අංකය දිග වැඩි වගේ. කරුණාකර නැවත බලන්න.",
        business: "කරුණාකර ඔබේ සමාගමේ හෝ ව්‍යාපාරයේ නම ඇතුළත් කරන්න.",
        email: "මෙම ඊමේල් ලිපිනය නිවැරදි නැති බව පෙනේ. පරීක්ෂා කරන්න, නැත්නම් හිස්ව තබන්න.",
        network:
          "ඔබේ ඉල්ලීම යැවීමට නොහැකි වුණා. අන්තර්ජාල සම්බන්ධතාව පරීක්ෂා කරන්න, නැත්නම් අපට WhatsApp කරන්න.",
        generic: "යම් දෝෂයක් සිදු වුණා. නැවත උත්සාහ කරන්න, නැත්නම් අපට WhatsApp කරන්න.",
      },
    },
    contact: {
      whatsappAria: "GOGO වෙත WhatsApp පණිවිඩයක් යවන්න",
      callAria: "GOGO අමතන්න",
      emailAria: "GOGO වෙත ඊමේල් කරන්න",
    },
    mascot: {
      alt: "GOGO චරිතය",
      tapAria: "GOGO චරිතයට හලෝ කියන්න",
      heroTips: [
        "ආයුබෝවන්! මම GOGO.",
        "නොමිලේ ව්‍යාපාර පරීක්ෂාවක් ඕනෙද?",
        "පහළට ගිහින් පෙර සහ පසු බලන්න.",
        "ආයෙත් මාව තට්ටු කරන්න!",
      ],
      savingsTip: "ඕනෑම සංඛ්‍යාවක් වෙනස් කර ප්‍රතිඵලය බලන්න.",
      formTip: "විනාඩියක් පමණ ගතවේ.",
    },
    hero: {
      titleA: "බුද්ධිමත්ව ගොඩනඟන්න.",
      titleB: "වේගයෙන් වර්ධනය වන්න.",
      subtitle:
        "AI සහ ස්වයංක්‍රීයකරණය, විශේෂිත මෘදුකාංග, වෙබ් අඩවි, ඩිජිටල් අලෙවිකරණය සහ සන්නාමකරණය, එකම කණ්ඩායමකින්. නැවත නැවත කරන වැඩ අපි ඔබෙන් ඉවත් කර, ඔබ කොතැනක ව්‍යාපාර කළත් වැඩි පාරිභෝගිකයන් දිනාගැනීමට උදව් කරනවා.",
      chips: ["AI සහ ස්වයංක්‍රීයකරණය", "මෘදුකාංග සහ වෙබ්", "ඩිජිටල් අලෙවිකරණය", "සන්නාමකරණය සහ නිර්මාණ"],
      primary: "නොමිලේ ව්‍යාපාර පරීක්ෂාවක් ලබාගන්න",
      secondary: "අපේ වැඩ බලන්න",
      whatsappLine: "නැත්නම් WhatsApp කරන්න:",
    },
    beforeAfter: {
      title: "GOGO ට පෙර සහ පසු ඔබේ ව්‍යාපාරය",
      subtitle: "ක්ෂේත්‍රයක් තෝරා වෙනස් වන දේ බලන්න.",
      hintDesktop: "සසඳා බැලීමට රේඛාව අදින්න",
      before: "පෙර",
      after: "පසු",
      withoutGogo: "GOGO නැතිව",
      withGogo: "GOGO සමඟ",
      showBoth: "දෙකම පෙන්වන්න",
      sliderAria: "GOGO ට පෙර සහ පසු ඔබේ ව්‍යාපාරය සසඳන්න",
      switchAria: "GOGO ට පෙර හෝ පසු",
      tabsAria: "ඔබේ ව්‍යාපාරයේ ක්ෂේත්‍රය",
      exampleFigures: "උදාහරණ සංඛ්‍යා",
      stage: {
        items: ["ටයිප් කළ යුතු ඉන්වොයිස්", "Stock_final_v4.xlsx", "නොකියවූ පණිවිඩ 12", "අවසන් පළකිරීම: සති 3කට පෙර"],
        phoneTitle: "අද",
        todaysSales: "අද විකුණුම්",
        enquiries: "නව විමසීම්",
        enquiriesValue: "8",
        automated: "ස්වයංක්‍රීයව නිම වූ",
        automatedValue: "කාර්යයන් 46",
        caption: "සියල්ල එක තැනක, ඔබේ දුරකථනයේ.",
        captionBefore: "ඉන්වොයිස්, තොග, පණිවිඩ සහ පළකිරීම් හැම තැනම විසිරිලා.",
        play: "සජීවීකරණය ධාවනය කරන්න",
        pause: "සජීවීකරණය නවත්වන්න",
        stageAria: "සජීවීකරණය: විසිරුණු වැඩ එකම දුරකථන තිරයකට එකතු වෙනවා",
      },
      visuals: {
        ai: {
          tasks: [
            { label: "ඇණවුම් spreadsheet එකට පිටපත් කිරීම", time: "දිනකට පැය 2" },
            { label: "“මගේ ඇණවුම කොහෙද?” ට පිළිතුරු දීම", time: "දිනකට 40 වතාවක්" },
            { label: "එක් වගන්තියක් සඳහා ගිවිසුම් සෙවීම", time: "එකකට විනාඩි 20" },
          ],
          flow: ["නව ඇණවුම් ඊමේල්", "AI එය කියවයි", "පද්ධතිය යාවත්කාලීනයි", "පාරිභෝගිකයාට දැනුම් දෙයි"],
          flowNote: "තත්පර කිහිපයකින් නිමයි. අසාමාන්‍ය දේ මිනිසෙක් අනුමත කරනවා.",
        },
        software: {
          files: ["Sales.xlsx", "Customers_old.xlsx", "වෙබ් අඩවිය: “පූරණය වෙමින්…”"],
          sales: "මේ සතියේ විකුණුම්",
          owed: "ඔබට ලැබිය යුතු",
          enquiry: "ඔබේ වෙබ් අඩවියෙන් නව විමසීමක්",
          lowStock: "අඩු වෙමින්: භාණ්ඩ 3",
        },
        marketing: {
          lastPost: "අවසන් පළකිරීම: දින 23කට පෙර",
          planned: "මේ සතිය, සැලසුම් කර සන්නාමයට ගැළපෙන ලෙස",
        },
        branding: {
          threeLogos: "වෙනස් ලාංඡන 3ක්",
          brandKit: "එක් සන්නාම කට්ටලයක්",
          kitItems: ["ලාංඡනය", "වර්ණ", "මාර්ගෝපදේශ"],
        },
      },
      services: {
        ai: {
          tab: "AI සහ ස්වයංක්‍රීයකරණය",
          beforeTitle: "යන්ත්‍රයකට කළ හැකි වැඩවලට ඔබේ කණ්ඩායම පැය ගණන් වැය කරනවා.",
          beforePoints: [
            "ඊමේල්, sheets සහ පද්ධති අතර දත්ත අතින් පිටපත් කරනවා",
            "සරල පිළිතුරක් සඳහා පාරිභෝගිකයන් පැය ගණන් බලා ඉන්නවා",
            "පිළිතුරු හිරවෙලා තියෙන්නේ කාටවත් සොයන්න බැරි ලේඛනවල",
          ],
          afterTitle: "නැවත නැවත කරන වැඩ AI බලාගන්නවා. ඉතිරි දේ ඔබේ කණ්ඩායම කරනවා.",
          afterPoints: [
            "දිවා රෑ නොබලා පාරිභෝගිකයන්ට සහ කාර්ය මණ්ඩලයට සහායකයන් පිළිතුරු දෙනවා",
            "ලේඛන සහ ඉන්වොයිස් ස්වයංක්‍රීයව කියවා ගොනු කරනවා",
            "වැඩ ප්‍රවාහ ඔබේ apps සම්බන්ධ කරනවා, ප්‍රධාන පියවර මිනිසුන් අනුමත කරනවා",
          ],
        },
        software: {
          tab: "මෘදුකාංග සහ වෙබ්",
          beforeTitle: "මන්දගාමී වෙබ් අඩවියක් සහ එකිනෙකට සම්බන්ධ නැති spreadsheets.",
          beforePoints: [
            "වෙබ් අඩවියෙන් ලැබෙන්නේ විමසීම් ටිකයි",
            "විකුණුම්, තොග සහ පාරිභෝගිකයන් වෙන වෙනම ගොනුවල",
            "මාසය අවසානයේ වාර්තා අතින් හදනවා",
          ],
          afterTitle: "වේගවත් වෙබ් අඩවියක් සහ එකට වැඩ කරන පද්ධති.",
          afterPoints: [
            "පිවිසෙන්නන් විමසීම් බවට පත් කරන වෙබ් අඩවියක් හෝ online සාප්පුවක්",
            "ඔබ වැඩ කරන ආකාරයට හදපු dashboards සහ web apps",
            "සියල්ල එකට සම්බන්ධයි, cloud එකේ ආරක්ෂිතව",
          ],
        },
        marketing: {
          tab: "ඩිජිටල් අලෙවිකරණය",
          beforeTitle: "ඔබේ සමාජ මාධ්‍ය පිටු සති ගණන් නිහඬයි.",
          beforePoints: [
            "කාලය ඇති විට පමණක් පළකිරීම්",
            "සෑම පළකිරීමක්ම වෙනස් පෙනුමකින්",
            "සැලැස්මක් නැති නිසා සාර්ථක දේ නොදන්නවා",
          ],
          afterTitle: "මිනිසුන් ආකර්ෂණය කරන නිරන්තර අන්තර්ගතයක්.",
          afterPoints: [
            "කලින් සැලසුම් කළ මාසික අන්තර්ගත දින දර්ශනයක්",
            "ඔබේ සන්නාම ශෛලියෙන් posts, carousels සහ reels",
            "නිවැරදි අයට ළඟාවීමට campaigns සහ දැන්වීම් සහාය",
          ],
        },
        branding: {
          tab: "සන්නාමකරණය සහ නිර්මාණ",
          beforeTitle: "සෑම පත්‍රිකාවක්ම, පළකිරීමක්ම, slide එකක්ම වෙනස් විදිහට.",
          beforePoints: [
            "මිනිසුන්ට ඔබේ නම මතක නැහැ",
            "හැම තැනකම වෙනස් ලාංඡනයක්",
            "ඔබ තරඟ කරන්නේ මිලෙන් පමණයි",
          ],
          afterTitle: "මිනිසුන් හඳුනාගෙන විශ්වාස කරන සන්නාමයක්.",
          afterPoints: [
            "හැම තැනකම එකම ලාංඡනය, වර්ණ සහ අකුරු ශෛලිය",
            "ඔබේ මුළු කණ්ඩායමටම අනුගමනය කළ හැකි සන්නාම මාර්ගෝපදේශ",
            "පළකිරීම්, ඉදිරිපත් කිරීම් සහ මුද්‍රණ සඳහා සැකිලි",
          ],
        },
      },
    },
    whatWeFix: {
      title: "ඔබට බුද්ධිමත්ව ගොඩනඟා වේගයෙන් වර්ධනය වීමට අප උදව් කරන ක්‍රම හතරක්",
      subtitle: "AI, මෘදුකාංග, අලෙවිකරණය සහ සන්නාමකරණය සඳහා එකම කණ්ඩායමක්. එක් එක් කාඩ්පතේ උදාහරණය අත්හදා බලන්න.",
      problemLabel: "ගැටලුව",
      changeLabel: "අපි කරන දේ",
      includesLabel: "ඇතුළත් වන දේ",
      exampleLabel: "අත්හදා බලන්න",
      cards: {
        ai: {
          title: "ඔබේ කණ්ඩායමෙන් නැවත නැවත කරන වැඩ ඉවත් කරන AI",
          problem:
            "එකම ප්‍රශ්නවලට පිළිතුරු දෙමින්, මෙවලම් අතර දත්ත පිටපත් කරමින් සහ ලේඛන හාරමින් ඔබේ කණ්ඩායම පැය ගණන් ගත කරනවා.",
          change:
            "ඔබ දැනටමත් භාවිතා කරන මෙවලම්වලට සම්බන්ධ වී, වැදගත් දේ මිනිසුන් අනුමත කරන ලෙස, දිවා රෑ නොබලා එම වැඩ කරන AI සහායකයන්, agents සහ ස්වයංක්‍රීයකරණ අපි හදනවා.",
          capabilities: [
            "Chatbots සහ සහාය සහායකයන්",
            "විශේෂිත AI agents",
            "වැඩ ප්‍රවාහ ස්වයංක්‍රීයකරණය",
            "ලේඛන සැකසීම",
            "ඔබේ ලේඛන සඳහා දැනුම් සහායකයන්",
            "ඔබේ පවතින apps වලට AI එකතු කිරීම",
          ],
        },
        software: {
          title: "ඔබේ ව්‍යාපාරයට ගැළපෙන ලෙස හදන වෙබ් අඩවි සහ මෘදුකාංග",
          problem: "මන්දගාමී වෙබ් අඩවියක්, එකිනෙකට සම්බන්ධ නැති spreadsheets සහ අතින් හදන වාර්තා.",
          change:
            "වේගවත් වෙබ් අඩවි, online සාප්පු, web apps, SaaS නිෂ්පාදන සහ dashboards අපි නිර්මාණය කර හදනවා. ඒවා APIs හරහා සම්බන්ධ කර cloud එකේ ආරක්ෂිතව ස්ථාපනය කරනවා.",
          capabilities: [
            "ව්‍යාපාරික වෙබ් අඩවි සහ landing pages",
            "E-commerce සාප්පු",
            "විශේෂිත web apps සහ SaaS",
            "Dashboards සහ admin panels",
            "APIs සහ වෙනත් සේවා සම්බන්ධ කිරීම",
            "Cloud ස්ථාපනය සහ නඩත්තුව",
          ],
        },
        marketing: {
          title: "ඔබව නිතරම පෙනෙන්නට තබන සමාජ මාධ්‍ය",
          problem:
            "ඔබේ පිටු සති ගණන් නිහඬයි, සෑම පළකිරීමක්ම වෙනස් පෙනුමකින්, සාර්ථක වන්නේ කුමක්දැයි ඔබ දන්නේ නැහැ.",
          change:
            "ඔබේ සමාජ මාධ්‍ය අපි සැලසුම් කර, නිර්මාණය කර, කළමනාකරණය කරනවා: මාසික අන්තර්ගත දින දර්ශනයක්, ඔබේ සන්නාම ශෛලියෙන් posts, carousels සහ reels, සමඟ campaign නිර්මාණ සහ දැන්වීම් සහාය.",
          capabilities: [
            "සමාජ මාධ්‍ය කළමනාකරණය",
            "අන්තර්ගත උපාය සහ දින දර්ශන",
            "Post සහ carousel නිර්මාණ",
            "Reels සහ කෙටි වීඩියෝ",
            "Campaign නිර්මාණ",
            "දැන්වීම් සහාය",
          ],
        },
        branding: {
          title: "මිනිසුන් හඳුනාගෙන විශ්වාස කරන සන්නාමයක්",
          problem:
            "සෑම පත්‍රිකාවක්ම, පළකිරීමක්ම, ඉදිරිපත් කිරීමක්ම වෙනස් නිසා මිනිසුන්ට ඔබේ නම අමතක වෙනවා.",
          change:
            "ඔබේ ලාංඡනය, වර්ණ, අකුරු සහ සන්නාම මාර්ගෝපදේශ අපි නිර්මාණය කරනවා. ඒවා භාවිත කරන අලෙවි ද්‍රව්‍ය, ඉදිරිපත් කිරීම් සහ campaign නිර්මාණද සමඟින්.",
          capabilities: [
            "ලාංඡන නිර්මාණය",
            "සන්නාම අනන්‍යතාව සහ මාර්ගෝපදේශ",
            "වර්ණ සහ අකුරු පද්ධති",
            "අලෙවි ද්‍රව්‍ය",
            "ව්‍යාපාරික ඉදිරිපත් කිරීම්",
            "වෙබ් අඩවි සහ campaign නිර්මාණ",
          ],
        },
      },
      ai: {
        tabsAria: "AI උදාහරණ",
        tabs: { support: "සහාය", documents: "ලේඛන", knowledge: "දැනුම", workflows: "වැඩ ප්‍රවාහ" },
        chat: {
          askLabel: "පාරිභෝගිකයෙකු එවිය හැකි ප්‍රශ්නයක් තට්ටු කරන්න",
          samples: [
            {
              q: "ඔයාලා ළඟ කිරි පිටි 400g තියෙනවද?",
              a: "ඔව්, පැකට් 18ක් තියෙනවා, එකක් රු. 1,150යි. ඔබට එකක් වෙන් කරලා තියන්නද?",
              lang: "si",
            },
            {
              q: "හෙට උදේ කීයට ඇරෙනවද?",
              a: "හෙට උදේ 8.00ට අපි විවෘතයි. ඔබව බලාපොරොත්තු වෙනවා!",
              lang: "si",
            },
            {
              q: "Can you deliver 20 boxes to Kandy?",
              a: "Yes. I've noted 20 boxes for Kandy. Someone from our team will call you to confirm the date.",
              lang: "en",
            },
          ],
          typing: "ටයිප් කරමින්…",
          checkedByPerson: "අසාමාන්‍ය දේ මිනිසෙක් පරීක්ෂා කරනවා",
          customer: "පාරිභෝගිකයා",
          shop: "ඔබේ සහායකයා",
        },
        documents: {
          file: "invoice_0425.pdf",
          reading: "ඉන්වොයිසිය කියවමින්…",
          fields: [
            { k: "සැපයුම්කරු", v: "Nova Traders" },
            { k: "මුදල", v: "{amount}" },
            { k: "ගෙවිය යුතු දිනය", v: "ජූනි 30" },
          ],
          status: "ගොනු කර අනුමැතිය සඳහා යැව්වා",
          run: "ඉන්වොයිසිය කියවන්න",
        },
        knowledge: {
          question: "online ඇණවුම් සඳහා අපේ මුදල් ආපසු දීමේ ප්‍රතිපත්තිය මොකක්ද?",
          answer:
            "භාවිත නොකළ භාණ්ඩ දින 14ක් ඇතුළත ආපසු දී සම්පූර්ණ මුදල ලබාගත හැකියි. ඉන් පසුව store credit ලබා දෙනවා.",
          source: "මූලාශ්‍රය: Customer policy.pdf, පිටුව 2",
          ask: "අහන්න",
          note: "පිළිතුරු ලැබෙන්නේ ඔබේම ලේඛනවලින්.",
        },
        workflows: {
          trigger: "ඔබේ වෙබ් අඩවියේ නව ඇණවුමක්",
          steps: ["ඇණවුම පරීක්ෂා කළා", "ඉන්වොයිසිය සෑදුවා", "තොග යාවත්කාලීන කළා", "පාරිභෝගිකයාට WhatsApp යාවත්කාලීනයක්"],
          done: "සියල්ල ස්වයංක්‍රීයව නිමයි",
          run: "වැඩ ප්‍රවාහය ධාවනය කරන්න",
        },
      },
      software: {
        tabsAria: "මෘදුකාංග සහ වෙබ් උදාහරණ",
        tabs: { website: "වෙබ් අඩවිය", store: "Online සාප්පුව", dashboard: "Dashboard" },
        website: {
          name: "Nova Outdoors",
          headline: "එළිමහන් උපකරණ, ඔබේ නිවසටම",
          cta: "දැන් විමසන්න",
          badge: "දුරකථනයේ ඉක්මනින් විවෘත වෙනවා",
        },
        store: {
          product: "Trail backpack 30L",
          inStock: "තොගයේ ඇත",
          addToCart: "කරත්තයට එකතු කරන්න",
          added: "කරත්තයට එකතු කළා",
        },
        dashboard: {
          sales: "මේ සතියේ විකුණුම්",
          orders: "ඇණවුම්",
          lowStock: "අඩු වෙමින්: භාණ්ඩ 3",
          days: ["ස", "අ", "බ", "බ්‍ර", "සි", "සෙ", "ඉ"],
        },
      },
      marketing: {
        switchAria: "සැලැස්මක් නැතිව හෝ සැලැස්මක් සමඟ",
        before: "සැලැස්මක් නැතිව",
        after: "GOGO සමඟ",
        days: ["සඳු", "අඟ", "බදා", "බ්‍රහ", "සිකු", "සෙන", "ඉරි"],
        lastPost: "අවසන් පළකිරීම: දින 23කට පෙර",
        planned: "මේ සතියේ අන්තර්ගතය, සැලසුම් කර සන්නාමයට ගැළපෙන ලෙස",
        pickDay: "පෙරදසුන බැලීමට පළකිරීමක් තට්ටු කරන්න",
        postTypes: { carousel: "Carousel", reel: "Reel", post: "Post", story: "Story" },
        postTitles: {
          carousel: "මේ සතියේ කාලය ඉතිරි කරගන්න ක්‍රම 3ක්",
          reel: "Studio එකේ පසුබිම",
          post: "අලුතින්: 30L trail pack",
          story: "සති අන්ත දීමනාව, ඉරිදා අවසන්",
        },
      },
      brand: {
        pickStyle: "ශෛලියක් තෝරන්න",
        styles: ["තද", "නැවුම්", "සම්භාව්‍ය"],
        items: ["නාම පුවරුව", "සමාජ මාධ්‍ය පළකිරීම", "ඇසුරුම"],
        name: "Nova",
      },
      ctaLine: "කොතැනින් අරඹන්නද කියා විශ්වාස නැද්ද?",
    },
    briefing: {
      title: "සෑම උදෑසනකම 7:30ට, ඔබේ ව්‍යාපාරය එක පණිවිඩයකින්",
      subtitle:
        "අපට ඔබ වෙනුවෙන් හැදිය හැකි එක් ස්වයංක්‍රීයකරණයක්: ඊයේ විකුණුම්, අඩු වෙමින් පවතින දේ, ඔබට මුදල් ණය අය සහ ඔබේ අනුමැතිය අවශ්‍ය දේ, ඔබ නිවසින් පිටවීමට පෙර.",
      play: "පණිවිඩය පෙන්වන්න",
      replay: "නැවත පෙන්වන්න",
      typing: "ටයිප් කරමින්…",
      sender: "GOGO ව්‍යාපාර යාවත්කාලීනය",
      notification: "අද ඔබේ ව්‍යාපාර යාවත්කාලීනය",
      pressPlay: "අද උදෑසන පණිවිඩය බැලීමට පෙන්වන්න ඔබන්න.",
      greeting: "සුබ උදෑසනක්!",
      lines: {
        sales: "ඊයේ විකුණුම්: {amount}",
        lowStock: "අඩු වෙමින්: සහල් 5kg, සීනි 1kg, පොල්තෙල් 1L",
        owed: "පාරිභෝගිකයන් 2 දෙනෙක් ඔබට {amount} ණයයි",
        approval: "එක් වට්ටමක් ඔබේ අනුමැතිය බලාපොරොත්තුවෙන්",
      },
      signOff: "සුබ දවසක්!",
      exampleFigures: "උදාහරණ සංඛ්‍යා",
    },
    savings: {
      title: "ඔබට ආපසු ලැබෙන කාලය සහ මුදල බලන්න",
      subtitle: "ඔබේ ව්‍යාපාරයට ගැළපෙන ලෙස සංඛ්‍යා වෙනස් කරන්න.",
      businessHeading: "ඔබේ ව්‍යාපාරය",
      costsHeading: "වියදම් (උදාහරණ අගයන්, මිල ගණනක් නොවේ)",
      inputs: {
        staff: "නැවත නැවත කරන පරිපාලන වැඩ කරන කාර්ය මණ්ඩලය",
        hours: "එක් අයෙක් සතියකට නැවත නැවත කරන වැඩට ගත කරන පැය",
        hourlyCost: "කාර්ය මණ්ඩල පැයක වියදම ({unit})",
        monthlySales: "මාසික විකුණුම් ({unit})",
        losses: "වැරදි සහ නැතිවන තොග නිසා අහිමි වන ප්‍රමාණය (%)",
        setupCost: "එක් වරක් පිහිටුවීමේ වියදම ({unit})",
        monthlyCost: "මාසික මෘදුකාංග වියදම ({unit})",
      },
      hoursBack: "සතියකට ආපසු ලැබෙන පැය",
      perWeek: "සතියකට",
      ringScale: "රවුම පැය 40ක එක් වැඩ සතියක් නියෝජනය කරයි.",
      moneySaved: "මසකට ඉතිරි වන මුදල",
      paysForItself: "වියදම ආපසු ලැබෙන්නේ",
      monthsValue: "මාස {n}කින්",
      notYet: "මෙම සංඛ්‍යා සමඟ නොවේ",
      disclaimer:
        "සිතා බැලීමට උදව් වන ඇස්තමේන්තුවක් පමණයි, පොරොන්දුවක් නොවේ. සැබෑ ඉතිරිය ඔබේ ව්‍යාපාරය මත රඳා පවතී.",
      stickyLabel: "ඔබේ ඇස්තමේන්තුව",
      hoursShort: "පැය, සතියකට",
      perMonthShort: "මසකට",
    },
    work: {
      title: "GOGO සමඟ අප කළ දේ",
      subtitle:
        "සැබෑ ව්‍යාපාර සඳහා අප කළ දේ, සහ කළ හැකි දේ පෙන්වීමට අප හැදූ එක් අදහසක්.",
      problem: "ගැටලුව",
      whatWeDid: "අප කළ දේ",
      whatWeBuilt: "අප හැදූ දේ",
      whatChanged: "වෙනස් වූ දේ",
      whatItWouldDo: "මෙයින් කළ හැකි දේ",
      clientTag: "පාරිභෝගික ව්‍යාපෘතිය",
      conceptTag: "අදහසක් (Concept)",
      seeAll: "අපේ සියලු වැඩ බලන්න",
      cases: {
        "ceylon-mart": {
          title: "Ceylon Mart",
          category: "මෘදුකාංග: බිල්පත් සහ තොග",
          problem:
            "ශාඛා තුනේම තොග වෙන වෙනම Excel ගොනුවල තිබුණා. දවස අවසානයේ මුදල් ගැළපුණේ නැහැ.",
          did: "ශාඛා තුනටම එකම බිල්පත් පද්ධතියක්. අන්තර්ජාලය නැති වුණත් එය දිගටම වැඩ කරනවා.",
          outcome:
            "දැන් ශාඛා තුනේම තොග ගැළපෙනවා. දවස අවසානයේ ලියකියවිලි වැඩට කාර්ය මණ්ඩලය ගත කරන කාලය බොහෝ අඩු වෙලා.",
          outcomeVerified:
            "ශාඛා පුරා තොග 99.4% නිවැරදියි. කාර්ය මණ්ඩලයට දිනකට ලියකියවිලි වැඩ පැය 4.5ක් ඉතිරි වෙනවා.",
          metricsVerified: ["තොග නිරවද්‍යතාව 99.4%", "දිනකට පැය 4.5ක් ඉතිරියි"],
        },
        "serendib-direct": {
          title: "Serendib Direct",
          category: "AI සහ e-commerce",
          problem:
            "රාත්‍රියේ WhatsApp එකෙන් පණිවිඩ එවූ පාරිභෝගිකයන්ට මිල දැනගන්න උදේ වෙනකම් ඉන්න වුණා.",
          did: "තොගයේ ඇති දේ දන්නා සහායකයෙක් සහිත වේගවත් online සාප්පුවක්.",
          outcome: "",
          wouldDo:
            "දිවා රෑ නොබලා මිල සහ තොග ගැන ප්‍රශ්නවලට වහාම පිළිතුරු දීම, සහ අසාමාන්‍ය දේ මිනිසෙකුට යොමු කිරීම.",
        },
        "kandy-craft": {
          title: "Kandy Craft Roasters",
          category: "සන්නාමය සහ වෙබ් අඩවිය",
          problem:
            "පරණ ඇසුරුම් සහ නොගැළපෙන සමාජ මාධ්‍ය පළකිරීම් නිසා රාක්කයේ තිබුණු කෝපි පාරිභෝගිකයන්ට හඳුනාගන්න බැරි වුණා.",
          did: "නව ලාංඡනයක්, වර්ණ සහ ඇසුරුම්, ඒවාට ගැළපෙන online සාප්පුවක් සමඟ.",
          outcome:
            "දැන් රාක්කයේ, online සහ සමාජ මාධ්‍යවල සන්නාමය එකම විදිහට පෙනෙනවා. වැඩි පාරිභෝගිකයන් නැවත online ඇණවුම් කරනවා.",
          outcomeVerified:
            "නැවත දියත් කිරීමෙන් දින 60ක් ඇතුළත නැවත online ඇණවුම් 62%කින් වැඩි වුණා.",
          metricsVerified: ["නැවත ඇණවුම් +62%", "සම්පූර්ණ සන්නාම කට්ටලය"],
        },
      },
    },
    howWeWork: {
      title: "පළමු ඇමතුමේ සිට දියත් කිරීම දක්වා, පියවර තුනකින්",
      subtitle: "සිදුවන දේ සහ ඔබට ලැබෙන දේ බැලීමට පියවරක් තට්ටු කරන්න.",
      step: "පියවර",
      whatHappens: "සිදුවන දේ",
      youGet: "ඔබට ලැබෙන දේ",
      yourPart: "ඔබේ කොටස",
      example: "උදාහරණය",
      stepsAria: "පියවර",
      steps: [
        {
          title: "සොයාබලා සැලසුම් කරන්න",
          when: "දින 1–3",
          summary:
            "ඔබේ ව්‍යාපාරය ක්‍රියාත්මක වන ආකාරය අපි ඉගෙනගෙන, තාක්ෂණය වැඩියෙන්ම උදව් වන තැන් සොයා, විෂය පථය, කාලසීමාව සහ මිල එකඟ කරගන්නවා.",
          gets: [
            "ඔබව මන්දගාමී කරන දේවල කෙටි ලැයිස්තුවක්",
            "විෂය පථය, කාලසීමාව සහ මිල සහිත පැහැදිලි සැලැස්මක්",
          ],
          yourPart: "සාමාන්‍ය සතියක් ගෙවෙන්නේ කොහොමද සහ ඔබට ළඟාකරගන්න අවශ්‍ය දේ අපට කියන්න.",
        },
        {
          title: "නිර්මාණය කර හදන්න",
          when: "සතිපතා",
          summary: "අපි කෙටි චක්‍රවලින් නිර්මාණය කර හදනවා. සෑම සතියකම ඔබ අත්හදා බලන්නේ slides නොව සැබෑ තිර.",
          gets: ["සෑම සතියකම අත්හදා බැලීමට වැඩ කරන තිර", "ඔබේ අදහස් අනුව කළ වෙනස්කම්"],
          yourPart: "අත්හදා බලා වැරදි ලෙස දැනෙන දේ අපට කියන්න.",
        },
        {
          title: "දියත් කර සහාය දෙන්න",
          when: "දියත් කිරීමෙන් පසු",
          summary: "අපි සියල්ල පරීක්ෂා කර, දියත් කර, ඔබේ කණ්ඩායම පුහුණු කර, සහාය සඳහා ළඟින්ම සිටිනවා.",
          gets: [
            "පැහැදිලි භාරදීමේ සටහන් සමඟ පරීක්ෂා කළ දියත් කිරීමක්",
            "ඔබේ කණ්ඩායමට පුහුණුව, සහ අවශ්‍ය විට සහාය",
          ],
          yourPart: "දිනපතා භාවිතා කරන්න. අවශ්‍ය වූ විට අපට කතා කරන්න.",
        },
      ],
      found: {
        title: "අපට හමු වූ දේ",
        items: [
          "පාරිභෝගික ප්‍රශ්නවලට පැය ගණනකට පසු අතින් පිළිතුරු දෙනවා",
          "spreadsheets තුනක් අතර විකුණුම් පිටපත් කරනවා",
          "සමාජ මාධ්‍ය පිටු සති ගණන් නිහඬයි",
        ],
        fixFirst: "මුලින්ම විසඳන්න: පාරිභෝගික පිළිතුරු ස්වයංක්‍රීය කිරීම",
      },
      weeks: {
        labels: ["1 වන සතිය", "2 වන සතිය", "3 වන සතිය"],
        items: [
          "අත්හදා බැලීමට සූදානම් පළමු තිර",
          "ඔබේ දත්ත සහ මෙවලම් සම්බන්ධ කළා",
          "පරීක්ෂා කර, ඔප දමා, සූදානම්",
        ],
        feedback: "ඔබේ සටහන: “එකතුව ලොකු කරන්න”",
        done: "කළා",
      },
      checklist: {
        title: "භාවිතයට ගැනීමේ පිරික්සුම් ලැයිස්තුව",
        items: ["කණ්ඩායම පුහුණු කළා", "දත්ත මාරු කර පරීක්ෂා කළා", "සහාය සඳහා අංකය සුරැකුවා"],
        hint: "සලකුණු කිරීමට අයිතමයක් තට්ටු කරන්න.",
      },
      ctaLine: "පළමු පියවර ආරම්භ වන්නේ නොමිලේ ව්‍යාපාර පරීක්ෂාවකින්.",
    },
    whyUs: {
      title: "ව්‍යාපාර අප සමඟ වැඩ කරන්නේ ඇයි",
      subtitle: "ඔබට එයින් ලැබෙන දේ බැලීමට හේතුවක් තෝරන්න.",
      mascotTitle: "GOGO Digital Labs",
      mascotLine: "ශ්‍රී ලංකාවේ සිට, ලොව පුරා විසඳුම් සපයමින්",
      reasonsAria: "GOGO සමඟ වැඩ කිරීමට හේතු",
      forYouLabel: "ඔබට ලැබෙන දේ",
      reasons: [
        {
          tab: "එක කණ්ඩායමක්",
          title: "AI, මෘදුකාංග, අලෙවිකරණය සහ සන්නාමකරණය සඳහා එකම කණ්ඩායමක්",
          text: "වෙන වෙනම සැපයුම්කරුවන් කිහිප දෙනෙකු හසුරුවනවා වෙනුවට ඔබ කතා කරන්නේ එක කණ්ඩායමකට. ඒ නිසා ඔබේ පද්ධති, වෙබ් අඩවිය, අන්තර්ගතය සහ සන්නාමය එකට වැඩ කරන ලෙස සැලසුම් වෙනවා.",
          forYou: "අඩු භාරදීම්, එක් සැලැස්මක්, සහ සම්පූර්ණ ප්‍රතිඵලයට වගකියන එක කණ්ඩායමක්.",
          tip: "ශිල්ප හතරක්, එක කණ්ඩායමක්!",
        },
        {
          tab: "හදන අය සමඟ කතා කරන්න",
          title: "වැඩ කරන අය සමඟම කෙළින්ම කතා කරන්න",
          text: "අතරමැදියන් නැහැ. ඔබේ ව්‍යාපෘතිය හදන නිර්මාණකරුවන් සහ ඉංජිනේරුවන් සමඟ ඔබ කතා කරනවා. සෑම සතියකම සැබෑ ප්‍රගතිය අත්හදා බලනවා.",
          forYou: "ඉක්මන් පිළිතුරු, අඩු වරදවා වටහාගැනීම්, අවසානයේ පුදුම නැහැ.",
          tip: "හදන කෙනාගෙන්ම අහන්න!",
        },
        {
          tab: "නම්‍යශීලී විෂය පථය",
          title: "ස්ථාවර පැකේජයක් නොව, ඔබේ අවශ්‍යතාවලට අනුව",
          text: "දැන් වැදගත්ම දෙයින් අරඹා, ඔබ වර්ධනය වන විට තවත් එකතු කරන්න. සෑම මිල ගණනක්ම ඔබේ සැබෑ අවශ්‍යතා මත පදනම් වෙනවා.",
          forYou: "ඔබ ගෙවන්නේ ඔබට අවශ්‍ය දේට පමණයි, විසඳුම ඔබ වැඩ කරන ආකාරයට ගැළපෙනවා.",
          tip: "ඔබට ඕන දේ තෝරන්න!",
        },
        {
          tab: "පැහැදිලි මිල",
          title: "පැහැදිලි විෂය පථය, කාලසීමා සහ මිල",
          text: "අප අරඹන්නට පෙර, ඇතුළත් වන දේ, එය ලැබෙන දිනය සහ මිල ඔබ දන්නවා. විශාල ව්‍යාපෘති සඳහා ගෙවීම් ඔබ අනුමත කරන අවධි අනුව.",
          forYou: "සැඟවුණු වියදම් නැහැ, අයවැය ඔබේ පාලනයේ.",
          tip: "බිලේ පුදුම නැහැ.",
        },
        {
          tab: "ලොව පුරා",
          title: "ශ්‍රී ලංකාවේ සිට, ලොව පුරා වැඩ කරමින්",
          text: "ලොව ඕනෑම තැනක ව්‍යාපෘති අපි භාරගන්නවා. ඇමතුම් ඔබේ වේලා කලාපයට අනුව සකස් කරනවා.",
          forYou: "ඔබ කොතැනක සිටියත්, දැරිය හැකි මිලකට වෘත්තීය වැඩ.",
          tip: "ශ්‍රී ලංකාවේ සිට ලොවටම!",
        },
      ],
      oneTeam: { center: "එකම GOGO කණ්ඩායම" },
      direct: {
        you: "ඔබ",
        builder: "ඔබේ developer",
        q: "ලියාපදිංචි වීමේ button එක ලොකු කරන්න පුළුවන්ද?",
        a: "කළා. නව පෙරදසුන ඔබට සූදානම්.",
      },
      flexible: {
        modules: ["වෙබ් අඩවිය", "AI සහායකයා", "Dashboard", "සමාජ මාධ්‍ය", "සන්නාම කට්ටලය"],
        yourPlan: "ඔබේ සැලැස්ම",
        parts: "කොටස් 5න් {n}ක්",
        hint: "කොටස් එකතු කිරීමට හෝ ඉවත් කිරීමට තට්ටු කරන්න",
      },
      clear: {
        milestones: ["සැලැස්ම එකඟයි", "නිර්මාණය අනුමතයි", "දියත් කළා"],
        note: "ඊළඟ අවධිය ආරම්භ වීමට පෙර සෑම අවධියක්ම ඔබ අනුමත කරනවා.",
      },
      worldwide: {
        places: ["ශ්‍රී ලංකාව", "සිඩ්නි", "ලන්ඩන්", "නිව් යෝර්ක්"],
        note: "ඇමතුම් ඔබේ වේලා කලාපයට අනුව සකස් කරනවා.",
        timeLabel: "දේශීය වේලාව",
      },
    },
    freeCheckSection: {
      title: "නොමිලේ ව්‍යාපාර පරීක්ෂාවක් ලබාගන්න",
      subtitle: "ඔබ වැඩිදියුණු කිරීමට කැමති දේ අපට කියන්න. මුලින්ම කළ යුත්තේ කුමක්දැයි අපි පෙන්වා දෙන්නම්.",
      whatsappPrefix: "WhatsApp වඩා පහසුද? පණිවිඩයක් එවන්න:",
      challengeLabel: "ඔබ වැඩිදියුණු කිරීමට කැමති කුමක්ද? (අවශ්‍ය නම් පමණක්)",
      challengePlaceholder: "උදා: දවස පුරාම අපි එකම පාරිභෝගික ප්‍රශ්නවලට පිළිතුරු දෙනවා",
      sendAnother: "තවත් ඉල්ලීමක් යවන්න",
    },
    finalCta: {
      title: "ඔබට හදන්න හෝ විසඳන්න අවශ්‍ය දේ අපට කියන්න.",
      subtitle: "කොතැනින් අරඹන්නදැයි අපි පෙන්වා දෙන්නම්. පළමු පරීක්ෂාව නොමිලේ.",
      whatsappLine: "නැත්නම් WhatsApp කරන්න:",
    },
    footer: {
      tagline: "වර්ධනය වන ව්‍යාපාර සඳහා AI, මෘදුකාංග, අලෙවිකරණය සහ සන්නාමකරණය.",
      explore: "ගවේෂණය කරන්න",
      company: "සමාගම",
      getInTouch: "අප හා සම්බන්ධ වන්න",
      legal: "නීතිමය",
      privacy: "රහස්‍යතා ප්‍රතිපත්තිය",
      terms: "සේවා කොන්දේසි",
      rights: "සියලු හිමිකම් ඇවිරිණි.",
      otherLanguage: "View in English",
      location: "ශ්‍රී ලංකාවේ සිට, ලොව පුරා",
    },
    careers: {
      metaTitle: "රැකියා",
      metaDescription:
        "AI සහ ස්වයංක්‍රීයකරණය, මෘදුකාංග සහ වෙබ් අඩවි, ඩිජිටල් අලෙවිකරණය සහ සන්නාමකරණය සඳහා GOGO Digital Labs සමඟ වැඩ කරන්න. විවෘත තනතුරු බලන්න, නැත්නම් ඔබේ CV එවන්න.",
      title: "GOGO සමඟ වැඩ කරන්න",
      subtitle:
        "අපි ලොව පුරා වර්ධනය වන ව්‍යාපාර සඳහා AI විසඳුම්, මෘදුකාංග, වෙබ් අඩවි, අලෙවිකරණය සහ සන්නාම නිර්මාණය කරනවා. සැබෑ පාරිභෝගිකයන්ගේ සැබෑ ගැටලු විසඳීමට ඔබ කැමති නම්, ඔබ ගැන දැනගන්න අපි කැමතියි.",
      facts: [
        "ශ්‍රී ලංකාවේ සිට, ලොව පුරා",
        "AI, මෘදුකාංග, අලෙවිකරණය සහ සන්නාමකරණය එකම තැනක",
        "පාරිභෝගිකයන් සමඟ සෘජු සම්බන්ධතාව",
      ],
      workOnTitle: "ඔබ වැඩ කරන දේ",
      workOn: [
        {
          title: "AI සහ ස්වයංක්‍රීයකරණය",
          text: "කණ්ඩායම්වලින් නැවත නැවත කරන වැඩ ඉවත් කරන සහායකයන්, agents, ලේඛන සැකසීම සහ වැඩ ප්‍රවාහ ස්වයංක්‍රීයකරණ.",
        },
        {
          title: "මෘදුකාංග සහ වෙබ්",
          text: "වෙබ් අඩවි, online සාප්පු, web apps, SaaS නිෂ්පාදන, APIs සහ dashboards.",
        },
        {
          title: "ඩිජිටල් අලෙවිකරණය",
          text: "සන්නාම නිතරම පෙනෙන්නට තබන සමාජ මාධ්‍ය අන්තර්ගතය, campaigns සහ අන්තර්ගත දින දර්ශන.",
        },
        {
          title: "සන්නාමකරණය සහ නිර්මාණ",
          text: "වෙබ් අඩවි සහ campaigns සඳහා ලාංඡන, සන්නාම අනන්‍යතා, මාර්ගෝපදේශ සහ නිර්මාණාත්මක ද්‍රව්‍ය.",
        },
      ],
      togetherTitle: "අපි එකට වැඩ කරන විදිහ",
      rolesTitle: "විවෘත තනතුරු",
      emptyRoles:
        "මේ මොහොතේ විවෘත තනතුරු නැහැ, නමුත් හොඳ අය හමුවීමට අපි සැමවිටම කැමතියි. ඔබේ CV එක එවා, ඔබ වැඩ කිරීමට කැමති කුමකටදැයි අපට කියන්න.",
      applyForRole: "මෙම තනතුරට අයදුම් කරන්න",
      youWill: "ඔබ කරන දේ",
      youHave: "ඔබට තිබිය යුතු දේ",
      roleTypes: {
        "Full-time": "පූර්ණ කාලීන",
        "Part-time": "අර්ධ කාලීන",
        Internship: "අභ්‍යාසලාභී",
        Contract: "කොන්ත්‍රාත්",
      },
      howToApplyTitle: "අයදුම් කරන ආකාරය",
      howToApply:
        "ඔබේ CV එක (සහ ඔබේ වැඩ එකතුවක් ඇත්නම් එයද) {email} වෙත ඊමේල් කරන්න. මාතෘකාවේ තනතුරේ නම සඳහන් කරන්න.",
      copyEmail: "ඊමේල් පිටපත් කරන්න",
      copied: "පිටපත් කළා",
      emailCv: "ඔබේ CV ඊමේල් කරන්න",
      whatsappUs: "WhatsApp පණිවිඩයක් එවන්න",
      whatsappMessage: "ආයුබෝවන් GOGO, ඔබ සමඟ වැඩ කිරීම ගැන විමසීමට කැමතියි.",
      hiringStepsTitle: "ඊළඟට සිදුවන දේ",
    },
    portfolio: {
      metaTitle: "අපේ වැඩ",
      metaDescription:
        "GOGO Digital Labs කළ වැඩ: වර්ධනය වන ව්‍යාපාර සඳහා AI සහ ස්වයංක්‍රීයකරණය, මෘදුකාංග සහ වෙබ් අඩවි, ඩිජිටල් අලෙවිකරණය සහ සන්නාමකරණය.",
      title: "අපේ වැඩ",
      subtitle: "සැබෑ ව්‍යාපාර සඳහා අප විසඳූ සැබෑ ගැටලු. තවත් ව්‍යාපෘති ළඟදීම.",
      filterAll: "සියල්ල",
      filtersAria: "වැඩ වර්ගය අනුව පෙන්වන්න",
      categories: {
        ai: "AI සහ ස්වයංක්‍රීයකරණය",
        software: "මෘදුකාංග සහ වෙබ්",
        marketing: "ඩිජිටල් අලෙවිකරණය",
        branding: "සන්නාමකරණය සහ නිර්මාණ",
      },
      comingSoonTitle: "නව ව්‍යාපෘතියක් ළඟදීම",
      comingSoonText: "මෙම කතාව අපි සූදානම් කරමින් සිටිනවා. ළඟදීම නැවත බලන්න.",
      emptyFilter: "මෙම වර්ගයේ ව්‍යාපෘති තවම නැහැ.",
      ctaTitle: "මෙවැනි ප්‍රතිඵල ඔබටත් ඕනෙද?",
      ctaText: "නොමිලේ ව්‍යාපාර පරීක්ෂාවකින් අරඹන්න.",
      backHome: "මුල් පිටුවට ආපසු",
    },
    bi: {
      eyebrow: "සජීවී BI පාලන මැදිරිය",
      title: "ඔබේ මුළු ව්‍යාපාරයම එක තැනකින් බලන්න.",
      subtitle: "ක්ෂේත්‍රය මාරු කර ආදායම, ලාභය සහ අවදානම් ඇඟවීම් අත්හදා බලන්න.",
      demoTag: "ආදර්ශන දත්ත",
      revenue: "අද ආදායම",
      profit: "දළ ලාභය",
      collected: "ලැබුණු මුදල්",
      outstanding: "ලැබිය යුතු මුදල්",
      actionTitle: "ක්‍රියාකාරී ඇඟවීම්",
    },
    products: {
      eyebrow: "මෘදුකාංග නිෂ්පාදන",
      title: "සැබෑ ව්‍යාපාර ප්‍රතිඵල ගෙනෙන මෘදුකාංග.",
      subtitle: "භාවිතයට සූදානම් POS පද්ධතිය සමඟ ERP, බෙදාහැරීම් සහ විශේෂිත මෘදුකාංග.",
      posTitle: "Point of Sale සහ සිල්ලර කළමනාකරණය",
      posTagline: "බිල්පත් නිකුත් කිරීමට එහා ගිය සම්පූර්ණ ව්‍යාපාර පාලනය.",
      exploreCta: "විස්තර බලන්න",
    },
    industries: {
      eyebrow: "ව්‍යාපාර ක්ෂේත්‍ර 12",
      title: "විවිධ ක්ෂේත්‍ර. එකම විශිෂ්ටත්වය.",
      subtitle: "ඔබේ ව්‍යාපාර ක්ෂේත්‍රය තෝරා විසඳුම් පරීක්ෂා කරන්න.",
      openBlueprint: "විසඳුම බලන්න",
    },
  },
};

export type Locale = "en" | "si";

export interface Dictionary {
  nav: {
    home: string;
    simulator: string;
    products: string;
    industries: string;
    roi: string;
    contact: string;
    bookDemo: string;
  };
  hero: {
    eyebrow: string;
    titleTop: string;
    rotating: [string, string, string, string];
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    pills: {
      web: string;
      ai: string;
      software: string;
      branding: string;
    };
  };
  simulator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    withoutLabel: string;
    withLabel: string;
    sliderHint: string;
    services: {
      web: {
        label: string;
        withoutTitle: string;
        withoutPoints: [string, string, string];
        withoutMetricLabel: string;
        withoutMetricValue: string;
        withTitle: string;
        withPoints: [string, string, string];
        withMetricLabel: string;
        withMetricValue: string;
      };
      ai: {
        label: string;
        withoutTitle: string;
        withoutPoints: [string, string, string];
        withoutMetricLabel: string;
        withoutMetricValue: string;
        withTitle: string;
        withPoints: [string, string, string];
        withMetricLabel: string;
        withMetricValue: string;
      };
      software: {
        label: string;
        withoutTitle: string;
        withoutPoints: [string, string, string];
        withoutMetricLabel: string;
        withoutMetricValue: string;
        withTitle: string;
        withPoints: [string, string, string];
        withMetricLabel: string;
        withMetricValue: string;
      };
      branding: {
        label: string;
        withoutTitle: string;
        withoutPoints: [string, string, string];
        withoutMetricLabel: string;
        withoutMetricValue: string;
        withTitle: string;
        withPoints: [string, string, string];
        withMetricLabel: string;
        withMetricValue: string;
      };
    };
  };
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
  briefing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    greeting: string;
    prompt: string;
    replay: string;
    cta: string;
  };
  industries: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openBlueprint: string;
  };
  roi: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    monthlySavings: string;
    annualSavings: string;
    timeRecovered: string;
    payback: string;
  };
  assessment: {
    eyebrow: string;
    title: string;
    subtitle: string;
    submit: string;
    whatsapp: string;
  };
  finalCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
  };
  footer: {
    tagline: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      simulator: "Simulator",
      products: "Products",
      industries: "Industries",
      roi: "ROI",
      contact: "Contact",
      bookDemo: "Book a Demo",
    },
    hero: {
      eyebrow: "ENGINEERING THE FUTURE OF BUSINESS",
      titleTop: "Build Smarter.",
      rotating: [
        "Grow Faster.",
        "Operate Unified.",
        "Automate Everything.",
        "Scale Confidently.",
      ],
      subtitle:
        "Connected software, high-converting web systems, applied AI, and iconic branding—engineered for ambitious enterprises.",
      primaryCta: "Launch Interactive Simulator",
      secondaryCta: "Book a Free Demo",
      pills: {
        web: "Web Dev",
        ai: "AI Solutions",
        software: "Software Dev",
        branding: "Branding",
      },
    },
    simulator: {
      eyebrow: "Interactive Transformation Centerpiece",
      title: "Without GOGO vs. With GOGO.",
      subtitle:
        "Switch services and drag the slider to experience the operational shift in real time.",
      withoutLabel: "Without GOGO",
      withLabel: "With GOGO",
      sliderHint: "Slide to transform",
      services: {
        web: {
          label: "Web",
          withoutTitle: "Slow brochure site losing ready buyers",
          withoutPoints: [
            "4.8s page loads on mobile networks",
            "Broken layouts & zero inquiry capture",
            "Manual WhatsApp order copy-pasting",
          ],
          withoutMetricLabel: "Lead Conversion",
          withoutMetricValue: "0.8%",
          withTitle: "Sub-second storefront & automated lead engine",
          withPoints: [
            "0.4s Next.js edge performance",
            "Direct WhatsApp & booking sync",
            "Live stock & payment integration",
          ],
          withMetricLabel: "Lead Conversion",
          withMetricValue: "4.6%",
        },
        ai: {
          label: "AI",
          withoutTitle: "Manual typing & missed after-hours inquiries",
          withoutPoints: [
            "Unanswered late-night customer DMs",
            "Hours spent entering supplier bills",
            "Guesswork on seasonal stock reorders",
          ],
          withoutMetricLabel: "Response Speed",
          withoutMetricValue: "6+ hrs",
          withTitle: "3D Neural Core & trilingual intelligent workflows",
          withPoints: [
            "Sinhala, Tamil & English voice/chat",
            "Instant OCR supplier invoice extraction",
            "Human-approved predictive reorder alerts",
          ],
          withMetricLabel: "Response Speed",
          withMetricValue: "< 2 sec",
        },
        software: {
          label: "Software",
          withoutTitle: "Scattered spreadsheets & hidden profit leaks",
          withoutPoints: [
            "Conflicting Excel stock versions",
            "Unnoticed discounts & shrinkage",
            "Waiting until month-end for P&L",
          ],
          withoutMetricLabel: "Stock Accuracy",
          withoutMetricValue: "74%",
          withTitle: "One unified POS, ERP & cash command OS",
          withPoints: [
            "Live multi-branch sales & margins",
            "Rule-based discount & loss locks",
            "Automated morning owner briefing",
          ],
          withMetricLabel: "Stock Accuracy",
          withMetricValue: "99.4%",
        },
        branding: {
          label: "Branding",
          withoutTitle: "Inconsistent visuals hurting customer trust",
          withoutPoints: [
            "Mismatched templates & low recall",
            "Weak digital & packaging presence",
            "Competing purely on price discounts",
          ],
          withoutMetricLabel: "Brand Trust Index",
          withoutMetricValue: "Low",
          withTitle: "Cohesive luxury identity across every touchpoint",
          withPoints: [
            "Distinctive typography & color system",
            "High-impact social & campaign kits",
            "Premium perception driving higher margin",
          ],
          withMetricLabel: "Brand Recall",
          withMetricValue: "Distinctive",
        },
      },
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
    briefing: {
      eyebrow: "Executive Pulse",
      title: "Wake up with your business under control.",
      subtitle:
        "Automated morning alerts covering overdue accounts, restocks, and pending approvals.",
      greeting: "Good morning, Director.",
      prompt: "Here is what requires your attention today.",
      replay: "Replay",
      cta: "Experience the Demo",
    },
    industries: {
      eyebrow: "12 Industry Verticals",
      title: "Different industries. One standard.",
      subtitle: "Select your sector to preview modules and outcomes.",
      openBlueprint: "Open Blueprint",
    },
    roi: {
      eyebrow: "ROI Estimator",
      title: "Model your operational savings.",
      subtitle: "Adjust inputs for a transparent estimate in your local currency.",
      disclaimer: "Illustrative estimate only — not a guaranteed financial outcome.",
      monthlySavings: "Est. Monthly Net Savings",
      annualSavings: "Est. Annual Net Savings",
      timeRecovered: "Time Recovered",
      payback: "Payback Period",
    },
    assessment: {
      eyebrow: "Free Business Assessment",
      title: "Discover where your business is losing time and margin.",
      subtitle: "Get a complimentary software and automation roadmap.",
      submit: "Discover Your Potential",
      whatsapp: "Chat on WhatsApp",
    },
    finalCta: {
      eyebrow: "GOGO Digital Labs",
      title: "The future of your business starts here.",
      subtitle: "Better systems. Smarter operations. Greater possibilities.",
      primary: "Let's Build Your Future",
      secondary: "Book a Free Demo",
    },
    footer: {
      tagline: "Engineering Intelligent Businesses.",
    },
  },
  si: {
    nav: {
      home: "මුල් පිටුව",
      simulator: "සිමියුලේටරය",
      products: "නිෂ්පාදන",
      industries: "ක්ෂේත්‍ර",
      roi: "ROI ගණනය",
      contact: "සම්බන්ධ වන්න",
      bookDemo: "Demo එකක් වෙන්කරන්න",
    },
    hero: {
      eyebrow: "ව්‍යාපාරයේ අනාගතය ඉංජිනේරුකරණය",
      titleTop: "වඩාත් බුද්ධිමත්ව ගොඩනගන්න.",
      rotating: [
        "වේගයෙන් වර්ධනය වන්න.",
        "සියල්ල එක් පද්ධතියකින්.",
        "ස්වයංක්‍රීයව පාලනය කරන්න.",
        "විශ්වාසයෙන් පුළුල් කරන්න.",
      ],
      subtitle:
        "ඒකාබද්ධ මෘදුකාංග, නවීන වෙබ් අඩවි, AI විසඳුම් සහ සන්නාම නිර්මාණ — ශ්‍රී ලංකාවේ ව්‍යාපාර සඳහා.",
      primaryCta: "සිමියුලේටරය අත්හදා බලන්න",
      secondaryCta: "නොමිලේ Demo එකක්",
      pills: {
        web: "Web නිර්මාණ",
        ai: "AI විසඳුම්",
        software: "මෘදුකාංග",
        branding: "Branding",
      },
    },
    simulator: {
      eyebrow: "සජීවී පරිවර්තන අත්දැකීම",
      title: "GOGO නොමැතිව vs. GOGO සමඟ.",
      subtitle:
        "සේවා 4 තෝරා ස්ලයිඩරය චලනය කර ව්‍යාපාරයේ වෙනස සජීවීව අත්විඳින්න.",
      withoutLabel: "GOGO නොමැතිව",
      withLabel: "GOGO සමඟ",
      sliderHint: "වෙනස බැලීමට අදින්න",
      services: {
        web: {
          label: "Web",
          withoutTitle: "පාරිභෝගිකයන් අහිමි වන මන්දගාමී වෙබ් අඩවියක්",
          withoutPoints: [
            "ජංගම දුරකථනවල තත්පර 4.8+ ප්‍රමාදය",
            "ඇණවුම් ලබාගැනීමේ පද්ධති නොමැති වීම",
            "WhatsApp පණිවිඩ අතින් සටහන් කිරීම",
          ],
          withoutMetricLabel: "ඇණවුම් අනුපාතය",
          withoutMetricValue: "0.8%",
          withTitle: "තත්පරයෙන් ක්‍රියාත්මක වන වෙබ් සහ ඇණවුම් පද්ධතිය",
          withPoints: [
            "තත්පර 0.4 ක අධිවේගී Next.js ක්‍රියාකාරිත්වය",
            "සෘජු WhatsApp සහ Booking සම්බන්ධතාව",
            "සජීවී තොග සහ ගෙවීම් ඒකාබද්ධ කිරීම",
          ],
          withMetricLabel: "ඇණවුම් අනුපාතය",
          withMetricValue: "4.6%",
        },
        ai: {
          label: "AI",
          withoutTitle: "අතින් සිදුකරන වැඩ සහ මගහැරෙන පණිවිඩ",
          withoutPoints: [
            "රාත්‍රී පාරිභෝගික පණිවිඩ ප්‍රමාද වීම",
            "බිල්පත් දත්ත අතින් ඇතුළත් කිරීම",
            "තොග අවසන් වීම කල්තියා නොදැනීම",
          ],
          withoutMetricLabel: "ප්‍රතිචාර වේගය",
          withoutMetricValue: "පැය 6+",
          withTitle: "3D AI පද්ධතිය සහ ත්‍රිභාෂා ස්වයංක්‍රීය සහාය",
          withPoints: [
            "සිංහල, දෙමළ සහ ඉංග්‍රීසි හඬ/පණිවිඩ සහාය",
            "ස්කෑන් කළ බිල්පත් ස්වයංක්‍රීයව කියවීම",
            "අනුමැතිය මත ක්‍රියාත්මක පුරෝකථන ඇඟවීම්",
          ],
          withMetricLabel: "ප්‍රතිචාර වේගය",
          withMetricValue: "< තත්පර 2",
        },
        software: {
          label: "Software",
          withoutTitle: "විසිරුණු Excel ගොනු සහ නොපෙනෙන පාඩු",
          withoutPoints: [
            "ශාඛා අතර වෙනස් වන තොග වාර්තා",
            "අනවසර වට්ටම් සහ තොග අඩුවීම්",
            "ලාභය බැලීමට මාසය අවසන් වනතුරු සිටීම",
          ],
          withoutMetricLabel: "තොග නිරවද්‍යතාව",
          withoutMetricValue: "74%",
          withTitle: "එක් ඒකාබද්ධ POS, ERP සහ මුදල් පාලන පද්ධතියක්",
          withPoints: [
            "සජීවී ශාඛා විකුණුම් සහ ශුද්ධ ලාභය",
            "නීති මත පදනම් වූ වට්ටම් සහ පාඩු පාලනය",
            "සෑම උදෑසනකම ව්‍යාපාර සාරාංශ වාර්තාව",
          ],
          withMetricLabel: "තොග නිරවද්‍යතාව",
          withMetricValue: "99.4%",
        },
        branding: {
          label: "Branding",
          withoutTitle: "විශ්වාසය අඩු කරන නොගැලපෙන නිර්මාණ",
          withoutPoints: [
            "පාරිභෝගික මතකයේ නොරැඳෙන දැන්වීම්",
            "විධිමත් සන්නාම අනන්‍යතාවක් නොමැති වීම",
            "මිල අඩු කිරීමෙන් පමණක් තරඟ කිරීම",
          ],
          withoutMetricLabel: "සන්නාම විශ්වාසය",
          withoutMetricValue: "අඩුයි",
          withTitle: "සෑම ස්ථානයකම කැපී පෙනෙන සුඛෝපභෝගී සන්නාම අනන්‍යතාව",
          withPoints: [
            "අනන්‍ය වර්ණ, අකුරු සහ දෘශ්‍ය පද්ධතිය",
            "ආකර්ෂණීය සමාජ මාධ්‍ය සහ ප්‍රචාරණ නිර්මාණ",
            "ඉහළ වටිනාකමක් සහිත ව්‍යාපාර ප්‍රතිරූපය",
          ],
          withMetricLabel: "සන්නාම ආකර්ෂණය",
          withMetricValue: "ඉහළම",
        },
      },
    },
    bi: {
      eyebrow: "සජීවී BI පාලන මැදිරිය",
      title: "ඔබේ මුළු ව්‍යාපාරයම එක තැනකින් බලන්න.",
      subtitle:
        "ක්ෂේත්‍රය මාරු කර ආදායම, ලාභය සහ අවදානම් ඇඟවීම් අත්හදා බලන්න.",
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
      subtitle:
        "භාවිතයට සූදානම් POS පද්ධතිය සමඟ ERP, බෙදාහැරීම් සහ විශේෂිත මෘදුකාංග.",
      posTitle: "Point of Sale සහ සිල්ලර කළමනාකරණය",
      posTagline: "බිල්පත් නිකුත් කිරීමට එහා ගිය සම්පූර්ණ ව්‍යාපාර පාලනය.",
      exploreCta: "විස්තර බලන්න",
    },
    briefing: {
      eyebrow: "දෛනික වාර්තාව",
      title: "සම්පූර්ණ පාලනයෙන් දවස අරඹන්න.",
      subtitle:
        "හිඟ මුදල්, තොග අවශ්‍යතා සහ අනුමැතීන් පිළිබඳ උදෑසන සාරාංශය.",
      greeting: "සුබ උදෑසනක්, අධ්‍යක්ෂතුමනි.",
      prompt: "අද ඔබේ අවධානය යොමු විය යුතු කරුණු මෙන්න.",
      replay: "නැවත බලන්න",
      cta: "Demo අත්විඳින්න",
    },
    industries: {
      eyebrow: "ව්‍යාපාර ක්ෂේත්‍ර 12",
      title: "විවිධ ක්ෂේත්‍ර. එකම විශිෂ්ටත්වය.",
      subtitle: "ඔබේ ව්‍යාපාර ක්ෂේත්‍රය තෝරා විසඳුම් පරීක්ෂා කරන්න.",
      openBlueprint: "විසඳුම බලන්න",
    },
    roi: {
      eyebrow: "ROI ඇස්තමේන්තුකරු",
      title: "ඔබේ ඉතිරිය ගණනය කරන්න.",
      subtitle: "ඔබේ ව්‍යාපාර දත්ත ඇතුළත් කර ඇස්තමේන්තුගත ප්‍රතිලාභ බලන්න.",
      disclaimer: "මෙය ඇස්තමේන්තුවක් පමණි — සහතික කළ ප්‍රතිඵලයක් නොවේ.",
      monthlySavings: "මාසික ඇස්තමේන්තු ඉතිරිය",
      annualSavings: "වාර්ෂික ඇස්තමේන්තු ඉතිරිය",
      timeRecovered: "ඉතිරි වන කාලය",
      payback: "ආපසු ගෙවීමේ කාලය",
    },
    assessment: {
      eyebrow: "නොමිලේ ව්‍යාපාර ඇගයීම",
      title: "ඔබේ ව්‍යාපාරයේ කාලය සහ ලාභය අපතේ යන්නේ කොතැනද?",
      subtitle: "නොමිලේ තාක්ෂණික උපදේශනයක් ලබාගන්න.",
      submit: "ඔබේ හැකියාව හඳුනාගන්න",
      whatsapp: "WhatsApp හරහා සම්බන්ධ වන්න",
    },
    finalCta: {
      eyebrow: "GOGO Digital Labs",
      title: "ඔබේ ව්‍යාපාරයේ අනාගතය මෙතැනින් ඇරඹේ.",
      subtitle: "වඩා හොඳ පද්ධති. බුද්ධිමත් මෙහෙයුම්. ඉහළ අවස්ථා.",
      primary: "අනාගතය ගොඩනගමු",
      secondary: "නොමිලේ Demo එකක්",
    },
    footer: {
      tagline: "Engineering Intelligent Businesses.",
    },
  },
};

export const EVENT_CATEGORIES = [
  {
    id: "festival",
    label: "Festivals",
    description:
      "Seasonal celebrations that bring our teams together in culture, gratitude, and joy.",
  },
  {
    id: "business",
    label: "Business Meets",
    description:
      "Trade meets, buyer-seller events, and global partnership engagements.",
  },
  {
    id: "get-together",
    label: "Get-togethers",
    description:
      "Informal team moments that strengthen bonds beyond the workday.",
  },
  {
    id: "trip",
    label: "Trips",
    description:
      "Outings and excursions where the SV family explores, unwinds, and reconnects.",
  },
  {
    id: "dining",
    label: "Lunch & Dinner",
    description:
      "Shared meals that turn colleagues into a community.",
  },
  {
    id: "sports",
    label: "Sports",
    description:
      "Friendly matches and active days that keep energy and teamwork high.",
  },
] as const;

export type EventCategoryId = (typeof EVENT_CATEGORIES)[number]["id"];

export type EventImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type EventVideo = {
  src: string;
  poster?: string;
  title: string;
};

export type SiteEvent = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  description: string[];
  category: EventCategoryId;
  categoryLabel: string;
  date: string;
  dateIso: string;
  location: string;
  coverImage: string;
  coverImageAlt: string;
  images: EventImage[];
  video?: EventVideo;
  highlights: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
};

const ganeshBase = "/images/event_2026/ganesh_chaturthi";
const diwaliBase = "/images/event_2026/diwali";
const bsmKenyaBase = "/images/event_2026/bsm_kenya";

export const siteEvents: SiteEvent[] = [
  {
    id: "bsm-2026-kenya",
    slug: "bsm-2026-kenya",
    title: "BSM 2026 Visit in Kenya",
    excerpt:
      "Wrapping up a wonderful BSM 2026 visit in Nairobi — representing SFL Care at the Pharmexcil India-Kenya Pharma Business Meet with industry leaders and partners.",
    description: [
      "Wrapping up a wonderful BSM 2026 visit in Kenya.",
      "Thankful to Pharmexcil (Pharmaceuticals Export Promotion Council of India) for organizing such a well-coordinated event.",
      "It was an honor witnessing the engagement of Health Cabinet Secretary Aden Bare Duale, Indian High Commissioner Dr. Adarsh Swaika, Pharmexcil Director General Raja Bhanu, and Kenya's Pharmacy and Poisons Board CEO Ahmed Mohamed, alongside regional industry leaders.",
      "Representing SFL Care, our focus remained on direct nutraceutical manufacturing and supplying bioequivalence-studied and WHO-GMP certified pharmaceuticals tailored to regional needs.",
      "Spending time on the ground reinforced how much trust, regulatory alignment, and dependable supply chains drive lasting cross-border partnerships.",
      "Grateful to everyone we met in Nairobi, and looking forward to building on these conversations. If we missed connecting, feel free to reach out.",
    ],
    category: "business",
    categoryLabel: "Business Meet",
    date: "30 Nov, 2026",
    dateIso: "2026-11-30",
    location: "Mövenpick Hotel & Residences, Nairobi, Kenya",
    coverImage: `${bsmKenyaBase}/cover.webp`,
    coverImageAlt:
      "Audience and speaker at the Kenya Pharma Business Meet hall",
    images: [
      {
        src: `${bsmKenyaBase}/1.webp`,
        alt: "India-Kenya Pharma Business Meet stage with Pharmexcil branding in Nairobi",
        width: 1024,
        height: 682,
      },
      {
        src: `${bsmKenyaBase}/2.webp`,
        alt: "Panel with Pharmexcil Director General Raja Bhanu, Indian High Commissioner Dr. Adarsh Swaika, and Kenyan leaders",
        width: 1024,
        height: 682,
      },
      {
        src: `${bsmKenyaBase}/3.webp`,
        alt: "Delegates on stage at the India-Kenya Pharma Business Meet",
        width: 1024,
        height: 683,
      },
      {
        src: `${bsmKenyaBase}/4.webp`,
        alt: "Health Cabinet Secretary Aden Bare Duale speaking at the Pharma Business Meet",
        width: 1024,
        height: 684,
      },
      {
        src: `${bsmKenyaBase}/5.webp`,
        alt: "Audience and speaker at the Kenya Pharma Business Meet hall",
        width: 1024,
        height: 683,
      },
      {
        src: `${bsmKenyaBase}/6.webp`,
        alt: "Official panel during the India-Kenya Pharma Business Meet with Department of Commerce address",
        width: 1024,
        height: 682,
      },
      {
        src: `${bsmKenyaBase}/7.webp`,
        alt: "Networking conversations during BSM 2026 in Nairobi",
        width: 1024,
        height: 682,
      },
      {
        src: `${bsmKenyaBase}/8.webp`,
        alt: "Product display discussions with industry leaders at BSM 2026 Kenya",
        width: 1024,
        height: 682,
      },
      {
        src: `${bsmKenyaBase}/9.webp`,
        alt: "WHO-GMP pharmaceuticals and nutraceuticals presented at the Kenya business meet",
        width: 1024,
        height: 682,
      },
      {
        src: `${bsmKenyaBase}/10.webp`,
        alt: "S V Healthcare booth with pharmaceutical and nutraceutical products at BSM 2026",
        width: 1024,
        height: 682,
      },
    ],
    highlights: [
      "Pharmexcil-organized India-Kenya Pharma Business Meet in Nairobi",
      "Engagement with Health Cabinet Secretary Aden Bare Duale and Indian High Commissioner Dr. Adarsh Swaika",
      "Focus on nutraceutical manufacturing and WHO-GMP certified pharmaceuticals",
      "Building lasting cross-border partnerships through trust and regulatory alignment",
    ],
    seoTitle: "BSM 2026 Visit in Kenya - S V Healthcare Events",
    seoDescription:
      "Highlights from S V Healthcare and SFL Care at the Pharmexcil BSM 2026 India-Kenya Pharma Business Meet in Nairobi.",
    keywords: [
      "BSM 2026 Kenya",
      "Pharmexcil",
      "India Kenya pharma",
      "S V Healthcare events",
      "pharma export Nairobi",
    ],
  },
  {
    id: "diwali-celebration-2026",
    slug: "diwali-celebration-2026",
    title: "Diwali Celebration 2026",
    excerpt:
      "Celebrating togetherness and spreading happiness — our Diwali celebration brought the S V Healthcare team together in joy, positivity, and gratitude.",
    description: [
      "Celebrating Togetherness, Spreading Happiness!",
      "Our Diwali celebration brought the S V Healthcare team together to embrace the festive spirit with joy, positivity, and gratitude.",
      "A beautiful celebration of teamwork, unity, and new beginnings.",
    ],
    category: "festival",
    categoryLabel: "Festival",
    date: "20 Nov, 2026",
    dateIso: "2026-11-20",
    location: "S V Healthcare, Ahmedabad",
    coverImage: `${diwaliBase}/cover.webp`,
    coverImageAlt:
      "S V Healthcare team celebrating Diwali together in traditional attire",
    images: [
      {
        src: `${diwaliBase}/1.webp`,
        alt: "S V Healthcare team posing together during Diwali celebration",
        width: 1200,
        height: 1600,
      },
      {
        src: `${diwaliBase}/2.webp`,
        alt: "Team togetherness and festive smiles at Diwali 2026",
        width: 1200,
        height: 1600,
      },
      {
        src: `${diwaliBase}/3.webp`,
        alt: "Colleagues in traditional attire celebrating Diwali at S V Healthcare",
        width: 1200,
        height: 1600,
      },
      {
        src: `${diwaliBase}/4.webp`,
        alt: "Memorable Diwali group photo from S V Healthcare",
        width: 1200,
        height: 1600,
      },
    ],
    video: {
      src: "/videos/event_2026/diwali.mp4",
      poster: `${diwaliBase}/cover.webp`,
      title: "Diwali celebration highlights at S V Healthcare",
    },
    highlights: [
      "Festive togetherness across the S V Healthcare family",
      "Traditional attire and Diwali spirit at the workplace",
      "Moments of joy, positivity, and gratitude shared as one team",
      "A celebration of teamwork, unity, and new beginnings",
    ],
    seoTitle: "Diwali Celebration 2026 - S V Healthcare Events",
    seoDescription:
      "See highlights from Diwali 2026 at S V Healthcare: team celebration, togetherness, and festive workplace culture in Ahmedabad.",
    keywords: [
      "Diwali S V Healthcare",
      "SV Healthcare events",
      "company Diwali celebration",
      "Ahmedabad pharma team culture",
    ],
  },
  {
    id: "ganesh-chaturthi-2026",
    slug: "ganesh-chaturthi-2026",
    title: "Ganesh Chaturthi 2026",
    excerpt:
      "Our team came together to welcome Lord Ganesha with devotion, decoration, prasadam, and the warmth of a shared celebration.",
    description: [
      "🙏 Ganpati Bappa Morya! 🙏",
      "Festivals are best celebrated together, and this Ganesh Chaturthi, S V Healthcare family did just that! Dressed in traditional attire, our team gathered to welcome Bappa, offer prayers, and share moments of joy beyond our everyday work.",
      "Celebrations like these remind us that behind every successful organization is a team that stands together with unity, positivity, and faith. May Lord Ganesha bless each one of us with good health, wisdom, and success in all our endeavors.",
      "Grateful for this wonderful team!",
    ],
    category: "festival",
    categoryLabel: "Festival",
    date: "14 Sept, 2026",
    dateIso: "2026-09-14",
    location: "S V Healthcare, Ahmedabad",
    coverImage: `${ganeshBase}/6.webp`,
    coverImageAlt:
      "S V Healthcare team celebrating Ganesh Chaturthi 2026",
    images: [
      {
        src: `${ganeshBase}/1.webp`,
        alt: "Ganesh Chaturthi celebration at S V Healthcare, festive moment",
        width: 1200,
        height: 1600,
      },
      {
        src: `${ganeshBase}/2.webp`,
        alt: "Team gathering during Ganesh Chaturthi at S V Healthcare",
        width: 2268,
        height: 4032,
      },
      {
        src: `${ganeshBase}/4.webp`,
        alt: "Colleagues celebrating Ganesh Chaturthi together",
        width: 2268,
        height: 4032,
      },
      {
        src: `${ganeshBase}/5.webp`,
        alt: "Ganesh Chaturthi decorations and celebration details",
        width: 720,
        height: 1280,
      },
      {
        src: `${ganeshBase}/6.webp`,
        alt: "Wide view of the Ganesh Chaturthi celebration at S V Healthcare",
        width: 1600,
        height: 900,
      },
      {
        src: `${ganeshBase}/7.webp`,
        alt: "Team joy and togetherness during Ganesh Chaturthi",
        width: 720,
        height: 1280,
      },
      {
        src: `${ganeshBase}/8.webp`,
        alt: "Memorable moments from Ganesh Chaturthi 2026",
        width: 720,
        height: 1280,
      },
    ],
    highlights: [
      "Traditional aarti and blessings for a prosperous year ahead",
      "Decorated mandap prepared with care by our team",
      "Prasadam and festive snacks shared across departments",
      "A day of laughter, photos, and workplace togetherness",
    ],
    seoTitle: "Ganesh Chaturthi 2026 - S V Healthcare Events",
    seoDescription:
      "See highlights from Ganesh Chaturthi 2026 at S V Healthcare: team celebration, devotion, and workplace culture in Ahmedabad.",
    keywords: [
      "Ganesh Chaturthi S V Healthcare",
      "SV Healthcare events",
      "company festival celebration",
      "Ahmedabad pharma team culture",
    ],
  },
];

export const featuredEvent = siteEvents[0];

export function getAllEventSlugs() {
  return siteEvents.map((event) => event.slug);
}

export function getEventBySlug(slug: string) {
  return siteEvents.find((event) => event.slug === slug);
}

export function getEventsByCategory(category: EventCategoryId | "all") {
  if (category === "all") return siteEvents;
  return siteEvents.filter((event) => event.category === category);
}

export function getRelatedEvents(slug: string, limit = 3) {
  const current = getEventBySlug(slug);
  if (!current) return siteEvents.slice(0, limit);

  const sameCategory = siteEvents.filter(
    (event) => event.slug !== slug && event.category === current.category,
  );
  const others = siteEvents.filter(
    (event) => event.slug !== slug && event.category !== current.category,
  );

  return [...sameCategory, ...others].slice(0, limit);
}

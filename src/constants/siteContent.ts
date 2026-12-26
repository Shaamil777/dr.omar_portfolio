// Editable site-wide content blocks. Each block is stored under a key in the CMS
// (`site_content` table / src/data/site-content.json) and falls back to the
// defaults below when nothing has been saved yet.

export type Venture = {
  id: string;
  name: string;
  description: string;
  image: string;
  logo?: string;
  /** Background colour the section fades to while this card is active */
  color: string;
  /** Optional CSS object-position for the card photo, e.g. "center 30%" */
  imagePosition?: string;
};

export type HomeTestimonial = {
  id: number | string;
  quote: string;
  name: string;
  position: string;
  image: string;
};

export type SiteContentKey = "ventures" | "homeTestimonials";

export const DEFAULT_VENTURES: Venture[] = [
  {
    id: "bcc",
    name: "BCC - SINCE 2020",
    description:
      "An annual mentorship and business networking ecosystem designed to help entrepreneurs structure scalable growth.",
    image: "/images/generated/scene-1.jpg",
    logo: "/logos/BCC/bcc_new.png",
    color: "#8E1624",
  },
  {
    id: "deep_immersion",
    name: "DEEP IMMERSION",
    description:
      "The flagship life transformation program integrating innovative coaching, holistic healing, and NLP techniques.",
    image: "/images/home/deep-immersion.webp",
    logo: "/logos/DI/di_light.png",
    color: "#52111B",
  },
  {
    id: "hea",
    name: "HEA - SINCE 2010",
    description:
      "The most sought-after coaching, counselling, and training & development provider in the Middle East and India.",
    image: "/images/generated/scene-3.jpg",
    logo: "/logos/HEA/hea_light.png",
    color: "#083663",
  },
  {
    id: "business_immersion",
    name: "BUSINESS IMMERSION",
    description:
      "A residential program exclusively designed for business owners and leaders, focusing on productivity and leadership.",
    image: "/images/home/business-immersion.webp",
    logo: "/logos/BI/bi_light.png",
    color: "#1B2E3C",
    imagePosition: "center 30%",
  },
  {
    id: "oathmen",
    name: "OATHMEN",
    description:
      "A premier initiative crafting future leaders with resilience, ethics, and strategic discipline.",
    image: "/images/generated/scene-4.jpg",
    logo: "/logos/OATHMEN/oathmen_light.png",
    color: "#08362D",
  },
  {
    id: "youth_immersion",
    name: "YOUTH IMMERSION",
    description:
      "A transformative immersion program for young adults focused on purpose-discovery, personal growth, and clarity.",
    image: "/images/generated/scene-5.jpg",
    logo: "/logos/YI/yi_light.png",
    color: "#121214",
  },
  {
    id: "teens_immersion",
    name: "TEENS IMMERSION",
    description:
      "A transformative experience for teenagers aged 14 to 19, exploring potential and developing resilience.",
    image: "/images/home/teens-immersion.webp",
    imagePosition: "center 64%",
    logo: "/logos/TI/ti_light.png",
    color: "#7E1633",
  },
];

export const DEFAULT_HOME_TESTIMONIALS: HomeTestimonial[] = [
  {
    id: 1,
    quote:
      "Dr. Abdussalam Omar's coaching changed the way I lead my business and my life. His insights helped me scale with clarity and confidence.",
    name: "FAISAL K.",
    position: "Founder, Techvista Solutions",
    image: "/images/generated/portrait-1.jpg",
  },
  {
    id: 2,
    quote:
      "A truly transformative experience. I learned to lead with purpose, build a strong team, and create real impact.",
    name: "SANA M.",
    position: "CEO, Elevate Consultancy",
    image: "/images/generated/portrait-2.jpg",
  },
  {
    id: 3,
    quote:
      "The leadership program helped our organization align our values with our vision. The results have been extraordinary.",
    name: "RAMESH P.",
    position: "COO, GreenField Group",
    image: "/images/generated/portrait-3.jpg",
  },
  {
    id: 4,
    quote:
      "Dr. Abdussalam Omar has a rare ability to unlock potential in people. His guidance was the turning point in my entrepreneurial journey.",
    name: "NIDHA A.",
    position: "Founder, StyleRoute",
    image: "/images/generated/portrait-4.jpg",
  },
  {
    id: 5,
    quote:
      "An exceptional mentor and strategist. The frameworks I learned are now the foundation of our company's culture.",
    name: "DAVID L.",
    position: "Director, Apex Innovations",
    image: "/images/generated/portrait-5.jpg",
  },
  {
    id: 6,
    quote:
      "His strategic transformation methods were exactly what we needed to break through our growth plateau. Highly recommended.",
    name: "ELENA R.",
    position: "VP of Growth, Synergy Tech",
    image: "/images/generated/portrait-6.jpg",
  },
];

export const SITE_CONTENT_DEFAULTS: Record<SiteContentKey, unknown> = {
  ventures: DEFAULT_VENTURES,
  homeTestimonials: DEFAULT_HOME_TESTIMONIALS,
};

export function isSiteContentKey(key: string): key is SiteContentKey {
  return key in SITE_CONTENT_DEFAULTS;
}

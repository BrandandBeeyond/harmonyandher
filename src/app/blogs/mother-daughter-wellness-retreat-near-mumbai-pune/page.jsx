import fs from "node:fs";
import path from "node:path";
import BlogArticle, { blogMetadata } from "../../components/BlogArticle";
import ScrollReveal from "../../components/ScrollReveal";

// Uses your own photo if it exists in /public/images, otherwise a current site image.
const pick = (img, fallback) =>
  fs.existsSync(path.join(process.cwd(), "public", img)) ? img : fallback;

const slug = "mother-daughter-wellness-retreat-near-mumbai-pune";
const image = pick("/images/women-yoga-retreat.webp", "/images/slider/optimized/happy6.jpg");
const imageAlt = "Mother and daughter practising yoga together at a wellness retreat in Igatpuri";
const description =
  "A mother-daughter wellness retreat near Mumbai and Pune: yoga, meditation, breathwork and a women's circle at Touchwood Bliss, Igatpuri. Spend a weekend that brings two generations closer.";

export const metadata = blogMetadata({
  slug,
  title: "Mother-Daughter Wellness Retreat Near Mumbai & Pune | Touchwood Bliss, Igatpuri",
  description,
  image,
  imageAlt,
  keywords: [
    "mother daughter retreat", "mother daughter getaway near Mumbai", "mother daughter wellness retreat",
    "women's retreat in Igatpuri", "family wellness getaway Maharashtra", "yoga and meditation retreat near Mumbai",
    "yoga retreat in Igatpuri", "meditation retreat near Pune", "women-only group getaway",
    "Touchwood Bliss", "best resort in Igatpuri", "best resort near Mumbai", "best resort for weekend getaway near Mumbai",
    "ice bath Igatpuri", "Rupali Surana", "Women's Harmony Coach", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "When did you last spend two uninterrupted days with your mother, or your daughter, without a screen, a schedule or an argument about something small? Many of us love each other deeply and still talk mostly about logistics. A <strong>mother-daughter wellness retreat</strong> gives that bond room to breathe. At <strong>Touchwood Bliss, Igatpuri</strong>, Rupali Surana guides a gentle weekend of yoga, meditation and honest conversation for two generations of women.",
    ],
  },
  {
    id: "why-it-matters", short: "Why it matters",
    h: "Why a mother-daughter retreat matters",
    p: [
      "Mothers and daughters share the closest, and sometimes the most complicated, relationship in a woman's life. Daily routines leave little space to simply be together. A retreat changes the setting, and the setting changes the conversation.",
    ],
    ul: [
      "<strong>Unrushed time:</strong> long mornings, shared meals and quiet walks instead of a packed itinerary.",
      "<strong>New common ground:</strong> learning something together, such as yoga or meditation, puts you on equal footing.",
      "<strong>Safe conversation:</strong> a guided circle makes it easier to say what is hard to say at home.",
      "<strong>Memories you both keep:</strong> an experience you will talk about for years.",
    ],
    img: pick("/images/women-meditation.webp", "/images/slider/optimized/happy4.jpg"),
    alt: "Woman meditating peacefully during a morning session at a retreat in Igatpuri",
    caption: "Stillness is easier to find together.",
  },
  {
    id: "what-you-do", short: "What you do together",
    h: "What a weekend together can include",
    ul: [
      "<strong>Morning yoga:</strong> gentle, beginner-friendly movement for every age and fitness level.",
      "<strong>Guided meditation:</strong> simple practices to settle the mind, side by side.",
      "<strong>Breathwork:</strong> slow, calming techniques you can both use at home.",
      "<strong>Women's circle:</strong> a warm, non-judgemental space to share and listen across generations.",
      "<strong>Optional guided ice bath (adults only):</strong> short, supported and never compulsory. It is open only to adult women, and anyone with a health concern should <strong>check with her doctor</strong> first.",
      "<strong>Nature and rest:</strong> time to walk, journal and simply enjoy the Sahyadri hills.",
    ],
    img: pick("/images/women-ice-bath.webp", "/images/rupalimam.jpg"),
    pos: "center 20%",
    alt: "Woman taking a guided ice bath with support at Touchwood Bliss, Igatpuri",
    caption: "Every activity is optional. You choose your pace.",
  },
  {
    id: "who-it-is-for", short: "Who it is for",
    h: "Who is this retreat for?",
    ul: [
      "<strong>Mothers and adult daughters</strong> who want deeper time together.",
      "<strong>Grandmothers, mothers and daughters</strong> sharing three generations in one weekend.",
      "<strong>Daughters-in-law and mothers-in-law</strong> building a warmer connection.",
      "<strong>Sisters and aunts</strong> who feel like family and want to be part of it.",
    ],
    img: pick("/images/women-group-retreat.webp", "/images/slider/optimized/happy8.jpg"),
    alt: "Group of women of different ages smiling together at a retreat in Igatpuri",
    caption: "Different ages, one circle.",
  },
  {
    id: "why-igatpuri", short: "Why Igatpuri",
    h: "Why Touchwood Bliss, Igatpuri",
    p: [
      "Looking for a <strong>women's retreat in Igatpuri</strong> or the <strong>best resort for a weekend getaway near Mumbai</strong>? <strong>Touchwood Bliss</strong> offers a quiet, green setting in the Sahyadri hills, a comfortable drive from <strong>Mumbai, Pune and Nashik</strong>. It is a calm base for a <strong>family wellness getaway in Maharashtra</strong> where mothers and daughters can stay close and slow down.",
      "To plan your weekend, <a href=\"/contact\">get in touch</a> and share the number of guests, preferred dates and what you hope to feel. You may also like <a href=\"/blogs/sisterhood-experiences-womens-group-retreats\">Sisterhood Experiences: Why Women Are Choosing Group Retreats</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy.</em>",
    ],
  },
];

const faqs = [
  { q: "What is a mother-daughter wellness retreat?", a: "It is a short getaway where a mother and daughter spend unhurried time together through yoga, meditation, breathwork and a guided women's circle in a calm natural setting." },
  { q: "Is there a good mother-daughter getaway near Mumbai?", a: "Igatpuri is a popular hill getaway within easy reach of Mumbai, Pune and Nashik. Rupali Surana hosts women-centred experiences at Touchwood Bliss, Igatpuri." },
  { q: "Do we need yoga or meditation experience?", a: "No. Sessions are gentle and beginner-friendly, and you can go at your own pace." },
  { q: "Is the ice bath compulsory, and can teenagers join it?", a: "The ice bath is completely optional and is offered to adult women only, with health screening first. Everyone can enjoy the yoga, meditation, breathwork and circle without it." },
  { q: "Can grandmothers or other relatives join?", a: "Yes. Many groups include three generations. Share your group size and dates through the contact page and the experience can be shaped for you." },
];

export default function Page() {
  return (
    <ScrollReveal>
      <BlogArticle
        slug={slug}
        headline="A Weekend Two Generations Remember: The Mother-Daughter Wellness Retreat"
        description={description}
        kicker="Mothers and Daughters"
        readTime="6 min read"
        image={image}
        imageAlt={imageAlt}
        sections={sections}
        faqs={faqs}
      />
    </ScrollReveal>
  );
}

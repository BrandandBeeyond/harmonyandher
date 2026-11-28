import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "burnout-reset-for-working-women-near-mumbai-pune-nashik";
const image = "/images/slider/optimized/happy3.jpg";
const imageAlt = "Working woman relaxing in nature at a wellness retreat in Igatpuri";
const description =
  "Feeling burnt out at work? Learn the signs of burnout in working women and how a weekend reset of breathwork, nature and guided ice bath therapy at Touchwood Bliss, Igatpuri can help you recharge.";

export const metadata = blogMetadata({
  slug,
  title: "Burnout Reset for Working Women: A Weekend Near Mumbai, Pune & Nashik",
  description,
  image,
  imageAlt,
    keywords: [
    "burnout recovery for women", "working women burnout", "wellness retreat near Mumbai",
    "wellness retreat near Pune", "wellness retreat near Nashik", "weekend getaway Igatpuri",
    "women's wellness retreat Igatpuri", "breathwork and ice bath", "ice bath therapy",
    "ice bath Igatpuri", "ice bath near Nashik", "ice bath near Mumbai",
    "cold water therapy India", "ice bath facilitator", "Touchwood Bliss",
    "Rupali Surana", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "You answer emails at midnight. You are the first to volunteer and the last to log off. You are \"fine\", until a small thing makes you want to cry in the car. If this sounds familiar, you are not weak. You may simply be running on empty. This is the story of why more working women are choosing a short, intentional reset at <strong>Touchwood Bliss, Igatpuri</strong>.",
    ],
  },
  {
    id: "signs-of-burnout", short: "Signs of burnout",
    h: "Signs you may be heading for burnout",
    p: [
      "Burnout rarely arrives overnight. It builds quietly, and women often explain it away as being busy. Common signs include:",
    ],
    ul: [
      "Feeling tired even after a full night's sleep.",
      "Irritability or feeling emotionally flat about things you used to enjoy.",
      "Difficulty switching off, even on weekends.",
      "Trouble focusing and a constant sense of being behind.",
      "Putting everyone else's needs ahead of your own, again and again.",
    ],
    after: [
      "If these feelings are persistent or heavy, please speak to a doctor or mental health professional. A retreat can support you, but it is not a replacement for care.",
    ],
    img: "/images/women1.png",
    alt: "Woman pausing to take a breath away from a busy workday",
    caption: "A pause is not a luxury. It is maintenance.",
  },
  {
    id: "why-a-reset-works", short: "Why a reset works",
    h: "Why stepping away works better than \"pushing through\"",
    p: [
      "Your nervous system needs contrast: periods of effort followed by genuine rest. When the effort never stops, rest stops working too. Changing your environment makes it easier to break the loop, because there are no emails in the corridor and no household list on the wall.",
      "In the Sahyadri hills, with mist, greenery and quiet, your body gets a clear signal that it is allowed to slow down.",
    ],
  },
  {
    id: "what-a-day-looks-like", short: "What a day looks like",
    h: "What a reset day at Touchwood Bliss can look like",
    ul: [
      "<strong>Arrive and unwind:</strong> settle in, switch off notifications and breathe in the fresh air.",
      "<strong>Breathwork:</strong> gentle, guided practices to calm the mind and prepare the body.",
      "<strong>Guided ice bath (optional):</strong> short, supported and paced to you, with Rupali Surana beside you.",
      "<strong>Women's circle:</strong> honest conversation with women who understand the pressure you carry.",
      "<strong>Rest and nature:</strong> time to walk, journal or simply do nothing at all.",
    ],
    img: "/images/slider/optimized/happy7.jpg",
    alt: "Group of women sharing a circle after an ice bath at Igatpuri",
    caption: "The circle is often what women remember most.",
  },
  {
    id: "getting-there", short: "Getting there",
    h: "Easy to reach from Mumbai, Pune and Nashik",
    p: [
      "Igatpuri is one of the most accessible hill getaways in Maharashtra. It is a short drive from <strong>Nashik</strong> and a manageable weekend trip from <strong>Mumbai</strong> and <strong>Pune</strong>. You can leave on Saturday morning and be back before Monday, with no long-haul planning needed.",
    ],
  },
  {
    id: "bring-it-home", short: "Bring it home",
    h: "Three habits to bring home",
    ul: [
      "<strong>One slow-exhale pause</strong> before opening your laptop each morning.",
      "<strong>One honest \"no\"</strong> a week, without over-explaining.",
      "<strong>One protected hour</strong> that belongs only to you.",
    ],
    after: [
      "If you are ready for a reset, <a href=\"/contact\">get in touch</a> to join Rupali Surana at Touchwood Bliss, Igatpuri.",
      "<em>Disclaimer: This article is for information only and is not medical or mental health advice.</em>",
    ],
  },
];

const faqs = [
  { q: "Is a wellness retreat good for burnout?", a: "A retreat can give you rest, perspective and tools like breathwork. For persistent or severe burnout, please also seek support from a doctor or mental health professional." },
  { q: "Do I have to do the ice bath?", a: "No. The ice bath is optional, and you can join the breathwork, circle and nature time without it." },
  { q: "Is Igatpuri easy to reach from Mumbai, Pune and Nashik?", a: "Yes. Igatpuri is a short drive from Nashik and a comfortable weekend trip from Mumbai and Pune." },
  { q: "Can I come alone?", a: "Yes. Many women come solo and leave with new friendships. The women's circle is warm and supportive." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Burnout Reset for Working Women: A Weekend Away Near Mumbai, Pune and Nashik"
      description={description}
      kicker="Burnout and Recovery"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}
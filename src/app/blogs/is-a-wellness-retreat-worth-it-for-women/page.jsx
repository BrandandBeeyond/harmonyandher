import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "is-a-wellness-retreat-worth-it-for-women";
const image = "/images/worth-it/lawn-session.webp";
const imageAlt = "Guided session for women on the lawn at Touchwood Bliss, Igatpuri";
const description =
  "Is a wellness retreat really worth it? Seven honest questions to ask before booking a women's retreat, what you actually get, who it suits and how Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik approaches it.";

export const metadata = blogMetadata({
  slug,
  title: "Is a Wellness Retreat Worth It? 7 Honest Questions Women Should Ask Before Booking",
  description,
  image,
  imageAlt,
  keywords: [
    "is a wellness retreat worth it", "how to choose a wellness retreat", "women's wellness retreat near Mumbai", "retreat for women in Igatpuri",
    "wellness retreat near Pune", "wellness retreat near Nashik", "first time retreat questions", "ice bath Igatpuri",
    "Touchwood Bliss", "best resort in Igatpuri", "The Harmony Retreat", "Rupali Surana",
    "Women's Harmony Coach", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "A retreat takes time and money, and it is fair to ask whether it is truly worth it. The honest answer: <strong>it depends on what you need and on how well the retreat is run</strong>. Here are seven questions to ask before you book any women's retreat, with notes on how <strong>Touchwood Bliss, Igatpuri</strong> approaches each one.",
    ],
  },
  {
    id: "q1", short: "1. What do I need?",
    h: "1. What do I actually need right now?",
    p: [
      "Rest, clarity, connection or a fresh start? Be clear before you choose. A retreat built around breathwork, mindfulness and emotional wellbeing suits a different need than a spa weekend. If you are unsure, start with a shorter day or weekend programme.",
    ],
  },
  {
    id: "q2", short: "2. Who guides it?",
    h: "2. Who is guiding the experience?",
    p: [
      "Look for a named facilitator with a clear approach. The experiences at The Harmony Retreat are led by <strong>Rupali Surana, Women's Harmony Coach</strong>, with a team focused on women-first care.",
    ],
    img: "/images/worth-it/briefing-hills.webp",
    alt: "Guide briefing a woman beside an ice bath tub with the pool and hills behind at Touchwood Bliss",
    caption: "A good guide explains everything before you begin.",
  },
  {
    id: "q3", short: "3. Is it safe?",
    h: "3. How is safety handled?",
    p: [
      "Ask about health screening, briefings and whether activities are optional. At Touchwood Bliss, activities like the guided ice bath are <strong>optional and offered to adult women after health screening</strong>, with a guide beside you.",
    ],
    img: "/images/worth-it/guide-beside.webp",
    alt: "Guide supporting a woman in an ice bath by the pool at Touchwood Bliss",
    caption: "Support beside you, and you can step out any time.",
  },
  {
    id: "q4", short: "4. What is included?",
    h: "4. What exactly is included?",
    ul: [
      "Stay, meals and the programme, so you know what is covered.",
      "Sessions such as breathwork, mindfulness, movement and women's circles.",
      "Free time, because rest is part of the value.",
    ],
    after: [
      "Always confirm the latest inclusions, dates and pricing directly with the team, since offerings change.",
    ],
  },
  {
    id: "q5", short: "5. Will I fit in?",
    h: "5. Will I feel comfortable?",
    p: [
      "Many women come alone and worry about fitting in. A warm group, no pressure to share and activities you can skip make a big difference. Sharing is always optional.",
    ],
  },
  {
    id: "q6", short: "6. Is the setting right?",
    h: "6. Does the setting help me switch off?",
    p: [
      "Green views, open lawns and a calm pace make it easier to disconnect. Touchwood Bliss, Igatpuri sits in the hills, within easy reach of <strong>Mumbai, Pune and Nashik</strong>, so travel stays simple.",
    ],
    img: "/images/worth-it/lawn-session.webp",
    alt: "Women in a guided session on the lawn with yellow pergola at Touchwood Bliss",
    caption: "Open lawns and unhurried sessions.",
  },
  {
    id: "q7", short: "7. What stays with me?",
    h: "7. What will stay with me afterwards?",
    p: [
      "The best retreats leave you with simple tools: a breathing practice, a habit of pausing, a few new friends. Ask what you can take home, because that is where long-term value sits.",
    ],
  },
  {
    id: "verdict", short: "The honest answer",
    h: "So, is it worth it?",
    p: [
      "If you are exhausted, stuck or simply long overdue for time with yourself, a well-run retreat can be one of the most useful short breaks you take. If you only want a luxury holiday, a resort stay may fit better. Either is fine. The key is choosing on purpose.",
      "Ready to explore? <a href=\"/contact\">Get in touch</a> or see <a href=\"https://theharmonyretreat.in\" rel=\"noopener\">The Harmony Retreat</a> for upcoming dates. You may also like <a href=\"/blogs/first-womens-retreat-what-to-pack-and-expect\">Your First Women's Retreat: What to Pack and What to Expect</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy or intense breathing practices.</em>",
    ],
  },
];

const faqs = [
  { q: "Is a wellness retreat worth the money?", a: "It can be, if it matches what you need, is led by an experienced guide and gives you tools to keep using. Compare what is included and ask questions before booking." },
  { q: "How do I choose a wellness retreat for women?", a: "Check the facilitator, safety approach, inclusions, group size and setting, and make sure activities are optional." },
  { q: "Where is a women's retreat near Mumbai, Pune or Nashik?", a: "Touchwood Bliss, Igatpuri hosts women-centred experiences led by Rupali Surana, within easy reach of all three cities." },
  { q: "Can I go alone?", a: "Yes. Many women come alone and feel welcomed." },
  { q: "Is the ice bath compulsory?", a: "No. It is optional and offered to adult women after health screening." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Is a Wellness Retreat Worth It? Seven Honest Questions Before You Book"
      description={description}
      kicker="Buyer's Guide"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

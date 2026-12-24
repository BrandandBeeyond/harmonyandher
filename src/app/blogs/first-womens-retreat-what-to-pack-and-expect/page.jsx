import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "first-womens-retreat-what-to-pack-and-expect";
const image = "/images/first-retreat/host-welcome.webp";
const imageAlt = "Rupali Surana, Women's Harmony Coach, welcoming women to Touchwood Bliss, Igatpuri";
const description =
  "Going to your first women's retreat? Here is what to pack, what a day looks like, how to handle nerves and what to expect at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.";

export const metadata = blogMetadata({
  slug,
  title: "Your First Women's Retreat: What to Pack and What to Expect in Igatpuri",
  description,
  image,
  imageAlt,
  keywords: [
    "first women's retreat", "what to pack for a wellness retreat", "what to expect at a wellness retreat", "women's retreat in Igatpuri",
    "wellness retreat near Mumbai", "wellness retreat near Pune", "wellness retreat near Nashik", "retreat for solo women",
    "ice bath Igatpuri", "Touchwood Bliss", "best resort in Igatpuri", "The Harmony Retreat",
    "Rupali Surana", "Women's Harmony Coach", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "Booking your first women's retreat can bring excitement and a little worry together. <em>Will I know anyone? What do I wear? Will I have to share personal things?</em> These are the most common questions we hear, and the answers are friendlier than most women expect. Here is a simple guide to your first stay at <strong>Touchwood Bliss, Igatpuri</strong>.",
    ],
  },
  {
    id: "nerves", short: "Easing the nerves",
    h: "Feeling nervous? That is completely normal",
    ul: [
      "<strong>You do not need to know anyone.</strong> Many women arrive alone and find friends by the first evening.",
      "<strong>You do not need experience.</strong> Every practice is explained and you may skip anything.",
      "<strong>You choose how much to share.</strong> Listening is as welcome as speaking.",
      "<strong>You will be looked after.</strong> The team is there to welcome you from the moment you arrive.",
    ],
    img: "/images/first-retreat/before-retreat.webp",
    alt: "Woman sitting quietly in her room before a trip, thinking",
    caption: "The pause before you go is often the hardest part.",
  },
  {
    id: "pack", short: "What to pack",
    h: "What to pack for a retreat in Igatpuri",
    ul: [
      "<strong>Comfortable clothes</strong> for yoga, breathwork and walking, plus a light shawl for cool evenings.",
      "<strong>A warm layer.</strong> Igatpuri can be cool and misty, especially in the monsoon.",
      "<strong>Swimwear or quick-dry clothes and a towel</strong> if you may try the optional ice bath.",
      "<strong>A journal and pen</strong> for thoughts you will want to keep.",
      "<strong>Walking shoes or sandals</strong> and a refillable water bottle.",
      "<strong>Personal medicines and skincare</strong>, and any health notes for the team.",
      "<strong>Your phone, kept for photos and emergencies only.</strong> A gentle digital break is part of the reset.",
    ],
  },
  {
    id: "day", short: "A typical day",
    h: "What a day can look like",
    p: [
      "Exact plans differ for each retreat, but a gentle day may include:",
    ],
    ul: [
      "<strong>Morning:</strong> a slow wake-up, light movement or yoga and a nourishing breakfast.",
      "<strong>Late morning:</strong> a guided session such as breathwork or mindfulness.",
      "<strong>Afternoon:</strong> rest, nature walks, journaling or free time.",
      "<strong>Evening:</strong> a women's circle, music or quiet reflection, and an early night.",
    ],
    img: "/images/first-retreat/mat-time.webp",
    alt: "Woman sitting calmly on a yoga mat on the lawn at Touchwood Bliss",
    caption: "Unhurried time outdoors is part of the plan.",
  },
  {
    id: "host", short: "Who will guide you",
    h: "Who will guide you",
    p: [
      "Experiences at <strong>The Harmony Retreat</strong> are led by <strong>Rupali Surana, Women's Harmony Coach</strong>, with a team that focuses on warmth, safety and women-first care. If you have a health concern, a dietary need or a worry, tell the team before you arrive so they can support you well.",
    ],
    img: "/images/first-retreat/quiet-moment.webp",
    alt: "Woman having a thoughtful quiet moment during a retreat",
    caption: "Space to simply be.",
  },
  {
    id: "igatpuri", short: "Why Igatpuri",
    h: "Why Touchwood Bliss, Igatpuri",
    p: [
      "Searching for a <strong>wellness retreat near Mumbai</strong>, the <strong>best resort in Igatpuri</strong> or a peaceful <strong>getaway near Pune and Nashik</strong>? <strong>Touchwood Bliss</strong> is surrounded by green hills and calm, and is a comfortable drive from all three cities.",
    ],
  },
  {
    id: "begin", short: "Book yours",
    h: "Ready for your first one?",
    p: [
      "<a href=\"/contact\">Get in touch</a> to plan your stay, or see <a href=\"https://theharmonyretreat.in\" rel=\"noopener\">The Harmony Retreat</a> for upcoming dates. You may also like <a href=\"/blogs/sisterhood-experiences-womens-group-retreats\">Sisterhood Experiences: Why Women Are Choosing Group Retreats</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy or intense breathing practices.</em>",
    ],
  },
];

const faqs = [
  { q: "Can I go to a women's retreat alone?", a: "Yes. Many women come alone, and the group setting makes it easy to connect." },
  { q: "What should I pack for a retreat in Igatpuri?", a: "Comfortable clothes, a warm layer, swimwear or quick-dry clothes and a towel for the optional ice bath, a journal, walking shoes, personal medicines and a water bottle." },
  { q: "Do I have to share personal stories?", a: "No. Sharing is always optional. You can simply listen." },
  { q: "Is the ice bath compulsory?", a: "No. It is optional and offered to adult women after health screening." },
  { q: "How far is Igatpuri from Mumbai, Pune and Nashik?", a: "Igatpuri is a comfortable drive from Mumbai, Pune and Nashik, so it works well for a weekend getaway." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Your First Women's Retreat: What to Pack and What to Expect"
      description={description}
      kicker="First-Timer Guide"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

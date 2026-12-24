import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "ice-bath-experience-for-women-igatpuri-step-by-step";
const image = "/images/ice-bath-steps/pool-hills.webp";
const imageAlt = "Guide supporting a woman during a guided ice bath at Touchwood Bliss, Igatpuri";
const description =
  "Curious about an ice bath? See how a guided ice bath for women works at Touchwood Bliss, Igatpuri, step by step, from breathwork and nerves to calm, with safety notes, FAQs and tips.";

export const metadata = blogMetadata({
  slug,
  title: "Ice Bath Experience for Women in Igatpuri: A Step-by-Step Guide",
  description,
  image,
  imageAlt,
  keywords: [
    "ice bath for women", "ice bath Igatpuri", "guided ice bath near Mumbai", "cold water therapy for women",
    "women's retreat in Igatpuri", "wellness retreat near Mumbai", "wellness retreat near Pune", "wellness retreat near Nashik",
    "Touchwood Bliss", "best resort in Igatpuri", "The Harmony Retreat", "Rupali Surana",
    "Women's Harmony Coach", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "Ice baths look dramatic online, but at a good retreat they are quieter and kinder than most women expect. A <strong>guided ice bath</strong> is not a test of toughness. It is a short, supported moment where you practise staying calm in something uncomfortable. Here is how it unfolds at <strong>Touchwood Bliss, Igatpuri</strong>, step by step.",
    ],
  },
  {
    id: "prepare", short: "Step 1: Prepare",
    h: "Step 1: Prepare with breath and movement",
    p: [
      "Before any cold water, the group warms up with gentle movement and guided breathing. Breath is your anchor, because slow, steady breathing is what keeps the experience manageable.",
    ],
    img: "/images/ice-bath-steps/breath-mat.webp",
    alt: "Women practising guided breathwork on mats on the lawn at Touchwood Bliss",
    caption: "Breathwork on the lawn comes first.",
  },
  {
    id: "brief", short: "Step 2: Brief",
    h: "Step 2: Listen to the briefing",
    p: [
      "Your guide explains what you will feel, how long you will stay and how to signal that you want to step out. You are encouraged to share health concerns beforehand. It is always your choice, and saying no is fine.",
    ],
    img: "/images/ice-bath-steps/before-dip.webp",
    alt: "Guide briefing a woman before her ice bath by the pool at Touchwood Bliss",
    caption: "A clear briefing makes the moment feel safe.",
  },
  {
    id: "dip", short: "Step 3: The dip",
    h: "Step 3: Enter slowly, with your guide beside you",
    p: [
      "You step in gradually while your guide stays close, reminding you to breathe out slowly. The first moments are intense, and then many women feel the breath steady and the mind quiet. The stay is short and you can step out whenever you wish.",
    ],
    img: "/images/ice-bath-steps/guide-support.webp",
    alt: "Guide with hands on a woman's shoulders during a guided ice bath",
    caption: "Steady hands, steady breath.",
  },
  {
    id: "after", short: "Step 4: Warm up",
    h: "Step 4: Warm up and reflect",
    p: [
      "Afterwards you get a towel, warm clothes and a hot drink. Many women describe feeling clear, proud and light. A short reflection or women's circle helps you carry that feeling home.",
    ],
  },
  {
    id: "safety", short: "Safety first",
    h: "Who should be careful",
    ul: [
      "Cold water is not suitable for everyone. People with heart or blood pressure conditions, pregnancy, circulation problems or other health issues should <strong>speak to a doctor first</strong>.",
      "Cold immersion is offered to <strong>adult women after health screening</strong>.",
      "You never have to do it. Every other part of the retreat is yours to enjoy.",
    ],
  },
  {
    id: "video", short: "See the resort",
    h: "See Touchwood Bliss for yourself",
    p: [
      "Here is a short glimpse of a day at Touchwood Bliss, from its official video channel.",
      "<div style=\"position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;margin:12px 0\"><iframe src=\"https://www.youtube-nocookie.com/embed/PxvZ6dG2V1c\" title=\"Touchwood Bliss Igatpuri monsoon day outing\" loading=\"lazy\" style=\"position:absolute;top:0;left:0;width:100%;height:100%;border:0\" allow=\"accelerometer; encrypted-media; gyroscope; picture-in-picture\" allowfullscreen></iframe></div>",
    ],
  },
  {
    id: "igatpuri", short: "Why Igatpuri",
    h: "Why Touchwood Bliss, Igatpuri",
    p: [
      "Looking for <strong>ice bath in Igatpuri</strong>, a <strong>wellness retreat near Mumbai</strong> or the <strong>best resort in Igatpuri</strong>? <strong>Touchwood Bliss</strong> combines hill views, a pool setting and experiences led by Rupali Surana, Women's Harmony Coach, within easy reach of <strong>Mumbai, Pune and Nashik</strong>.",
    ],
  },
  {
    id: "begin", short: "Begin",
    h: "Ready to try it?",
    p: [
      "<a href=\"/contact\">Get in touch</a> to plan your stay, or see <a href=\"https://theharmonyretreat.in\" rel=\"noopener\">The Harmony Retreat</a> for upcoming dates. You may also like <a href=\"/blogs/sisterhood-experiences-womens-group-retreats\">Sisterhood Experiences: Why Women Are Choosing Group Retreats</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy.</em>",
    ],
  },
];

const faqs = [
  { q: "Is a guided ice bath safe for women?", a: "It can be done safely for healthy adults with guidance and screening, but it is not suitable for everyone. Please speak to your doctor first and tell the team about any health conditions." },
  { q: "Where can I try an ice bath near Mumbai?", a: "Guided ice baths are offered as an optional experience at Touchwood Bliss, Igatpuri, a comfortable drive from Mumbai, Pune and Nashik." },
  { q: "How long do you stay in the ice bath?", a: "Only briefly, and you decide when to step out. Your guide helps you pace your breath." },
  { q: "Is it compulsory at the retreat?", a: "No. It is optional, and you can enjoy every other activity without it." },
  { q: "What should I bring?", a: "Swimwear or quick-dry clothes, a towel and warm clothes to change into afterwards." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Your First Guided Ice Bath: A Step-by-Step Guide for Women"
      description={description}
      kicker="Ice Bath Guide"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "ice-bath-for-busy-moms-burnout-recovery";
const image = "/images/slider/optimized/happy6.jpg";
const imageAlt = "Mother smiling and refreshed after a guided ice bath at Touchwood Bliss, Igatpuri";
const description =
  "Mom burnout is real. Discover how a few guided minutes of cold water therapy can help busy mothers pause, breathe and feel like themselves again, with Rupali Surana at Touchwood Bliss, Igatpuri, near Nashik and Mumbai.";

export const metadata = blogMetadata({
  slug,
  title: "Mom Burnout? How Ice Bath Therapy Gives Busy Mothers a Reset | Harmony & Her",
  description,
  image,
  imageAlt,
  keywords: [
    "mom burnout", "burnout recovery for women", "self care for busy moms", "wellness retreat for mothers India",
    "ice bath for women", "ice bath for stress relief", "me time for moms",
    "ice bath Igatpuri", "ice bath Touchwood Bliss", "ice bath near Nashik", "ice bath near Mumbai",
    "women's wellness retreat Igatpuri", "Women's Harmony Coach", "Rupali Surana", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "You know the schedule by heart: school runs, lunch boxes, work calls, homework, dinner, and everyone's feelings in between. By the time the house is quiet, you are too tired to even enjoy the quiet. If you are a mother running on empty, this story is for you. At <strong>Touchwood Bliss, Igatpuri</strong>, Rupali Surana, Women's Harmony Coach, helps mothers take one brave, restorative pause for themselves.",
    ],
  },
  {
    id: "what-mom-burnout-looks-like", short: "What mom burnout looks like",
    h: "What mom burnout really looks like",
    p: [
      "Burnout rarely arrives with a bang. It shows up as <strong>constant tiredness, snapping at the people you love, forgetting your own needs, and a quiet guilt for wanting time alone</strong>.",
      "Many mothers say, \"I'm fine, I just need to get through this week.\" But weeks turn into years, and the woman who holds everything together rarely gets held herself.",
    ],
    img: "/images/women1.png",
    alt: "Mother sitting quietly, exhausted from carrying everyone's needs",
    caption: "Caring for everyone else is not the same as being cared for.",
  },
  {
    id: "ten-minutes-that-are-yours", short: "Minutes that are only yours",
    h: "Why a guided ice bath can feel like a reset",
    p: [
      "An ice bath is not a cure for burnout, and it is not a replacement for rest, help at home or professional support. What it can offer is something mothers rarely get: <strong>a few minutes where nobody needs anything from you</strong>.",
    ],
    ul: [
      "<strong>Total presence:</strong> cold water pulls you out of the to-do list and into your breath.",
      "<strong>A calmer response:</strong> practising slow breathing under stress can help you pause before reacting at home.",
      "<strong>Permission to receive:</strong> in a supportive circle you are the one being looked after.",
      "<strong>Proof of strength:</strong> mothers leave remembering they are capable, not just needed.",
      "<strong>A role model moment:</strong> children learn from watching mothers value their own wellbeing.",
    ],
    img: "/images/rupalimam.jpg",
    pos: "center 20%",
    alt: "Rupali Surana, Women's Harmony Coach and certified ice bath facilitator",
    caption: "Rupali, herself a mother and coach, understands the load you carry.",
  },
  {
    id: "small-rituals", short: "Small rituals at home",
    h: "Three small rituals to try at home this week",
    ul: [
      "<strong>Two-minute exhale:</strong> breathe in for four counts, out for six, three times before answering your phone or the next question.",
      "<strong>One protected pocket:</strong> block 20 minutes a day on the family calendar. Treat it like a meeting with someone important, because it is.",
      "<strong>Say one honest no:</strong> choose one task this week you will delegate, delay or drop.",
    ],
    after: [
      "If you have recently given birth or have any health condition, please <strong>check with your doctor before trying cold water therapy</strong>.",
    ],
    img: "/images/bestbg.png",
    alt: "Women's circle with Rupali Surana at Touchwood Bliss, Igatpuri near Nashik",
    caption: "Mothers heal better when they are not doing it alone.",
  },
  {
    id: "take-the-weekend", short: "Take the pause",
    h: "Give yourself the pause you give everyone else",
    p: [
      "A short escape to the Sahyadri hills can be enough to remember who you are beyond \"Mom\". <strong>Touchwood Bliss in Igatpuri</strong> is a calm, easy drive from <strong>Mumbai, Nashik and Pune</strong>, a place to breathe, rest and be held.",
    ],
    img: "/images/women3.jpeg",
    alt: "Relaxed mother enjoying a restorative retreat in Igatpuri",
  },
];

const faqs = [
  { q: "Can an ice bath help with mom burnout?", a: "Many mothers say guided sessions help them feel calmer and more present. It is a supportive practice, not a replacement for rest, shared responsibilities or professional care." },
  { q: "I'm a new mother. Can I try an ice bath?", a: "Please speak to your doctor first, especially if you have recently given birth. Rupali always prioritises safety and screening before any session." },
  { q: "I only have a few hours. Is a session still worth it?", a: "Yes. Even a short, guided experience gives you protected time away from daily demands. Contact Rupali to find a plan that fits your schedule." },
  { q: "Where can mothers go for a wellness break near Mumbai?", a: "Touchwood Bliss in Igatpuri is a peaceful retreat, a short drive from Mumbai, Nashik and Pune, where Rupali Surana hosts women-centred experiences." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Mom Burnout Is Real: How a Few Minutes in the Cold Can Give Busy Mothers a Reset"
      description={description}
      kicker="Mothers and Burnout"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

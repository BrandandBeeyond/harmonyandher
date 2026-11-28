import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "ice-bath-myths-women-safety-guide";
const image = "/images/slider/optimized/happy5.jpg";
const imageAlt = "Woman smiling calmly after a guided ice bath at Touchwood Bliss, Igatpuri";
const description =
  "Is an ice bath safe for women? We bust 5 common ice bath myths, from 'only athletes can do it' to 'colder is better', with safety guidance from Rupali Surana at Touchwood Bliss, Igatpuri.";

export const metadata = blogMetadata({
  slug,
  title: "5 Ice Bath Myths Women Believe (and the Truth) | Rupali Surana",
  description,
  image,
  imageAlt,
  keywords: [
    "ice bath myths", "is ice bath safe for women", "ice bath for beginners women",
    "cold water therapy safety", "ice bath Igatpuri", "ice bath Touchwood Bliss",
    "ice bath near Nashik", "ice bath near Mumbai", "ice bath near Pune",
    "ice bath facilitator India", "Rupali Surana", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "\"I'm not fit enough.\" \"I'll get sick.\" \"It's too extreme for me.\" Before almost every first session at <strong>Touchwood Bliss, Igatpuri</strong>, women share a version of these worries. Most of them come from myths, not facts. Here are the five we hear most often, and what a guided, women-centred approach actually looks like.",
    ],
  },
  {
    id: "myth-only-athletes", short: "Myth 1: Only for athletes",
    h: "Myth 1: \"Ice baths are only for athletes\"",
    p: [
      "Cold water immersion became popular through sports recovery, but you do not need to be an athlete to try it. Many of the women who join Rupali Surana are working professionals, mothers and women in midlife who simply want a pause and a reset.",
      "A guided session is built around breath and calm, not performance. There is no fitness test at the door.",
    ],
    img: "/images/slider/optimized/happy1.jpg",
    alt: "Women of different ages preparing together for an ice bath in Igatpuri",
    caption: "Every body and every fitness level is welcome in the circle.",
  },
  {
    id: "myth-colder-longer", short: "Myth 2: Colder and longer is better",
    h: "Myth 2: \"The colder and longer, the better\"",
    p: [
      "More is not better here. Staying in longer than your body is ready for can leave you shivering, drained or anxious, which defeats the purpose.",
    ],
    ul: [
      "Beginners often start with just 1 to 3 minutes.",
      "Calm, steady breathing matters more than the clock.",
      "You can step out whenever you need to. That is a skill, not a failure.",
    ],
  },
  {
    id: "myth-women-cant", short: "Myth 3: Women can't handle cold",
    h: "Myth 3: \"Women can't handle the cold\"",
    p: [
      "Bodies do respond to cold differently. Hormones, body composition and the menstrual cycle can all change how cold feels from one day to the next. That is a reason to personalise a session, not a reason to avoid it.",
      "Rupali's approach honours this. Some days you may feel strong and steady, on others more sensitive, and the session adapts to you rather than forcing a fixed routine.",
    ],
    img: "/images/women2.jpeg",
    alt: "Woman checking in with her body before a guided ice bath",
    caption: "Checking in with your body first is part of every session.",
  },
  {
    id: "myth-quick-fix", short: "Myth 4: A quick fix",
    h: "Myth 4: \"One ice bath will fix my stress\"",
    p: [
      "One session can feel wonderful: clearer, lighter, more awake. But an ice bath is a tool, not a cure. The lasting value comes from what you learn, which is how to pause, breathe and stay steady when something feels uncomfortable.",
      "Women often tell us they carry that skill back into meetings, family life and difficult conversations long after the water has warmed up.",
    ],
  },
  {
    id: "myth-no-screening", short: "Myth 5: No screening needed",
    h: "Myth 5: \"If it's guided, I don't need to check with anyone\"",
    p: [
      "Guidance makes cold water safer, but it does not replace medical advice. Please speak to your doctor first if any of these apply to you:",
    ],
    ul: [
      "You are pregnant or may be pregnant.",
      "You have a heart condition or high blood pressure.",
      "You have Raynaud's disease, epilepsy or another ongoing medical condition.",
      "You are unsure whether cold exposure is right for you.",
    ],
    after: [
      "Every participant at Touchwood Bliss is screened before a session, and you are never pushed beyond what feels right.",
    ],
    img: "/images/slider/optimized/happy6.jpg",
    alt: "Rupali Surana guiding women through a safe ice bath session at Touchwood Bliss",
    caption: "Safety and screening always come before intensity.",
  },
  {
    id: "ready-to-try", short: "Ready to try?",
    h: "Ready to try it with support?",
    p: [
      "If you have been curious but nervous, you are in good company. Join Rupali Surana at Touchwood Bliss, Igatpuri, a short drive from Nashik and easily reachable from Mumbai and Pune, and see for yourself what a calm, guided first ice bath feels like.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy.</em>",
    ],
  },
];

const faqs = [
  { q: "Is an ice bath safe for women?", a: "For most healthy women, a guided ice bath is considered safe. If you are pregnant or have a heart, blood pressure or other medical condition, consult your doctor first." },
  { q: "Do I need to be fit to try an ice bath?", a: "No. A guided session focuses on breath and calm, not athletic performance. You go at your own pace." },
  { q: "How long should a beginner stay in?", a: "Most beginners start with 1 to 3 minutes. Your facilitator will guide you on what is right for your body that day." },
  { q: "Where can I try a guided ice bath near Nashik, Mumbai or Pune?", a: "Rupali Surana hosts guided ice bath sessions at Touchwood Bliss, Igatpuri, in the Sahyadri hills." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="5 Ice Bath Myths Women Believe (and What's Actually True)"
      description={description}
      kicker="Safety and Myths"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}
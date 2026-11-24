import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "cold-water-therapy-for-women-in-midlife-and-menopause";
const image = "/images/slider/optimized/happy5.jpg";
const imageAlt = "Woman in midlife feeling calm and confident after a guided ice bath at Touchwood Bliss, Igatpuri";
const description =
  "Perimenopause and menopause can feel like your body has changed the rules. Learn how women in midlife use gentle, guided cold water therapy to feel calmer and more in control, with Rupali Surana at Touchwood Bliss, Igatpuri, near Nashik and Mumbai.";

export const metadata = blogMetadata({
  slug,
  title: "Cold Water Therapy for Women in Midlife and Menopause | Harmony & Her",
  description,
  image,
  imageAlt,
  keywords: [
    "ice bath for menopause", "cold water therapy for women over 40", "perimenopause wellness",
    "menopause wellness retreat India", "midlife women wellness", "ice bath for women",
    "ice bath Igatpuri", "ice bath Touchwood Bliss", "ice bath near Nashik", "ice bath near Mumbai",
    "women's wellness retreat Igatpuri", "Women's Harmony Coach", "Rupali Surana", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "Somewhere in your forties, the body can start to feel like a house where someone has moved the furniture in the night. Sleep is lighter. Moods shift faster. A warm room suddenly feels unbearable. If this sounds familiar, you are far from alone, and you are not \"losing it\". At <strong>Touchwood Bliss, Igatpuri</strong>, Rupali Surana guides midlife women through gentle cold water therapy as one supportive practice for this season of life.",
    ],
  },
  {
    id: "midlife-is-a-transition", short: "Midlife is a transition",
    h: "Perimenopause and menopause are a transition, not a flaw",
    p: [
      "Perimenopause can begin years before periods stop, and hormone levels move up and down along the way. Many women notice <strong>hot flushes, restless sleep, brain fog, irritability and a feeling of being disconnected from their own body</strong>.",
      "Most of us were never taught what to expect, so we quietly cope. Women who have spent decades looking after everyone else deserve tools that help them feel steady, informed and supported.",
    ],
    img: "/images/women1.png",
    alt: "Woman pausing quietly, carrying the unspoken changes of midlife",
    caption: "You deserve to feel at home in your body at every age.",
  },
  {
    id: "why-cold-water-may-help", short: "Why cold water may help",
    h: "Why many midlife women reach for the cold",
    p: [
      "Cold water therapy is not a treatment for menopause, and it does not replace medical care. What women often describe is how it <strong>supports the way they feel day to day</strong>.",
    ],
    ul: [
      "<strong>A reset for the nervous system:</strong> slow breathing in cool water gives the body a clear signal to settle, which many women find helpful when anxiety runs high.",
      "<strong>A new relationship with heat:</strong> practising calm in a strong sensation can make a sudden warm wave feel less alarming.",
      "<strong>A lift in mood and clarity:</strong> women often report feeling clear-headed and uplifted afterwards.",
      "<strong>Evening calm:</strong> some notice they wind down more easily after a guided session earlier in the day.",
      "<strong>Reclaimed confidence:</strong> doing something brave at 45 or 55 is a powerful reminder of your own strength.",
    ],
    img: "/images/rupalimam.jpg",
    pos: "center 20%",
    alt: "Rupali Surana, Women's Harmony Coach and internationally certified ice bath facilitator",
    caption: "Rupali Surana guides every session with care, screening and compassion.",
  },
  {
    id: "gentle-and-safe", short: "Gentle and safe, always",
    h: "Gentle, guided and never about pushing limits",
    p: [
      "Midlife is not the time to prove anything. Rupali keeps sessions <strong>short, slow and fully supported</strong>. You choose your pace, your water temperature comfort and when to step out.",
      "Because blood pressure, heart health and medication can matter at this stage, a conversation about your health always comes first. <strong>Please speak to your doctor before trying cold water therapy</strong>, especially if you have a heart condition, high blood pressure, or take regular medication.",
    ],
    img: "/images/bestbg.png",
    alt: "Women's circle with Rupali Surana at Touchwood Bliss, Igatpuri near Nashik",
    caption: "Breathwork, intention and a supportive circle come before the water.",
  },
  {
    id: "your-next-chapter", short: "Your next chapter",
    h: "Step into your next chapter with support",
    p: [
      "Midlife can be the beginning of the most honest, self-led chapter of your life. Set in the calm Sahyadri hills, <strong>Touchwood Bliss in Igatpuri</strong> offers a peaceful retreat within easy reach of <strong>Nashik, Mumbai and Pune</strong>, where you can breathe, rest and meet yourself with kindness.",
    ],
    img: "/images/women3.jpeg",
    alt: "Confident woman in midlife enjoying a wellness retreat in Igatpuri",
  },
];

const faqs = [
  { q: "Can ice baths help with menopause symptoms?", a: "Cold water therapy is not a medical treatment for menopause. Some women find that guided sessions help them feel calmer, clearer and more in control. Please continue any care your doctor recommends." },
  { q: "Is an ice bath safe for women over 40 or 50?", a: "Many healthy women in midlife can enjoy short, guided sessions, but it depends on your health. Speak to your doctor first, especially if you have heart, blood pressure or circulation concerns." },
  { q: "How cold is a guided session?", a: "Sessions are short and you stay in control. Rupali guides your breathing and you can leave the water whenever you wish." },
  { q: "Where can I find a women's wellness retreat near Mumbai or Nashik?", a: "Rupali Surana hosts women-centred ice bath and wellness experiences at Touchwood Bliss, Igatpuri, a short drive from Nashik, Mumbai and Pune." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Your Body Changed the Rules: Cold Water Therapy for Women in Midlife and Menopause"
      description={description}
      kicker="Midlife and Menopause"
      readTime="7 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

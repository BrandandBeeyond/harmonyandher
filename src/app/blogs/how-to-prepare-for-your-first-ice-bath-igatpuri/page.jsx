import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "how-to-prepare-for-your-first-ice-bath-igatpuri";
const image = "/images/slider/optimized/happy7.jpg";
const imageAlt = "Woman getting ready for her first guided ice bath at Touchwood Bliss, Igatpuri";
const description =
  "Your complete guide to preparing for a first guided ice bath: what to wear, what to eat, how to calm nerves and when to speak to your doctor. Experience it with Rupali Surana at Touchwood Bliss, Igatpuri.";

export const metadata = blogMetadata({
  slug,
  title: "How to Prepare for Your First Ice Bath: A Woman's Checklist | Harmony & Her",
  description,
  image,
  imageAlt,
  keywords: ["how to prepare for ice bath", "first ice bath tips", "ice bath for beginners women", "what to wear ice bath", "ice bath Igatpuri", "ice bath Touchwood Bliss", "ice bath near Nashik", "ice bath near Mumbai", "Rupali Surana", "Harmony & Her"],
});

const sections = [
  {
    "p": [
      "Nervous about your first ice bath? That is completely normal, and a little preparation goes a long way. Here is the simple checklist Rupali Surana shares with women before they arrive at <strong>Touchwood Bliss, Igatpuri</strong>."
    ]
  },
  {
    "id": "talk-to-your-doctor",
    "short": "Check with your doctor",
    "h": "Start with your health",
    "p": [
      "Cold water is not right for everyone. Please speak to your doctor first if you are pregnant, or if you have a heart condition, high blood pressure, circulation problems or any other medical concern."
    ],
    "img": "/images/slider/optimized/happy6.jpg",
    "alt": "Woman calmly preparing for a guided ice bath",
    "caption": "Your safety always comes before the challenge."
  },
  {
    "id": "what-to-wear",
    "short": "What to wear",
    "h": "What to wear and bring",
    "ul": [
      "A comfortable swimsuit or sports wear you do not mind getting wet.",
      "A large, warm towel and a robe or cosy layers for afterwards.",
      "Warm socks and a woollen cap for the walk back.",
      "A flask of warm tea or water to sip once you are out."
    ]
  },
  {
    "id": "before-you-arrive",
    "short": "Before you arrive",
    "h": "The day before and the morning of",
    "ul": [
      "Eat a light, nourishing meal a couple of hours before. Avoid going in hungry or very full.",
      "Drink water through the day.",
      "Sleep well, because a rested body copes better.",
      "Skip heavy exercise just before your session."
    ]
  },
  {
    "id": "calming-nerves",
    "short": "Calming your nerves",
    "h": "Calming the nerves",
    "p": [
      "Nerves are not a sign you should stop. They are a sign you care. Spend a few minutes on slow breathing, and remind yourself that you are free to step out at any time. In a guided session, your facilitator sets the pace, not the clock."
    ],
    "img": "/images/women2.jpeg",
    "alt": "Woman taking a moment to breathe and centre herself before an ice bath",
    "caption": "A few slow breaths can change how the whole experience feels."
  },
  {
    "id": "after-the-bath",
    "short": "After the bath",
    "h": "After your ice bath",
    "p": [
      "Dry off, dress warmly and sip something warm. Let your body come back to temperature gradually, and give yourself a few quiet minutes to notice how you feel. Many women describe feeling clear, light and proud."
    ],
    "img": "/images/best1.jpg",
    "alt": "Rupali Surana welcoming a woman after her first ice bath"
  }
];

const faqs = [
  {
    "q": "Do I need to be fit to try an ice bath?",
    "a": "No. A guided ice bath is about calm and courage, not athletic fitness. You go at your own pace with support."
  },
  {
    "q": "How long will I stay in the ice bath?",
    "a": "Beginners usually stay for a short time, and your facilitator guides you. There is no need to compete with a clock."
  },
  {
    "q": "Can I try an ice bath during my period?",
    "a": "Many women do, but every body is different. Listen to how you feel and tell your facilitator so the session can be gentler if needed."
  },
  {
    "q": "Where can I try a beginner-friendly ice bath near Nashik or Mumbai?",
    "a": "Rupali Surana hosts guided sessions at Touchwood Bliss, Igatpuri, a short drive from Nashik, Mumbai and Pune."
  }
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="How to Prepare for Your First Ice Bath: A Woman's Checklist"
      description={description}
      kicker="First Ice Bath"
      readTime="7 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

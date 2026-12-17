import { blogMetadata } from "../../components/BlogArticle";
import BlogShowcase from "../../components/BlogShowcase";
import ScrollReveal from "../../components/ScrollReveal";

const slug = "wellness-retreat-vs-spa-day-vs-holiday-which-reset-is-right-for-you";
const image = "/images/reset-choice-1.webp";
const imageAlt = "Woman with eyes closed and a calm smile during a guided ice bath at a wellness retreat in Igatpuri";
const description =
  "Spa day, holiday or wellness retreat? Compare them side by side and find the right reset for you, with a simple 3-question guide. Women's retreats at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.";

export const metadata = blogMetadata({
  slug,
  title: "Wellness Retreat vs Spa Day vs Holiday: Which Reset Is Right for You?",
  description,
  image,
  imageAlt,
  keywords: [
    "wellness retreat vs spa day", "wellness retreat vs holiday", "how to choose a wellness retreat",
    "is a wellness retreat worth it", "best wellness getaway for women", "wellness retreat near Mumbai",
    "wellness retreat near Pune", "women's retreat in Igatpuri", "weekend getaway near Mumbai for women",
    "Touchwood Bliss", "best resort in Igatpuri", "best resort for weekend getaway near Mumbai",
    "ice bath Igatpuri", "Rupali Surana", "Women's Harmony Coach", "Harmony & Her",
  ],
});

const blocks = [
  {
    type: "text", id: "why-compare", short: "Why compare",
    h: "Three ways to take a break, three very different results",
    p: [
      "When you are exhausted, almost any break sounds good. But a massage, a beach trip and a retreat each ask something different of you and give something different back. Choosing well means being honest about what you are actually missing: <strong>pampering, novelty, or real recovery and connection</strong>.",
    ],
  },
  {
    type: "cards", id: "meet-the-options", short: "The three options",
    h: "The three options at a glance",
    items: [
      { tag: "Few hours", h: "The spa day", p: "Quick, soothing and easy to book. Great for tired muscles and a pocket of pampering. Little changes once you walk back into your routine." },
      { tag: "Few days", h: "The holiday", p: "New places, good food and a change of scene. Wonderful for fun and family time. Often needs a lot of planning and can leave you busier than you started." },
      { tag: "One day or more", h: "The women's wellness retreat", p: "Guided breathwork, gentle movement, nature, a women's circle and an optional ice bath. Built for rest <em>and</em> connection, with the planning done for you.", hl: true },
    ],
  },
  {
    type: "table", id: "side-by-side", short: "Side by side",
    h: "Side by side: how they compare",
    intro: "None of these is the \"right\" answer for everyone. Here is an honest comparison.",
    cols: ["", "Spa day", "Holiday", "Women's retreat"],
    rows: [
      ["Main goal", "Relaxation and pampering", "Fun, novelty and family time", "Rest, reset and connection"],
      ["Time needed", "2 to 4 hours", "3 days to 2 weeks", "1 day, or a weekend"],
      ["Planning effort", "Low", "High: tickets, stays, itineraries", "Low: schedule is arranged for you"],
      ["You are guided?", "By a therapist for treatments", "Rarely", "Yes, through every session"],
      ["Company", "Usually alone or one friend", "Family or friends", "A supportive circle of women"],
      ["What stays with you", "A few days of ease", "Photos and memories", "Tools such as breathwork, plus new friendships"],
      ["Best when you feel", "Achy and need a treat", "Bored and craving change", "Drained, stuck or disconnected from yourself"],
    ],
    note: "Comparison is general and based on typical experiences. Individual spas, holidays and retreats vary.",
  },
  { type: "pull", text: "Rest is not the same as recovery. A pause feels good; a reset changes how you return." },
  {
    type: "photo", img: "/images/reset-choice-2.webp", pos: "center 30%",
    alt: "Woman in an ice bath beside the pool at Touchwood Bliss, Igatpuri, during a guided session",
    caption: "A guided ice bath is optional on a retreat, and always at your own pace.",
  },
  {
    type: "steps", id: "choose-in-three", short: "Choose in 3 questions",
    h: "Choose in three questions",
    intro: "Answer these honestly and the choice usually becomes obvious.",
    items: [
      { t: "What am I really missing?", d: "If it is <strong>physical comfort</strong>, a spa day fits. If it is <strong>novelty</strong>, plan a holiday. If it is <strong>energy, calm and connection</strong>, a retreat is your best match." },
      { t: "How much planning can I handle right now?", d: "If your plate is already full, pick the option that takes the least organising. A retreat arranges the day, the food and the sessions so you only have to arrive." },
      { t: "What do I want to carry home?", d: "A relaxed afternoon, a great memory, or something practical such as breathing techniques and a few women you can message next week." },
    ],
  },
  {
    type: "text", id: "what-a-retreat-adds", short: "What a retreat adds",
    h: "What a women's retreat gives you that the others rarely do",
    p: [
      "<strong>Guidance.</strong> You are not left to figure out how to relax. Rupali Surana, Women's Harmony Coach, leads breathwork, movement and a women's circle in a safe, non-judgemental space.",
      "<strong>Company that understands.</strong> Sitting with women who are carrying similar loads is often the part guests remember most.",
      "<strong>Nature, not noise.</strong> <strong>Touchwood Bliss</strong> sits in the green Sahyadri hills of Igatpuri, a comfortable drive from <strong>Mumbai, Pune and Nashik</strong>, so you can step out of the city and be settled by lunch.",
      "<strong>Choice.</strong> The guided ice bath is optional and offered to adult women after health screening. Anyone with a heart condition, high blood pressure, circulation problems or pregnancy should speak to a doctor first.",
    ],
  },
  {
    type: "photo", img: "/images/reset-choice-3.webp", pos: "center 35%",
    alt: "Woman with eyes closed being supported by a facilitator during a guided ice bath at Touchwood Bliss",
    caption: "A steady hand and a calm voice make the difference.",
  },
  {
    type: "text", id: "when-not-a-retreat", short: "When it is not for you",
    h: "When a retreat may not be the right fit",
    p: [
      "Honesty matters. If you need medical treatment or support for persistent anxiety, low mood or burnout, please speak to a doctor or qualified professional first. A retreat can support your wellbeing, but it does not replace care. And if all you want is a quiet massage this weekend, a spa day is a perfectly good choice.",
    ],
  },
];

const faqs = [
  { q: "Is a wellness retreat worth it compared with a spa day?", a: "It depends on what you need. A spa day offers quick relaxation, while a retreat offers guided practices, time in nature and connection with other women, which many find lasts longer." },
  { q: "Can I do a wellness retreat in just one day?", a: "Yes. A one-day women's retreat in Igatpuri can include breathwork, movement, a shared meal, nature time and a closing circle. Contact the team to plan one for you or your group." },
  { q: "How far is Igatpuri from Mumbai and Pune?", a: "Igatpuri is a comfortable drive from Mumbai, Pune and Nashik, which makes a day or weekend retreat easy to plan without long travel." },
  { q: "Do I need to be fit or experienced to join?", a: "No. Sessions are gentle and beginner-friendly, and every activity, including the optional ice bath, is your choice." },
  { q: "Can I bring friends?", a: "Yes. Small groups of friends, family or colleagues can be accommodated by arrangement. Share your group size and dates through the contact page." },
];

export default function Page() {
  return (
    <ScrollReveal>
      <BlogShowcase
        slug={slug}
        headline="Wellness Retreat vs Spa Day vs Holiday: Which Reset Is Right for You?"
        description={description}
        kicker="Choosing Your Reset"
        readTime="6 min read"
        image={image}
        imageAlt={imageAlt}
        quick="Choose a <strong>spa day</strong> for quick pampering, a <strong>holiday</strong> for novelty and family fun, and a <strong>women's wellness retreat</strong> when you want rest, guidance and connection without the planning. Not sure? Use the three questions below."
        blocks={blocks}
        faqs={faqs}
        cta={{
          h: "Ready for a reset that lasts?",
          p: "Join Rupali Surana at <strong>Touchwood Bliss, Igatpuri</strong> for a women-centred retreat, a short drive from Mumbai, Pune and Nashik. Tell us your dates and group size and we will help you plan.",
          btn: "Plan my retreat",
        }}
      />
    </ScrollReveal>
  );
}

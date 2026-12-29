import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "morning-yoga-retreat-for-women-near-mumbai";
const image = "/images/yoga-lawn/seated-calm.webp";
const imageAlt = "Woman meditating calmly on a yoga mat on the lawn at Touchwood Bliss, Igatpuri";
const description =
  "A morning yoga and mindfulness retreat for women near Mumbai, Pune and Nashik. See what a gentle morning on the lawn at Touchwood Bliss, Igatpuri looks like, who it suits, and how to prepare.";

export const metadata = blogMetadata({
  slug,
  title: "Morning Yoga Retreat for Women Near Mumbai: A Gentle Day on the Lawn in Igatpuri",
  description,
  image,
  imageAlt,
  keywords: [
    "morning yoga retreat for women", "yoga retreat near Mumbai", "yoga retreat in Igatpuri", "gentle yoga for beginners women",
    "mindfulness retreat near Pune", "wellness retreat near Nashik", "women's retreat in Igatpuri", "wellness retreat near Mumbai",
    "Touchwood Bliss", "best resort in Igatpuri", "The Harmony Retreat", "Rupali Surana",
    "Women's Harmony Coach", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "There is a particular kind of quiet at the start of a retreat morning: cool air, soft light, the sound of birds and a yoga mat waiting on the grass. No alarm, no school run, no inbox. If you have been dreaming of a <strong>morning yoga retreat for women near Mumbai</strong>, here is what a gentle morning on the lawn at <strong>Touchwood Bliss, Igatpuri</strong> can feel like, and whether it suits you.",
    ],
  },
  {
    id: "no-pressure", short: "No pressure",
    h: "This is not a gym class",
    p: [
      "Forget perfect poses. Retreat yoga is slow, guided and kind. You move at your own pace, rest whenever you need to and nobody compares. If you have never done yoga, you are welcome.",
    ],
    ul: [
      "<strong>Beginners are welcome</strong> and every movement is explained.",
      "<strong>Use props and rest freely.</strong> A pause is part of the practice.",
      "<strong>No flexibility needed.</strong> Gentle stretches, standing postures and floor work.",
    ],
    img: "/images/yoga-lawn/lawn-class.webp",
    alt: "Guide leading a yoga and movement class on the lawn at Touchwood Bliss, Igatpuri",
    caption: "Open-air movement with the guide leading the way.",
  },
  {
    id: "morning", short: "A gentle morning",
    h: "What a gentle morning can look like",
    ul: [
      "<strong>Wake slowly.</strong> Tea or warm water, a few minutes of quiet.",
      "<strong>Arrive on the mat.</strong> A short check-in to notice how your body feels.",
      "<strong>Move gently.</strong> Warm-ups, stretches and simple standing and seated postures.",
      "<strong>Breathe.</strong> Slow breathing to steady the mind.",
      "<strong>Rest and settle.</strong> A closing relaxation before a nourishing breakfast.",
    ],
    img: "/images/yoga-lawn/guide-leading.webp",
    alt: "Facilitator guiding women through arm-raising movement outdoors at Touchwood Bliss",
    caption: "Simple, guided movement that anyone can follow.",
  },
  {
    id: "breath", short: "Breath and stillness",
    h: "Breath and stillness",
    p: [
      "Many women say the stillness at the end is the real gift. Sitting with a hand on the belly and following the breath, you notice how long it has been since you simply sat and felt nothing was needed from you.",
    ],
    img: "/images/yoga-lawn/belly-breath.webp",
    alt: "Close view of a woman seated cross-legged with one hand resting on her belly in meditation",
    caption: "One hand on the belly, one breath at a time.",
  },
  {
    id: "who", short: "Who it suits",
    h: "Who a morning yoga retreat suits",
    ul: [
      "Busy women who want a calm start away from daily routines.",
      "Beginners who want gentle guidance rather than a fast class.",
      "Friends and groups planning a meaningful weekend near Mumbai, Pune or Nashik.",
      "Anyone who wants rest, nature and a little movement together.",
    ],
    after: [
      "If you have an injury, are pregnant or have any health concern, please speak to your doctor and tell the facilitator beforehand so movements can be adapted.",
    ],
  },
  {
    id: "pack", short: "What to bring",
    h: "What to bring",
    ul: [
      "Comfortable, stretchy clothes and a light shawl or jacket for cool mornings.",
      "A water bottle and a journal.",
      "Swimwear or quick-dry clothes and a towel if you may try the optional ice bath.",
    ],
  },
  {
    id: "igatpuri", short: "Why Igatpuri",
    h: "Why Touchwood Bliss, Igatpuri",
    p: [
      "Looking for a <strong>yoga retreat near Mumbai</strong> or the <strong>best resort in Igatpuri</strong> for a calm women's weekend? <strong>Touchwood Bliss</strong> offers open lawns, hill views and experiences led by Rupali Surana, Women's Harmony Coach, within easy reach of <strong>Mumbai, Pune and Nashik</strong>.",
    ],
  },
  {
    id: "begin", short: "Begin",
    h: "Roll out your mat",
    p: [
      "<a href=\"/contact\">Get in touch</a> to plan your stay, or see <a href=\"https://theharmonyretreat.in\" rel=\"noopener\">The Harmony Retreat</a> for upcoming dates. You may also like <a href=\"/blogs/breathwork-retreat-for-women-near-mumbai\">Breathwork Retreat for Women: What Happens in a Guided Session</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before starting any new exercise or cold water therapy.</em>",
    ],
  },
];

const faqs = [
  { q: "Can beginners join a morning yoga retreat?", a: "Yes. Practices are slow, guided and adapted to every level, and you can rest whenever you like." },
  { q: "Is there a yoga retreat near Mumbai, Pune or Nashik?", a: "Yes. Women-centred experiences led by Rupali Surana take place at Touchwood Bliss, Igatpuri, a comfortable drive from all three cities." },
  { q: "What should I wear?", a: "Comfortable, stretchy clothes and a light layer for cool mornings." },
  { q: "Can I join if I have an injury or health condition?", a: "Please speak to your doctor and tell the facilitator beforehand so movements can be adapted safely." },
  { q: "Is the ice bath compulsory?", a: "No. It is optional and offered to adult women after health screening." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Morning Yoga Retreat for Women: A Gentle Day on the Lawn in Igatpuri"
      description={description}
      kicker="Morning Yoga"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

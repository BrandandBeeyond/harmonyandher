import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "self-love-retreat-for-women-igatpuri";
const image = "/images/harmony-retreat/group1.jpg";
const imageAlt = "Women together at a wellness retreat at Touchwood Bliss, Igatpuri";
const description =
  "Self-love is not selfish. Discover seven everyday ways women can practise it, why it is so hard to do, and how a women's retreat of breathwork, emotional healing and sisterhood at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik can help you begin.";

export const metadata = blogMetadata({
  slug,
  title: "Self-Love Retreat for Women in Igatpuri: Why Putting Yourself First Is Not Selfish",
  description,
  image,
  imageAlt,
  keywords: [
    "self love retreat for women", "self love for women", "emotional healing retreat India",
    "mindfulness retreat near Mumbai", "women's wellness retreat Maharashtra", "women's retreat in Igatpuri",
    "wellness retreat near Pune", "wellness retreat near Nashik", "breathwork retreat for women",
    "Touchwood Bliss", "best resort in Igatpuri", "best resort for weekend getaway near Mumbai",
    "The Harmony Retreat", "Rupali Surana", "Women's Harmony Coach", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "Ask a woman who she takes care of and the list is long: children, parents, colleagues, friends, clients. Ask her who takes care of <em>her</em>, and the answer often comes after a pause. We are taught that putting ourselves first is selfish, and so we run on empty and call it responsibility. This article offers a different view: <strong>self-love is the fuel that makes every other kind of care possible</strong>. It also shows how a women's retreat at <strong>Touchwood Bliss, Igatpuri</strong> can help you start.",
    ],
  },
  {
    id: "why-its-hard", short: "Why it feels hard",
    h: "Why self-love feels so hard for women",
    ul: [
      "<strong>We were taught to give first:</strong> many of us grew up believing a good woman puts everyone else ahead of herself.",
      "<strong>Guilt is loud:</strong> a quiet hour for yourself can feel like a stolen one.",
      "<strong>The inner critic:</strong> the voice that says \"not enough\" is often louder than any kind word.",
      "<strong>Comparison:</strong> social media shows highlight reels, and we measure our ordinary days against them.",
    ],
    img: "/images/harmony-retreat/group2.jpg",
    alt: "Women smiling together during a retreat at Touchwood Bliss, Igatpuri",
    caption: "Self-love is easier to learn in the company of women who are learning it too.",
  },
  {
    id: "seven-ways", short: "Seven everyday practices",
    h: "Seven everyday ways to practise self-love",
    ul: [
      "<strong>1. Speak to yourself as you would to a friend.</strong> When the critic starts, ask what you would say to someone you love in the same situation.",
      "<strong>2. Keep one promise to yourself each day.</strong> A ten-minute walk, a glass of water, a book chapter. Keeping small promises rebuilds self-trust.",
      "<strong>3. Practise the honest no.</strong> Decline one thing a week that you would only say yes to out of guilt.",
      "<strong>4. Move your body kindly.</strong> Choose movement you enjoy instead of punishment.",
      "<strong>5. Rest without earning it.</strong> Rest is not a reward for finishing everything. It is a need.",
      "<strong>6. Name three things you did well.</strong> Write them down at night, however small.",
      "<strong>7. Ask for support.</strong> Letting others help you is a strength, not a failure.",
    ],
    after: [
      "If feelings of low self-worth, anxiety or sadness are heavy or constant, please speak to a doctor or qualified mental health professional. A retreat can support you but it does not replace care.",
    ],
  },
  {
    id: "what-a-retreat-offers", short: "What a retreat offers",
    h: "What a self-love retreat can offer that home cannot",
    p: [
      "At home, every room has a task waiting. A retreat takes the tasks away and gives you something else: <strong>time, guidance and a circle of women who understand</strong>. Led by Rupali Surana, Women's Harmony Coach, an experience can bring together:",
    ],
    ul: [
      "<strong>Mindfulness and breathwork:</strong> simple practices to settle a busy mind and body.",
      "<strong>Emotional healing space:</strong> a guided, non-judgemental women's circle where nothing needs fixing and everyone is heard.",
      "<strong>Nature and rest:</strong> unhurried time in the green Sahyadri hills.",
      "<strong>An optional guided ice bath:</strong> a short, supported moment of courage and presence. It is offered to adult women after health screening and is always your choice.",
    ],
    img: "/images/harmony-retreat/happy.jpg",
    alt: "Woman smiling during a guided session at Touchwood Bliss, Igatpuri",
    caption: "A smile that comes from feeling safe, supported and seen.",
  },
  {
    id: "why-igatpuri", short: "Why Igatpuri",
    h: "Why Touchwood Bliss, Igatpuri",
    p: [
      "Looking for a <strong>self-love retreat for women</strong>, a <strong>mindfulness retreat near Mumbai</strong> or the <strong>best resort for a weekend getaway near Mumbai</strong>? <strong>Touchwood Bliss</strong> offers a calm, green setting, a comfortable drive from <strong>Mumbai, Pune and Nashik</strong>, so you can step out of your routine without long travel.",
    ],
    img: "/images/harmony-retreat/group3.jpg",
    alt: "Group of women enjoying time together at a retreat in Igatpuri",
    caption: "Come alone or bring the friends who feel like family.",
  },
  {
    id: "begin", short: "Begin",
    h: "Begin with one kind choice",
    p: [
      "You do not need a big reason. You only need to decide that you are worth the time. <a href=\"/contact\">Get in touch</a> to plan a retreat day or weekend, or visit <a href=\"https://theharmonyretreat.in\" rel=\"noopener\">The Harmony Retreat</a> to see upcoming retreats. You may also enjoy <a href=\"/blogs/sisterhood-experiences-womens-group-retreats\">Sisterhood Experiences: Why Women Are Choosing Group Retreats</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy.</em>",
    ],
  },
];

const faqs = [
  { q: "What is a self-love retreat?", a: "A self-love retreat is a short getaway focused on rest, mindfulness, emotional wellbeing and connection, so you can reset your relationship with yourself away from daily demands." },
  { q: "Is there a women's retreat near Mumbai, Pune or Nashik?", a: "Yes. Rupali Surana hosts women-centred experiences at Touchwood Bliss, Igatpuri, a comfortable drive from Mumbai, Pune and Nashik." },
  { q: "Do I have to share my feelings in the circle?", a: "No. Sharing is always optional. You can simply listen until you feel ready." },
  { q: "Is the ice bath compulsory?", a: "No. The guided ice bath is optional and offered to adult women after health screening. You can enjoy every other activity without it." },
  { q: "Can I come alone?", a: "Absolutely. Many women arrive on their own and leave with new friends in a warm, welcoming circle." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Self-Love Is Not Selfish: Why Women Need a Retreat of Their Own"
      description={description}
      kicker="Self-Love"
      readTime="7 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

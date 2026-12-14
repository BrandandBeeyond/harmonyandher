import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "group-wellness-retreat-igatpuri-conversation-over-tea";
const image = "/images/slider/optimized/happy8.jpg";
const imageAlt = "Women sharing tea and conversation during a group wellness retreat at Touchwood Bliss, Igatpuri";
const description =
  "Sometimes a whole weekend changes because of one honest conversation over a cup of tea. Discover how a group wellness retreat in Igatpuri turns small moments of connection into something lasting, at Touchwood Bliss near Mumbai, Pune and Nashik.";

export const metadata = blogMetadata({
  slug,
  title: "The Conversation That Started With a Cup of Tea and Changed the Entire Weekend | Harmony & Her",
  description,
  image,
  imageAlt,
  keywords: [
    "group wellness retreat", "retreat in Igatpuri", "women's group retreat", "wellness retreat near Mumbai",
    "wellness retreat near Nashik", "weekend getaway Igatpuri", "women's wellness retreat Igatpuri",
    "ice bath Igatpuri", "Touchwood Bliss", "Touchwood Bliss Igatpuri",
    "Women's Harmony Coach", "Rupali Surana", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "Picture this. It is a misty Saturday morning in the hills. A group of women who barely know each other are sitting around a table with steaming cups of tea. Someone says, almost casually, \"I haven't sat like this in years.\" Nobody rushes to fill the silence. And just like that, the weekend begins to change. This is a story about why a <strong>group wellness retreat</strong> so often turns on small, human moments, and why a <strong>retreat in Igatpuri</strong> at <strong>Touchwood Bliss</strong> makes space for them.",
      "<em>This is an illustrative scene, not a single guest's account.</em>",
    ],
  },
  {
    id: "the-power-of-a-small-moment", short: "The power of a small moment",
    h: "Why one cup of tea can matter more than a full itinerary",
    p: [
      "Most of us spend our days in roles: manager, mother, daughter, friend, the one who always has it handled. Around a table with tea, with no agenda, the roles soften. Someone admits she is tired. Someone else says, \"Me too.\" That small recognition is often the real beginning of a retreat.",
      "It is not a technique. It is simply what happens when women are given <strong>time, warmth and nothing to perform</strong>.",
    ],
    img: "/images/women1.png",
    alt: "Woman pausing with a warm cup of tea, finally taking a moment for herself",
    caption: "Sometimes the pause is the whole point.",
  },
  {
    id: "how-the-weekend-unfolds", short: "How the weekend unfolds",
    h: "How the conversation shapes the rest of the weekend",
    p: [
      "Once people feel safe, everything else deepens. Breathwork feels less awkward and the women's circle feels more honest. The optional guided ice bath becomes something the group does <strong>with</strong> each other, not alone.",
    ],
    ul: [
      "<strong>Morning tea and arrival:</strong> the unhurried start where first connections form.",
      "<strong>Breathwork:</strong> simple, guided practices to settle the mind and body.",
      "<strong>Women's circle:</strong> honest sharing in a non-judgemental space, held by Rupali Surana.",
      "<strong>Guided ice bath (optional):</strong> short, supported and always at your own pace.",
      "<strong>Rest and nature:</strong> walks, stillness and time to let it all sink in.",
    ],
    img: "/images/rupalimam.jpg",
    pos: "center 20%",
    alt: "Rupali Surana, Women's Harmony Coach and internationally certified ice bath facilitator",
    caption: "Rupali holds the space so every woman can move at her own pace.",
  },
  {
    id: "why-group-retreats-work", short: "Why group retreats work",
    h: "Why a group wellness retreat works differently",
    ul: [
      "<strong>Shared courage:</strong> trying something new is easier when others are beside you.",
      "<strong>Being seen:</strong> hearing your own feelings in someone else's words is deeply reassuring.",
      "<strong>No performing:</strong> nobody is comparing, competing or keeping score.",
      "<strong>Lasting bonds:</strong> friendships made in honest moments tend to stay.",
    ],
    img: "/images/bestbg.png",
    alt: "Women's circle at Touchwood Bliss, Igatpuri near Nashik and Mumbai",
    caption: "Courage feels lighter when it is shared.",
  },
  {
    id: "why-igatpuri", short: "Why Igatpuri",
    h: "Why Igatpuri is the right place to slow down",
    p: [
      "Set in the green Sahyadri hills, <strong>Touchwood Bliss in Igatpuri</strong> gives you fresh air, quiet and room to breathe. It is an easy drive from <strong>Nashik</strong> and a comfortable weekend trip from <strong>Mumbai</strong> and <strong>Pune</strong>, so a <strong>wellness retreat near Mumbai</strong> does not need days of planning.",
      "Come with friends, family or colleagues, or come alone. Many women arrive as strangers and leave as friends.",
    ],
    img: "/images/women3.jpeg",
    alt: "Woman enjoying the quiet green hills of Igatpuri during a group retreat",
  },
  {
    id: "start-your-own", short: "Start your own conversation",
    h: "Start your own conversation",
    p: [
      "You do not need a big reason to book a pause. Sometimes you just need a table, a cup of tea and women who understand. <a href=\"/contact\">Get in touch</a> to plan a group retreat with Rupali Surana at Touchwood Bliss, Igatpuri. You may also like <a href=\"/blogs/sisterhood-experiences-womens-group-retreats\">Sisterhood Experiences: Why Women Are Choosing Group Retreats</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy.</em>",
    ],
  },
];

const faqs = [
  { q: "What is a group wellness retreat?", a: "A group wellness retreat is a getaway where a group spends time on rest, connection and wellbeing practices such as breathwork, circles and time in nature, instead of a typical sightseeing trip." },
  { q: "Is there a good retreat in Igatpuri for women?", a: "Yes. Rupali Surana hosts women-centred experiences at Touchwood Bliss, Igatpuri, a short drive from Nashik and an easy weekend trip from Mumbai and Pune." },
  { q: "Do I need to know the other women before I join?", a: "No. Many women join as strangers. The circle is warm, welcoming and judgement-free, and friendships often form naturally." },
  { q: "Is the ice bath compulsory?", a: "No. The guided ice bath is optional, and you can take part in the breathwork, circle and nature time without it." },
  { q: "Can I book a private group retreat for my friends or team?", a: "Yes. Share your group size and preferred dates through the contact page and the experience can be shaped for your group." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="The Conversation That Started With a Cup of Tea and Changed the Entire Weekend"
      description={description}
      kicker="Group Retreats"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

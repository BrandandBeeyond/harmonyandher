import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "sisterhood-experiences-womens-group-retreats";
const image = "/images/slider/optimized/happy7.jpg";
const imageAlt = "Group of women sharing a warm moment together at a women's retreat at Touchwood Bliss, Igatpuri";
const description =
  "Why are women trading crowded holidays for women's group retreats? Discover sisterhood experiences, nature and connection at Touchwood Bliss, Igatpuri, the best resort for a ladies getaway near Mumbai, Pune and Nashik.";

export const metadata = blogMetadata({
  slug,
  title: "Sisterhood Experiences: Why Women Are Choosing Group Retreats Over Traditional Getaways",
  description,
  image,
  imageAlt,
  keywords: [
    "women's group retreat", "ladies getaway near Mumbai", "women's retreat in Igatpuri",
    "friends retreat Maharashtra", "women-only group getaway",
    "Touchwood Bliss Igatpuri", "best resort in Igatpuri", "best resort near Mumbai",
    "best group stay resort in Igatpuri", "best resort for friends getaway",
    "nature resort in Igatpuri", "best resort for weekend getaway near Mumbai",
    "luxury resort in Igatpuri", "sisterhood retreat India",
    "Rupali Surana", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "Remember the last holiday where you spent half the time planning, a quarter of it queuing and the rest scrolling on your phone? Many women are quietly asking for something different: a getaway where they feel <strong>seen, rested and connected</strong>. That is why <strong>women's group retreats</strong> and sisterhood experiences are growing, and why <strong>Touchwood Bliss in Igatpuri</strong> is becoming a favourite for a <strong>ladies getaway near Mumbai</strong>.",
    ],
  },
  {
    id: "what-is-sisterhood-experience", short: "What is a sisterhood experience",
    h: "What is a sisterhood experience?",
    p: [
      "It is a getaway built around connection. Instead of a packed itinerary of sightseeing, you share guided breathwork, honest conversation, nature and shared rituals with other women. It is simple, human and surprisingly powerful.",
    ],
    img: "/images/bestbg.png",
    alt: "Women's circle with Rupali Surana at Touchwood Bliss, Igatpuri",
    caption: "When women gather without performing, something shifts.",
  },
  {
    id: "why-women-choose-group-retreats", short: "Why women choose retreats",
    h: "Why women are choosing group retreats over traditional getaways",
    ul: [
      "<strong>Connection over consumption:</strong> memories made through experience, not shopping or sightseeing.",
      "<strong>Zero planning stress:</strong> the stay, rhythm and activities are taken care of, so you can actually relax.",
      "<strong>A safe, women-only space:</strong> comfortable, respectful and free of judgement.",
      "<strong>Friendships that deepen:</strong> real talk bonds people faster than a restaurant table.",
      "<strong>Rest that works:</strong> slow mornings, nature and breathwork leave you refreshed rather than tired.",
    ],
    img: "/images/rupalimam.jpg",
    pos: "center 20%",
    alt: "Rupali Surana, Women's Harmony Coach and certified ice bath facilitator",
    caption: "Rupali holds each circle with warmth, structure and care.",
  },
  {
    id: "a-weekend-with-your-friends", short: "A friends getaway",
    h: "A friends getaway that is more than brunch",
    p: [
      "Looking for a <strong>friends retreat in Maharashtra</strong>? A day or weekend at Touchwood Bliss can include breathwork, a women's circle, time in nature and, if you choose, a short, guided ice bath. It is a <strong>women-only group getaway</strong> where laughter and vulnerability sit side by side.",
      "The ice bath is always optional and always at your own pace. If you have a health concern, please <strong>check with your doctor</strong> first.",
    ],
    img: "/images/slider/optimized/happy3.jpg",
    alt: "Friends sharing a moment of encouragement during a women's group retreat",
    caption: "Brave is easier together.",
  },
  {
    id: "why-touchwood-bliss", short: "Why Touchwood Bliss",
    h: "Why Touchwood Bliss is a favourite for ladies' group stays",
    p: [
      "If you are searching for the <strong>best resort in Igatpuri</strong> or a <strong>nature resort in Igatpuri</strong>, <strong>Touchwood Bliss Igatpuri</strong> offers a quiet, green setting in the Sahyadri hills. It is a thoughtful pick as a <strong>best group stay resort in Igatpuri</strong> and a lovely <strong>best resort for a friends getaway</strong>, where everyone can stay close and share the experience.",
      "For a quick escape, it is also among the <strong>best resorts for a weekend getaway near Mumbai</strong>, and an easy drive from Pune and Nashik too. Whether you want a <strong>luxury resort in Igatpuri</strong> feel or simply a peaceful base to reconnect, it is designed for slowing down.",
    ],
    img: "/images/women3.jpeg",
    alt: "Woman relaxing in the green hills of Igatpuri during a nature retreat",
    caption: "Mist, greenery and nothing to prove.",
  },
  {
    id: "how-to-plan", short: "How to plan yours",
    h: "How to plan your women's group retreat",
    ul: [
      "<strong>Pick your people:</strong> friends, sisters, colleagues or a book club.",
      "<strong>Choose your dates:</strong> a weekend or a one-day reset both work.",
      "<strong>Share your intention:</strong> rest, celebration, healing or just fun.",
      "<strong>Reach out:</strong> <a href=\"/contact\">contact Rupali</a> to shape the experience for your group.",
    ],
    after: [
      "Also read: <a href=\"/blogs/bridal-wellness-retreats-before-wedding\">Bridal Wellness Retreats</a> and <a href=\"/blogs/womens-circle-ice-bath-getaway-near-mumbai-and-nashik\">Braver Together: A Women's Circle Getaway</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy.</em>",
    ],
  },
];

const faqs = [
  { q: "What is a women's group retreat?", a: "A women's group retreat is a getaway where women come together for rest, connection and shared experiences such as breathwork, circles and time in nature, instead of a typical sightseeing holiday." },
  { q: "Is there a women's retreat in Igatpuri?", a: "Yes. Rupali Surana hosts women-centred experiences at Touchwood Bliss, Igatpuri, a short drive from Nashik and a comfortable weekend trip from Mumbai and Pune." },
  { q: "Can we book a women-only group getaway for friends?", a: "Yes. You can plan a private friends' retreat for your group. Get in touch with your preferred dates and group size." },
  { q: "Do I have to try the ice bath?", a: "No. The guided ice bath is optional, and you can fully enjoy the circle, breathwork and nature without it." },
  { q: "Can I join a group retreat alone?", a: "Absolutely. Many women arrive solo and leave with new friends in a warm, welcoming circle." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Sisterhood Experiences: Why Women Are Choosing Group Retreats Over Traditional Getaways"
      description={description}
      kicker="Sisterhood"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}
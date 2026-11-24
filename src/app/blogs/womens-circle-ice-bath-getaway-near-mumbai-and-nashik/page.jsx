import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "womens-circle-ice-bath-getaway-near-mumbai-and-nashik";
const image = "/images/slider/optimized/happy1.jpg";
const imageAlt = "Group of women laughing together at a women's wellness getaway at Touchwood Bliss, Igatpuri";
const description =
  "Plan a girls' getaway that is more than brunch. Discover why women feel braver together and how a women's circle with an ice bath at Touchwood Bliss, Igatpuri, near Mumbai, Nashik and Pune, deepens friendship and self-trust.";

export const metadata = blogMetadata({
  slug,
  title: "Women's Circle & Ice Bath Getaway Near Mumbai and Nashik | Harmony & Her",
  description,
  image,
  imageAlt,
  keywords: [
    "women's wellness getaway near Mumbai", "girls trip near Mumbai", "women's retreat near Nashik", "weekend getaway near Pune for women",
    "women's circle India", "sisterhood retreat", "ice bath for women", "group ice bath experience",
    "ice bath Igatpuri", "ice bath Touchwood Bliss", "ice bath near Nashik", "ice bath near Mumbai",
    "women's wellness retreat Igatpuri", "Women's Harmony Coach", "Rupali Surana", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "Think of the last time you laughed with your girlfriends until your stomach hurt, or cried with one of them and felt lighter afterwards. Women have always healed in circles. Today, between work and family, those circles often shrink to a group chat. At <strong>Touchwood Bliss, Igatpuri</strong>, Rupali Surana brings them back, with breathwork, honest conversation and a guided ice bath at the centre.",
    ],
  },
  {
    id: "why-women-heal-in-circles", short: "Why women heal in circles",
    h: "Why women feel braver together",
    p: [
      "Doing something that scares you is easier when someone beside you is doing it too. In a women's circle, <strong>nobody is performing</strong>. You are seen, heard and cheered on.",
      "Rupali holds a safe, non-judgemental space where every woman moves at her own pace. There is no competition and no \"right\" way to feel, only support.",
    ],
    img: "/images/bestbg.png",
    alt: "Women's circle with Rupali Surana at Touchwood Bliss, Igatpuri near Nashik",
    caption: "Courage is contagious, and so is kindness.",
  },
  {
    id: "what-a-getaway-includes", short: "What a getaway includes",
    h: "What a women's circle and ice bath day can look like",
    ul: [
      "<strong>Arrival and opening circle:</strong> settle in, meet each other and set a gentle intention.",
      "<strong>Breathwork:</strong> simple techniques that calm the nervous system and prepare you for the cold.",
      "<strong>The guided ice bath:</strong> short, supported and entirely at your pace, with Rupali beside you.",
      "<strong>Sharing circle:</strong> warm drinks, honest words and the quiet pride of having done something brave.",
      "<strong>Rest and nature:</strong> time to wander, reflect and breathe in the Sahyadri air.",
    ],
    img: "/images/rupalimam.jpg",
    pos: "center 20%",
    alt: "Rupali Surana, internationally certified ice bath facilitator and Women's Harmony Coach",
    caption: "Rupali guides each woman and each circle personally.",
  },
  {
    id: "who-should-come-together", short: "Who it is for",
    h: "Who should bring whom?",
    ul: [
      "<strong>Best friends</strong> who want a getaway with meaning.",
      "<strong>Sisters, mothers and daughters</strong> who want a shared memory.",
      "<strong>Colleagues and women leaders</strong> looking for a team experience that builds real trust.",
      "<strong>A solo traveller</strong> who wants to meet warm, like-minded women.",
    ],
    after: [
      "Everyone is screened for safety first, and we ask that you <strong>check with your doctor before trying cold water therapy</strong> if you have any health concern.",
    ],
    img: "/images/slider/optimized/happy3.jpg",
    alt: "Friends sharing a moment of encouragement before a guided ice bath",
    caption: "Come as you are. Leave a little braver.",
  },
  {
    id: "plan-your-getaway", short: "Plan your getaway",
    h: "Plan your weekend away from the city",
    p: [
      "<strong>Touchwood Bliss in Igatpuri</strong> sits among misty hills, about a short drive from <strong>Nashik, Mumbai and Pune</strong>, making it ideal for a one-day reset or a restful weekend with your people.",
    ],
    img: "/images/women3.jpeg",
    alt: "Woman enjoying the peaceful hills of Igatpuri during a wellness getaway",
  },
];

const faqs = [
  { q: "Can we book a private ice bath experience for a group of friends?", a: "Yes. Rupali Surana hosts small women's groups at Touchwood Bliss, Igatpuri. Get in touch to plan dates and group size." },
  { q: "Is the ice bath compulsory in a women's circle?", a: "No. You always choose how much you take part in, and you can step out of the water whenever you wish." },
  { q: "Is Igatpuri easy to reach from Mumbai, Nashik and Pune?", a: "Yes. Igatpuri is a scenic drive from all three cities, which makes it a popular choice for a weekend or one-day women's wellness getaway." },
  { q: "Can I come alone and still feel part of the group?", a: "Absolutely. Many women join solo and leave with new friends. The circle is warm, welcoming and judgement-free." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Braver Together: Why a Women's Circle and Ice Bath Getaway Is the Girls' Trip You Need"
      description={description}
      kicker="Sisterhood and Getaways"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

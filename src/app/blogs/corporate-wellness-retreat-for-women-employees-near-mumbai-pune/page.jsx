import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "corporate-wellness-retreat-for-women-employees-near-mumbai-pune";
const image = "/images/best3.JPG";
const imageAlt = "Women colleagues relaxing together at a corporate wellness retreat in Igatpuri";
const description =
  "Planning a corporate wellness retreat for women employees? Learn what to include, how to plan it and what to ask before you book. A team retreat in Igatpuri at Touchwood Bliss, near Mumbai, Pune and Nashik.";

export const metadata = blogMetadata({
  slug,
  title: "Corporate Wellness Retreat for Women Employees Near Mumbai & Pune | Touchwood Bliss",
  description,
  image,
  imageAlt,
  keywords: [
    "corporate wellness retreat", "corporate retreat for women employees", "corporate offsite near Mumbai",
    "corporate offsite near Pune", "team retreat in Igatpuri", "team building for women",
    "women leadership retreat", "employee wellness program India", "burnout prevention for employees",
    "corporate group stay Igatpuri", "retreat in Igatpuri", "group wellness retreat",
    "Touchwood Bliss", "best resort in Igatpuri", "best resort near Mumbai",
    "Rupali Surana", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "Most offsites follow the same script: a conference room, a long agenda and a dinner everyone is too tired to enjoy. Meanwhile your women employees are often carrying the heaviest invisible load: deadlines, family duties and the pressure to always seem fine. A <strong>corporate wellness retreat for women</strong> offers something different. It gives your team space to rest, connect and return clearer. This guide shows you how to plan one near Mumbai, Pune or Nashik, at <strong>Touchwood Bliss, Igatpuri</strong>.",
    ],
  },
  {
    id: "why-it-matters", short: "Why it matters",
    h: "Why invest in a women-focused team retreat",
    ul: [
      "<strong>Burnout prevention:</strong> rest and recovery protect your people before exhaustion turns into resignation.",
      "<strong>Stronger relationships:</strong> shared experiences build trust faster than slide decks do.",
      "<strong>Women's leadership:</strong> a safe, women-only space helps emerging leaders speak up and support one another.",
      "<strong>Retention and morale:</strong> teams that feel cared for tend to feel more loyal and engaged.",
      "<strong>A reset for the whole group:</strong> people return with clearer heads and better communication.",
    ],
    img: "/images/women2.jpeg",
    alt: "Women colleagues sharing a relaxed moment during a team wellness retreat",
    caption: "Connection at work starts with feeling safe to be human.",
  },
  {
    id: "what-to-include", short: "What to include",
    h: "What a good corporate wellness retreat includes",
    ul: [
      "<strong>Arrival and opening circle:</strong> an unhurried start that sets the tone.",
      "<strong>Breathwork and stress tools:</strong> simple practices your team can use at their desks on Monday.",
      "<strong>Facilitated women's circle:</strong> honest, confidential conversation guided by Rupali Surana.",
      "<strong>Optional guided ice bath:</strong> short, supported and never compulsory. A bonding challenge, not a competition.",
      "<strong>Free time in nature:</strong> walks, rest and space to switch off.",
      "<strong>Closing intention:</strong> each person leaves with one small commitment to herself.",
    ],
    img: "/images/rupalimam.jpg",
    pos: "center 20%",
    alt: "Rupali Surana, Women's Harmony Coach and certified ice bath facilitator",
    caption: "Rupali designs each retreat around your team's real needs.",
  },
  {
    id: "why-igatpuri", short: "Why Igatpuri",
    h: "Why Igatpuri works for a corporate offsite",
    p: [
      "Igatpuri is cool, green and quiet, which is exactly what a hectic team needs. <strong>Touchwood Bliss</strong> is a comfortable drive from <strong>Mumbai, Pune and Nashik</strong>, so a one-day reset or an overnight stay does not need heavy logistics. For companies searching for a <strong>corporate offsite near Mumbai</strong> or a <strong>team retreat in Igatpuri</strong>, it keeps travel time short and focus time long.",
    ],
    img: "/images/best1.jpg",
    alt: "Peaceful hills of Igatpuri, a calm setting for a corporate wellness retreat",
    caption: "Distance from the desk makes a real difference.",
  },
  {
    id: "planning-checklist", short: "Planning checklist",
    h: "Planning checklist for HR and team leads",
    ul: [
      "<strong>Define the goal:</strong> burnout reset, team bonding, leadership or a celebration such as Women's Day?",
      "<strong>Decide the format:</strong> one-day or overnight, and how many participants.",
      "<strong>Keep it voluntary:</strong> every activity should be optional, especially the ice bath.",
      "<strong>Plan for health:</strong> ask participants to check with their doctor if they have any condition.",
      "<strong>Arrange transport and dates:</strong> choose midweek or weekend based on your team's availability.",
      "<strong>Set up follow-up:</strong> a short check-in a few weeks later helps the learning stick.",
    ],
    img: "/images/slider/optimized/happy5.jpg",
    alt: "Team of women planning and laughing together during a wellness retreat",
    caption: "A little planning keeps the day relaxed.",
  },
  {
    id: "enquire", short: "Enquire for your team",
    h: "What to share when you enquire",
    p: [
      "To receive a retreat plan shaped around your team, <a href=\"/contact\">get in touch</a> and share: your <strong>company or team name</strong>, the <strong>number of participants</strong>, your <strong>preferred dates</strong>, whether you want a <strong>day or overnight</strong> experience, and your <strong>main goal</strong>. Rupali and the team will take it from there.",
      "You may also like <a href=\"/blogs/sisterhood-experiences-womens-group-retreats\">Sisterhood Experiences: Why Women Are Choosing Group Retreats</a> and <a href=\"/blogs/burnout-reset-for-working-women-near-mumbai-pune-nashik\">Burnout Reset for Working Women</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy.</em>",
    ],
  },
];

const faqs = [
  { q: "What is a corporate wellness retreat for women?", a: "It is a short offsite designed around rest, connection and wellbeing for women employees, usually combining breathwork, facilitated circles and time in nature instead of a conventional meeting-style offsite." },
  { q: "Is there a good corporate offsite option near Mumbai and Pune?", a: "Igatpuri is a popular choice because it is cool, green and within comfortable driving distance of Mumbai, Pune and Nashik. Rupali Surana hosts group experiences at Touchwood Bliss, Igatpuri." },
  { q: "Is the ice bath compulsory for employees?", a: "No. The guided ice bath is optional, and everyone can join the breathwork, circle and nature time without it." },
  { q: "How many participants can we bring?", a: "Group sizes vary. Share your team size and preferred dates through the contact page and the experience can be shaped to fit." },
  { q: "Can we do a one-day retreat instead of an overnight stay?", a: "Yes. Many teams begin with a one-day reset. Mention your preference when you enquire and a plan can be suggested." },
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Corporate Wellness Retreat for Women Employees: A Planning Guide for Teams Near Mumbai and Pune"
      description={description}
      kicker="Corporate Wellness"
      readTime="7 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

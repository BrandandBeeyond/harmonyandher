import BlogArticle, { blogMetadata } from "../../components/BlogArticle";
import ScrollReveal from "../../components/ScrollReveal";

const slug = "birthday-getaway-for-women-near-mumbai-pune";
const image = "/images/birthday-getaway-1.webp";
const imageAlt = "Group of women smiling together outdoors in the hills of Igatpuri at a women's celebration retreat";
const description =
  "Turning 30, 40 or 50? Skip the crowded dinner and celebrate with a birthday getaway for women: breathwork, a women's circle, nature and an optional guided ice bath at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.";

export const metadata = blogMetadata({
  slug,
  title: "Birthday Getaway for Women Near Mumbai & Pune: Celebrate Differently | Touchwood Bliss",
  description,
  image,
  imageAlt,
  keywords: [
    "birthday getaway for women", "birthday celebration near Mumbai", "milestone birthday retreat",
    "30th 40th 50th birthday getaway", "girls birthday trip near Pune", "resort for celebrations in Igatpuri",
    "best resort for friends getaway", "best resort for group stays in Igatpuri", "women's retreat in Igatpuri",
    "best resort for weekend getaway near Mumbai", "Touchwood Bliss", "ice bath Igatpuri",
    "Rupali Surana", "Women's Harmony Coach", "Harmony & Her",
  ],
});

const sections = [
  {
    p: [
      "Another birthday dinner, another cake in a noisy restaurant, another round of photos for people you barely see. If you are turning <strong>30, 40, 50</strong> or any age that feels like a milestone, you may be craving something different: a celebration that leaves you feeling <strong>seen, rested and proud</strong>, not just full of cake. A <strong>birthday getaway for women</strong> with your closest friends is one way to do that, and <strong>Touchwood Bliss in Igatpuri</strong> is a calm place to begin.",
    ],
  },
  {
    id: "why-milestones-feel-heavy", short: "Why milestones feel heavy",
    h: "Why milestone birthdays can feel heavy, and how to turn that around",
    p: [
      "Big birthdays often come with a quiet question: <em>\"What have I done with my time?\"</em> Many women feel pressure to be somewhere else in life, while also looking after everyone around them. A celebration built on rest, reflection and friendship gives that feeling somewhere to go.",
    ],
    ul: [
      "<strong>Reflect:</strong> look back at what you are proud of, not just what is left to do.",
      "<strong>Release:</strong> let go of one expectation you have been carrying for years.",
      "<strong>Reconnect:</strong> spend unhurried time with the women who know your whole story.",
      "<strong>Reset:</strong> start the next year feeling calmer and clearer.",
    ],
    img: "/images/birthday-getaway-1.webp",
    alt: "Women sitting together outdoors as Rupali Surana addresses the group in Igatpuri",
    caption: "The best gift for a milestone birthday is time with the right people.",
  },
  {
    id: "ideas-for-the-day", short: "Ideas for the day",
    h: "What a birthday retreat day can include",
    p: [
      "Everything below is flexible. Rupali Surana, Women's Harmony Coach, shapes the day around your group and what the birthday woman wants most.",
    ],
    ul: [
      "<strong>Welcome circle:</strong> each friend shares one word or one memory about the birthday woman.",
      "<strong>Breathwork and gentle movement:</strong> simple, beginner-friendly practices to settle in together.",
      "<strong>Intention setting:</strong> the birthday woman writes what she wants for her next year.",
      "<strong>Optional guided ice bath:</strong> a short, supported moment of courage that many groups cheer on together. It is offered to adult women after health screening and is always your choice.",
      "<strong>Nature time and a shared meal:</strong> walks in the Sahyadri hills, a long lunch and a small cake, if you like.",
      "<strong>Closing circle:</strong> friends read notes or blessings for the year ahead.",
    ],
    img: "/images/birthday-getaway-2.webp",
    pos: "center 30%",
    alt: "Facilitator supporting a woman during a guided ice bath beside the pool at Touchwood Bliss, Igatpuri",
    caption: "A guided ice bath can be a brave, memorable part of the day. It is optional.",
  },
  {
    id: "plan-it-in-five-steps", short: "Plan it in 5 steps",
    h: "Plan it in five simple steps",
    ul: [
      "<strong>1. Choose the date:</strong> pick a weekend close to the birthday, ideally three to four weeks ahead.",
      "<strong>2. Pick the guest list:</strong> a small group of close friends works best for honest conversation.",
      "<strong>3. Decide the format:</strong> a day retreat or an overnight stay.",
      "<strong>4. Share the details:</strong> tell guests what to bring, what is optional and to check with their doctor if they have a health concern.",
      "<strong>5. Plan one surprise:</strong> a letter, a playlist or a slideshow of memories to close the day.",
    ],
    img: "/images/birthday-getaway-3.webp",
    alt: "Facilitator guiding a woman through a supported breathwork exercise on the lawn at Touchwood Bliss",
    caption: "Guided, supported and never rushed.",
  },
  {
    id: "why-touchwood-bliss", short: "Why Touchwood Bliss",
    h: "Why Igatpuri for a birthday celebration",
    p: [
      "Searching for a <strong>resort for celebrations in Igatpuri</strong>, the <strong>best resort for a friends getaway</strong> or a <strong>weekend getaway near Mumbai</strong>? <strong>Touchwood Bliss</strong> offers a calm, green setting in the hills, a comfortable drive from <strong>Mumbai, Pune and Nashik</strong>. It is a good fit for small groups who want space to talk, rest and celebrate without a crowd.",
      "To plan your celebration, <a href=\"/contact\">get in touch</a> with the birthday date, the number of guests and what you hope to feel, and the team will help you shape the day. You may also like <a href=\"/blogs/sisterhood-experiences-womens-group-retreats\">Sisterhood Experiences: Why Women Are Choosing Group Retreats</a>.",
      "<em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy.</em>",
    ],
  },
];

const faqs = [
  { q: "What is a good birthday celebration idea for women near Mumbai?", a: "A day or weekend retreat with close friends is a meaningful alternative to a dinner. Igatpuri is a comfortable drive from Mumbai, Pune and Nashik and offers breathwork, a women's circle, nature time and an optional guided ice bath." },
  { q: "Can we celebrate a milestone birthday at Touchwood Bliss?", a: "Yes. Small groups can plan a celebration retreat by arrangement. Share the date, group size and what you would like through the contact page." },
  { q: "Is the ice bath compulsory for the birthday group?", a: "No. The guided ice bath is optional and offered to adult women after health screening. Everyone can enjoy the other activities without it." },
  { q: "How early should we plan a birthday getaway?", a: "Three to four weeks ahead is a good guide, and earlier for weekends or festival periods." },
  { q: "How many friends should we invite?", a: "A small, close group tends to work best for honest conversation. Contact the team to discuss what is possible for your date." },
];

export default function Page() {
  return (
    <ScrollReveal>
      <BlogArticle
        slug={slug}
        headline="Turning 30, 40 or 50? Celebrate Differently with a Birthday Getaway for Women"
        description={description}
        kicker="Celebrations"
        readTime="6 min read"
        image={image}
        imageAlt={imageAlt}
        sections={sections}
        faqs={faqs}
      />
    </ScrollReveal>
  );
}

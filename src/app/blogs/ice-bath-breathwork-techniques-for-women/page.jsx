import BlogArticle, { blogMetadata } from "../../components/BlogArticle";

const slug = "ice-bath-breathwork-techniques-for-women";
const image = "/images/slider/optimized/happy1.jpg";
const imageAlt = "Woman practising calm breathwork before an ice bath at Touchwood Bliss, Igatpuri";
const description =
  "Learn four simple breathwork techniques that help women stay calm in an ice bath, from slow exhales to box breathing, with guidance from Rupali Surana at Touchwood Bliss, Igatpuri.";

export const metadata = blogMetadata({
  slug,
  title: "Breathwork for Ice Baths: 4 Techniques Every Woman Should Know | Rupali Surana",
  description,
  image,
  imageAlt,
  keywords: ["ice bath breathwork", "breathing techniques for ice bath", "ice bath for women", "ice bath Igatpuri", "ice bath Touchwood Bliss", "ice bath near Nashik", "ice bath near Mumbai", "Rupali Surana", "Harmony & Her"],
});

const sections = [
  {
    "p": [
      "In an ice bath, your breath is your anchor. The cold decides nothing for you; your breathing decides how you meet it. With the right technique, the first sharp moments soften into calm. This is the foundation Rupali Surana teaches at <strong>Touchwood Bliss, Igatpuri</strong>."
    ]
  },
  {
    "id": "slow-exhale",
    "short": "1. The long exhale",
    "h": "1. The long exhale",
    "p": [
      "Cold water makes the body want to gasp and breathe fast. A long, slow exhale tells your nervous system that you are safe.",
      "Breathe in gently through the nose for about four counts, then let the breath out through softly pursed lips for six to eight counts. Make the out-breath longer than the in-breath."
    ],
    "img": "/images/slider/optimized/happy5.jpg",
    "alt": "Woman breathing slowly with eyes closed before an ice bath",
    "caption": "A longer exhale is the simplest way to settle the body."
  },
  {
    "id": "box-breathing",
    "short": "2. Box breathing",
    "h": "2. Box breathing",
    "p": [
      "Box breathing gives a busy mind something steady to follow. It works well while you wait at the edge of the tub."
    ],
    "ul": [
      "Inhale for <strong>4 counts</strong>.",
      "Hold gently for <strong>4 counts</strong>.",
      "Exhale for <strong>4 counts</strong>.",
      "Hold for <strong>4 counts</strong>, then repeat."
    ],
    "after": [
      "Never force the holds. If you feel strained, simply shorten the count."
    ]
  },
  {
    "id": "belly-breathing",
    "short": "3. Belly breathing",
    "h": "3. Belly breathing",
    "p": [
      "Place one hand on your belly and one on your heart. Breathe so that the belly rises first, then the chest. Slow belly breathing keeps the breath low and unhurried, which helps you avoid the shallow, fast breathing that cold can trigger."
    ],
    "img": "/images/women3.jpeg",
    "alt": "Woman with a hand on her belly practising belly breathing",
    "caption": "Let the belly lead and the shoulders stay soft."
  },
  {
    "id": "humming-breath",
    "short": "4. Humming breath",
    "h": "4. The humming breath",
    "p": [
      "On each exhale, hum softly, like a quiet bee. The gentle vibration extends the out-breath naturally and gives your attention a soothing place to rest. Many women find this the most comforting technique when the cold feels intense."
    ]
  },
  {
    "id": "practice-before",
    "short": "Practise before the day",
    "h": "Practise before the day",
    "p": [
      "Try one technique for five minutes each morning, long before your ice bath. When the cold arrives, your body will already know the way back to calm. Rupali guides every woman through this at the retreat, so you are never alone in it."
    ],
    "img": "/images/best3.JPG",
    "alt": "Rupali Surana guiding a women's breathwork circle at Touchwood Bliss"
  }
];

const faqs = [
  {
    "q": "Which breathing technique is best for an ice bath?",
    "a": "The long exhale is the easiest place to start. Many women then add box breathing or humming once they feel comfortable."
  },
  {
    "q": "Should I hold my breath in an ice bath?",
    "a": "No. Avoid breath holds in cold water. Keep the breath slow and steady, and always enter with a trained facilitator."
  },
  {
    "q": "Can I practise these techniques at home?",
    "a": "Yes, you can practise breathing on dry land any time. Keep ice baths themselves for guided sessions."
  },
  {
    "q": "Where can I learn ice bath breathwork near Nashik or Mumbai?",
    "a": "Rupali Surana guides women through breathwork and ice baths at Touchwood Bliss, Igatpuri, reachable from Nashik, Mumbai and Pune."
  }
];

export default function Page() {
  return (
    <BlogArticle
      slug={slug}
      headline="Breathwork for Ice Baths: 4 Techniques Every Woman Should Know"
      description={description}
      kicker="Breathwork"
      readTime="6 min read"
      image={image}
      imageAlt={imageAlt}
      sections={sections}
      faqs={faqs}
    />
  );
}

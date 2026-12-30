import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Women's Wellness Blog: Ice Bath, Breathwork & Harmony | Harmony & Her",
  description:
    "Honest reads on ice bath therapy, breathwork, burnout, midlife and women's wellness retreats in Igatpuri near Nashik, Mumbai and Pune, by Rupali Surana at Touchwood Bliss.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "The Harmony Journal | Harmony & Her",
    description: "Women's wellness blogs by Rupali Surana, Touchwood Bliss, Igatpuri.",
    url: "/blogs",
    type: "website",
  },
};

export default function BlogsPage() {
  return (
    <main className="blogs-page">
      <section className="blogs-hero">
        <Navbar />
        <div className="blogs-hero-inner">
          <p className="blogs-kicker">The Harmony Journal</p>
          <h1>Blogs</h1>
          <p>
            Reflections, tools and honest conversations for women building a
            life that feels as good as it looks.
          </p>
        </div>
      </section>

      <section className="blogs-content" aria-labelledby="latest-story-title">
        <div className="blogs-section-heading">
          <p className="blogs-kicker">From the journal</p>
          <h2>Ideas to help you return to yourself.</h2>
        </div>

                <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/worth-it/lawn-session.webp"
              alt="Guided women's session on the lawn at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Buyer's Guide</span>
              <span>6 min read</span>
            </div>
            <h2>Is a wellness retreat worth it? Seven honest questions before you book.</h2>
            <p>
              What to ask about guides, safety, inclusions and setting before choosing a women&apos;s retreat.
            </p>
            <p>
              A women&apos;s retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/is-a-wellness-retreat-worth-it-for-women">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/yoga-lawn/seated-calm.webp"
              alt="Woman meditating on a yoga mat at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Morning Yoga</span>
              <span>6 min read</span>
            </div>
            <h2>Morning yoga retreat for women: a gentle day on the lawn in Igatpuri.</h2>
            <p>
              Beginner-friendly movement, breath and stillness, near Mumbai, Pune and Nashik.
            </p>
            <p>
              A women&apos;s retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/morning-yoga-retreat-for-women-near-mumbai">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/ice-emotions/joy-in-ice.webp"
              alt="Smiling woman during a guided ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Cold Water</span>
              <span>6 min read</span>
            </div>
            <h2>Why women feel lighter after an ice bath: the emotional side of cold water.</h2>
            <p>
              Pride, clarity and release: what women describe, and why a supported setting matters.
            </p>
            <p>
              A women&apos;s retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/emotional-benefits-of-ice-bath-for-women">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/ice-bath-steps/pool-hills.webp"
              alt="Guided ice bath for women at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Ice Bath Guide</span>
              <span>6 min read</span>
            </div>
            <h2>Your first guided ice bath: a step-by-step guide for women.</h2>
            <p>
              From breathwork and nerves to calm, with safety notes and a short resort video.
            </p>
            <p>
              A women&apos;s retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/ice-bath-experience-for-women-igatpuri-step-by-step">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/first-retreat/host-welcome.webp"
              alt="Rupali Surana welcoming women at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>First-Timer Guide</span>
              <span>6 min read</span>
            </div>
            <h2>Your first women&apos;s retreat: what to pack and what to expect.</h2>
            <p>
              Nerves, packing list and a typical day, explained simply for first-timers.
            </p>
            <p>
              A women&apos;s retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/first-womens-retreat-what-to-pack-and-expect">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/breathwork/breath-guide.webp"
              alt="Guided breathwork for women at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Breathwork</span>
              <span>6 min read</span>
            </div>
            <h2>Breathwork retreat for women: what really happens in a guided session.</h2>
            <p>
              What breathwork is, who it helps and how a guided session feels.
            </p>
            <p>
              A women&apos;s retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/breathwork-retreat-for-women-near-mumbai">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy2.jpg"
              alt="Rested woman smiling at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Better Sleep</span>
              <span>6 min read</span>
            </div>
            <h2>Cannot sleep? Why it happens and how a retreat can help you rest again.</h2>
            <p>
              Seven gentle evening habits plus a calming retreat of breathwork, nature and sisterhood.
            </p>
            <p>
              A women&apos;s retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/better-sleep-for-women-retreat-igatpuri">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/harmony-retreat/group1.jpg"
              alt="Women together at a self-love retreat at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Self-Love</span>
              <span>7 min read</span>
            </div>
            <h2>Self-Love: seven meaningful celebration ideas for companies and communities.</h2>
            <p>
              Seven everyday ways to practise it, and a retreat built around breathwork, healing and sisterhood.
            </p>
            <p>
              A women&apos;s retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/self-love-retreat-for-women-igatpuri">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/best3.JPG"
              alt="Woman meditating quietly outdoors, taking a pause from a busy working life"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Women Founders</span>
              <span>7 min read</span>
            </div>
            <h2>Women Founders: seven meaningful celebration ideas for companies and communities.</h2>
            <p>
              Why founders burn out quietly, five habits that protect your energy and a one-day reset.
            </p>
            <p>
              A founders' retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/retreat-for-women-founders-and-entrepreneurs">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/women2.jpeg"
              alt="Woman breathing calmly with her phone set aside"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Digital Detox</span>
              <span>7 min read</span>
            </div>
            <h2>Digital Detox: seven meaningful celebration ideas for companies and communities.</h2>
            <p>
              Seven signs of phone overload, a five-step detox and a weekend reset in the hills.
            </p>
            <p>
              A screen-free retreat at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/digital-detox-weekend-for-women-near-mumbai">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/birthday-getaway-1.webp"
              alt="Group of women smiling together at a celebration retreat in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Celebrations</span>
              <span>6 min read</span>
            </div>
            <h2>Celebrations: seven meaningful celebration ideas for companies and communities.</h2>
            <p>
              A day of breathwork, nature, friendship and an optional ice bath, planned in five simple steps.
            </p>
            <p>
              Celebrate at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/birthday-getaway-for-women-near-mumbai-pune">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/reset-choice-1.webp"
              alt="Woman with a calm smile during a guided ice bath at a wellness retreat in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Choosing Your Reset</span>
              <span>6 min read</span>
            </div>
            <h2>Wellness retreat vs spa day vs holiday: which reset is right for you?</h2>
            <p>
              A side-by-side comparison and a simple three-question guide to choosing your next break.
            </p>
            <p>
              Women&apos;s retreats at Touchwood Bliss, Igatpuri, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/wellness-retreat-vs-spa-day-vs-holiday-which-reset-is-right-for-you">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/day-at-touchwood-1.webp"
              alt="Woman smiling during a guided ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Inside the Retreat</span>
              <span>7 min read</span>
            </div>
            <h2>A day at Touchwood Bliss: what a women&apos;s retreat in Igatpuri really looks like.</h2>
            <p>
              An hour-by-hour look at breathwork, the optional ice bath, nature and the closing circle.
            </p>
            <p>
              Easy to reach from Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/a-day-at-touchwood-bliss-womens-day-retreat-igatpuri">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/new-year-reset-1.webp"
              alt="Three women with arms open wide, welcoming a fresh start"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>New Year Reset</span>
              <span>7 min read</span>
            </div>
            <h2>Forget the resolutions: a gentler New Year reset for women in 2027.</h2>
            <p>
              One intention word, three tiny habits and a list of what to stop doing.
            </p>
            <p>
              Begin the year with a women&apos;s retreat at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/new-year-reset-for-women-2027-wellness-retreat-near-mumbai-pune">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/facilitator-certified-1.webp"
              alt="Framed ice bath facilitator and first aid certificates of Rupali Surana"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Safety and Trust</span>
              <span>7 min read</span>
            </div>
            <h2>Is it safe? Seven questions to ask before booking an ice bath with any facilitator.</h2>
            <p>
              Certification, first aid, screening and aftercare: what a trained, women-centred facilitator should offer.
            </p>
            <p>
              A guided ice bath with Rupali Surana at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/how-to-choose-a-safe-certified-ice-bath-facilitator-india">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/meditation-morning-1.webp"
              alt="Woman meditating with eyes closed, practising morning meditation"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Meditation and Mindfulness</span>
              <span>7 min read</span>
            </div>
            <h2>Too busy to meditate? Five simple practices for women who never sit still.</h2>
            <p>
              From a two-minute reset to a body scan, simple meditation you can start tomorrow morning.
            </p>
            <p>
              Go deeper at a meditation and yoga retreat at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/morning-meditation-for-busy-women-retreat-near-mumbai-pune">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy6.jpg"
              alt="Mother and daughter practising yoga together at a retreat in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Mothers and Daughters</span>
              <span>6 min read</span>
            </div>
            <h2>A weekend two generations remember: the mother-daughter wellness retreat.</h2>
            <p>
              Yoga, meditation and honest conversation that bring mothers and daughters closer.
            </p>
            <p>
              A women&apos;s retreat in Igatpuri at Touchwood Bliss, near Mumbai and Pune.
            </p>
            <Link className="blog-read-more" href="/blogs/mother-daughter-wellness-retreat-near-mumbai-pune">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/best3.JPG"
              alt="Women colleagues at a corporate wellness retreat in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Corporate Wellness</span>
              <span>7 min read</span>
            </div>
            <h2>Corporate wellness retreat for women employees: a planning guide for teams near Mumbai and Pune.</h2>
            <p>
              What to include, how to plan it and what to ask before you book a team retreat.
            </p>
            <p>
              A corporate offsite in Igatpuri at Touchwood Bliss.
            </p>
            <Link className="blog-read-more" href="/blogs/corporate-wellness-retreat-for-women-employees-near-mumbai-pune">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy8.jpg"
              alt="Women sharing tea and conversation during a group wellness retreat in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Group Retreats</span>
              <span>6 min read</span>
            </div>
            <h2>The conversation that started with a cup of tea and changed the entire weekend.</h2>
            <p>
              How one honest moment turns a group wellness retreat into something lasting.
            </p>
            <p>
              A retreat in Igatpuri at Touchwood Bliss, near Mumbai, Pune and Nashik.
            </p>
            <Link className="blog-read-more" href="/blogs/group-wellness-retreat-igatpuri-conversation-over-tea">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy2.jpg"
              alt="Bride-to-be and friends at a bridal wellness retreat in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Bridal Wellness</span>
              <span>7 min read</span>
            </div>
            <h2>Bridal wellness retreats: a new way to celebrate the journey before the wedding.</h2>
            <p>
              Why brides are choosing calm, connection and a women&apos;s circle over a loud pre-wedding party.
            </p>
            <p>
              A bridal group getaway near Mumbai, at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/bridal-wellness-retreats-before-wedding">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy7.jpg"
              alt="Women sharing a warm moment at a sisterhood retreat in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Sisterhood</span>
              <span>6 min read</span>
            </div>
            <h2>Sisterhood experiences: why women are choosing group retreats over traditional getaways.</h2>
            <p>
              Less planning, more connection. Discover why women-only group getaways are rising.
            </p>
            <p>
              A ladies getaway near Mumbai, Pune and Nashik, at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/sisterhood-experiences-womens-group-retreats">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy3.jpg"
              alt="Working woman relaxing in nature at a wellness retreat in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Burnout and Recovery</span>
              <span>6 min read</span>
            </div>
            <h2>Burnout reset for working women: a weekend away near Mumbai, Pune and Nashik.</h2>
            <p>
              Know the signs of burnout and discover how breathwork, nature and a women&apos;s circle can help you recharge.
            </p>
            <p>
              A restorative weekend with Rupali Surana at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/burnout-reset-for-working-women-near-mumbai-pune-nashik">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy5.jpg"
              alt="Woman smiling calmly after a guided ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Safety and Myths</span>
              <span>6 min read</span>
            </div>
            <h2>5 ice bath myths women believe (and what&apos;s actually true).</h2>
            <p>
              Is it safe? Do you need to be fit? We bust the most common myths so you can decide with confidence.
            </p>
            <p>
              Guided, women-centred ice baths at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/ice-bath-myths-women-safety-guide">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy5.jpg"
              alt="Woman in midlife feeling calm after a guided ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Midlife and Menopause</span>
              <span>7 min read</span>
            </div>
            <h2>Your body changed the rules: cold water therapy for women in midlife and menopause.</h2>
            <p>
              Explore how gentle, guided cold water therapy helps women in perimenopause and menopause feel calmer, clearer and more in control.
            </p>
            <p>
              Women-centred wellness with Rupali Surana at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/cold-water-therapy-for-women-in-midlife-and-menopause">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy6.jpg"
              alt="Mother feeling refreshed after a guided ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Mothers and Burnout</span>
              <span>6 min read</span>
            </div>
            <h2>Mom burnout is real: how a few minutes in the cold can give busy mothers a reset.</h2>
            <p>
              For every mother running on empty, a few guided minutes can become a pause that is only hers.
            </p>
            <p>
              A restorative break near Mumbai, Nashik and Pune.
            </p>
            <Link className="blog-read-more" href="/blogs/ice-bath-for-busy-moms-burnout-recovery">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy1.jpg"
              alt="Women laughing together at a women&apos;s wellness getaway in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Sisterhood and Getaways</span>
              <span>6 min read</span>
            </div>
            <h2>Braver together: why a women&apos;s circle and ice bath getaway is the girls&apos; trip you need.</h2>
            <p>
              Discover why women feel braver in a circle and how to plan a meaningful getaway with your people.
            </p>
            <p>
              A women&apos;s wellness getaway near Mumbai and Nashik, at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/womens-circle-ice-bath-getaway-near-mumbai-and-nashik">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy1.jpg"
              alt="Woman practising calm breathwork before an ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Breathwork</span>
              <span>6 min read</span>
            </div>
            <h2>Breathwork for Ice Baths: 4 Techniques Every Woman Should Know</h2>
            <p>
              Learn four simple breathwork techniques that help women stay calm in an ice bath, from slow exhales to box breathing, with guidance from Rupali Surana at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/ice-bath-breathwork-techniques-for-women">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy7.jpg"
              alt="Woman getting ready for her first guided ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>First Ice Bath</span>
              <span>7 min read</span>
            </div>
            <h2>How to Prepare for Your First Ice Bath: A Woman&apos;s Checklist</h2>
            <p>
              Your complete guide to preparing for a first guided ice bath: what to wear, what to eat, how to calm nerves and when to speak to your doctor.
            </p>
            <Link className="blog-read-more" href="/blogs/how-to-prepare-for-your-first-ice-bath-igatpuri">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy8.jpg"
              alt="Woman feeling refreshed and energised after a guided ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Energy and Rest</span>
              <span>6 min read</span>
            </div>
            <h2>Ice Baths, Sleep and Energy: What Women Often Notice</h2>
            <p>
              Many women say guided ice baths leave them feeling energised and calmer.
            </p>
            <Link className="blog-read-more" href="/blogs/ice-bath-for-better-sleep-and-energy-for-women">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/women1.png"
              alt="A woman pausing for herself before ice bath therapy in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Women&apos;s Self-Care</span>
              <span>6 min read</span>
            </div>
            <h2>The woman who always says &quot;I&apos;m fine&quot;: finding a moment for herself through ice bath therapy.</h2>
            <p>
              For every woman who puts herself last, a few guided minutes in the cold can become a moment that is only hers.
            </p>
            <p>
              Ice bath therapy for women with Rupali Surana at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/ice-bath-therapy-for-women-in-igatpuri">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy3.jpg"
              alt="A woman preparing for a guided ice bath at a women&apos;s wellness retreat in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Women&apos;s Wellness</span>
              <span>6 min read</span>
            </div>
            <h2>The invisible weight women carry: can cold water become a moment of release?</h2>
            <p>
              Explore how guided cold water therapy helps women set down the mental load, even for a few minutes.
            </p>
            <p>
              A women&apos;s wellness retreat near Mumbai and Nashik, at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/womens-wellness-retreat-in-igatpuri-ice-bath-therapy">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy4.jpg"
              alt="A woman smiling during her first ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>First Ice Bath</span>
              <span>6 min read</span>
            </div>
            <h2>What does your mind say when your body says no? A woman&apos;s first ice bath challenge.</h2>
            <p>
              From the body&apos;s first &quot;no&quot; to a calm &quot;I can&quot;, here is what your first guided ice bath really feels like.
            </p>
            <p>
              Begin with Rupali Surana at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/first-ice-bath-experience-for-women-touchwood-bliss">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy4.jpg"
              alt="A woman experiencing an ice bath with support"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Women&apos;s Wellness</span>
              <span>8 min read</span>
            </div>
            <h2 id="latest-story-title">
              The ice bath: discovering your inner strength with Rupali Surana.
            </h2>
            <p>
              An ice bath can be more than a test of endurance. With the right
              guidance, it becomes a safe, intentional space to meet yourself
              with courage, clarity and compassion.
            </p>
            <p>
              Discover how Rupali combines international certification with a
              women-centred approach to help you take your next brave step.
            </p>
            <Link className="blog-read-more" href="/blogs/ice-bath-facilitator-in-nashik">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/slider/optimized/happy2.jpg"
              alt="Ice bath therapy for stress relief at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Stress Relief</span>
              <span>7 min read</span>
            </div>
            <h2>Ice bath therapy for stress relief: find calm in the cold.</h2>
            <p>
              Learn how guided cold water immersion calms the nervous system,
              lifts your mood and builds resilience to everyday stress.
            </p>
            <p>
              Experience it safely with Rupali Surana at Touchwood Bliss,
              Igatpuri, near Nashik and Mumbai.
            </p>
            <Link className="blog-read-more" href="/blogs/ice-bath-therapy-for-stress-relief">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>
        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/best2.png"
              alt="A woman in the first moments of an ice bath at Touchwood Bliss, Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>The Science of Cold</span>
              <span>6 min read</span>
            </div>
            <h2>What happens to a woman&apos;s body in the first 60 seconds of an ice bath?</h2>
            <p>
              From the cold shock gasp to the shift into calm, here is what your body goes through, second by second.
            </p>
            <p>
              Learn how to breathe through it safely with Rupali Surana at Touchwood Bliss, Igatpuri.
            </p>
            <Link className="blog-read-more" href="/blogs/first-60-seconds-of-an-ice-bath">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>

        <article className="blog-feature-card">
          <div className="blog-feature-image">
            <Image
              src="/images/bg/bgintro.png"
              alt="A woman building mental resilience in a guided ice bath in Igatpuri"
              fill
              sizes="(max-width: 400px) 100vw, 32vw"
            />
          </div>
          <div className="blog-feature-copy">
            <div className="blog-meta">
              <span>Mind and Resilience</span>
              <span>6 min read</span>
            </div>
            <h2>Beyond the chill: how ice baths help women embrace mental resilience.</h2>
            <p>
              Discover how the cold trains you to pause, stay grounded and trust your own strength.
            </p>
            <p>
              A women-centred ice bath experience near Nashik and Mumbai.
            </p>
            <Link className="blog-read-more" href="/blogs/ice-bath-mental-resilience-for-women">
              Read the full story <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Blogs | Harmony & Her",
  description: "Thoughts and practical guidance for women creating a life in harmony.",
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

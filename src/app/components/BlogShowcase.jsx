import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import styles from "./BlogShowcase.module.css";

const html = (s) => ({ __html: s });
const LOGO = "/images/logo/harmonyherlogo.png";

function Block({ b }) {
  switch (b.type) {
    case "text":
      return (
        <section className={styles.block}>
          {b.h && <h2 id={b.id}>{b.h}</h2>}
          {b.p?.map((t, i) => <p key={i} dangerouslySetInnerHTML={html(t)} />)}
        </section>
      );
    case "cards":
      return (
        <section className={styles.block}>
          <h2 id={b.id}>{b.h}</h2>
          {b.intro && <p dangerouslySetInnerHTML={html(b.intro)} />}
          <div className={styles.cards}>
            {b.items.map((c) => (
              <div key={c.h} className={`${styles.card} ${c.hl ? styles.hl : ""}`}>
                <span className={styles.tag}>{c.tag}</span>
                <h3>{c.h}</h3>
                <p dangerouslySetInnerHTML={html(c.p)} />
              </div>
            ))}
          </div>
        </section>
      );
    case "table":
      return (
        <section className={styles.block}>
          <h2 id={b.id}>{b.h}</h2>
          {b.intro && <p dangerouslySetInnerHTML={html(b.intro)} />}
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>{b.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
              </thead>
              <tbody>
                {b.rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    {r.slice(1).map((c, i) => <td key={i} dangerouslySetInnerHTML={html(c)} />)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.note && <p className={styles.note}>{b.note}</p>}
        </section>
      );
    case "steps":
      return (
        <section className={styles.block}>
          <h2 id={b.id}>{b.h}</h2>
          {b.intro && <p dangerouslySetInnerHTML={html(b.intro)} />}
          <ol className={styles.steps}>
            {b.items.map((s) => (
              <li key={s.t}><b>{s.t}</b><span dangerouslySetInnerHTML={html(s.d)} /></li>
            ))}
          </ol>
        </section>
      );
    case "pull":
      return <p className={styles.pull}>{b.text}</p>;
    case "photo":
      return (
        <figure className={styles.figure}>
          <div className={styles.photo}>
            <Image src={b.img} alt={b.alt} fill sizes="(max-width: 800px) 100vw, 820px" style={{ objectPosition: b.pos || "center" }} />
          </div>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    default:
      return null;
  }
}

export default function BlogShowcase({ slug, headline, description, kicker, readTime, image, imageAlt, quick, blocks, faqs, cta }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline,
        description,
        image,
        author: { "@type": "Person", name: "Rupali Surana" },
        publisher: { "@type": "Organization", name: "Harmony & Her", logo: { "@type": "ImageObject", url: LOGO } },
        datePublished: "2026-12-17",
        mainEntityOfPage: `/blogs/${slug}`,
        contentLocation: { "@type": "Place", name: "Touchwood Bliss, Igatpuri, Maharashtra, India" },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main className="blog-article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={html(JSON.stringify(jsonLd))} />
      <section className="blog-article-hero">
        <Navbar />
        <div className="blog-article-hero-inner">
          <Link href="/blogs" className="blog-back-link">&#8592; Back to Blogs</Link>
          <div className={styles.badge}>
            <Image src={LOGO} alt="Harmony & Her logo" width={52} height={52} />
            <span>{kicker}</span>
          </div>
          <h1>{headline}</h1>
          <div className="blog-article-byline">
            <span>By Rupali Surana</span>
            <span>{readTime}</span>
          </div>
        </div>
      </section>

      <article className="blog-article-layout">
        <div className="blog-article-main">
          <div className="blog-article-feature-image">
            <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 800px) 100vw, 820px" />
          </div>
          <div className="blog-article-body">
            <div className={styles.quick}>
              <strong className={styles.lbl}>The short answer</strong>
              <p dangerouslySetInnerHTML={html(quick)} />
            </div>

            {blocks.map((b, i) => <Block key={i} b={b} />)}

            <section className={styles.block}>
              <h2 id="frequently-asked-questions">Frequently asked questions</h2>
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>

            <div className={styles.cta}>
              <Image src={LOGO} alt="Harmony & Her" width={120} height={120} />
              <div>
                <h2>{cta.h}</h2>
                <p dangerouslySetInnerHTML={html(cta.p)} />
                <Link className={styles.btn} href="/contact">{cta.btn}</Link>
              </div>
            </div>
            <p className={styles.note} style={{ marginTop: "1.6rem" }}>
              <em>Disclaimer: This article is for information only and is not medical advice. Please consult your doctor before trying cold water therapy.</em>
            </p>
          </div>
        </div>

        <aside className="blog-article-aside">
          <span>In this story</span>
          {blocks.filter((b) => b.id && b.short).map((b) => (
            <a key={b.id} href={`#${b.id}`}>{b.short}</a>
          ))}
          <a href="#frequently-asked-questions">FAQs</a>
        </aside>
      </article>
    </main>
  );
}

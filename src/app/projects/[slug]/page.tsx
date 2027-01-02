import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { projects } from "@/lib/projects";
import { SITE_URL, sharing } from "@/lib/site";
import CaseStudyHero from "../../components/case-study/CaseStudyHero";
import PhoneScreens from "../../components/case-study/PhoneScreens";
import Shots from "../../components/case-study/Shots";
import styles from "../../components/case-study/case-study.module.css";
import Footer from "../../components/site/Footer";
import Header from "../../components/site/Header";
import JsonLd from "../../components/site/JsonLd";
import { ArrowRight } from "../../components/site/icons";

interface PageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const study = getCaseStudy(params.slug);
  if (!study) return {};

  const title = `${study.name} | Trisha Teh`;
  const path = `/projects/${study.slug}`;
  const images = [{ url: `/images/og/${study.slug}.jpg`, width: 1200, height: 630, alt: study.title }];

  return {
    title,
    description: study.summary,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: study.summary,
      url: path,
      type: "article",
      images,
      ...sharing.openGraph,
    },
    twitter: { title, description: study.summary, images, ...sharing.twitter },
  };
}

// The short line under a related project, taken from the home page list.
function noteFor(slug: string) {
  return projects.find(({ href }) => href === `/projects/${slug}`)?.note;
}

export default function CaseStudyPage({ params }: PageProps) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();

  const related = study.related.map((slug) => {
    const other = getCaseStudy(slug);
    if (!other) throw new Error(`${study.slug} lists an unknown related project: ${slug}`);
    return other;
  });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: study.name,
          headline: study.title,
          description: study.summary,
          url: `${SITE_URL}/projects/${study.slug}`,
          author: { "@id": `${SITE_URL}/#person` },
        }}
      />
      <Header onBlack={study.hero.wall === "black"} />
      <main id="main">
        <CaseStudyHero study={study} />

        <div className={styles.body}>
          {study.facts && (
            <dl className={styles.facts}>
              {study.facts.map(({ value, label }) => (
                <div key={value}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <dl className={styles.credits}>
            {study.role && (
              <div>
                <dt>My role</dt>
                <dd>{study.role}</dd>
              </div>
            )}
            <div>
              <dt>Built with</dt>
              <dd>{study.stack.join(", ")}</dd>
            </div>
          </dl>

          {study.sections.map(({ title, body, shots, phones }) => (
            <section key={title} className={styles.section}>
              <h2>{title}</h2>
              <div className={styles.words}>
                {body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {shots && <Shots shots={shots} />}
              {phones && <PhoneScreens {...phones} />}
            </section>
          ))}

          {study.ending && (
            <section className={styles.section}>
              <h2>{study.ending.title}</h2>
              <div className={styles.words}>
                <p>{study.ending.body}</p>
              </div>
            </section>
          )}

          <section className={styles.more} aria-labelledby="more-heading">
            <h2 id="more-heading">More of my work</h2>
            <div className={styles.moreList}>
              {related.map((other) => (
                <Link key={other.slug} href={`/projects/${other.slug}`}>
                  <h3>{other.name}</h3>
                  <p>{noteFor(other.slug) ?? other.title.replace(/\.$/, "")}</p>
                  <ArrowRight />
                </Link>
              ))}
            </div>
            <p className={styles.all}>
              <Link href="/#projects" className="text-link">
                Everything I’ve built
                <ArrowRight />
              </Link>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

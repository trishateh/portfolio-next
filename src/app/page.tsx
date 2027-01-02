import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { chapters, contact, game, hiring } from "@/content/home";
import { earlyProjects, projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";
import ContactForm from "./components/home/ContactForm";
import Hero from "./components/home/Hero";
import Ride from "./components/home/Ride";
import Scene from "./components/home/Scene";
import styles from "./components/home/home.module.css";
import Footer from "./components/site/Footer";
import Header from "./components/site/Header";
import JsonLd from "./components/site/JsonLd";
import { ArrowRight } from "./components/site/icons";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ItemList",
      name: "Projects by Trisha Teh",
      itemListElement: projects.map(({ title, note, href }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: title,
          description: note,
          ...(href && { url: `${SITE_URL}${href}` }),
        },
      })),
    },
  ],
};

const css = (...names: string[]) => names.map((name) => styles[name]).join(" ");

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Header />
      <main id="main" className={styles.page}>
        <Hero />

        <Scene
          id="story"
          art="first"
          chapter={chapters.first}
          className={css("lilac", "outLeft", "split")}
        />
        <Scene
          art="game"
          chapter={chapters.game}
          className={css("black", "cordLeft", "outRight", "right")}
        />
        <Scene
          art="lavarage"
          chapter={chapters.lavarage}
          className={css("soft", "cordRight", "outLeft")}
        />
        <Scene
          art="talk"
          chapter={chapters.talk}
          className={css("black", "cordLeft", "outLeft", "right")}
          overlay={
            <div className={styles.photo}>
              <Image
                src="/images/story/solana-summit.webp"
                alt="Trisha speaking on stage at Solana Summit APAC in Da Nang"
                fill
                sizes="(min-width: 1024px) 46vw, 77vw"
              />
            </div>
          }
        />
        <div className={styles.pair}>
          <Scene
            art="truekredit"
            chapter={chapters.truekredit}
            className={css("soft", "cordLeft")}
          />
          <Scene
            art="mapacs"
            chapter={chapters.mapacs}
            className={css("lilac", "outRight", "badge")}
          />
        </div>
        <Scene
          art="clovis"
          chapter={chapters.clovis}
          className={css("black", "cordRight", "outRight")}
        />
        <Scene
          art="sentinel"
          chapter={chapters.sentinel}
          className={css("red", "cordRight", "outLeft", "right")}
          overlay={<span className={styles.alarm} aria-hidden />}
        />
        <Scene art="yei" chapter={chapters.yei} className={css("lilac", "cordLeft", "outRight")} />

        <div className={styles.wall}>
          <section id="hiring" className={styles.skills} aria-labelledby="hiring-heading">
            <div className={styles.skillsHead}>
              <h2 id="hiring-heading">{hiring.title}</h2>
              <a className="btn" href="#contact">
                Send me a message
              </a>
            </div>
            <dl className={styles.answers}>
              {hiring.answers.map(({ q, a }) => (
                <div key={q}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
            <dl className={styles.toolkit} aria-label="What I work with">
              {hiring.skills.map(({ name, list }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{list}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="projects" className={styles.projects} aria-labelledby="projects-heading">
            <h2 id="projects-heading">Everything I’ve built</h2>
            <div className={styles.list}>
              {projects.map(({ title, note, href }) =>
                href ? (
                  <Link key={title} href={href} className={styles.row}>
                    <h3 className={styles.rowTitle}>{title}</h3>
                    <p className={styles.rowNote}>{note}</p>
                    <ArrowRight />
                  </Link>
                ) : (
                  <div key={title} className={styles.row}>
                    <h3 className={styles.rowTitle}>{title}</h3>
                    <p className={styles.rowNote}>{note}</p>
                  </div>
                ),
              )}
              <div className={styles.early}>
                <h3 className={styles.rowTitle}>Early projects</h3>
                <p>
                  {earlyProjects.map(({ title, href }, index) => (
                    <span key={title}>
                      {index > 0 && ", "}
                      <Link href={href}>{title}</Link>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </section>
        </div>

        {game === "ride" && <Ride />}

        <Scene id="contact" art="hello" className={css("black", "cordRight", "hello")}>
          <h2 id="message-heading">{contact.title}</h2>
          <p className={styles.body}>{contact.body}</p>
          <ContactForm />
        </Scene>
      </main>
      <Footer />
    </>
  );
}

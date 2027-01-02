import type { Metadata } from "next";
import Link from "next/link";
import Picture from "./components/home/Picture";
import Footer from "./components/site/Footer";
import Header from "./components/site/Header";
import styles from "./components/site/not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found | Trisha Teh",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className={styles.screen}>
      <Header onBlack />
      <main id="main" className={styles.page}>
        <div className={styles.text}>
          <h1>Something came unplugged.</h1>
          <p>There’s no page here. It may have moved, or the link had a typo.</p>
          <div className={styles.actions}>
            <Link href="/" className="btn">
              Go to the home page
            </Link>
            <Link href="/#projects" className="btn btn-outline">
              See my work
            </Link>
          </div>
        </div>
        <div className={styles.art}>
          <Picture
            alt="A red cord that has come loose from a glass T-shaped block"
            themed={false}
            breakpoint={40}
            wideSizes="(min-width: 64em) 72vw, 100vw"
            wide={() => ({ src: "/images/story/unplugged-wide.webp", width: 1440, height: 620 })}
            compact={() => ({ src: "/images/story/unplugged-sm.webp", width: 390, height: 300 })}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}

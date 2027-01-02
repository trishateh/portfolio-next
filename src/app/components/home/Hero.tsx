import Image from "next/image";
import { facts, game, hero } from "@/content/home";
import Picture from "./Picture";
import styles from "./home.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="title">
      <div className={styles.heroText}>
        <h1 id="title">{hero.title}</h1>
        <div>
          <p className={styles.heroIntro}>{hero.intro}</p>
          <div className={styles.actions}>
            <a className="btn" href="#story">
              Read the story
            </a>
            <a className="btn btn-outline" href="#hiring">
              Hiring? Start here
            </a>
          </div>
        </div>
      </div>
      <div className={styles.heroBand}>
        <div className={styles.heroArt}>
          <div className={styles.drawn}>
            <Picture
              alt="A red pulse that turns into a rising price chart"
              themed
              priority
              breakpoint={40}
              wide={(theme) => ({
                src: `/images/story/heartbeat-${theme}-wide.webp`,
                width: 1440,
                height: 640,
              })}
              compact={(theme) => ({
                src: `/images/story/heartbeat-${theme}-sm.webp`,
                width: 1000,
                height: 1300,
              })}
            />
          </div>
          {game === "ride" && (
            <a className={styles.parked} href="#ride">
              <Image src="/images/ride/coin.webp" alt="" width={104} height={104} loading="eager" />
              <span>Take a ride</span>
            </a>
          )}
        </div>
      </div>
      <dl className={styles.facts}>
        {facts.map(({ value, label }) => (
          <div key={value}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

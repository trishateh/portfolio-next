import type { CSSProperties } from "react";
import Image from "next/image";
import { scenes, type Scene } from "@/lib/art";
import type { CaseStudy } from "@/lib/case-studies/types";
import Picture from "../home/Picture";
import { ArrowOut } from "../site/icons";
import styles from "./case-study.module.css";

export default function CaseStudyHero({ study }: { study: CaseStudy }) {
  const { hero } = study;
  const art = "art" in hero ? hero.art : null;
  const spec: Scene | null = art && scenes[art];
  // The congress badge hangs from its own lanyard, so the wall has no cord.
  const cord = art === "mapacs" ? "none" : hero.cord;

  return (
    <section className={`${styles.hero} ${styles[hero.wall]}`}>
      <div className={styles.heroText}>
        <p className={styles.name}>{study.name}</p>
        <h1>{study.title}</h1>
        <p className={styles.intro}>{study.intro}</p>
        {study.links.length > 0 && (
          <p className={styles.links}>
            {study.links.map(({ label, href }, index) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={index === 0 ? "btn" : "btn btn-outline"}
              >
                {label}
                <ArrowOut />
              </a>
            ))}
          </p>
        )}
      </div>

      <div className={styles.heroSide} data-cord={cord}>
        {spec ? (
          <div
            className={styles.heroArt}
            data-edge={art === "lavarage" ? "cord" : undefined}
            style={{ "--ratio": `${spec.compact[0]} / ${spec.compact[1]}` } as CSSProperties}
          >
            <Picture
              alt={spec.alt}
              themed={spec.themed}
              priority
              wideSizes="50vw"
              wide={(theme) => compact(art!, spec, theme)}
              compact={(theme) => compact(art!, spec, theme)}
            />
          </div>
        ) : (
          "shot" in hero && (
            <div className={styles.heroShot}>
              <Image
                src={hero.shot.src}
                alt={hero.shot.alt}
                width={hero.shot.width}
                height={hero.shot.height}
                sizes="(min-width: 1024px) 50vw, 90vw"
                priority
              />
            </div>
          )
        )}
      </div>
    </section>
  );
}

function compact(art: string, spec: Scene, theme: string) {
  return {
    src: `/images/story/${art}${spec.themed ? `-${theme}` : ""}-sm.webp`,
    width: spec.compact[0],
    height: spec.compact[1],
  };
}

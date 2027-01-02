import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { scenes, type Scene as SceneSpec, type SceneName } from "@/lib/art";
import type { Chapter } from "@/content/home";
import { ArrowRight } from "../site/icons";
import Picture from "./Picture";
import styles from "./home.module.css";

interface SceneProps {
  art: SceneName;
  // Wall colour, cord side and layout classes from home.module.css.
  className: string;
  chapter?: Chapter;
  // Anything laid over the artwork, positioned in percentages.
  overlay?: ReactNode;
  // Anything that covers the whole section, on top of the artwork.
  layer?: ReactNode;
  id?: string;
  // Replaces the chapter text.
  children?: ReactNode;
}

export default function Scene({
  art,
  className,
  chapter,
  overlay,
  layer,
  id,
  children,
}: SceneProps) {
  const spec: SceneSpec = scenes[art];
  const [w, h] = spec.wide;
  const [pw, ph] = spec.compact;

  return (
    <section
      id={id}
      className={`${styles.scene} ${className}`}
      style={{ "--w": w, "--h": h, "--pw": pw, "--ph": ph, "--foot": spec.foot } as CSSProperties}
    >
      <div className={styles.text}>{chapter ? <ChapterText chapter={chapter} /> : children}</div>
      <div className={`${styles.art} ${styles.fade}`}>
        <Picture
          alt={spec.alt}
          themed={spec.themed}
          wideSizes={`${Math.round((w / 1440) * 100)}vw`}
          wide={(theme) => ({
            src: `/images/story/${art}${spec.themed ? `-${theme}` : ""}-wide.webp`,
            width: w,
            height: h,
          })}
          compact={(theme) => ({
            src: `/images/story/${art}${spec.themed ? `-${theme}` : ""}-sm.webp`,
            width: pw,
            height: ph,
          })}
        />
        {overlay}
      </div>
      {layer}
    </section>
  );
}

function ChapterText({ chapter }: { chapter: Chapter }) {
  return (
    <>
      <div>
        <p className={styles.when}>
          {chapter.when.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <h2>{chapter.title}</h2>
      </div>
      <div className={styles.aside}>
        <p className={styles.body}>{chapter.body}</p>
        {chapter.stack && <p className={styles.stack}>{chapter.stack}</p>}
        {chapter.link && (
          <p className={styles.more}>
            <Link href={chapter.link.href} className="text-link">
              {chapter.link.label}
              <ArrowRight />
            </Link>
          </p>
        )}
      </div>
    </>
  );
}

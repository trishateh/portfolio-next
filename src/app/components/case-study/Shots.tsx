import Image from "next/image";
import type { Shot } from "@/lib/case-studies/types";
import styles from "./case-study.module.css";

export default function Shots({ shots }: { shots: Shot[] }) {
  return (
    <div className={styles.shots} data-count={shots.length}>
      {shots.map((shot) => (
        <figure key={shot.src}>
          {shot.video ? (
            <video
              controls
              playsInline
              preload="none"
              poster={shot.src}
              width={shot.width}
              height={shot.height}
              aria-label={shot.alt}
            >
              <source src={shot.video} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes={
                shots.length > 1 ? "(min-width: 1024px) 45vw, 92vw" : "(min-width: 1024px) 91vw, 92vw"
              }
            />
          )}
        </figure>
      ))}
    </div>
  );
}

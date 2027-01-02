import { game } from "@/content/home";
import { socials } from "@/lib/site";
import TetrisToggle from "./TetrisToggle";
import Year from "./Year";
import styles from "./site.module.css";

const links = [
  { label: "LinkedIn", href: socials.linkedin },
  { label: "GitHub", href: socials.github },
  { label: "X", href: socials.x },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        © <Year built={new Date().getFullYear()} /> Trisha Teh
      </p>
      <ul>
        {links.map(({ label, href }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          </li>
        ))}
      </ul>
      {game === "tetris" && <TetrisToggle />}
    </footer>
  );
}

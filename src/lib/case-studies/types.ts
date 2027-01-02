import type { SceneName } from "../art";

export interface Shot {
  // For a video this is the poster frame.
  src: string;
  width: number;
  height: number;
  alt: string;
  video?: string;
}

// Phone screens drawn in the page itself. See PhoneScreens.tsx.
export type PhoneScreen =
  | "apply"
  | "offer"
  | "steps"
  | "identity"
  | "home"
  | "schedule";

export interface Section {
  title: string;
  body: string[];
  shots?: Shot[];
  phones?: { screens: PhoneScreen[]; alt: string; caption?: string };
}

export interface CaseStudy {
  slug: string;
  name: string;
  title: string;
  intro: string;
  role?: string;
  stack: string[];
  facts?: { value: string; label: string }[];
  links: { label: string; href: string }[];
  // The wall behind the title, which side the red cord comes down, and either
  // a piece of the home page artwork or a screenshot.
  hero: { wall: "soft" | "lilac" | "black"; cord: "left" | "right" } & (
    | { art: SceneName }
    | { shot: Shot }
  );
  sections: Section[];
  ending?: { title: string; body: string };
  related: string[];
  // One or two sentences for search results and link previews.
  summary: string;
}

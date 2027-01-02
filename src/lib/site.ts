export const SITE_URL = "https://www.trishateh.com";

export const socials = {
  github: "https://github.com/trishateh",
  linkedin: "https://www.linkedin.com/in/trishateh",
  x: "https://twitter.com/_disco_giraffe",
};

// Next replaces these whole objects when a page sets its own, so every page
// that does has to spread them back in.
export const sharing = {
  openGraph: { siteName: "Trisha Teh", locale: "en_GB" },
  twitter: { card: "summary_large_image", creator: "@_disco_giraffe" },
} as const;

import type { CaseStudy } from "./types";

export const partnersPortal: CaseStudy = {
  slug: "partners-portal",
  name: "Partners Portal",
  title: "API keys for teams building on Lavarage.",
  intro:
    "Other products can open and close trades through Lavarage’s API. Their developers come here to sign up, create API keys and manage them.",
  role: "Head of product and full-stack developer, Lavarage",
  stack: ["React", "Auth0", "NestJS", "PostgreSQL"],
  facts: [
    { value: "20+", label: "partners onboarded" },
    { value: "100 a minute", label: "requests allowed per key" },
    { value: "Six", label: "groups of endpoints, from trading to market data" },
  ],
  links: [
    { label: "Open the portal", href: "https://partners-portal.lavarave.wtf" },
    { label: "Read the API docs", href: "https://lavarage-api.readme.io" },
  ],
  hero: {
    wall: "black",
    cord: "right",
    shot: {
      src: "/images/partners-portal/api-keys.webp",
      width: 1600,
      height: 811,
      alt: "The Partners Portal dashboard, listing active API keys with a button to revoke each one",
    },
  },
  sections: [
    {
      title: "These keys move real money.",
      body: [
        "A key from here can open and close real positions, so there’s nothing to see until you’ve signed in. Auth0 handles that part.",
      ],
      shots: [
        {
          src: "/images/partners-portal/signup.webp",
          width: 1600,
          height: 757,
          alt: "The Partners Portal sign-up screen",
        },
      ],
    },
    {
      title: "Create a key, or switch it off.",
      body: [
        "Partners can create a key, see when each one was made, and revoke it the moment it’s not needed or might have leaked.",
        "The same key works for trading, portfolios, lending, staking and market data. Requests are limited per key, so one busy partner can’t slow everyone else down.",
      ],
    },
  ],
  related: ["lavarage-dapp", "lenders-portal", "yei-finance"],
  summary:
    "The Partners Portal lets other teams build on Lavarage: sign up, create API keys and revoke them in one place.",
};

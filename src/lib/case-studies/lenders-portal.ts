import type { CaseStudy } from "./types";

export const lendersPortal: CaseStudy = {
  slug: "lenders-portal",
  name: "Lenders Portal",
  title: "The other side of every trade.",
  intro:
    "When someone trades with leverage on Lavarage, somebody else is lending them the money. This is where the lenders set their terms and keep an eye on their loans.",
  role: "Head of product and full-stack developer, Lavarage",
  stack: ["React", "TypeScript", "NestJS", "Solana"],
  facts: [
    { value: "$200M+", label: "in trades funded by lenders" },
    { value: "Three ways", label: "to lend: make offers, stake, or back liquidations" },
    { value: "Live", label: "positions and liquidations as they happen" },
  ],
  links: [
    { label: "Open the portal", href: "https://yield.lavarage.xyz" },
    { label: "Read the docs", href: "https://lavarage.gitbook.io/lavarage" },
  ],
  hero: {
    wall: "lilac",
    cord: "left",
    shot: {
      src: "/images/lenders-portal/position-monitoring.webp",
      width: 1600,
      height: 815,
      alt: "The Position Monitoring page, listing loans with loan-to-value, interest and a medium or high risk label",
    },
  },
  sections: [
    {
      title: "How is my money doing?",
      body: [
        "The dashboard answers that first: how much is lent out, how many positions are open, how many have crossed 75% loan-to-value, and how much interest is waiting.",
      ],
    },
    {
      title: "Lend on your own terms.",
      body: [
        "Lenders make an offer for each token they’re willing to back, with their own interest rate and loan-to-value limit. When the market turns, they can change an offer or pause it.",
        "Money goes in and out in SOL or USDC from the Balances page.",
      ],
      shots: [
        {
          src: "/images/lenders-portal/edit-offer.webp",
          width: 1280,
          height: 632,
          alt: "The Edit Offer screen, where a lender sets the interest rate, maximum exposure and loan-to-value for a token",
        },
        {
          src: "/images/lenders-portal/loan-offers.webp",
          width: 1600,
          height: 810,
          alt: "The Balances page, with SOL and USDC balances and a form to deposit or withdraw",
        },
      ],
    },
    {
      title: "Risk shows up early.",
      body: [
        "Every loan is listed with its loan-to-value, interest and risk. As a position gets closer to liquidation it’s marked medium, then high, so a lender can see it coming.",
      ],
    },
    {
      title: "A receipt for every liquidation.",
      body: [
        "When a position does get closed, the log shows what was borrowed, what the collateral sold for and whether the money is back in the lender’s wallet. Each row links to the transactions on-chain, so lenders can check it for themselves.",
      ],
      shots: [
        {
          src: "/images/lenders-portal/liquidation-log.webp",
          width: 1600,
          height: 632,
          alt: "The Liquidations page, with amounts borrowed and recovered and links to each transaction",
        },
      ],
    },
  ],
  related: ["lavarage-dapp", "partners-portal", "yei-finance"],
  summary:
    "The Lenders Portal is where people who fund trades on Lavarage set their terms, watch their loans and check every liquidation.",
};

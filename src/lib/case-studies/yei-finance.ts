import type { CaseStudy } from "./types";

export const yeiFinance: CaseStudy = {
  slug: "yei-finance",
  name: "Yei Finance",
  title: "Lend, borrow, bridge and swap in one place.",
  intro:
    "Yei Finance is a DeFi app on Sei. I work across all of it: the React front end, the services behind it, and the contract calls underneath.",
  role: "Senior full-stack engineer, since October 2025",
  stack: ["React", "TypeScript", "Solidity", "Sei"],
  facts: [
    { value: "Three products", label: "a money market, a bridge and a swap" },
    { value: "Three markets", label: "kept apart, so risk stays put" },
    { value: "Live health factor", label: "updated before you sign" },
  ],
  links: [{ label: "Open Yei Finance", href: "https://app.yei.finance" }],
  hero: { wall: "lilac", cord: "left", art: "yei" },
  sections: [
    {
      title: "You can see the risk before you sign.",
      body: [
        "Lending on Yei is split into three markets: Main, Solv and Injective. If something goes wrong in one, it doesn’t spread to the others.",
        "When you borrow, the panel shows your health factor, and it moves as you drag the slider. So you know how close to liquidation you’d be while you can still change your mind.",
      ],
      shots: [
        {
          src: "/images/yei-finance/money-market.webp",
          width: 1600,
          height: 772,
          alt: "Yei Finance’s Main Market, with supply and borrow rates for each asset and a panel showing collateral and health factor",
        },
      ],
    },
    {
      title: "Getting your money onto Sei.",
      body: [
        "Most people’s money starts on another chain. The bridge brings it over without sending them to a different site.",
        "There are two easy mistakes here: being on the wrong network, and arriving on a new chain with nothing to pay gas with. The bridge catches the first and has a switch for the second.",
      ],
      shots: [
        {
          src: "/images/yei-finance/bridge.webp",
          width: 1600,
          height: 772,
          alt: "Yei’s bridge moving USDC from Avalanche to Sei, with a prompt to switch network and a gas on destination switch",
        },
      ],
    },
    {
      title: "Swapping without leaving the app.",
      body: [
        "Once you’re on Sei you can swap tokens in the same app. The slippage settings and the transaction details are on the panel, so you can check them before you confirm.",
      ],
      shots: [
        {
          src: "/images/yei-finance/swap.webp",
          width: 1600,
          height: 642,
          alt: "Yei’s swap panel, selling USDC for USDT",
        },
      ],
    },
  ],
  ending: {
    title: "Behind the scenes.",
    body: "I also designed and built Yei Sentinel, which watches several chains for trouble and alerts the team. It’s an internal tool, but I’m happy to talk about how it works.",
  },
  related: ["clovis", "lavarage-dapp", "lenders-portal"],
  summary:
    "My work on Yei Finance, a DeFi app on Sei with a money market, a bridge and a swap, from the React front end to the contract calls.",
};

import type { CaseStudy } from "./types";

export const lavarageDapp: CaseStudy = {
  slug: "lavarage-dapp",
  name: "Lavarage",
  title: "Leverage for Solana’s smaller tokens.",
  intro:
    "Lavarage is margin trading on Solana, including the smaller tokens that most venues don’t support. I was head of product and led the build.",
  role: "Head of product and full-stack developer, 2024 to 2025",
  stack: ["TypeScript", "React", "NestJS", "Go", "gRPC", "PostgreSQL", "Solana"],
  facts: [
    { value: "$200M+", label: "traded" },
    { value: "20x", label: "top leverage on supported pools" },
    { value: "Non-custodial", label: "a smart contract holds the tokens" },
  ],
  links: [
    { label: "Open Lavarage", href: "https://app.lavarage.xyz" },
    { label: "Read the docs", href: "https://lavarage.gitbook.io/lavarage" },
  ],
  hero: { wall: "soft", cord: "right", art: "lavarage" },
  sections: [
    {
      title: "From picking a token to opening a trade.",
      body: [
        "It all happens on one screen. You choose a pair, watch the chart and set your leverage. The loan summary shows what you’re borrowing and what it costs before you sign.",
        "When you press Long, the contract borrows from a lender’s pool and buys the token through Jupiter. What you bought stays locked as collateral until you close. If nobody is lending for that token, the panel says so and suggests something that will work.",
      ],
      shots: [
        {
          src: "/images/lavarage-dapp/trade-panel.webp",
          width: 1600,
          height: 813,
          alt: "Lavarage’s trade screen, with a live candlestick chart next to a form for opening a long",
        },
        {
          src: "/images/lavarage-dapp/open-position-poster.webp",
          video: "/images/lavarage-dapp/open-position.mp4",
          width: 1280,
          height: 662,
          alt: "Screen recording of opening a leveraged long on Lavarage",
        },
      ],
    },
    {
      title: "How close am I to liquidation?",
      body: [
        "Every open position shows its loan-to-value, its liquidation price, the interest building up each day, and the profit or loss so far. Each one stands alone, so a loss on one doesn’t touch the others.",
      ],
      shots: [
        {
          src: "/images/lavarage-dapp/position-details.webp",
          width: 1600,
          height: 690,
          alt: "An open position on Lavarage, showing loan-to-value, liquidation price, daily interest and profit or loss",
        },
      ],
    },
    {
      title: "Closing, with the maths done for you.",
      body: [
        "Closing a trade means selling the token, paying back the loan and keeping the rest. The close screen shows each of those lines. You can sell 25, 50, 75 or 100%, so you can take some profit and leave the rest running. Or you can repay the loan yourself and keep the token.",
      ],
      shots: [
        {
          src: "/images/lavarage-dapp/repay-position.webp",
          width: 1600,
          height: 816,
          alt: "Lavarage’s close position screen, with the loan, the interest and what returns to the wallet after repaying",
        },
        {
          src: "/images/lavarage-dapp/sell-position-poster.webp",
          video: "/images/lavarage-dapp/sell-position.mp4",
          width: 1280,
          height: 686,
          alt: "Screen recording of closing a leveraged position on Lavarage",
        },
      ],
    },
    {
      title: "The parts without a screen.",
      body: [
        "Go services stream on-chain data over gRPC, which is what keeps prices and positions live. I wrote client SDKs from the Solana programs, and the APIs that other teams plug into.",
        "I also built a Telegram bot and mini app, for people who’d rather trade from a chat.",
      ],
    },
  ],
  related: ["lenders-portal", "partners-portal", "yei-finance"],
  summary:
    "Lavarage is margin trading for small tokens on Solana. I was head of product and led the build, from the trading screen to the Go services and SDKs.",
};

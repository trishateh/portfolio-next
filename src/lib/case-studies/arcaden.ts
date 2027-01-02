import type { CaseStudy } from "./types";

export const arcaden: CaseStudy = {
  slug: "arcaden",
  name: "Arcaden",
  title: "An arcade where the loot is yours.",
  intro:
    "Arcaden is a web3 arcade. You top up, collect characters, kit them out and send them on quests. We shipped it in four months, and I wrote the smart contracts for staking and minting.",
  role: "Blockchain developer, Salad Ventures",
  stack: ["Solidity", "React", "Next.js", "NestJS", "TypeScript", "Python"],
  facts: [
    { value: "300,000", label: "users" },
    { value: "Four months", label: "from start to launch" },
    { value: "5,000+", label: "old NFTs moved across without gas fees" },
  ],
  links: [
    {
      label: "Staking contract",
      href: "https://polygonscan.com/address/0x6efd558C9694Be4A40EE260dcA3Db56689f61be7#code",
    },
    {
      label: "Minting contract",
      href: "https://polygonscan.com/address/0xaA471316D84579c6CF52C8240b9e21A1f6A21DE7#code",
    },
    {
      label: "Migration contract",
      href: "https://bscscan.com/token/0x19e234fbeE6e3cBfd135CE9e0867d8a5729b1136#code",
    },
  ],
  hero: { wall: "black", cord: "left", art: "game" },
  sections: [
    {
      title: "Two kinds of players, one front door.",
      body: [
        "Some players have never owned a crypto wallet, and others prefer to use one for everything. So you can use an email and password, or sign in with your wallet.",
      ],
      shots: [
        {
          src: "/images/arcaden/login.webp",
          width: 1272,
          height: 798,
          alt: "Arcaden’s login screen, with email and password fields",
        },
      ],
    },
    {
      title: "Topping up, and spending it.",
      body: [
        "Players deposit tokens from Ethereum, Polygon or BNB Chain and get credits to play with.",
        "The home page shows what’s new, from games to drops and rewards, and the shop sells chests, weapons and avatars.",
      ],
      shots: [
        {
          src: "/images/arcaden/lobby-poster.webp",
          video: "/images/arcaden/lobby.mp4",
          width: 1044,
          height: 938,
          alt: "Screen recording of Arcaden’s home page",
        },
        {
          src: "/images/arcaden/store-poster.webp",
          video: "/images/arcaden/store.mp4",
          width: 1044,
          height: 1064,
          alt: "Screen recording of Arcaden’s shop, with upgrade items and avatars",
        },
      ],
    },
    {
      title: "Burn the old one, get a new one.",
      body: [
        "Burn Island moves Arcaden’s first NFTs to new contracts. Players burn the old one and get its replacement. I worked on making that safe, and free of gas fees. More than 5,000 moved, with no exploits.",
        "New items stay in the game until you choose to mint them, so nobody pays gas for a sword they don’t want on-chain.",
      ],
      shots: [
        {
          src: "/images/projects/burn-island.webp",
          width: 1600,
          height: 784,
          alt: "Burn Island, where players swap an old NFT for a new collectible",
        },
        {
          src: "/images/projects/v2minting.webp",
          width: 756,
          height: 741,
          alt: "The minting screen for turning in-game items into NFTs",
        },
      ],
    },
    {
      title: "Staking that feels like a game.",
      body: [
        "Staking is usually a form. You type a number, press a button and wait. Here you pick a character, give it weapons and send it on a quest, and better gear means better odds. Engagement went up 300% after we launched it.",
      ],
      shots: [
        {
          src: "/images/projects/nft-staking.webp",
          width: 1200,
          height: 671,
          alt: "An Arcaden character being equipped with weapons",
        },
        {
          src: "/images/arcaden/quests.webp",
          width: 1200,
          height: 744,
          alt: "The quest board, where players send characters on quests",
        },
      ],
    },
  ],
  related: ["lavarage-dapp", "clovis", "domain-service"],
  summary:
    "Arcaden is a web3 arcade that grew to 300,000 users. I wrote smart contracts for staking and minting, and helped move 5,000 NFTs without gas fees.",
};

import type { CaseStudy } from "./types";

export const solanaNftDrop: CaseStudy = {
  slug: "solana-nft-drop",
  name: "Solana NFT Drop",
  title: "My first project on Solana.",
  intro:
    "Solana Candy Drop is a small NFT mint I built while I was learning. You connect a wallet, press the button and get one. It’s where my Solana work started.",
  stack: ["React", "Solana web3.js", "Metaplex Candy Machine", "Phantom"],
  links: [
    { label: "Try it", href: "https://nft-drop-starter-project-neon.vercel.app" },
    { label: "See the code", href: "https://github.com/trishateh/nft-drop-starter-project" },
  ],
  hero: {
    wall: "soft",
    cord: "right",
    shot: {
      src: "/images/solana-nft-drop/landing.webp",
      width: 1600,
      height: 770,
      alt: "Solana Candy Drop’s home page, with a Connect Phantom Wallet button",
    },
  },
  sections: [
    {
      title: "One button, and a lot behind it.",
      body: [
        "It runs on Metaplex’s Candy Machine, which hands out NFTs in order, first come, first served. Each one goes straight to the wallet that minted it.",
        "Wiring that up to React taught me how Solana works: signing, program accounts, and keeping state on-chain.",
      ],
    },
  ],
  related: ["domain-service", "lavarage-dapp", "arcaden"],
  summary:
    "A small NFT drop on Solana that I built while learning, using React, Metaplex’s Candy Machine and the Phantom wallet.",
};

import type { CaseStudy } from "./types";

export const domainService: CaseStudy = {
  slug: "domain-service",
  name: "Ape Name Service",
  title: "A name service for apes.",
  intro:
    "You connect your wallet, mint a name ending in .ape and save a few details about your ape on-chain. I made it while I was learning Solidity.",
  stack: ["Solidity", "Next.js", "Ethers.js", "Polygon", "IPFS"],
  links: [
    { label: "Try it", href: "https://domain-service.vercel.app" },
    { label: "See the code", href: "https://github.com/trishateh/domain-service-backend" },
  ],
  hero: {
    wall: "lilac",
    cord: "left",
    shot: {
      src: "/images/domain-service/landing.webp",
      width: 1600,
      height: 806,
      alt: "Ape Name Service’s home page, with a monkey hanging from a branch and a Connect Wallet button",
    },
  },
  sections: [
    {
      title: "You own the name.",
      body: [
        "Each name is an NFT on Polygon, so if you send the token to someone, the name goes with it. The contract also keeps a small record for each one, a bit like ENS does.",
        "It’s where I learned to connect a React app to a contract I’d deployed myself.",
      ],
    },
  ],
  related: ["solana-nft-drop", "arcaden", "lavarage-dapp"],
  summary:
    "Mint a .ape name as an NFT on Polygon. A small project I made while learning Solidity and Next.js.",
};

// Everything the home page says. Figures come from my CV and the live products.

export const hero = {
  title: "I used to be a\u00a0doctor. Now I\u00a0build software.",
  intro:
    "I’m Trisha, a senior full-stack engineer. For the past five years I’ve taken products from first commit to production, in DeFi, e-\u2060commerce and mobile.",
};

export const facts = [
  { value: "5+ years", label: "building software" },
  { value: "20+", label: "products shipped" },
  { value: "$200M+", label: "volume processed" },
  { value: "300,000+", label: "users reached" },
];

export interface Chapter {
  // Small lines above the heading: who for, then when.
  when: string[];
  title: string;
  body: string;
  stack?: string;
  link?: { label: string; href: string };
}

export const chapters = {
  first: {
    when: ["2021"],
    title: "I learned by building.",
    body: "I was working as a doctor when I started The Odin Project. I built a DAO, a name service on Polygon and an NFT drop on Solana, and by 2022 I was writing smart contracts full time.",
  },
  game: {
    when: ["Blockchain developer, Salad Ventures", "2022 to 2024"],
    title: "I started out in GameFi.",
    body: "We shipped Arcaden, a web3 arcade, in four months and it grew to 300,000 users. I wrote the smart contracts for staking and minting, and moved over 5,000 old NFTs to new ones without players paying gas.",
    stack: "Solidity, React, NestJS, Python",
    link: { label: "See Arcaden", href: "/projects/arcaden" },
  },
  lavarage: {
    when: ["Head of product and full-stack developer, Lavarage", "2024 to 2025"],
    title: "Next came a trading platform.",
    body: "Lavarage lets people trade Solana’s smaller tokens with leverage. I led the build: the trading screen, the Go services that stream on-chain data live, and the SDKs and APIs other teams plug into. There’s a Telegram bot too. It has passed $200M in volume.",
    stack: "TypeScript, React, Go, gRPC, Solana",
    link: { label: "See Lavarage", href: "/projects/lavarage-dapp" },
  },
  talk: {
    when: ["Solana Summit APAC, Da Nang", "June 2025"],
    title: "On stage at Solana Summit.",
    body: "My talk was called “Where AI Meets On-Chain Infrastructure”. I use AI agents in my own work too, and they help me ship faster.",
  },
  // A side project: no role or dates.
  truekredit: {
    when: ["Freelance and side projects", "TrueKredit OS"],
    title: "Lending outside of crypto, too.",
    body: "Licensed money lenders run their business on TrueKredit OS. I built the app their borrowers use to apply, sign and keep track of repayments.",
    stack: "React Native, Expo, TypeScript",
    link: { label: "See TrueKredit OS", href: "/projects/truekredit-os" },
  },
  mapacs: {
    when: ["Freelance, MAPACS 2026"],
    title: "A congress site for surgeons.",
    body: "Malaysia’s plastic surgeons needed a site for their annual congress. I built it, with a Shopify store for passes and merchandise.",
    link: { label: "See the congress site", href: "/projects/mapacs-asm-2026" },
  },
  clovis: {
    when: ["Senior full-stack engineer, Yei Finance", "Since October 2025"],
    title: "One deposit, working on several chains.",
    body: "I helped build Clovis from the ground up. You deposit once, it spreads the money across chains, and you can borrow against it while it keeps earning. It’s live on mainnet.",
    stack: "React, TypeScript, Solidity",
    link: { label: "See Clovis", href: "/projects/clovis" },
  },
  // Internal to Yei: no link, no screenshots.
  sentinel: {
    when: ["Also at Yei", "Yei Sentinel"],
    title: "Then I built the monitor.",
    body: "On a ward, if the alarms never stop, people stop hearing them. So I built Yei Sentinel to watch several chains at once, sort problems by how urgent they are, and skip the repeats. When it does go off, people look. It’s an internal tool, but I’m happy to talk about how it works.",
  },
  yei: {
    when: ["Also at Yei", "Yei Finance app"],
    title: "I still check health factors.",
    body: "In DeFi, that’s the number that tells you how close a loan is to being liquidated. I work on Yei’s lending market, bridge and swap, from the button you press to the contract call it makes.",
    stack: "React, TypeScript, Solidity",
    link: { label: "See Yei Finance", href: "/projects/yei-finance" },
  },
} satisfies Record<string, Chapter>;

export const hiring = {
  title: "Hiring? I’d love to hear more.",
  answers: [
    {
      q: "How much have you shipped?",
      a: "More than 20 products in five years, across DeFi, GameFi, e-\u2060commerce and mobile.",
    },
    {
      q: "Can you own a product from start to finish?",
      a: "Yes. I led product and the build at Lavarage. Before that, we launched Arcaden in four months.",
    },
    {
      q: "Have you built for traders?",
      a: "Yes. Leveraged trading on Lavarage with on-chain data streaming in live from Go services, then swaps and bridging at Yei.",
    },
    {
      q: "Have your contracts run on mainnet?",
      a: "Yes, on Ethereum, Polygon and BNB Chain. I’ve also built client SDKs for Solana programs.",
    },
    {
      q: "Can other developers build on your work?",
      a: "Yes. More than 20 partners plug into Lavarage through the SDKs and APIs I wrote.",
    },
    {
      q: "Do you think about security?",
      a: "Yes. I built Yei Sentinel to spot risks on-chain, and finished (ISC)²’s cybersecurity training in 2023.",
    },
    {
      q: "Do you work with AI?",
      a: "Yes. I code with AI agents, and I can build AI automations for a team’s repetitive work. I also spoke about AI at Solana Summit.",
    },
    {
      q: "Which languages do you speak?",
      a: "English, Mandarin and Malay. I’m used to explaining technical work to people who don’t code.",
    },
  ],
  skills: [
    { name: "Front end", list: "React, Next.js, TypeScript, React Native" },
    { name: "Back end", list: "Go, gRPC, Node, NestJS, Python, GraphQL" },
    { name: "On-chain", list: "Solidity, Foundry, Hardhat, Ethers.js, EVM and Solana" },
    { name: "Infra and data", list: "AWS, Docker, Railway, SQL and NoSQL" },
  ],
};

export const contact = {
  title: "Let’s talk.",
  body: "If you’re hiring, or building something new, drop me a line.",
};

// The game on the site. "ride" is the rollercoaster before the contact section,
// with the coin on the first screen that leads to it. "tetris" takes both away
// and puts Tetris back in the footer.
export const game: "ride" | "tetris" = "ride";

export const ride = {
  when: "Just for fun",
  title: "It has its ups and downs.",
  body: "Hold on the way down, let go on the way up. Every block you pick up joins the chain.",
};

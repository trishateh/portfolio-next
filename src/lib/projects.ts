// The "Everything I've built" list on the home page. An entry without an href
// has nothing public to link to, so it shows as plain text.
export interface Project {
  title: string;
  note: string;
  href?: string;
}

export const projects: Project[] = [
  {
    title: "TrueKredit OS",
    note: "Borrower app for licensed money lenders",
    href: "/projects/truekredit-os",
  },
  {
    title: "Yei Finance",
    note: "Lending, bridging and swapping on Sei",
    href: "/projects/yei-finance",
  },
  // Internal tool: mention it, never link it.
  { title: "Yei Sentinel", note: "On-chain monitoring, internal to Yei" },
  {
    title: "Clovis",
    note: "Cross-chain yield and borrowing",
    href: "/projects/clovis",
  },
  {
    title: "Lavarage",
    note: "Margin trading on Solana",
    href: "/projects/lavarage-dapp",
  },
  {
    title: "Lenders Portal",
    note: "Loan offers and liquidity for Lavarage",
    href: "/projects/lenders-portal",
  },
  {
    title: "Partners Portal",
    note: "API keys for teams building on Lavarage",
    href: "/projects/partners-portal",
  },
  {
    title: "Arcaden",
    note: "NFT staking, minting and quests",
    href: "/projects/arcaden",
  },
  { title: "Guild OS", note: "Guild admin with crypto payroll" },
  { title: "Auripa", note: "Trading cards in a Telegram mini app" },
  {
    title: "MAPACS 2026",
    note: "Congress website and shop",
    href: "/projects/mapacs-asm-2026",
  },
];

// Small things from my first year of learning to code.
export const earlyProjects: { title: string; href: string }[] = [
  { title: "Ape Name Service", href: "/projects/domain-service" },
  { title: "Solana NFT Drop", href: "/projects/solana-nft-drop" },
  { title: "BaconDAO", href: "https://github.com/trishateh/myDAO" },
  { title: "Wave Portal", href: "https://github.com/trishateh/wave-portal" },
  { title: "GIF Portal", href: "https://github.com/trishateh/gif-portal" },
  { title: "NFT Game", href: "https://github.com/trishateh/nft-game" },
  { title: "NFT Collection", href: "https://github.com/trishateh/NFT-collection" },
];

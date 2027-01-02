import type { CaseStudy } from "./types";

export const clovis: CaseStudy = {
  slug: "clovis",
  name: "Clovis",
  title: "Deposit once, earn on several chains.",
  intro:
    "Clovis takes one deposit and puts it to work on more than one chain, and you can borrow against it while it earns. I helped build it from the ground up, and it’s live on mainnet.",
  role: "Senior full-stack engineer, Yei Finance",
  stack: ["React", "TypeScript", "Solidity", "Morpho", "Euler"],
  facts: [
    { value: "Hub and spoke", label: "one set of books, money on many chains" },
    { value: "Base", label: "where the vaults settle" },
    { value: "Morpho + Euler", label: "behind the borrow markets" },
  ],
  links: [{ label: "Open Clovis", href: "https://app.clovis.network" }],
  hero: { wall: "black", cord: "right", art: "clovis" },
  sections: [
    {
      title: "Pick an asset and deposit.",
      body: [
        "There’s a vault for each asset. You deposit once and the vault spreads the money across lending protocols on the chains where it earns best.",
        "Some of your balance stays flexible, so you can take it out. You can also lock some of it for a while to earn more.",
      ],
      shots: [
        {
          src: "/images/clovis/vaults.webp",
          width: 1600,
          height: 485,
          alt: "Clovis’s vault list, with the chains each of the USDC, USDT, WETH and cbBTC vaults runs on",
        },
      ],
    },
    {
      title: "Borrow without stopping the yield.",
      body: [
        "Normally, if you need cash, you take your deposit out and it stops earning. On Clovis the vault’s receipt token is the collateral, so the deposit stays where it is.",
        "Some markets take one kind of collateral and run on Morpho Blue. Others let you mix several and run on Euler.",
      ],
      shots: [
        {
          src: "/images/clovis/markets.webp",
          width: 1600,
          height: 423,
          alt: "Clovis’s borrow markets, split into multi-collateral and single-collateral, with the assets each one accepts",
        },
      ],
    },
    {
      title: "You can see where the money is.",
      body: [
        "A yield product asks for a lot of trust, so there’s a page that shows its working. Each vault lists who manages it, how the money is split across chains, and what it’s being lent against.",
        "The contract address is there too, for anyone who’d rather check for themselves.",
      ],
      shots: [
        {
          src: "/images/clovis/allocation.webp",
          width: 1600,
          height: 300,
          alt: "A Clovis vault’s chain allocation, split across Base, Sei, BNB Chain and Ethereum",
        },
      ],
    },
    {
      title: "One hub keeps the books.",
      body: [
        "A hub contract on Base keeps track of who is owed what. Smaller contracts on each chain hold the money and do the lending. That’s how one deposit can be in four places and still add up.",
        "Assets move between chains through LayerZero or Wormhole, and the bridge in the app uses the same route.",
      ],
      shots: [
        {
          src: "/images/clovis/bridge.webp",
          width: 1600,
          height: 625,
          alt: "Clovis’s cross-chain bridge, sending USDC from Ethereum to BNB Chain with LayerZero and Wormhole as options",
        },
      ],
    },
  ],
  related: ["yei-finance", "lavarage-dapp", "lenders-portal"],
  summary:
    "Clovis puts one deposit to work on several chains and lets you borrow against it while it earns. I helped build it from the ground up, and it’s live on mainnet.",
};

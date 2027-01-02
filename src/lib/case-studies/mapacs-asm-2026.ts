import type { CaseStudy } from "./types";

export const mapacsAsm2026: CaseStudy = {
  slug: "mapacs-asm-2026",
  name: "MAPACS 2026",
  title: "A congress site for surgeons.",
  intro:
    "MAPACS is Malaysia’s association of plastic, aesthetic and craniomaxillofacial surgeons. I built the website for its 29th annual congress, and the Shopify store for passes and merchandise.",
  role: "Freelance full-stack developer",
  stack: ["Next.js", "React", "TypeScript", "Shopify"],
  facts: [
    { value: "4–6 June 2026", label: "in George Town, Penang" },
    { value: "Eight countries", label: "represented by the faculty" },
    { value: "Ten", label: "symposium sessions" },
  ],
  links: [{ label: "See the site", href: "https://mapacs.vercel.app/events/asm-2026" }],
  hero: { wall: "lilac", cord: "right", art: "mapacs" },
  sections: [
    {
      title: "When and where, straight away.",
      body: [
        "Surgeons are busy, and the first thing they want to know is whether they can make it. So the dates and the venue sit on the first screen, over a view of George Town, with the register button always in reach.",
      ],
      shots: [
        {
          src: "/images/mapacs-asm-2026/hero.webp",
          width: 1600,
          height: 732,
          alt: "The congress home page, with the dates and venue over an aerial photo of George Town",
        },
      ],
    },
    {
      title: "A full programme, one menu.",
      body: [
        "There was plenty to fit in: ten symposium sessions, plenary lectures, paper presentations, abstracts, sponsors, hotels, and prices that depend on who you are and when you book. Each has its own tab, so you can find your part without reading everything else.",
      ],
      shots: [
        {
          src: "/images/mapacs-asm-2026/programme.webp",
          width: 1600,
          height: 772,
          alt: "The congress overview page, with tabs for the committee, registration, programme and speakers",
        },
      ],
    },
    {
      title: "Passes, dinner and merch in one basket.",
      body: [
        "I used Shopify for anything that involved paying. Passes, the masterclass and the congress dinner are all products, so everything goes through one checkout.",
      ],
      shots: [
        {
          src: "/images/mapacs-asm-2026/storefront.webp",
          width: 1600,
          height: 744,
          alt: "The congress’s Shopify store, selling registration passes, a masterclass and a dinner",
        },
      ],
    },
  ],
  related: ["truekredit-os", "arcaden", "lavarage-dapp"],
  summary:
    "The website and Shopify store for the 29th annual congress of Malaysia’s plastic surgeons, held in Penang in June 2026.",
};

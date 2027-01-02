import type { CaseStudy } from "./types";

// The product's code is private. Everything here is either on its public site or
// on screens its borrowers see, and the pictures are redrawn with made-up people.
export const truekreditOs: CaseStudy = {
  slug: "truekredit-os",
  name: "TrueKredit OS",
  title: "A loan you can follow from your phone.",
  intro:
    "TrueKredit OS is the system licensed money lenders use to run their business. I built the app their borrowers get: apply, verify your identity, sign, and see what’s left to pay.",
  stack: ["React Native", "Expo", "TypeScript"],
  facts: [
    { value: "iOS and Android", label: "built with React Native" },
    { value: "Every charge", label: "shown before you sign" },
    { value: "Three ways to pay", label: "online banking, QR or card" },
  ],
  links: [{ label: "Visit TrueKredit OS", href: "https://www.truestack.my/truekredit" }],
  hero: { wall: "soft", cord: "left", art: "truekredit" },
  sections: [
    {
      title: "You see the full cost first.",
      body: [
        "Applying takes a few minutes, and you can stop halfway and come back. You pick an amount and how long you need, and the app works out the monthly repayment.",
        "If the lender says yes, the offer lists the amount, the rate, every fee and the repayment schedule. You read all of it before you accept anything.",
      ],
      phones: {
        screens: ["apply", "offer"],
        alt: "Two phone screens. One sets a loan of RM 17,000 over 24 months, the other lists the offer with its rate, fees and total to repay.",
        caption: "These screens are redrawn, with a made-up person and loan.",
      },
    },
    {
      title: "Five steps, one at a time.",
      body: [
        "A licensed loan takes more than a tick box. You have the terms explained to you by video or by a lawyer, check your identity with your ID card and a selfie, get a digital certificate, then sign. After that the lender pays out.",
        "That’s a lot to take in at once, so the app only shows the step you’re on, what it’s for, and what comes next.",
      ],
      phones: {
        screens: ["steps", "identity"],
        alt: "Two phone screens. One shows the five steps to getting paid with the first done and identity next, the other shows the ID card and selfie check.",
      },
    },
    {
      title: "What do I still owe?",
      body: [
        "Once the loan is running, that’s the question people open the app to ask, so it’s the first thing on the screen.",
        "Underneath is every instalment with its due date and what’s been paid. You can pay by online banking, QR or card, or check what it would cost to clear the whole loan today.",
      ],
      phones: {
        screens: ["home", "schedule"],
        alt: "Two phone screens. One shows RM 16,150 still owed with 5 of 24 instalments paid, the other lists each instalment with its due date.",
      },
    },
  ],
  ending: {
    title: "Calm on purpose.",
    body: "People are handing over their identity card and signing for a loan, so the app stays calm. It says what’s happening in plain words, then what comes next.",
  },
  related: ["mapacs-asm-2026", "yei-finance", "lavarage-dapp"],
  summary:
    "The borrower app for TrueKredit OS, used by licensed money lenders. Apply, verify your identity, sign and repay from your phone.",
};

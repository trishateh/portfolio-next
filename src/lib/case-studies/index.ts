import type { CaseStudy } from "./types";
import { arcaden } from "./arcaden";
import { clovis } from "./clovis";
import { domainService } from "./domain-service";
import { lavarageDapp } from "./lavarage-dapp";
import { lendersPortal } from "./lenders-portal";
import { mapacsAsm2026 } from "./mapacs-asm-2026";
import { partnersPortal } from "./partners-portal";
import { solanaNftDrop } from "./solana-nft-drop";
import { truekreditOs } from "./truekredit-os";
import { yeiFinance } from "./yei-finance";

export const caseStudies: CaseStudy[] = [
  truekreditOs,
  yeiFinance,
  clovis,
  lavarageDapp,
  lendersPortal,
  partnersPortal,
  arcaden,
  mapacsAsm2026,
  domainService,
  solanaNftDrop,
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

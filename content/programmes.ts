import raw from "./programmes.json";
import type { SlotKind } from "./schedule";

export type Confidence = "high" | "medium" | "low";

export interface Programme {
  number: number;
  id: string;
  title: string;
  english: string;
  /** The line on the handwritten sheet this came from. */
  origin: string;
  kind: SlotKind;
  minutes: number;
  pitch: string;
  /** Hours from the sheet, or null when the sheet gave none. */
  slot: string | null;
  confidence: Confidence;
}

export interface ProgrammeList {
  title: string;
  subtitle: string;
  note: string;
  source: { sheet: string; extraction: string };
  programmes: Programme[];
}

export const programmeList = raw as ProgrammeList;

export const confidenceLabels: Record<Confidence, string> = {
  high: "خواندهٔ روشن",
  medium: "نسبتاً روشن",
  low: "ناخوانا در برگه",
};

export function scheduledProgrammes(): Programme[] {
  return programmeList.programmes.filter((programme) => programme.slot);
}

export function unscheduledProgrammes(): Programme[] {
  return programmeList.programmes.filter((programme) => !programme.slot);
}

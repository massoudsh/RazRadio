import raw from "./journey.json";

export type ActId = "separation" | "initiation" | "return";

export interface Act {
  id: ActId;
  number: string;
  title: string;
  english: string;
  range: string;
  summary: string;
}

export interface Stage {
  number: number;
  id: string;
  act: ActId;
  title: string;
  english: string;
  /** One sentence, used on slides. */
  lead: string;
  /** Two or three sentences, used on the page and in the script. */
  body: string;
  /** A question to hand to the listener. */
  question: string;
}

export interface Journey {
  title: string;
  subtitle: string;
  source: { title: string; publisher: string; url: string; note: string };
  caveat: string;
  acts: Act[];
  stages: Stage[];
}

export const journey = raw as Journey;

export function stagesOf(act: ActId): Stage[] {
  return journey.stages.filter((stage) => stage.act === act);
}

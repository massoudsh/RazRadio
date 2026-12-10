export type EpisodeKind = "story" | "talk";
export type EpisodeCover = "violet" | "lime" | "peach" | "mauve";
export type EpisodeArt = "arches" | "book" | "sun" | "lamp";

export interface Episode {
  /** Episode number used for ordering and labels. */
  number: number;
  kind: EpisodeKind;
  /** Editorial format, e.g. "روایت / درام". */
  format: string;
  title: string;
  summary: string;
  cover: EpisodeCover;
  art: EpisodeArt;
  status: "in-production" | "released";
  /** Book discussed in a talk episode, shown under the title. */
  book?: string;
  /** Relative path to the approved audio file once episode 22 ships. */
  audioSrc?: string;
  duration?: string;
  publishedAt?: string;
}

export const season = {
  label: "فصل اول",
  state: "در دست تولید",
} as const;

export const episodes: Episode[] = [
  {
    number: 1,
    kind: "story",
    format: "روایت / درام",
    title: "قصه‌ای که فکر می‌کردم فقط برای من اتفاق افتاده",
    summary:
      "یک تجربهٔ شخصی و این پرسش: شنیدن قصهٔ دیگری چطور احساس تنهایی‌مان را تغییر می‌دهد؟",
    cover: "violet",
    art: "arches",
    status: "in-production",
  },
  {
    number: 2,
    kind: "talk",
    format: "گفت‌وگو / کتاب",
    title: "کتابی که چراغی روشن کرد",
    summary:
      "گفت‌وگو دربارهٔ «ملاقات با راما»؛ کتابی که زاویهٔ دید یک خواننده را تغییر داد و از خودِ تجربهٔ خواندن می‌گوییم.",
    cover: "lime",
    art: "book",
    status: "in-production",
    book: "ملاقات با راما",
  },
  {
    number: 3,
    kind: "story",
    format: "روایت / درام",
    title: "از نو شروع‌کردن",
    summary:
      "یک نقطهٔ عطف، لحظه‌ای برای مکث و روایتی دربارهٔ دوباره آغازکردن؛ بدون اینکه برای هر اتفاقی جوابی بتراشیم.",
    cover: "peach",
    art: "sun",
    status: "in-production",
  },
  {
    number: 4,
    kind: "talk",
    format: "گفت‌وگو",
    title: "جایی برای شنیدن",
    summary:
      "خودِ شنیدن موضوع گفت‌وگوست: چه فضایی لازم داریم تا آدم‌ها بتوانند کنار هم بنشینند و قصه بگویند؟",
    cover: "mauve",
    art: "lamp",
    status: "in-production",
  },
];

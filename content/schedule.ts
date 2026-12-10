import raw from "./schedule.json";

export type SlotKind = "teaser" | "story" | "talk" | "music" | "book" | "archive";
export type SlotStatus = "ready" | "in-production" | "draft";

export interface Slot {
  id: string;
  /** 24-hour clock, Tehran time. */
  start: string;
  minutes: number;
  title: string;
  kind: SlotKind;
  status: SlotStatus;
  episode: number | null;
  summary: string;
  /** Internal page for specials that are not part of the episode archive. */
  href?: string;
  /** Link text for a special; ignored when the slot has an episode. */
  specialLabel?: string;
}

export interface Day {
  id: string;
  name: string;
  /** JavaScript Date#getDay value: Sunday is 0. */
  weekday: number;
  slots: Slot[];
}

export interface Schedule {
  season: string;
  phase: string;
  timezone: string;
  note: string;
  days: Day[];
}

export const schedule = raw as Schedule;

export const kindLabels: Record<SlotKind, string> = {
  teaser: "معرفی",
  story: "روایت / درام",
  talk: "گفت‌وگو",
  music: "موسیقی",
  book: "کتاب",
  archive: "آرشیو",
};

export const statusLabels: Record<SlotStatus, string> = {
  ready: "آمادهٔ انتشار",
  "in-production": "در تولید",
  draft: "پیش‌نویس",
};

export function findDay(id: string | string[] | undefined): Day {
  const value = Array.isArray(id) ? id[0] : id;
  return schedule.days.find((day) => day.id === value) ?? schedule.days[0];
}

export function minutesOfDay(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function dayMinutes(day: Day): number {
  return day.slots.reduce((total, slot) => total + slot.minutes, 0);
}

export function weekSlots(): number {
  return schedule.days.reduce((total, day) => total + day.slots.length, 0);
}

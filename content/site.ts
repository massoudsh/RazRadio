export const site = {
  name: "رادیو راز",
  latinName: "Radio Raaz",
  tagline: "پیش از دیوارها، صدا.",
  description:
    "رادیو راز؛ جایی برای شنیدن قصه‌های آدم‌ها، از زندگی، هنر و ادبیات.",
  url: "https://example.com",
} as const;

export const nav = [
  { href: "/#episodes", label: "قسمت‌ها" },
  { href: "/schedule", label: "برنامه‌ها" },
  { href: "/#about", label: "دربارهٔ راز" },
  { href: "/#connect", label: "ارتباط با ما" },
  { href: "/#future", label: "چشم‌انداز" },
] as const;

/**
 * Contact details. The address below is a reserved placeholder (.example never
 * resolves); replace it with the real inbox before the site is published.
 */
export const contact = {
  email: "hello@radioraaz.example",
  replyNote: "معمولاً تا چند روز کاری جواب می‌دهیم.",
} as const;

export interface Channel {
  id: string;
  title: string;
  description: string;
  /** Call to action shown on the card. */
  action: string;
  /** Omit until the real handle exists; the card then reads as "coming soon". */
  href?: string;
  icon: "mail" | "voice" | "hand" | "social";
}

export const channels: Channel[] = [
  {
    id: "hello",
    title: "سلام و بازخورد",
    description: "دربارهٔ قسمت‌ها، سایت یا هر چیزی که شنیدنش را تغییر داد بنویس.",
    action: "نوشتن برای ما",
    href: `mailto:${contact.email}`,
    icon: "mail",
  },
  {
    id: "story",
    title: "قصه‌ات را بگو",
    description:
      "اگر تجربه‌ای داری که فکر می‌کنی باید شنیده شود، اول با ما حرف بزن؛ دربارهٔ ضبط و انتشار با هم تصمیم می‌گیریم.",
    action: "شروع گفت‌وگو",
    href: `mailto:${contact.email}?subject=${encodeURIComponent("قصهٔ من برای رادیو راز")}`,
    icon: "voice",
  },
  {
    id: "join",
    title: "همراه شدن",
    description:
      "نویسنده، صداگذار، طراح، پژوهشگر یا کسی که می‌خواهد بخشی از این مسیر باشد.",
    action: "معرفی خودت",
    href: `mailto:${contact.email}?subject=${encodeURIComponent("همکاری با رادیو راز")}`,
    icon: "hand",
  },
  {
    id: "social",
    title: "شبکه‌های اجتماعی",
    description: "اینستاگرام و تلگرام رادیو راز، برای خبرهای کوتاه و پشت‌صحنه.",
    action: "به‌زودی",
    icon: "social",
  },
];

export const future = [
  {
    index: "۰۱ · نقطهٔ شروع",
    title: "رادیو راز",
    description: "روایت، گفت‌وگو و شنیدن تجربه‌های انسانی.",
  },
  {
    index: "۰۲ · در چشم‌انداز",
    title: "خانهٔ کتاب‌خوانی",
    description: "فضایی برای ورق‌زدن، خواندن کنار هم و گفت‌وگو.",
  },
  {
    index: "۰۳ · در چشم‌انداز",
    title: "موزه و نمایشگاه",
    description: "جایی برای تجربهٔ آثار و شنیدن قصه‌های پشت آن‌ها.",
  },
  {
    index: "۰۴ · در چشم‌انداز",
    title: "اقامتگاه بوتیک",
    description: "ایدهٔ اقامتی فرهنگی با ۲۰ سوئیت، در انتظار امکان‌سنجی.",
  },
] as const;

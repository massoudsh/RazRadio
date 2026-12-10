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
  { href: "/#future", label: "چشم‌انداز" },
] as const;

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

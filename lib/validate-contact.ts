import { channels } from "@/content/site";

export interface FieldError {
  field: string;
  message: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CHANNEL_IDS = new Set(channels.filter((c) => c.id !== "social").map((c) => c.id));

export interface ContactInput {
  channel: string;
  name: string;
  email: string;
  message: string;
  topic?: string;
}

const LIMITS = { name: 80, email: 160, message: 4000, topic: 160 } as const;

/** Validates and normalises a contact submission. Returns the first errors found. */
export function validateContact(body: unknown): { data?: ContactInput; errors: FieldError[] } {
  const errors: FieldError[] = [];
  const raw = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;

  const text = (key: string): string =>
    typeof raw[key] === "string" ? (raw[key] as string).trim() : "";

  const channel = text("channel");
  const name = text("name");
  const email = text("email");
  const message = text("message");
  const topic = text("topic");

  if (!CHANNEL_IDS.has(channel)) {
    errors.push({ field: "channel", message: "این مسیر تماس شناخته نشد." });
  }
  if (name.length < 2) {
    errors.push({ field: "name", message: "نامت را بنویس (حداقل ۲ حرف)." });
  } else if (name.length > LIMITS.name) {
    errors.push({ field: "name", message: "نام بیش از حد بلند است." });
  }
  if (!EMAIL.test(email)) {
    errors.push({ field: "email", message: "یک نشانی ایمیل معتبر بنویس." });
  } else if (email.length > LIMITS.email) {
    errors.push({ field: "email", message: "نشانی ایمیل بیش از حد بلند است." });
  }
  if (message.length < 10) {
    errors.push({ field: "message", message: "کمی بیشتر بنویس (حداقل ۱۰ حرف)." });
  } else if (message.length > LIMITS.message) {
    errors.push({ field: "message", message: "متن بیش از حد بلند است." });
  }
  if (topic.length > LIMITS.topic) {
    errors.push({ field: "topic", message: "موضوع بیش از حد بلند است." });
  }

  if (errors.length > 0) return { errors };
  return {
    errors,
    data: { channel, name, email, message, ...(topic ? { topic } : {}) },
  };
}

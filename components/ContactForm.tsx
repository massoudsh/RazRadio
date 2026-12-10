"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Channel } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

interface Props {
  channel: Channel;
  open: boolean;
  onClose: () => void;
}

const MIN_MESSAGE = 10;
const MAX_MESSAGE = 4000;

export function ContactForm({ channel, open, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setStatus("idle");
      setErrors({});
      setMessage("");
      dialog.showModal();
      window.setTimeout(() => firstFieldRef.current?.focus(), 60);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [onClose]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = new FormData(event.currentTarget);
    const payload = {
      channel: channel.id,
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
    };

    const local: Record<string, string> = {};
    if (payload.name.trim().length < 2) local.name = "نامت را بنویس (حداقل ۲ حرف).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email.trim())) {
      local.email = "یک نشانی ایمیل معتبر بنویس.";
    }
    if (payload.message.trim().length < MIN_MESSAGE) {
      local.message = `کمی بیشتر بنویس (حداقل ${MIN_MESSAGE} حرف).`;
    }
    if (Object.keys(local).length > 0) {
      setErrors(local);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; errors?: { field: string; message: string }[] }
        | null;

      if (response.ok && data?.ok) {
        setStatus("sent");
        return;
      }
      const next: Record<string, string> = {};
      for (const item of data?.errors ?? []) next[item.field] = item.message;
      setErrors(Object.keys(next).length ? next : { form: "ارسال نشد. دوباره تلاش کن." });
      setStatus("error");
    } catch {
      setErrors({ form: "اتصال برقرار نشد. اینترنت را بررسی کن و دوباره تلاش کن." });
      setStatus("error");
    }
  }

  return (
    <dialog ref={dialogRef} className="contact-dialog" aria-labelledby={`${formId}-title`}>
      <div className="contact-dialog-inner">
        <button type="button" className="dialog-close" onClick={onClose} aria-label="بستن فرم">
          ×
        </button>

        {status === "sent" ? (
          <div className="form-done" role="status">
            <span className="done-mark" aria-hidden="true">✓</span>
            <h2 id={`${formId}-title`}>رسید</h2>
            <p>پیامت ثبت شد. اگر نشانی ایمیلت درست باشد، همان‌جا جواب می‌دهیم.</p>
            <button type="button" className="button primary" onClick={onClose}>
              بستن
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow">
              <span className="dot" /> {channel.title}
            </p>
            <h2 id={`${formId}-title`}>{channel.action}</h2>
            <p className="form-lead">{channel.description}</p>

            <form onSubmit={handleSubmit} noValidate>
              {errors.form && (
                <p className="form-alert" role="alert">
                  {errors.form}
                </p>
              )}

              <div className="field">
                <label htmlFor={`${formId}-name`}>نام</label>
                <input
                  ref={firstFieldRef}
                  id={`${formId}-name`}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                />
                {errors.name && (
                  <p className="field-error" id={`${formId}-name-error`}>
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor={`${formId}-email`}>ایمیل</label>
                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  dir="ltr"
                  autoComplete="email"
                  required
                  maxLength={160}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${formId}-email-error` : `${formId}-email-hint`}
                />
                <p className="field-hint" id={`${formId}-email-hint`}>
                  فقط برای جواب دادن به همین پیام. جای دیگری استفاده نمی‌شود.
                </p>
                {errors.email && (
                  <p className="field-error" id={`${formId}-email-error`}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor={`${formId}-message`}>
                  {channel.id === "story" ? "قصه‌ات را تعریف کن" : channel.id === "join" ? "از خودت بگو" : "پیام"}
                </label>
                <textarea
                  id={`${formId}-message`}
                  name="message"
                  rows={6}
                  required
                  maxLength={MAX_MESSAGE}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={`${formId}-message-count${errors.message ? ` ${formId}-message-error` : ""}`}
                />
                <p className="field-count" id={`${formId}-message-count`} aria-live="polite">
                  {message.trim().length < MIN_MESSAGE
                    ? `حداقل ${MIN_MESSAGE} حرف`
                    : `${new Intl.NumberFormat("fa-IR").format(message.length)} از ${new Intl.NumberFormat("fa-IR").format(MAX_MESSAGE)}`}
                </p>
                {errors.message && (
                  <p className="field-error" id={`${formId}-message-error`}>
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="form-actions">
                <button type="submit" className="button primary" disabled={status === "sending"}>
                  {status === "sending" ? "در حال ارسال…" : "فرستادن"}
                </button>
                <button type="button" className="text-link" onClick={onClose}>
                  فعلاً نه
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}

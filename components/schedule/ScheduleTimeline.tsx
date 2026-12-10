"use client";

import { useEffect, useState } from "react";
import { faDigits, faNumber } from "@/lib/format";
import {
  kindLabels,
  minutesOfDay,
  schedule,
  statusLabels,
  type Day,
  type Slot,
} from "@/content/schedule";

type State = "live" | "next" | "later";

interface Clock {
  weekday: number;
  minutes: number;
  label: string;
}

const weekdayIds = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

function tehranClock(): Clock {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: schedule.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = weekdayIds.indexOf(pick("weekday").toLowerCase());
  const hours = Number(pick("hour")) % 24;
  const minutes = Number(pick("minute"));
  return { weekday, minutes: hours * 60 + minutes, label: `${pick("hour")}:${pick("minute")}` };
}

function endTime(start: string, minutes: number): string {
  const total = minutesOfDay(start) + minutes;
  const hours = String(Math.floor(total / 60) % 24).padStart(2, "0");
  const mins = String(total % 60).padStart(2, "0");
  return `${hours}:${mins}`;
}

function nextSlot(clock: Clock): { day: Day; slot: Slot; offset: number } | null {
  const today = schedule.days.findIndex((day) => day.weekday === clock.weekday);
  if (today < 0) return null;
  for (let offset = 0; offset < 7; offset += 1) {
    const day = schedule.days[(today + offset) % 7];
    const slots = offset === 0
      ? day.slots.filter((slot) => minutesOfDay(slot.start) > clock.minutes)
      : day.slots;
    if (slots.length > 0) return { day, slot: slots[0], offset };
  }
  return null;
}

function slotState(slot: Slot, day: Day, clock: Clock, upcomingId: string | null): State {
  if (day.weekday === clock.weekday) {
    const start = minutesOfDay(slot.start);
    if (clock.minutes >= start && clock.minutes < start + slot.minutes) return "live";
  }
  return slot.id === upcomingId ? "next" : "later";
}

export function ScheduleTimeline({ day, previewAt }: { day: Day; previewAt?: string }) {
  const [clock, setClock] = useState<Clock | null>(() =>
    previewAt && /^\d{2}:\d{2}$/.test(previewAt)
      ? {
          weekday: day.weekday,
          minutes: minutesOfDay(previewAt),
          label: previewAt,
        }
      : null,
  );

  useEffect(() => {
    if (previewAt) return;
    const tick = () => setClock(tehranClock());
    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, [previewAt]);

  const upcoming = clock ? nextSlot(clock) : null;
  const todayName = clock
    ? schedule.days.find((item) => item.weekday === clock.weekday)?.name ?? ""
    : "";

  return (
    <div className="timeline-wrap">
      <div className="nowbar glass" aria-live="polite">
        <span className="nowbar-clock" aria-hidden="true">
          <span className="pulse" />
          {clock ? faDigits(clock.label) : "—:—"}
        </span>
        <div className="nowbar-copy">
          <p className="nowbar-label">{clock ? `وقت تهران · ${todayName}` : "وقت تهران"}</p>
          <p className="nowbar-title">
            {upcoming
              ? `${upcoming.offset === 0 ? "بعدی" : `${upcoming.day.name} بعدی`}: ${upcoming.slot.title}`
              : "برنامهٔ این هفته را ببین"}
          </p>
        </div>
        {upcoming && (
          <span className="nowbar-time">{faDigits(upcoming.slot.start)}</span>
        )}
      </div>

      <ol className="tl">
        {day.slots.map((slot) => {
          const state = clock ? slotState(slot, day, clock, upcoming?.slot.id ?? null) : "later";
          return (
            <li className="tl-item" data-state={state} key={slot.id}>
              <div className="tl-when">
                <time dateTime={slot.start}>{faDigits(slot.start)}</time>
                <span className="tl-end">
                  تا {faDigits(endTime(slot.start, slot.minutes))}
                </span>
              </div>
              <div className="tl-rail" aria-hidden="true">
                <span className="tl-dot" />
              </div>
              <article className="program glass">
                <div className="program-top">
                  <span className={`badge kind-${slot.kind}`}>{kindLabels[slot.kind]}</span>
                  {state === "live" && (
                    <span className="badge live">
                      <span className="pulse" />
                      همین حالا
                    </span>
                  )}
                  {state === "next" && <span className="badge next">برنامهٔ بعدی</span>}
                  <span className="status">{statusLabels[slot.status]}</span>
                </div>
                <h3>{slot.title}</h3>
                <p>{slot.summary}</p>
                <div className="program-foot">
                  <span>{faNumber(slot.minutes)} دقیقه</span>
                  {slot.episode ? (
                    <a href="/#episodes">قسمت {faNumber(slot.episode)} ↙</a>
                  ) : (
                    <span className="muted">قسمت ویژه</span>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DayTabs, WeekRhythm } from "@/components/schedule/DayTabs";
import { ScheduleTimeline } from "@/components/schedule/ScheduleTimeline";
import { faNumber } from "@/lib/format";
import { dayMinutes, findDay, kindLabels, schedule, type SlotKind } from "@/content/schedule";

type SearchParams = Promise<{ day?: string | string[]; at?: string | string[] }>;

const legendKinds: SlotKind[] = ["teaser", "story", "talk", "music", "book", "archive"];

export const metadata: Metadata = {
  title: "برنامه‌ها",
  description:
    "تقویم هفتگی رادیو راز؛ چه برنامه‌ای، چه روزی و چه ساعتی. زمان‌ها به وقت تهران.",
};

export default async function SchedulePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const day = findDay(params.day);
  const previewAt = Array.isArray(params.at) ? params.at[0] : params.at;

  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "برنامه‌ها" }]} />
      </div>

      <h1 className="sr-only">برنامه‌ها</h1>

      <section className="wrap schedule-section" id="schedule" aria-labelledby="week-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="dot" /> جدول هفته
            </p>
            <h2 id="week-title">{day.name}</h2>
            <p>
              {faNumber(day.slots.length)} برنامه · {faNumber(dayMinutes(day))} دقیقه
            </p>
          </div>
          <p className="tz-note">
            <span className="dot" /> وقت تهران
          </p>
        </div>

        <DayTabs active={day} />

        <ul className="legend" aria-label="راهنمای رنگ برنامه‌ها">
          {legendKinds.map((kind) => (
            <li key={kind}>
              <span className={`badge kind-${kind}`}>{kindLabels[kind]}</span>
            </li>
          ))}
        </ul>

        <div className="schedule-grid">
          <ScheduleTimeline day={day} previewAt={previewAt} />

          <aside className="schedule-side" aria-label="یادداشت‌ها">
            <div className="glass side-card">
              <h2>هفته در یک نگاه</h2>
              <WeekRhythm active={day} />
              <p className="side-hint">ارتفاع هر ستون، مدت برنامه‌های همان روز است.</p>
            </div>

            <div className="glass side-card">
              <h2>یادداشت سردبیر</h2>
              <p>{schedule.note}</p>
              <p className="side-hint">
                وضعیت هر برنامه کنار عنوانش آمده است: آمادهٔ انتشار، در تولید یا پیش‌نویس.
              </p>
              <a className="text-link" href="/#episodes">
                دیدن قسمت‌های فصل اول <span aria-hidden="true">↙</span>
              </a>
            </div>

            <div className="glass side-card subscribe">
              <h2>جای خالی نماند</h2>
              <p>با انتشار هر قسمت، آرشیو همین صفحه به‌روز می‌شود.</p>
              <a className="button primary" href="/#listen">
                رفتن به اتاق شنیدن <span aria-hidden="true">◀</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

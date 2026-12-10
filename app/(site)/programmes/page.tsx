import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { faDigits, faNumber } from "@/lib/format";
import { kindLabels } from "@/content/schedule";
import {
  confidenceLabels,
  programmeList,
  scheduledProgrammes,
  unscheduledProgrammes,
  type Programme,
} from "@/content/programmes";

export const metadata: Metadata = {
  title: "دوازده برنامه",
  description:
    "دوازده ایدهٔ برنامه از برگهٔ دست‌نویس برنامه‌ریزی رادیو راز؛ با قالب، مدت و ساعتی که برگه داده است.",
};

function ProgrammeCard({ programme }: { programme: Programme }) {
  return (
    <article className="prog glass">
      <div className="prog-top">
        <span className="prog-number">{faNumber(programme.number)}</span>
        <span className={`badge kind-${programme.kind}`}>{kindLabels[programme.kind]}</span>
        <span className="prog-minutes">{faNumber(programme.minutes)} دقیقه</span>
      </div>
      <h3>{programme.title}</h3>
      <p className="prog-english" lang="en" dir="ltr">
        {programme.english}
      </p>
      <p className="prog-pitch">{programme.pitch}</p>
      <dl className="prog-meta">
        <div>
          <dt>در برگه</dt>
          <dd>{programme.origin}</dd>
        </div>
        <div>
          <dt>خوانش</dt>
          <dd className={`conf conf-${programme.confidence}`}>
            {confidenceLabels[programme.confidence]}
          </dd>
        </div>
      </dl>
    </article>
  );
}

export default function ProgrammesPage() {
  const scheduled = scheduledProgrammes();
  const unscheduled = unscheduledProgrammes();

  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "برنامه‌ها" }]} />
      </div>

      <section className="programmes-hero" aria-labelledby="programmes-title">
        <div className="aurora" aria-hidden="true">
          <span className="a1" />
          <span className="a2" />
          <span className="a3" />
        </div>
        <div className="wrap">
          <p className="eyebrow">
            <span className="dot" /> از برگهٔ برنامه‌ریزی
          </p>
          <h1 id="programmes-title">{programmeList.title}</h1>
          <p className="programmes-sub">{programmeList.subtitle}</p>
          <p className="programmes-lead">{programmeList.note}</p>
          <dl className="hero-stats">
            <div>
              <dt>برنامه</dt>
              <dd>{faNumber(programmeList.programmes.length)}</dd>
            </div>
            <div>
              <dt>با ساعت در برگه</dt>
              <dd>{faNumber(scheduled.length)}</dd>
            </div>
            <div>
              <dt>بدون ساعت</dt>
              <dd>{faNumber(unscheduled.length)}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wrap section programmes-section" aria-labelledby="scheduled-title">
        <div className="section-head">
          <div>
            <h2 id="scheduled-title">ساعت‌دار</h2>
            <p>برگه برای این‌ها ساعتی نوشته است؛ همان ساعت اینجا آمده، نه بیشتر.</p>
          </div>
          <a className="text-link" href="/schedule">
            دیدن جدول هفته <span aria-hidden="true">↙</span>
          </a>
        </div>

        <ul className="prog-grid">
          {scheduled.map((programme) => (
            <li key={programme.id}>
              <ProgrammeCard programme={programme} />
              <p className="prog-slot">
                <span aria-hidden="true">◷</span> {faDigits(programme.slot ?? "")}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section programmes-section" aria-labelledby="unscheduled-title">
        <div className="section-head">
          <div>
            <h2 id="unscheduled-title">بدون ساعت</h2>
            <p>این‌ها روی برگه عنوان دارند، اما هنوز ساعتی برایشان تعیین نشده است.</p>
          </div>
        </div>

        <ul className="prog-grid">
          {unscheduled.map((programme) => (
            <li key={programme.id}>
              <ProgrammeCard programme={programme} />
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section" aria-labelledby="notes-title">
        <div className="journey-foot glass">
          <div>
            <h2 id="notes-title">چند نکته</h2>
            <p>
              چهار عنوان روی برگه کامل خوانا نبودند: «سلطنت‌نامه» و «پل» ناخوانا هستند و
              «پایش محلی» و «معاملهٔ خوب» با اطمینان کمتر خوانده شده‌اند. هر چهارتا خوانش
              پیشنهادی‌اند و باید با نویسندهٔ برگه تأیید شوند.
            </p>
            <p>عنوان‌های انگلیسی برای استفادهٔ داخلی و کاور هستند، نه ترجمهٔ رسمی.</p>
          </div>
          <div>
            <h2>منبع</h2>
            <p>
              برگهٔ دست‌نویس به تاریخ {programmeList.source.sheet}؛ رونوشت کامل آن در
              اسناد پروژه نگه داشته شده است.
            </p>
            <a className="text-link" href="/schedule">
              رفتن به جدول پخش <span aria-hidden="true">↙</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

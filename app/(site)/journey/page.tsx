import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { faNumber } from "@/lib/format";
import { journey, stagesOf } from "@/content/journey";

export const metadata: Metadata = {
  title: "سفر قهرمان",
  description:
    "هفده ایستگاه سفر قهرمانی جوزف کمبل در سه پردهٔ جدایی، تشرف و بازگشت؛ همراه با پرسشی برای شنونده.",
};

/** A winding road with one dot per stage, grouped by act. */
function JourneyMap() {
  const points = journey.stages.map((stage, index) => {
    const t = index / (journey.stages.length - 1);
    const x = 40 + t * 560;
    const y = 120 + Math.sin(t * Math.PI * 2.1) * 46;
    return { x, y, stage };
  });
  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(" ");

  return (
    <svg className="journey-map" viewBox="0 0 640 240" role="img" aria-label="نقشهٔ هفده ایستگاه در سه پرده">
      <path d={path} fill="none" stroke="#bfa5ff" strokeOpacity=".35" strokeWidth="1.6" strokeDasharray="3 7" />
      {points.map(({ x, y, stage }, index) => {
        const isTurn = stage.number === 1 || stage.number === 6 || stage.number === 12;
        return (
          <g key={stage.id}>
            <circle
              cx={x}
              cy={y}
              r={isTurn ? 7 : 4.5}
              fill={isTurn ? "#d5fa68" : "#241d3d"}
              stroke={isTurn ? "#d5fa68" : "#8f7fc0"}
              strokeWidth="1.6"
            />
            {isTurn && (
              <text x={x} y={y - 16} textAnchor="middle" fill="#d5fa68" fontSize="11" fontFamily="monospace">
                {faNumber(stage.number)}
              </text>
            )}
            {!isTurn && index % 1 === 0 && (
              <text x={x} y={y + 22} textAnchor="middle" fill="#8d84a3" fontSize="10" fontFamily="monospace">
                {faNumber(stage.number)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function JourneyPage() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "سفر قهرمان" }]} />
      </div>

      <section className="journey-hero" aria-labelledby="journey-title">
        <div className="aurora" aria-hidden="true">
          <span className="a1" />
          <span className="a2" />
          <span className="a3" />
        </div>
        <div className="wrap">
          <p className="eyebrow">
            <span className="dot" /> پروندهٔ اسطوره
          </p>
          <h1 id="journey-title">سفر قهرمان</h1>
          <p className="journey-sub">{journey.subtitle}</p>
          <p className="journey-lead">
            جوزف کمبل با خواندن قصه‌های فرهنگ‌های مختلف به الگویی تکرارشونده رسید: آدمی از
            جهان آشنا جدا می‌شود، در راه آزمون می‌دهد، و با چیزی گران‌بها برمی‌گردد. این
            هفده ایستگاه، نقشهٔ آن سفر است؛ نه دستور آن.
          </p>
          <dl className="hero-stats">
            <div>
              <dt>ایستگاه</dt>
              <dd>{faNumber(journey.stages.length)}</dd>
            </div>
            <div>
              <dt>پرده</dt>
              <dd>{faNumber(journey.acts.length)}</dd>
            </div>
            <div>
              <dt>برنامهٔ رادیو</dt>
              <dd>{faNumber(35)} دقیقه</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wrap section journey-section" aria-labelledby="map-title">
        <div className="section-head">
          <div>
            <h2 id="map-title">نقشهٔ راه</h2>
            <p>هر نقطه یک ایستگاه است؛ سه نقطهٔ درشت، آغاز سه پرده.</p>
          </div>
          <a className="text-link" href="/schedule?day=fri">
            در جدول پخش <span aria-hidden="true">↙</span>
          </a>
        </div>
        <div className="glass map-plate">
          <JourneyMap />
        </div>

        {journey.acts.map((act) => (
          <div className="act" key={act.id} id={act.id}>
            <div className="act-head">
              <span className="act-number">{act.number}</span>
              <div>
                <h2>
                  {act.title} <small lang="en" dir="ltr">{act.english}</small>
                </h2>
                <p>{act.summary}</p>
              </div>
              <span className="act-range">{act.range}</span>
            </div>

            <ol className="stage-grid">
              {stagesOf(act.id).map((stage) => (
                <li key={stage.id}>
                  <article className="stage glass">
                    <div className="stage-top">
                      <span className="stage-number">{faNumber(stage.number)}</span>
                      <span className="stage-english" lang="en" dir="ltr">
                        {stage.english}
                      </span>
                    </div>
                    <h3>{stage.title}</h3>
                    <p className="stage-lead">{stage.lead}</p>
                    <p className="stage-body">{stage.body}</p>
                    <p className="stage-question">
                      <span aria-hidden="true">؟</span> {stage.question}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        ))}

        <div className="journey-foot glass">
          <div>
            <h2>یک تذکر</h2>
            <p>{journey.caveat}</p>
          </div>
          <div>
            <h2>منبع</h2>
            <p>
              {journey.source.title}، {journey.source.publisher}. {journey.source.note}
            </p>
            <a className="text-link" href={journey.source.url} rel="noopener noreferrer nofollow" target="_blank">
              متن اصلی در یونگ‌نگار <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

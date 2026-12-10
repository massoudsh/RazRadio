import { faNumber } from "@/lib/format";
import { dayMinutes, schedule, type Day } from "@/content/schedule";

export function DayTabs({ active }: { active: Day }) {
  return (
    <div className="daybar glass" role="group" aria-label="انتخاب روز">
      {schedule.days.map((day) => (
        <a
          key={day.id}
          href={`/schedule?day=${day.id}#schedule`}
          aria-current={day.id === active.id ? "true" : undefined}
        >
          <span>{day.name}</span>
          <small>{faNumber(day.slots.length)} برنامه</small>
        </a>
      ))}
    </div>
  );
}

export function WeekRhythm({ active }: { active: Day }) {
  return (
    <div className="rhythm">
      {schedule.days.map((day) => {
        const minutes = dayMinutes(day);
        return (
          <a
            key={day.id}
            href={`/schedule?day=${day.id}#schedule`}
            className="rhythm-day"
            aria-current={day.id === active.id ? "true" : undefined}
            aria-label={`${day.name}، ${faNumber(day.slots.length)} برنامه`}
          >
            <span className="rhythm-name">{day.name.slice(0, 1)}</span>
            <span className="rhythm-bar" aria-hidden="true">
              <span style={{ height: `${Math.max(12, Math.min(100, (minutes / 90) * 100))}%` }} />
            </span>
            <span className="rhythm-count">{faNumber(day.slots.length)}</span>
          </a>
        );
      })}
    </div>
  );
}

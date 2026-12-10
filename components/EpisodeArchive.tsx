import type { Episode, EpisodeKind } from "@/content/episodes";
import { faNumber } from "@/lib/format";
import { EpisodeCover } from "./EpisodeCover";

export type Filter = EpisodeKind | "all";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "همه" },
  { value: "story", label: "روایت" },
  { value: "talk", label: "گفت‌وگو" },
];

function href(filter: Filter) {
  return filter === "all" ? "/#episodes" : `/?kind=${filter}#episodes`;
}

export function EpisodeArchive({
  episodes,
  active,
}: {
  episodes: Episode[];
  active: Filter;
}) {
  return (
    <section className="wrap episodes section" id="episodes" aria-labelledby="episodes-title">
      <p className="eyebrow">
        <span className="dot" /> فصل اول · در دست تولید
      </p>
      <div className="section-head">
        <div>
          <h2 id="episodes-title">قصه‌های پیشِ رو</h2>
          <p>روایت‌ها و گفت‌وگوهایی که مسیر فصل اول را شکل می‌دهند.</p>
        </div>
        <div className="filters" role="group" aria-label="فیلتر قسمت‌ها">
          {filters.map((filter) => (
            <a
              key={filter.value}
              href={href(filter.value)}
              aria-current={active === filter.value ? "true" : undefined}
            >
              {filter.label}
            </a>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {faNumber(episodes.length)} قسمت نمایش داده می‌شود.
      </p>
      <div className="episode-grid">
        {episodes.map((episode) => (
          <article className="card" key={episode.number}>
            <EpisodeCover episode={episode} />
            <div className="card-body">
              <p className="meta">
                قسمت {faNumber(episode.number)} · {episode.format}
              </p>
              <h3>{episode.title}</h3>
              {episode.book && <p className="book-line">کتاب: «{episode.book}»</p>}
              <details>
                <summary>دربارهٔ این قسمت</summary>
                <p>{episode.summary}</p>
              </details>
            </div>
          </article>
        ))}
      </div>
      {episodes.length === 0 && <p className="empty">قسمتی با این فیلتر پیدا نشد.</p>}
    </section>
  );
}

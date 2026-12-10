import type { ReactNode } from "react";
import type { Episode, EpisodeArt } from "@/content/episodes";
import { faPadded } from "@/lib/format";

const art: Record<EpisodeArt, ReactNode> = {
  arches: (
    <>
      <path
        d="M74 140V76a66 66 0 0 1 132 0v64M91 140V78a49 49 0 0 1 98 0v62M108 140V80a32 32 0 0 1 64 0v60M125 140V82a15 15 0 0 1 30 0v58"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="140" cy="105" r="5" fill="currentColor" />
    </>
  ),
  book: (
    <>
      <path
        d="M140 47c-26-19-47-21-76-15v75c29-6 50-4 76 15 26-19 47-21 76-15V32c-29-6-50-4-76 15v75M81 53c15-1 29 1 45 9m-45 8c15-1 29 1 45 9m73-26c-15-1-29 1-45 9m45 8c-15-1-29 1-45 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M140 10v17m-8-8h16" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  sun: (
    <>
      <circle cx="140" cy="76" r="56" stroke="currentColor" strokeWidth="2" />
      <circle cx="140" cy="76" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="2 5" />
      <path
        d="M140 36v80m-40-40h80m-68-28 56 56m0-56-56 56"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="140" cy="76" r="7" fill="currentColor" />
    </>
  ),
  lamp: (
    <>
      <path
        d="M91 136V70a49 49 0 0 1 98 0v66M108 136V71a32 32 0 0 1 64 0v65m-58 0h52"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="140" cy="74" r="14" stroke="currentColor" strokeWidth="2" />
      <circle cx="140" cy="74" r="4" fill="currentColor" />
    </>
  ),
};

export function EpisodeCover({ episode }: { episode: Episode }) {
  return (
    <div className={`cover ${episode.cover}`} aria-hidden="true">
      <span>{faPadded(episode.number)}</span>
      <svg viewBox="0 0 280 140" fill="none">
        {art[episode.art]}
      </svg>
    </div>
  );
}

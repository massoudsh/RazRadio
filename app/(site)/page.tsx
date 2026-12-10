import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ListenRoom } from "@/components/ListenRoom";
import { EpisodeArchive, type Filter } from "@/components/EpisodeArchive";
import { About } from "@/components/About";
import { Connect } from "@/components/Connect";
import { Future } from "@/components/Future";
import { episodes, type EpisodeKind } from "@/content/episodes";
import { site } from "@/content/site";

type SearchParams = Promise<{ kind?: string | string[] }>;

function parseFilter(kind: string | string[] | undefined): Filter {
  const value = Array.isArray(kind) ? kind[0] : kind;
  return value === "story" || value === "talk" ? (value as EpisodeKind) : "all";
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const active = parseFilter((await searchParams).kind);
  if (active === "story") return { title: { absolute: `قسمت‌های روایی | ${site.name}` } };
  if (active === "talk") return { title: { absolute: `قسمت‌های گفت‌وگو | ${site.name}` } };
  return {};
}

export default async function Home({ searchParams }: { searchParams: SearchParams }) {
  const active = parseFilter((await searchParams).kind);
  const visible = active === "all" ? episodes : episodes.filter((e) => e.kind === active);

  return (
    <>
      <Hero />
      <ListenRoom />
      <EpisodeArchive episodes={visible} active={active} />
      <About />
      <Connect />
      <Future />
    </>
  );
}

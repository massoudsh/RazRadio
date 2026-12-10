import { appendFile, mkdir, readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { dirname, join } from "node:path";

/**
 * Submissions are appended as JSON Lines to a directory outside the build.
 * Override with SUBMISSIONS_DIR; the default sits in the project's data folder,
 * which is git-ignored so messages never end up in the repository.
 */
const DATA_DIR = process.env.SUBMISSIONS_DIR ?? join(process.cwd(), "data");
const FILE = join(DATA_DIR, "submissions.jsonl");

export interface Submission {
  id: string;
  createdAt: string;
  channel: string;
  name: string;
  email: string;
  message: string;
  /** Optional context a form may send, e.g. the episode title. */
  topic?: string;
}

export async function saveSubmission(
  input: Omit<Submission, "id" | "createdAt">,
): Promise<Submission> {
  const record: Submission = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    ...input,
  };
  await mkdir(dirname(FILE), { recursive: true });
  await appendFile(FILE, `${JSON.stringify(record)}\n`, { encoding: "utf8", mode: 0o600 });
  return record;
}

/** Reads every stored submission. Used by the local inbox script. */
export async function listSubmissions(): Promise<Submission[]> {
  try {
    const raw = await readFile(FILE, "utf8");
    return raw
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as Submission);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

/**
 * A small in-memory limiter. Two counters per client:
 *  - attempts, so a script cannot hammer the endpoint
 *  - saved messages, so a person who mistypes an email a few times is not
 *    locked out just for making typos
 * It resets on restart and is not shared between instances, so a real
 * deployment should also put a shared limiter in front of it.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 20;
const MAX_SAVED = 5;
const hits = new Map<string, number[]>();

function recent(key: string, now: number): number[] {
  return (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
}

/** Counts an attempt; returns false when the client has tried too often. */
export function allowAttempt(key: string): boolean {
  const now = Date.now();
  const attemptKey = `attempt:${key}`;
  const list = recent(attemptKey, now);
  if (list.length >= MAX_ATTEMPTS) {
    hits.set(attemptKey, list);
    return false;
  }
  list.push(now);
  hits.set(attemptKey, list);
  if (hits.size > 5000) hits.clear();
  return true;
}

/** True when this client has not exceeded the saved-message limit yet. */
export function canSave(key: string): boolean {
  return recent(`saved:${key}`, Date.now()).length < MAX_SAVED;
}

/** Records a saved message, so the limit only counts what actually arrived. */
export function recordSaved(key: string): void {
  const savedKey = `saved:${key}`;
  const list = recent(savedKey, Date.now());
  list.push(Date.now());
  hits.set(savedKey, list);
}

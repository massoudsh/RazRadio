// Prints the contact submissions stored by POST /api/contact.
// Usage: npm run inbox            (newest first)
//        npm run inbox -- --json  (raw JSON lines)
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const FILE = join(process.env.SUBMISSIONS_DIR ?? join(process.cwd(), "data"), "submissions.jsonl");
const asJson = process.argv.includes("--json");

let raw = "";
try {
  raw = await readFile(FILE, "utf8");
} catch (error) {
  if (error.code === "ENOENT") {
    console.log(`No submissions yet (${FILE}).`);
    process.exit(0);
  }
  throw error;
}

const records = raw
  .split("\n")
  .filter(Boolean)
  .map((line) => JSON.parse(line))
  .reverse();

if (asJson) {
  console.log(JSON.stringify(records, null, 2));
  process.exit(0);
}

const fa = (value) => String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
console.log(`${fa(records.length)} پیام\n`);

for (const record of records) {
  const when = new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Tehran",
  }).format(new Date(record.createdAt));
  console.log(`── ${record.channel} · ${when}`);
  console.log(`   ${record.name} <${record.email}>`);
  console.log(`   ${record.message.replace(/\n/g, "\n   ")}`);
  console.log("");
}

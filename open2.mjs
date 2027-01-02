// Opens one pull request per list entry with the signed-in gh. Safe to run again: skips branches that already have one.
import { spawnSync } from "node:child_process"; import fs from "node:fs";
const R = "pingdotgg/t3code"; const gh = (...a) => spawnSync("gh", a, { encoding: "utf8" }); const out = [];
const only = process.argv[2] ? +process.argv[2] : Infinity; let n = 0;
for (const e of JSON.parse(fs.readFileSync(new URL("./list2.json", import.meta.url), "utf8"))) {
  if (n >= only) break;
  const had = JSON.parse(gh("api", `repos/${R}/pulls?state=all&head=tsukaska:${e.branch}`).stdout || "[]");
  if (had.length) { out.push({ branch: e.branch, url: had[0].html_url, state: "existing" }); continue; }
  const r = gh("pr", "create", "-R", R, "--base", "main", "--head", `tsukaska:${e.branch}`, "--title", e.title, "--body-file", new URL(e.body, import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
  const url = (r.stdout || "").trim(); n++;
  if (!url.startsWith("https://")) { out.push({ branch: e.branch, error: (r.stderr || "").slice(0, 300) }); console.log("FAILED", e.branch, (r.stderr || "").slice(0, 300)); if (/rate|abuse|secondary|blocked|suspend/i.test(r.stderr || "")) break; continue; }
  const as = gh("pr", "edit", url, "--add-assignee", "tsukaska").status; out.push({ branch: e.branch, url, state: "opened", assigned: as === 0 }); console.log(url, e.branch);
  await new Promise(r => setTimeout(r, 12000));
}
fs.writeFileSync(new URL("./result2.json", import.meta.url), JSON.stringify(out, null, 1)); console.log("done", out.length);

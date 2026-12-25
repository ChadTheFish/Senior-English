// Makes a computer-voice MP3 for every line in lessons.js that has no sound file yet.
// Run on Windows:  node tools/make-audio.js
// It NEVER overwrites a file that already exists, so your own recordings are safe.
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["lessons.js", "audio-name.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
}
const { LESSONS, audioPath } = ctx.window;

const jobs = new Map();
const problems = [];
const ids = new Set();
for (const lesson of LESSONS) {
  if (ids.has(lesson.id)) problems.push(`Two lessons share the id "${lesson.id}"`);
  ids.add(lesson.id);
  for (const item of [...(lesson.words || []), ...(lesson.sentences || []), ...(lesson.story || [])]) {
    if (!item.en) continue;
    if (!item.zh) problems.push(`${lesson.id}: "${item.en}" has no Chinese`);
    const file = audioPath(lesson.id, item);
    const say = item.say || item.en;
    if (jobs.has(file) && jobs.get(file) !== say) {
      problems.push(`${file} is needed for both "${jobs.get(file)}" and "${say}"`);
    }
    jobs.set(file, say);
  }
}
if (problems.length) {
  console.error("Please fix these in lessons.js:\n  " + problems.join("\n  "));
  process.exit(1);
}

const missing = [...jobs].filter(([file]) => !fs.existsSync(path.join(root, file)));
console.log(`${jobs.size} lines in total, ${missing.length} need a new sound file.`);
if (!missing.length) process.exit(0);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lesson-audio-"));
const list = path.join(tmp, "list.json");
fs.writeFileSync(
  list,
  "\ufeff" + JSON.stringify(missing.map(([file, say]) => ({ out: path.resolve(root, file), say })))
);
for (const [file] of missing) fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });

const run = spawnSync(
  "powershell.exe",
  ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", path.join(__dirname, "speak.ps1"), "-List", list, "-Temp", tmp],
  { stdio: "inherit" }
);
fs.rmSync(tmp, { recursive: true, force: true });

const stillMissing = missing.filter(([file]) => !fs.existsSync(path.join(root, file)));
if (run.status !== 0 || stillMissing.length) {
  console.error(`Something went wrong: ${stillMissing.length} files were not made.`);
  process.exit(1);
}
console.log("Done.");

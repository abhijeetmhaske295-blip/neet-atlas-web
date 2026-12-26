import fs from "node:fs";
import path from "node:path";

const contentRoot = path.join(process.cwd(), "content");
const subjectsFile = path.join(process.cwd(), "src", "lib", "subjects.ts");

if (!fs.existsSync(subjectsFile)) {
  console.error("Could not find src/lib/subjects.ts");
  process.exit(1);
}

const counts = new Map();
let totalQuestions = 0;

if (fs.existsSync(contentRoot)) {
  for (const subject of fs.readdirSync(contentRoot)) {
    const subjDir = path.join(contentRoot, subject);
    if (!fs.statSync(subjDir).isDirectory()) continue;
    for (const slug of fs.readdirSync(subjDir)) {
      const qFile = path.join(subjDir, slug, "questions.json");
      if (!fs.existsSync(qFile)) continue;
      const arr = JSON.parse(fs.readFileSync(qFile, "utf8"));
      if (Array.isArray(arr)) {
        counts.set(slug, arr.length);
        totalQuestions += arr.length;
      }
    }
  }
}

let src = fs.readFileSync(subjectsFile, "utf8");
let updated = 0;

for (const [slug, count] of counts.entries()) {
  const re = new RegExp(
    `(slug:\\s*["']${slug}["'][\\s\\S]{0,400}?questionCount:\\s*)\\d+`,
    "m"
  );
  if (re.test(src)) {
    src = src.replace(re, `$1${count}`);
    updated++;
    console.log(`  ${slug} -> ${count} MCQs`);
  }
}

fs.writeFileSync(subjectsFile, src, "utf8");
console.log(`Synced ${updated} chapter counts (${totalQuestions} total MCQs) in src/lib/subjects.ts`);
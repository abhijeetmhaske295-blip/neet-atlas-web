# NEET Atlas Content Schema (Quick Reference)

## chapter.json
- `subject`: `"physics" | "chemistry" | "biology"`
- `slug`: exact slug from `src/lib/subjects.ts`
- `title`: string, `classLevel`: `11 | 12`, `isHighYield`: boolean
- `shortNotes`: `{ heading: string, body: string, keyPoint?: string, diagram?: { src: string, alt: string, caption?: string } }[]`
- `cheatSheet.formulas`: `{ label: string, tex: string, note?: string }[]` (use **`tex`**, NOT `latex`)
- `cheatSheet.quickTable`: `{ headers: string[], rows: string[][] }`
- `ncertRef`: `{ bookTitle: string, chapterLabel: string, officialUrl: string, focusPoints: string[] }`

## questions.json (array)
- `id`: unique string (e.g. `phy-kin-001`)
- `subject`, `chapterSlug`: exact match
- `difficulty`: **`"Easy" | "Medium" | "Hard"`** (Title Case)
- `conceptTag`: short string
- `status`: `"draft" | "verified"`
- `stem`: string (KaTeX `$...$`), `options`: 4 strings, `correctIndex`: `0..3`
- `hint`: string, `solutionSteps`: **`string[]`**

## Adding any new chapter
Drop `chapter.json` + `questions.json` in `content/<subject>/<slug>/`, put images in `public/diagrams/<slug>/`, then run:
```powershell
node scripts/register-content.mjs
npm run build
```

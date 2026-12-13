# Fact-check protocol

Every content entry is written from references first and fact-checked afterwards in **slices** of about 25 entries
(`node tools/slices.js <site>`). Slices are file-aligned, so two checkers never edit the same data file.

## What "checked" means

An entry gets `checked: 'YYYY-MM'` **only** when both are true:

1. Its **main claims** — names, dates, places, amounts, laws, fees, distances, safety rules — were confirmed in
   **actual web-search results** (titles/snippets/pages returned by a search made during the check), not from memory.
2. **At least one** of its `sources` links was confirmed to exist (it, or the same page, appeared in search results).

## What happens to things that could not be confirmed

- An unconfirmed **specific** (an exact figure, a precise date, a fee amount, a quote) is **removed or softened**
  ("about", "in the early 1990s", "check the official site for current fees") and the entry gets `confidence: 'medium'`.
- A claim found to be **wrong** is corrected, and the correction is recorded in the slice log.
- A source link that could not be confirmed gets `unverified: true` (it stays visible with an "unverified link" badge).
  If a better source was found, it is added.
- If **no** source could be confirmed, the entry is `confidence: 'medium'` (never plain checked).
- `checked` is still set on medium entries, recording when the check happened.

## Priorities

1. People, dates, money amounts, laws and regulations, fees, permits and safety information.
2. Institutions, timelines, places, research topics.
3. Concepts, questions, checklists, roadmaps.
4. Learn-more link lists. Glossaries are not scored.

## Budget rules (learned the hard way)

- Web search has a shared budget of about **200 searches per turn across all agents**. A round runs at most
  **6 agents**, one slice each (≈ 30 searches per agent).
- If any agent hits a usage-limit or "budget used up" error it **stops immediately and edits nothing**. When a whole
  round produces nothing for that reason, rounds pause until the reported reset time.
- Batch work: one search can often confirm several entries (e.g. a timeline of SEBI milestones).

## Slice log format (`factcheck/<site>/<YYYY-MM>-r<round>-<slice>.md`)

```
# <site> slice <nn> — round <r> (<YYYY-MM-DD>)
Files: data/<site>/<file>.js, …
Searches used: <n>

| id | result | notes |
|---|---|---|
| harshad-mehta | ✓ checked | born 1954 confirmed (Wikipedia, Business Standard) |
| some-entry | ~ medium | exact amount not found; softened to "about ₹4,000 crore" |

## Corrections
- <id>: <what was wrong> → <what it says now> (source)

## Unverified links
- <id>: <url>
```

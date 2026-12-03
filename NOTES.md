# Final Boss v3 — notes

## Entry
**"Titanic Tailor"** — 2 words, 14 characters, 15 bytes with trailing newline.
Gate: 1–60 characters, 1–3 words. Pass.

## Why v3 exists
- v1 "The Pale Verdict": duplicate of another entrant's entry, never made the board.
- v2 "Sundered Apex": round 1 rank 924/1,138, win rate 38.7% — far outside the 7 paid places.
  Diagnosis: generic epic-fantasy phrasing ("Sundered" + "Apex") the judge had seen
  many times; criterion 5 of the judge brief explicitly rewards freshness over
  familiar fantasy/sci-fi name parts.

## Advisor rankings
- Groq (openai/gpt-oss-120b), 12 names: #1 Titanic Tailor, #2 Gilded Plaguewright,
  #3 Silversmith Colossus, #4 Mercury Arbiter, #5 Umbral Architect.
  Full list: Silversmith Colossus, Titanic Tailor, Cobalt Cartographer,
  Gilded Plaguewright, Iron Harbinger, Bronze Behemoth, Ashen Librarian,
  Mercury Arbiter, Umbral Architect, Verdant Cyclone, Spectral Forge, Ebonic Crucible.
- OpenRouter (recursive/flint-v1.1:free): burned all 8,000 tokens on reasoning and
  returned empty content (finish_reason "length"), but its reasoning trace converged
  on its own 12 names with top 5: #1 Sweeper Harbinger, #2 Taxidermist Sovereign,
  #3 Rigger Colossus, #4 Plumber Prophet, #5 Maggot Bishop.
  Full list: Maggot Bishop, Taxidermist Sovereign, Sewer Saint, Plumber Prophet,
  Janitor Oracle, Scullery Marshal, Sweeper Harbinger, Fence Auditor, Tanner Titan,
  Miner Custodian, Wainwright Overseer, Rigger Colossus.

## Decision
The two advisors' #1 picks differ (Titanic Tailor vs Sweeper Harbinger), so neither
is the too-obvious shared pick that killed v1 ("Obsidian Maw" was suggested by both
advisors independently). Picked Groq's #1, "Titanic Tailor": the strongest
memorability hook (a meek trade scaled to titanic size), zero familiar fantasy
words, and it hints at scale and menace without explaining itself. "Sweeper
Harbinger" was the runner-up — "Harbinger" is a common fantasy word, which
criterion 5 penalises.

## Validation
- `node main.ts` run 3x: byte-identical output each time; /output/entry.txt matches
  entry.txt exactly.
- Entry measured with node: 14 characters, 2 words.

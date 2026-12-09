# Living Library: thesis-depth entry template (Roger, 2026-11-30)

Roger's standard, his words: "The descriptions need to be much more thorough so someone
would be able to write a college thesis off the descriptions and then the poems are
actually to enforce the time. And the thinking of that time."

Every revised entry is an overlay in `library/data/revised-<vol>*.json`. The original
poem in `vol-N.yaml` is never edited or deleted. The reader shows, in order:

1. The thorough description (sections below), then
2. a clear gold break, then
3. the label POEM and a one-line announcement, then
4. the poem, word for word as published in the YAML (its SHA-256 must still match).

## Fields

| field | what it holds | target length |
|---|---|---|
| `event` | The moment: what happened, where, when, who was there, in plain words. | 60 to 110 words |
| `context` | The world around it: the era, the powers, trade, technology, daily life. | 60 to 110 words |
| `worldview` | How people of that time thought: gods, law, honour, nature, time, death. | 50 to 100 words |
| `figures` | Key people, peoples, sites, finds and sources a student should look up. Say plainly when no names survive. | 30 to 90 words |
| `significance` | Why it matters, what it led to, and where scholars still disagree. | 50 to 100 words |
| `study` | Short list of search terms, sites, texts, museums for further study. | 1 line |
| `announce` | One line that leads into the poem and names its title. | 1 sentence |
| `kind`, `title`, `piece`, `revised` | As in Volume 1. `piece` is the original poem, unchanged. | |

Total description: about 280 to 450 words.

## Rules

- Faithful to the poem and its era. Never change the poetry. If a poem does not fit its
  time, flag it in `library/review/vol-N.json` instead of rewriting it.
- Hedge anything debated ("scholars disagree", "about", "probably"). No invented names,
  quotes, numbers or finds. If unsure, leave it out and log it as UNKNOWN in the review.
- Plain spoken English that reads well aloud (Roger listens by voice). Spell numbers in
  a way a screen reader says cleanly. No emoji.
- Write Next-Xus with the hyphen in any new text.
- Disputed dates and timelines (Roger, 2026-11-30 12:49 PM CST): wherever historians
  disagree about a date or timeline, the description must say so plainly and give the main
  views, for example the traditional biblical dates against the archaeological dates, or a
  ruler's competing chronologies. Put it in `context` as a sentence starting "Dating:"
  ("Dating: historians disagree on ... The main views are ..."). When the date is firm,
  a short "Dating: ... is not disputed" is welcome but optional. Never present one side of
  a live dispute as settled, in the description or in the poem.
- Keep the whole entry consistent (pre-merge pass, 2026-11-30). When a poem fix corrects a
  claim, correct the YAML short description and title too if they repeat it (metadata pass,
  logged under `yaml_pass` or `yaml_pass_2`). When a date is corrected, rewrite any sentence
  that still describes the old date ("the date here, about ..."). End every poem without a
  closing stanza that only repeats its own earlier lines.

## Era-fit review (per entry, `library/review/vol-N.json`)

- `fit`: `fits`, `minor` (a detail is off but the poem serves its era), or `misfit`
  (the poem does not belong to its date, place or way of thinking).
- `notes`: what is off, plainly. These are for Roger and Pontus to decide; nothing is
  rewritten automatically.
- `check`: claims that still need a source check (UNKNOWN).

# Galactic Library (Living Library) thesis-depth pass: plan

Roger's rules for this work (2026-11-30, Central time):
- 9:03 AM: go through the entire library with a fine-tooth comb; descriptions deep enough to
  write a college thesis from; poems reinforce their time and the thinking of that time.
- 9:13 AM: "I want you to rewrite anything that could be improved upon. The original is
  irrelevant... if the poems can be improved do it." This library is what the whole system
  will use for research before it searches the web, so accuracy and depth come first.
  Pre-approved; Roger flags anything off base afterwards. Poems may be rewritten in every
  volume, including Volume 1. Each change is logged in `library/review/vol-N.json` with the
  original poem's SHA-256; originals stay in `vol-N.yaml` and in git history. Nothing is deleted.
- 9:14 AM: nothing merges to main or goes live until the whole job is complete and Roger
  approves publication himself. Then the system re-checks what is live for anything missed.
  All work stays on draft branches and is reviewed batch by batch as it is built.

## What exists (checked 2026-11-30)

- 4,300 poems, numbers 0044 to 4343, in six volumes (`library/data/vol-1.yaml` to `vol-6.yaml`).
  Vol 1: 550 (0044-0593). Vol 2: 800 (0594-1393). Vol 3: 650 (1394-2043).
  Vol 4: 700 (2044-2743). Vol 5: 850 (2744-3593). Vol 6: 750 (3594-4343).
- Volume 1 is fully revised (overlays `revised-1*.json`, Oct 2026): expanded description,
  gold break, announcement, poem. Average description about 156 words. Its poems were also
  rewritten (Pontus text, Catalyst checked); the originals stay in vol-1.yaml.
- Volumes 2 to 6: only 8 entries revised. 3,742 still show the short original description.
- Live at https://next-xus.org/library/ (GitHub Pages from this repo's main branch).

## The pipeline (repeatable, free)

1. `python3 library/pipeline/extract_batch.py <vol> <first> <last>` prints the originals.
2. Writer (Grok Bot or Pontus) fills `library/pipeline/batches/volN-AAAA-BBBB.json`
   following `QUALITY-TEMPLATE.md`: six description sections, announcement, era-fit verdict.
3. `python3 library/pipeline/build_batch.py <batch> data/revised-N<suffix>.json`
   checks every section length, copies the original poem word for word and checks its
   SHA-256, merges the overlay, and writes the era-fit review to `library/review/vol-N.json`.
3a. Dating rule (Roger, 2026-11-30 12:49 PM CST): every entry whose date or timeline is
   disputed says so plainly in `context` ("Dating: historians disagree ... the main views
   are ..."), e.g. traditional biblical dates against archaeological dates. Checked at
   review; see QUALITY-TEMPLATE.md. Volume 2 was given a pass for this on 2026-11-30 and
   logged in `library/review/vol-2.json` (`dating_pass`).
3b. Consistency check before a batch is pushed: the YAML short description and title must not
   repeat an error the poem fix corrected, and no sentence may describe a date that the YAML
   no longer holds. The pre-merge pass of 2026-11-30 swept Volumes 2 and 3 for both and logged
   each change (`yaml_pass_2`, `premerge_pass`); see `library/review/pre-merge-assessment-2026-11-30.md`.
4. Review each batch as built: build script checks, cross-check against QUALITY-TEMPLATE.md,
   local headless Chrome render. Push to the draft branch. Never merge; publication waits for
   Roger's approval of the finished work, then a live re-check.

Overlay file names per volume (the reader looks them up in this order; since 2026-11-30 it
skips one missing letter and stops after two missing in a row, so never leave a gap of two): `revised-N.json` (exists), then
`revised-Nb.json` to `revised-Nh.json`, then `revised-N-9.json` upward. Forty entries per file.

## Scale and honest timeline

- About 290 to 420 words per entry, so the full library is roughly 1.4 million words.
- First batch (this PR): Vol 2, 0594-0613, 20 entries, average 336 words, 9 minor era flags,
  no misfits.
- One writer working steadily: about 100 to 150 entries a day with source checks. That is
  about 4 to 6 weeks for the remaining 4,280 entries, faster if Pontus and Grok Bot split
  volumes in parallel (2 to 3 weeks).
- This week (for Roger's business): the reader change in this PR already makes every one
  of the 4,300 entries show description first, a clear break, then the poem. Proposed: a
  showcase set at full depth first (finish Vol 2's first 200), then continue in order.

## Order of work
Finish Vol 2 (first 200 by end of week as the showcase), then Vols 3 to 6, then redo Vol 1.
Update PROGRESS.md after every batch so the next run can continue.

## Open questions for Roger (non-blocking)

1. (Answered 9:13 AM: the original is irrelevant; Volume 1 gets redone to the new depth,
   improving its October poems where possible.)
2. (Answered 9:13 AM: improve poems freely.)
3. Which entries matter most for the business this week, if any, so they go first.

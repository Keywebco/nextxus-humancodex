# Living Library: pre-merge readiness assessment, 2026-11-30 (Central time)

Branch: `library-thesis-depth-vol2-2026-11-30`. Nothing merged, no PR opened, nothing deployed.
Requested by Roger at 11:42 AM CST: "make sure assessment and do the corrections and as soon as you feel it's ready we will merge and deploy."
Merging main publishes everything on the branch, Volume 3 included, so this pass asks one question: is the branch correct to publish as it stands?

## Verdict: READY

Volume 2 (800 of 800 entries) and the 120 revised Volume 3 entries (1394-1513) meet QUALITY-TEMPLATE.md and PLAN.md on every automated check. The 20-entry spot check found no remaining blockers after the fixes listed below. The reader and the search index work in a local headless browser. The rest of Volume 3 (1514-2043) and Volumes 4 to 6 are not changed by this branch; they keep the text that is already live. Volumes 1, 4, 5 and 6 are unchanged apart from the earlier base-file fixes.

Residual risks, none of them blocking:
1. The sweep for short descriptions that repeat corrected errors was done by text matching against each entry's notes and poem-change log, then read by hand (81 candidates, 71 fixed). An error that the notes describe in unusual words could still have been missed. The same applies to the scan for sentences that still describe an old date (20 found and fixed).
2. Volume 2's era names are date bands ("Iron Age (early)" for about 1199 to 851 BCE) used for every region. In Europe, China and Mesoamerica they do not match local archaeology. Entries 0758, 0785 and 0788 now say so in their text; changing the band names is a decision for Roger (see below).
3. The other run's batch (1394-1433) writes years as digits ("70 CE") while every other batch spells them out. That is a style difference, not an error, and it was left as is.

## What was checked

- Automated, all 920 thesis-depth entries (Vol 2 0594-1393, Vol 3 1394-1513): at least 280 words and every section minimum (event 50, context 50, worldview 40, figures 20, significance 40). No failures; Vol 3 batch minimums are 324, 285 and 289 words.
- No reader-visible text mentions "YAML"; Next-Xus is always hyphenated; overlay titles match the YAML titles; neither base file (`revised-2.json`, `revised-3.json`) hides a newer entry; no entry has two "Dating:" sentences.
- Every Vol 3 revised entry (1394-1513) has a "Dating:" sentence (three batch c entries, 1436, 1437 and 1440, had been missed and were fixed).
- All six YAML files load, every poem still matches its SHA-256, the manifest hashes match, and `list.json` has 4,300 entries.
- Reader: headless Chrome renders 0736, 0805, 0916, 1364, 1399, 1433, 1454 and 1480 with all sections and the poem.
- Search: index rebuilt (`search-1.json` to `search-6.json`, 4,300 entries, 1,476 from revised overlays); all six files load with no page errors. Test queries with new wording and their results: "Proto-Villanovan families" 0758; "Khirbet Qeiyafa" 7 entries (0805, 0811, 0812, 0817, 0824, 0825 and one more); "Esperandieu Agrippa" 1364; "Han Feizi south-pointer" 1389; "Kalkriese" 1372, 1398; "Daniel Schwartz Pilate" 1405; "Boy Who Wanted Martyrdom" 1480; "Antony Goes into the Desert" 1480, 1501; "hundred million sesterces debtors" 1407; "Eternal Treaty Puduhepa" 0736; "Foothold in the West" 0916; "Hammurabi few years of campaigns" 0637; "tens of thousands dead throne Lyon" 1478; "Pithekoussai" 7 entries. A removed closing line ("Masada surrender was never an option") now finds nothing, as it should.

## Spot check, 20 random entries (seed 20261130)

Vol 2: 0650, 0684, 0734, 0898, 0932, 0949, 1192, 1273, 1337, 1373. Vol 3: 1415, 1433, 1475, 1478, 1480, 1488, 1496, 1501, 1505, 1507.
All 20 pass the length and section rules, have accurate events, hedge disputed claims, and end their poems cleanly. Findings, all fixed:
- 0684, 1415, 1478 and 1488: the short description still repeated an error the poem had already corrected ("first autobiography in stone"; "surgery" in the Charaka Samhita; "the bloodiest civil battle, sixty thousand dead"; "a hundred years of war"). This led to the full sweep below.
- 1496: the Dating sentence dated the church's conversion to about 240, while the event section says about 232; now both say about 232.
- 1433 and most of 1394-1433 write years as digits; left as a style note.

## Corrections made in this pass (all logged per entry)

Volume 2 (logs in `review/vol-2.json`: `yaml_pass` or `yaml_pass_2` for metadata, `premerge_pass` for text):
- 1364 (c. 3 CE) and 1389 (c. 80 CE) are correct dates placed out of era, not errors. 1364: Amy and Gros (1979) date the dedication to Gaius and Lucius to about 2-5 CE; the entry's number among events of about 16 BCE reflects Espérandieu's discredited Agrippa inscription. 1389: c. 80 CE is the date of Wang Chong's Lunheng; the Han Feizi reading is earlier but disputed. Both dates kept; each now has a "Dating:" sentence saying so plainly. Numbers are permanent, so neither is renumbered.
- Out-of-order entries (more than 20 years outside both neighbours): 0601, 0618, 0619, 0621, 0623, 0625, 0636, 0645, 0649, 0653, 0664, 0672, 0700, 0731, 0769, 0783, 0795, 0805, 0811, 0817, 0825, 0925, 0953, 1003, 1181, 1348, 1389, plus 0622, 0624, 0626 and 0826, which show up only because a neighbour's date was corrected. All but 0624 were checked and are correct; most were deliberately re-dated in the earlier YAML pass. 0624 Yamhad: c. 1855 BCE changed to c. 1780 BCE (Yarim-Lim I's reign, Middle Chronology), which also restores its order. 1364 is 15 years out and listed above.
- Era labels 0758, 0785, 0788: the band label is kept (it is a volume-wide date band); 0758 and 0785 already explained that this is Final or Late Bronze Age in European terms, and 0788 now does too. 0758's short description "Villanovan" became "Proto-Villanovan".
- Biblical dates 0805, 0811, 0817, 0824, 0825, 0828: each now has a plain "Dating:" sentence giving the main views (traditional biblical chronology; the Low Chronology of Finkelstein and others; the modest tenth-century kingdom defended by Mazar and the Khirbet Qeiyafa excavators; the minimalist view). Their event sections also had sentences still describing the old dates; fixed.
- Stale date sentences: 20 sentences in 0700, 0731, 0744, 0769, 0783, 0795, 0805, 0811, 0817, 0824, 0825, 0827, 0828, 0925, 0953, 0960, 0990, 1003, 1033 still described the date from before the YAML pass and contradicted the corrected date; rewritten.
- "Dating:" sentences also added to 1348 Sulpicia.
- Short descriptions that repeated corrected errors: 63 entries rewritten (list in `review/vol-2.json`, `yaml_pass_2` or `yaml_pass`, reason beginning "The short description repeated a claim"). Two titles changed with them: 0736 "The First Peace Treaty" became "The Eternal Treaty" (older treaties exist), and 0916 "Cumae, First Foot West" became "Cumae, Foothold in the West" (Pithekoussai is earlier). Their announcement lines were updated to match.

Volume 3 (logs in `review/vol-3.json`):
- Metadata (`yaml_pass` or `yaml_pass_2`): 1414 date c. 49 CE; 1419 c. 68 CE; 1421 65 CE; 1438 99 CE, with a new description (Trajan entered Rome in 99, a year after his accession); 1447 c. 111 CE; 1448 113 CE; 1454 c. 131 CE (the temple's dedication; now slightly out of order); 1479 region Galilee; 1493 region Carthage; 1498 260 CE; 1480 title "The Boy Who Wanted Martyrdom" and 1501 "Antony Goes into the Desert", each with a matching description.
- Short descriptions that repeated old errors: 1399, 1401, 1407, 1412, 1417, 1427, 1431 (as requested), plus 1415, 1419, 1443, 1446, 1478, 1488, 1489 and 1494 found by the sweep.
- The other run's batch 1394-1433 (`premerge_pass`): a "Dating:" sentence added to all 40 entries, including the 15 that had none (1399, 1401-1405, 1409, 1412, 1417, 1419, 1420, 1423, 1424, 1427, 1431); repeated closing lines removed from 34 poems (every one except 1394, 1395, 1396, 1399, 1402 and 1407, which have none); the "YAML date" sentences in 1414 and 1421 rewritten for readers; announcement lines for 1409, 1416 and 1431 updated where they quoted removed lines. Now 324 to 418 words, average 363.
- 1436, 1437 and 1440: missing "Dating:" sentences added. 1496: dating sentence made consistent.

Rules added: QUALITY-TEMPLATE.md and PLAN.md (step 3b) now require the description, title and date sentences to stay consistent with a poem fix or date fix, and poems to end without a repeated closing stanza.

## For Roger to decide

1. Merge and deploy: the branch is READY in my assessment, but merging needs your explicit yes.
2. Era names: keep the date-band names (Bronze Age, Iron Age, Classical World) for every region, with notes where they don't match local archaeology, or switch to neutral date names in a later pass.
3. Title changes: 0736, 0916, 1480 and 1501 have new titles. Each is logged with its original, and you can reverse any of them.

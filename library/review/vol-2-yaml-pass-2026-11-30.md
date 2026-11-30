# Volume 2 YAML correction pass, 2026-11-30 (Central time)

Branch `library-thesis-depth-vol2-2026-11-30` only; nothing merged or published. Every change below is also recorded per entry in `review/vol-2.json` under `yaml_pass`, with the original value. The original YAML stays in git history. Poem text and SHA-256 values in the YAML are unchanged; only metadata fields (date, era code and label, title, region, short description) were corrected.

Era labels follow the existing date bands of Volume 2: Bronze Age (later) to c. 1200 BCE, Iron Age (early) c. 1199-851 BCE, Iron Age (later) c. 850-501 BCE, Classical World from c. 500 BCE. Numbers are permanent, so no entry was moved; a corrected date can therefore sit slightly out of order with its neighbours.

Kept in step with the YAML: `data/list.json` (title, date, region, era, summary), the matching prefix of each entry's `data/search.json` string, overlay titles and announcement lines in `data/revised-2*.json` and `pipeline/batches/`, and the `vol-2.yaml` bytes and SHA-256 in `data/manifest.json`.

62 entries corrected, 81 field changes.

| entry | field | original | corrected | reason |
|---|---|---|---|---|
| 0601 | date | c. 1970 BCE | c. 1930 BCE | Lipit-Ishtar reigned c. 1934-1924 BCE; YAML date was a few decades early. |
| 0618 | date | c. 1885 BCE | c. 1840 BCE | Amenemhat III reigned c. 1860-1815 BCE; YAML date was before his reign. |
| 0619 | date | c. 1875 BCE | c. 1940 BCE | Leubingen burial chamber tree-ring date c. 1940 BCE. |
| 0621 | date | c. 1870 BCE | c. 1780 BCE | The Mari palace archive described dates c. 1810-1761 BCE (Zimri-Lim's reign). |
| 0623 | date | c. 1860 BCE | c. 1808 BCE | Shamshi-Adad took Ashur c. 1808 BCE (middle chronology). |
| 0625 | date | c. 1850 BCE | c. 1700 BCE | Classic nuraghi are dated from c. 1700 BCE. |
| 0627 | date | c. 1840 BCE | c. 1822 BCE | Rim-Sin's reign began c. 1822 BCE. |
| 0633 | date | c. 1795 BCE | c. 1790 BCE | Hammurabi's reign began c. 1792 BCE. |
| 0636 | date | c. 1780 BCE | c. 1700 BCE | Knossos destruction and rebuilding usually placed c. 1700 BCE. |
| 0637 | date | c. 1775 BCE | c. 1763 BCE | Hammurabi's main conquests 1764-1761 BCE. |
| 0643 | date | c. 1745 BCE | c. 1761 BCE | Mari fell to Hammurabi c. 1761-1759 BCE. |
| 0645 | date | c. 1735 BCE | c. 1650 BCE | Hittite writing begins c. 1650 BCE under Hattusili I. |
| 0649 | date | c. 1715 BCE | c. 1600 BCE | Knossos snake goddess figurines date c. 1600 BCE. |
| 0652 | date | c. 1690 BCE | c. 1650 BCE | Hattusili I reigned around 1650 BCE. |
| 0653 | date | c. 1685 BCE | c. 1550 BCE | The Rhind papyrus copy dates c. 1550 BCE (original c. 1800 BCE). |
| 0654 | date | c. 1680 BCE | c. 1600 BCE | The first compilation of the Hittite Laws is Old Hittite, after c. 1650 BCE. |
| 0663 | date | c. 1630 BCE | c. 1595 BCE | Misfit: Aleppo fell to Mursili I c. 1595 BCE, not Hattusili I c. 1630; poem already rewritten to Mursili. |
| 0663 | description | (summary) I climbed Aleppo's citadel after Hattusili's sack — the storm-god's temple stripped, smoke over the lower town — and learned the gods protect the strong, and the strong had just changed. | (summary) I climbed Aleppo's citadel after Mursili's sack — the storm-god's temple stripped, smoke over the lower town — and learned the gods protect the strong, and the strong had just changed. | Misfit: Aleppo fell to Mursili I c. 1595 BCE, not Hattusili I c. 1630; poem already rewritten to Mursili. |
| 0664 | date | c. 1625 BCE | c. 1550 BCE | Shaft Grave V and the mask date c. 1550-1500 BCE. |
| 0671 | date | c. 1590 BCE | c. 1550 BCE | Mitanni emerges c. 1550-1500 BCE. |
| 0672 | date | c. 1585 BCE | c. 1520 BCE | Telipinu's edict c. 1525-1500 BCE. |
| 0688 | region | Syria | Mesopotamia | Nuzi is near Kirkuk in northern Iraq, not Syria. |
| 0700 | date | c. 1435 BCE | c. 1350 BCE | Misfit: the Alashiya letters are Amarna-age, c. 1360-1335 BCE, and the archive was at Amarna, not Thebes. |
| 0700 | description | (summary) I read the Cypriot king's letter in the Theban archive — "send silver, brother, and copper will follow" — kings haggling like merchants, diplomacy as trade with better stationery. | (summary) I read the Cypriot king's letter in the archive at Amarna — five hundred talents of copper, a plague to blame, silver requested — kings haggling like merchants, diplomacy as trade with better stationery. | Misfit: the Alashiya letters are Amarna-age, c. 1360-1335 BCE, and the archive was at Amarna, not Thebes. |
| 0731 | date | c. 1285 BCE | c. 1235 BCE | Yazilikaya's main reliefs date to Tudhaliya IV (c. 1237-1209 BCE). |
| 0744 | era_code | 04a | 03b | Merneptah's battle was c. 1208 BCE on land in the western delta; the date moves before 1200 BCE, so the era label becomes Bronze Age (later). |
| 0744 | era | Iron Age (early) | Bronze Age (later) | Merneptah's battle was c. 1208 BCE on land in the western delta; the date moves before 1200 BCE, so the era label becomes Bronze Age (later). |
| 0744 | date | c. 1199 BCE | c. 1207 BCE | Merneptah's battle was c. 1208 BCE on land in the western delta; the date moves before 1200 BCE, so the era label becomes Bronze Age (later). |
| 0744 | description | (summary) At the Nile's mouths, the morning after the Sea Peoples' defeat, fishermen quietly take back the water the war fleets had stolen. | (summary) In the western delta, after Merneptah's victory over the Libyans and their sea-borne allies, fishermen quietly take back the water the war had stolen. | Merneptah's battle was c. 1208 BCE on land in the western delta; the date moves before 1200 BCE, so the era label becomes Bronze Age (later). |
| 0745 | date | c. 1196 BCE | c. 1175 BCE | Philistine settlement usually dated about two decades later, c. 1175 BCE. |
| 0752 | title | The Mushki Come Down | Herders in Empty Hattusa | Misfit: the Mushki are first recorded c. 1115 BCE on the upper Tigris, not at Hattusa; poem already rewritten, so the title and summary now match it. Date kept (Hattusa abandoned c. 1185 BCE). |
| 0752 | description | (summary) Mountain tribes drive their herds into the valleys of ruined Hattusa — the Hittite capital inherited by shepherds and goats. | (summary) Herders drive their flocks through the broken gates of abandoned Hattusa, while far to the east Assyrian scribes first record the Mushki. | Misfit: the Mushki are first recorded c. 1115 BCE on the upper Tigris, not at Hattusa; poem already rewritten, so the title and summary now match it. Date kept (Hattusa abandoned c. 1185 BCE). |
| 0760 | title | Silver from Tartessos | Silver Before Tartessos | Misfit: eastern trade in Tartessian silver is 9th century BCE or later; poem already rewritten to Late Bronze Age local miners, so the date is kept and the title and summary now match. |
| 0760 | description | (summary) Traders sail beyond the Pillars of Heracles to load Tartessian silver — the far west's mines feeding the east's hunger for metal. | (summary) Before any eastern ship dared the strait, miners on the red river of southwest Iberia roast copper ore and win a little silver for their chiefs. | Misfit: eastern trade in Tartessian silver is 9th century BCE or later; poem already rewritten to Late Bronze Age local miners, so the date is kept and the title and summary now match. |
| 0769 | title | Pit Houses at Nichoria | Houses at Nichoria | Nichoria's Dark Age houses were apsidal and oval, not pit houses; resettlement c. 1075 BCE. |
| 0769 | date | c. 1138 BCE | c. 1075 BCE | Nichoria's Dark Age houses were apsidal and oval, not pit houses; resettlement c. 1075 BCE. |
| 0769 | description | (summary) Greek villagers at Nichoria dig round pit houses into the earth and store grain in great jars — humble, warm, and rich in the only way that counts. | (summary) Greek villagers at Nichoria build rounded houses of mud brick and thatch and store grain in great jars — humble, warm, and rich in the only way that counts. | Nichoria's Dark Age houses were apsidal and oval, not pit houses; resettlement c. 1075 BCE. |
| 0779 | title | Glass from Sidon | The Lost Glass of Sidon | Misfit: glassblowing is about a thousand years later; poem already rewritten around the lost art, so the date is kept and the title and summary now match. |
| 0779 | description | (summary) Sidonian glassblowers coax molten glass into small scent bottles that catch the light like seawater — craft as pure delight. | (summary) In Sidon an old craftsman shows a core-formed bottle from the palace age — an art his city has lost, and will one day surpass. | Misfit: glassblowing is about a thousand years later; poem already rewritten around the lost art, so the date is kept and the title and summary now match. |
| 0783 | date | c. 1103 BCE | c. 1000 BCE | Misfit: the Tanis silver coffins date c. 1040-990 BCE (Psusennes I died c. 1001 BCE); silver was rarer than gold, not a substitute. |
| 0783 | description | (summary) Northern Egyptian kings are buried in silver coffins at Tanis — beautiful work, but the metal itself confesses that Thebes is lost to them. | (summary) Northern kings are laid in coffins of silver at Tanis — the rarer metal, more precious than the gold of Egypt's own hills. | Misfit: the Tanis silver coffins date c. 1040-990 BCE (Psusennes I died c. 1001 BCE); silver was rarer than gold, not a substitute. |
| 0788 | title | Bronze Helmets of Villanova | The Chief's Bronze | Misfit: Villanovan crested helmets date c. 900-700 BCE; poem already rewritten to a Final Bronze Age chief, so the date is kept and the title and summary now match. |
| 0788 | description | (summary) Italian chiefs don crested bronze helmets hammered thin as eggshell — a season's smithing to make one man look like a god for a day. | (summary) An Italian chief of the Final Bronze Age lifts a leaf-shaped sword and a bowl beaten thin as eggshell — a season's smithing to make one man look like a god for a day. | Misfit: Villanovan crested helmets date c. 900-700 BCE; poem already rewritten to a Final Bronze Age chief, so the date is kept and the title and summary now match. |
| 0795 | date | c. 1073 BCE | c. 950 BCE | Misfit: the Lefkandi Toumba hero burial dates c. 950 BCE. |
| 0805 | date | c. 1048 BCE | c. 1015 BCE | Traditional chronology puts David's outlaw years c. 1020-1010 BCE (historicity debated). |
| 0811 | date | c. 1036 BCE | c. 975 BCE | Misfit: Hiram I reigned c. 980-947 BCE; the biblical gift to David is chronologically difficult, so the date is set early in Hiram's reign. |
| 0817 | date | c. 1024 BCE | c. 950 BCE | Misfit: Rezon took Damascus in Solomon's reign, mid-10th century BCE. |
| 0824 | date | c. 1010 BCE | c. 970 BCE | Misfit: Solomon's accession c. 970 BCE by traditional chronology. |
| 0825 | date | c. 1008 BCE | c. 950 BCE | Misfit: Solomon's joint Red Sea fleet with Tyre is set mid-10th century BCE. |
| 0827 | date | c. 1004 BCE | c. 943 BCE | Misfit: Shoshenq I took the throne c. 943 BCE. |
| 0828 | date | c. 1002 BCE | c. 960 BCE | Misfit: the Hiram-Solomon treaty is set c. 960 BCE. |
| 0865 | title | Nok Smelts Iron | Before Nok Iron | Misfit: Nok iron smelting dates to the 6th-4th century BCE; poem already rewritten to the pre-iron kilns, so the date is kept and the title and summary now match. |
| 0865 | description | (summary) Nok smiths coax the first iron bloom from clay furnaces in sub-Saharan Africa — no one taught them; they figured the fire out by burning things until something better came out. | (summary) Nok potters fire clay kilns hot enough for terracotta faces but not yet for iron — the smiths' discovery still centuries away, and theirs alone to make. | Misfit: Nok iron smelting dates to the 6th-4th century BCE; poem already rewritten to the pre-iron kilns, so the date is kept and the title and summary now match. |
| 0904 | title | The First Ballgame | The Old Ballgame | Misfit: the ballgame is centuries older; poem already rewritten around an old game, so the title and summary now match. |
| 0904 | description | (summary) I stood at the edge of a sunken stone court and watched the oldest team sport on earth — two teams, one rubber ball, no hands allowed, and the gods keeping score. | (summary) I stood at the edge of an earthen court between two clay mounds and watched a game older than anyone's memory — one rubber ball, no hands allowed, and the gods keeping score. | Misfit: the ballgame is centuries older; poem already rewritten around an old game, so the title and summary now match. |
| 0920 | title | Piye Crowned in Memphis | Piye Takes Memphis | Piye stormed Memphis and made offerings there but was not crowned there. |
| 0920 | description | (summary) I stood in Memphis while the Kushite king Piye was crowned pharaoh of Egypt, the old priests bowing. Back in Nubia his own pyramids were rising — two kingdoms, one king. | (summary) I stood in Memphis as the Kushite king Piye stormed the city and made offerings to Ptah, the old priests bowing. Then he sailed home to Nubia — two kingdoms, one king. | Piye stormed Memphis and made offerings there but was not crowned there. |
| 0925 | date | c. 720 BCE | c. 740 BCE | Isaiah's call vision is dated to the year Uzziah died, c. 740-735 BCE. |
| 0953 | date | c. 660 BCE | c. 700 BCE | The bireme appears by c. 760-700 BCE; the poem describes it as new. |
| 0960 | date | c. 645 BCE | c. 627 BCE | Jeremiah's call is dated c. 627-626 BCE. |
| 0990 | date | c. 598 BCE | c. 593 BCE | Ezekiel's vision by the Chebar is dated c. 593 BCE. |
| 1003 | date | c. 568 BCE | 591 BCE | The Abu Simbel graffiti date to Psamtik II's campaign of 591 BCE. |
| 1033 | date | c. 517 BCE | c. 500 BCE | Persepolis was begun c. 518-515 BCE and the Apadana tribute reliefs carved later. |
| 1071 | date | 464 BCE | 460 BCE | Inaros's revolt is usually dated c. 460-459 BCE. |
| 1135 | date | 356 BCE | 353 BCE | The Mausoleum was built mainly after Mausolus's death in 353 BCE. |
| 1164 | title | The Peacock Throne | Chandragupta Takes the Throne | The Peacock Throne is a much later Mughal name; poem already fixed, so the title and summary now match. |
| 1164 | description | (summary) I was in Pataliputra when Chandragupta seized the throne and founded the Mauryan Empire — the peacock throne rising in the east while Alexander's generals divided the west. | (summary) I was in Pataliputra when Chandragupta seized the throne and founded the Mauryan Empire — a new dynasty rising in the east while Alexander's generals divided the west. | The Peacock Throne is a much later Mughal name; poem already fixed, so the title and summary now match. |
| 1181 | era_code | 05 | 04b | Radiocarbon dating puts paddy rice in northern Kyushu c. 10th-8th century BCE; the date moves into the Iron Age (later) band. |
| 1181 | era | Classical World | Iron Age (later) | Radiocarbon dating puts paddy rice in northern Kyushu c. 10th-8th century BCE; the date moves into the Iron Age (later) band. |
| 1181 | date | 300 BCE | c. 800 BCE | Radiocarbon dating puts paddy rice in northern Kyushu c. 10th-8th century BCE; the date moves into the Iron Age (later) band. |
| 1239 | date | 206 BCE | 209 BCE | New Carthage fell in 209 BCE (210 in Livy); 206 is the year of Ilipa. |
| 1278 | date | 128 BCE | c. 130 BCE | The Yuezhi migration ran c. 162-130 BCE and reached Bactria c. 130. |
| 1287 | date | 111 BCE | 107 BCE | Marius was consul in 107 BCE (elected 108). |
| 1307 | date | 88 BCE | 86 BCE | Athens fell to Sulla on 1 March 86 BCE. |
| 1309 | date | 86 BCE | 87 BCE | Emperor Wu died in 87 BCE. |
| 1319 | date | 66 BCE | 63 BCE | Mithridates died in 63 BCE, the year the poem describes. |
| 1347 | region | Egypt | Anatolia | Tarsus is in Cilicia, Anatolia, not Egypt. |
| 1348 | date | 40 BCE | c. 20 BCE | Sulpicia was probably active c. 20 BCE. |
| 1364 | date | 16 BCE | c. 3 CE | The dedication to Gaius and Lucius Caesar dates c. 2-5 CE (Amy and Gros; UNESCO). |
| 1389 | date | 1 BCE | c. 80 CE | The earliest clear text on the south-pointing spoon is Wang Chong's Lunheng, c. 80 CE; the lodestone spoon is a modern reconstruction. |
| 1389 | description | (summary) I watched a Han diviner's lodestone spoon tremble south on its bronze plate — the first compass, pointing for ghosts a thousand years before it pointed for sailors. | (summary) I watched a Han diviner's lodestone spoon tremble south on its bronze plate — perhaps the first compass, pointing for ghosts a thousand years before it pointed for sailors. | The earliest clear text on the south-pointing spoon is Wang Chong's Lunheng, c. 80 CE; the lodestone spoon is a modern reconstruction. |

## Other fixes in the same commit set

- 0958 and 1092: `data/revised-2.json` still held the October short versions, which the reader loads before the lettered overlays, so they hid the thesis-depth versions in `revised-2k.json` and `revised-2n.json`. `revised-2.json` now carries the same text as those files; the old short versions stay in git history (commit 8cf0cab). Render now shows all sections.
- 1364: description corrected to the Amy and Gros dating (dedication c. 2-5 CE, design possibly mid-Augustan); an unsupported claim of a start under Agrippa around 16 BCE was removed. Batch u rebuilt.
- 26 entries from the first batches (0623-0671), built before the 280-word standard, were 252-279 words; each got one accurate sentence in its significance section, so all 800 Volume 2 entries are now 280 words or more (avg 294).

## Left open for Roger

- 0758, 0785, 0788: the global era label Iron Age (early) is early for Final Bronze Age Italy and central Europe. Kept, since the era labels are world-wide date bands; a regional note is in each description.
- 1364 (c. 3 CE) and 1389 (c. 80 CE) now carry CE dates inside Volume 2, whose numbering otherwise ends at 1 CE. Kept for accuracy; the era label stays Classical World.
- `data/search.json` indexes the original YAML poem text, so the 371 rewritten Volume 2 poems are not yet searchable by their new wording. This predates this pass; regenerating search.json from the overlays is recommended before publication.
- Corrected dates for entries whose poems follow traditional biblical chronology (0805, 0811, 0817, 0824, 0825, 0828) use that chronology, and the descriptions note that historicity is debated.

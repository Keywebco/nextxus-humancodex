"""Rebuild the in-browser full-text index, data/search-1.json .. search-6.json (one string per entry, in list.json order;
it replaced the single data/search.json on 2026-11-30, which stays in git history).

Each string holds, folded the same way as library.js fold() (accents removed, lower case):
title, era, date, region and short summary (as before), then the poem as the reader shows it
(the revised overlay's poem when one exists, otherwise the YAML poem), then the revised
description sections and announcement, so new wording is searchable.
Overlays are resolved in the reader's own order: revised-V.json, then revised-Vb..z.json
(skipping one missing letter, stopping after two in a row), then revised-V-9.json upward (stopping at the first gap).
Usage: python3 pipeline/build_search.py   (run inside library/)
"""
import json, os, unicodedata, yaml
ERA = {"01a":"Deep Time (early)","01b":"Deep Time (later)","02":"First Villages","03a":"Bronze Age (early)","03b":"Bronze Age (later)","04a":"Iron Age (early)","04b":"Iron Age (later)","05":"Classical World","06":"Empires of Faith","07a":"Medieval World (early)","07b":"Medieval World (later)","08a":"Plague and Rebirth (early)","08b":"Plague and Rebirth (later)","09a":"Sail and Gunpowder (early)","09b":"Sail and Gunpowder (later)","10a":"Reason and Revolution (early)","10b":"Reason and Revolution (later)","11a":"Steam and Steel (early)","11b":"Steam and Steel (later)","12":"The Wars","13":"The Cold Peace","14":"The Digital Beyond"}
SECT = ["event","context","worldview","figures","significance","study","announce"]
def fold(s): return "".join(c for c in unicodedata.normalize("NFD", str(s or "")) if not ("\u0300" <= c <= "\u036f")).lower()
def overlays(v):
    names = [f"revised-{v}.json"]
    miss = 0  # like the reader: skip one missing letter, stop after two in a row
    for c in "bcdefghijklmnopqrstuvwxyz":
        if not os.path.exists(f"data/revised-{v}{c}.json"):
            miss += 1
            if miss >= 2: break
            continue
        miss = 0
        names.append(f"revised-{v}{c}.json")
    j = 9
    while os.path.exists(f"data/revised-{v}-{j}.json") and j <= 80:
        names.append(f"revised-{v}-{j}.json"); j += 1
    rev = {}
    for nm in names:
        if os.path.exists("data/" + nm):
            for n, e in json.load(open("data/" + nm, encoding="utf-8")).items(): rev.setdefault(n, e)
    return rev
L = json.load(open("data/list.json", encoding="utf-8"))
poems, revs = {}, {}
for v in sorted({x["v"] for x in L}):
    for e in yaml.safe_load(open(f"data/vol-{v}.yaml", encoding="utf-8"))["entries"]: poems[e["number"]] = e["poem"]
    revs.update(overlays(v))
out, nrev = [], 0
for it in L:
    n = it["n"]; r = revs.get(n)
    head = f"{it['t']} {ERA.get(it['e'],'')} {it['d']} {it['r']} {it['x']}"
    if r and r.get("piece"):
        nrev += 1
        body = r["piece"].strip() + "\n" + "\n".join(str(r[k]).strip() for k in SECT if r.get(k))
    else:
        body = poems[n].strip()
    out.append(fold(head + " " + body))
# One file per volume (data/search-1.json .. search-6.json) so each stays small enough to publish and load;
# library.js and astris.js join them in volume order, which matches list.json order.
assert [x["v"] for x in L] == sorted(x["v"] for x in L), "list.json must be grouped by volume"
for v in sorted({x["v"] for x in L}):
    part = [s for s, x in zip(out, L) if x["v"] == v]
    fn = f"data/search-{v}.json"
    open(fn, "w", encoding="utf-8").write(json.dumps(part, ensure_ascii=False, separators=(",", ":")))
    print(f"{fn}: {len(part)} entries, {os.path.getsize(fn)} bytes")
print(f"{len(out)} entries indexed, {nrev} from revised overlays")

#!/usr/bin/env python3
"""Turn an authoring batch into a reader overlay plus an era-fit review, with checks.
Usage: python3 build_batch.py batches/vol2-0594-0633.json data/revised-2b.json
- Copies each original poem word for word from vol-N.yaml into `piece` and checks its SHA-256.
- Merges into the overlay file (other entries in it are kept).
- Writes era-fit notes into library/review/vol-N.json.
Fails loudly on a missing field, a short section, or a changed poem."""
import sys, json, yaml, hashlib, pathlib, re
LIB = pathlib.Path(__file__).resolve().parent.parent
src, out = pathlib.Path(sys.argv[1]), LIB / sys.argv[2]
batch = json.loads(src.read_text())
vol = str(batch["volume"])
orig = {e["number"]: e for e in yaml.safe_load((LIB / "data" / f"vol-{vol}.yaml").read_text())["entries"]}
MIN = {"event": 50, "context": 50, "worldview": 40, "figures": 20, "significance": 40}
overlay = json.loads(out.read_text()) if out.exists() else {}
revpath = LIB / "review" / f"vol-{vol}.json"
review = json.loads(revpath.read_text()) if revpath.exists() else {}
errs, total = [], []
for n, w in batch["entries"].items():
    o = orig.get(n)
    if not o: errs.append(f"{n}: not in vol-{vol}.yaml"); continue
    poem = o["poem"]
    if hashlib.sha256(poem.encode()).hexdigest() != o["sha256"]:
        # the YAML stores the hash of the stripped text in some volumes; accept either
        if hashlib.sha256(poem.strip().encode()).hexdigest() != o["sha256"]:
            errs.append(f"{n}: original poem hash does not match its sha256 field")
    for k, m in MIN.items():
        c = len(str(w.get(k, "")).split())
        if c < m: errs.append(f"{n}: {k} has {c} words, needs {m}+")
    for k in ("announce", "study", "fit"):
        if not w.get(k): errs.append(f"{n}: missing {k}")
    if w.get("fit") not in ("fits", "minor", "misfit"): errs.append(f"{n}: fit must be fits/minor/misfit")
    txt = " ".join(str(w.get(k, "")) for k in ("event", "context", "worldview", "figures", "significance", "announce"))
    if re.search(r"\bNextXus\b|\bNext Xus\b", txt): errs.append(f"{n}: write Next-Xus with the hyphen")
    total.append(sum(len(str(w.get(k, "")).split()) for k in MIN))
    overlay[n] = {
        "event": w["event"].strip(), "context": w["context"].strip(), "worldview": w["worldview"].strip(),
        "figures": w["figures"].strip(), "significance": w["significance"].strip(), "study": w["study"].strip(),
        "announce": w["announce"].strip(), "kind": "poem", "title": o["title"],
        "piece": poem.strip(), "revised": batch["revised"], "depth": "thesis-v1",
    }
    review[n] = {"title": o["title"], "fit": w["fit"], "notes": w.get("notes", ""), "check": w.get("check", []), "reviewed": batch["revised"]}
if errs:
    print("NOT BUILT:\n" + "\n".join(errs)); sys.exit(1)
out.write_text(json.dumps(dict(sorted(overlay.items())), ensure_ascii=False, indent=1) + "\n")
revpath.write_text(json.dumps(dict(sorted(review.items())), ensure_ascii=False, indent=1) + "\n")
print(f"built {len(batch['entries'])} entries into {out.name}; description words min {min(total)}, avg {sum(total)//len(total)}, max {max(total)}")
print("era fit:", {f: sum(1 for n in batch['entries'] if batch['entries'][n]['fit'] == f) for f in ('fits', 'minor', 'misfit')})

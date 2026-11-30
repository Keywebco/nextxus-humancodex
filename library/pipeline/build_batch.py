#!/usr/bin/env python3
"""Turn an authoring batch into a reader overlay plus an era-fit review, with checks.
Usage: python3 build_batch.py batches/vol2-0594-0633.json data/revised-2b.json
- Uses the improved poem from the batch (`piece`) when given (Roger, 2026-11-30 9:13 AM: poems may be
  rewritten and improved); otherwise copies the original YAML poem. Every change is logged in the review
  with the SHA-256 of the original, so the original stays traceable (and stays in vol-N.yaml and git).
- Merges into the overlay file (other entries in it are kept).
- Writes era-fit notes into library/review/vol-N.json (keeping earlier yaml_pass/overlay_fix logs).
- Keeps revised-N.json in step if it holds an older version of a batch entry (it is loaded first).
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
    txt = " ".join(str(w.get(k, "")) for k in ("event", "context", "worldview", "figures", "significance", "announce", "piece"))
    if re.search(r"\bNextXus\b|\bNext Xus\b", txt): errs.append(f"{n}: write Next-Xus with the hyphen")
    total.append(sum(len(str(w.get(k, "")).split()) for k in MIN))
    overlay[n] = {
        "event": w["event"].strip(), "context": w["context"].strip(), "worldview": w["worldview"].strip(),
        "figures": w["figures"].strip(), "significance": w["significance"].strip(), "study": w["study"].strip(),
        "announce": w["announce"].strip(), "kind": "poem", "title": o["title"],
        "piece": (w.get("piece") or poem).strip(), "revised": batch["revised"], "depth": "thesis-v1",
    }
    changed = bool(w.get("piece")) and w["piece"].strip() != poem.strip()
    if changed and not w.get("poem_change"): errs.append(f"{n}: poem rewritten but poem_change note missing")
    if w.get("piece") and len(w["piece"].split()) < 40: errs.append(f"{n}: rewritten poem looks too short")
    keep = {k: v for k, v in review.get(n, {}).items() if k in ("yaml_pass", "yaml_pass_2", "overlay_fix", "dating_pass", "premerge_pass")}  # earlier correction logs survive a rebuild
    review[n] = {**keep, "title": o["title"], "fit": w["fit"], "notes": w.get("notes", ""), "check": w.get("check", []),
                 "poem_rewritten": changed, "poem_change": w.get("poem_change", ""), "original_sha256": o["sha256"],
                 "reviewed": batch["revised"]}
if errs:
    print("NOT BUILT:\n" + "\n".join(errs)); sys.exit(1)
out.write_text(json.dumps(dict(sorted(overlay.items())), ensure_ascii=False, indent=1) + "\n")
# The reader loads revised-N.json before the lettered overlays, so an old entry there would hide the new one
# (found 2026-11-30 for 0958 and 1092). Keep that base file in step: replace any entry of this batch it holds;
# the old text stays in git history.
base = LIB / "data" / f"revised-{vol}.json"
if base.exists() and base.resolve() != out.resolve():
    bd = json.loads(base.read_text()); hit = [n for n in batch["entries"] if n in bd]
    if hit:
        for n in hit: bd[n] = overlay[n]
        base.write_text(json.dumps(bd, ensure_ascii=False, indent=1) + "\n")
        print(f"{base.name}: replaced older version of {', '.join(hit)} so it cannot hide the new entry")
revpath.write_text(json.dumps(dict(sorted(review.items())), ensure_ascii=False, indent=1) + "\n")
print(f"built {len(batch['entries'])} entries into {out.name}; description words min {min(total)}, avg {sum(total)//len(total)}, max {max(total)}")
print("era fit:", {f: sum(1 for n in batch['entries'] if batch['entries'][n]['fit'] == f) for f in ('fits', 'minor', 'misfit')})

#!/usr/bin/env python3
"""Print a batch of original entries for the writer.
Usage: python3 extract_batch.py <vol> <first> <last>   e.g. 2 0594 0633"""
import sys, yaml, pathlib
vol, a, b = sys.argv[1], sys.argv[2], sys.argv[3]
data = pathlib.Path(__file__).resolve().parent.parent / "data" / f"vol-{vol}.yaml"
for e in yaml.safe_load(data.read_text())["entries"]:
    if a <= e["number"] <= b:
        print(f"## {e['number']} | {e['title']} | {e['date']} | {e['region']} | {e['era']}")
        print("Short description:", e["description"])
        print(e["poem"].rstrip(), "\n")

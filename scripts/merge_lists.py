# Tags words with the NGSL-family lists they belong to and adds list words missing from Lexi
# (Vietnamese meanings in data-src/lists/new_vi_*.txt, written by hand). Safe to re-run.
import json, glob, csv
LISTS = {"ngsl": "NGSL_12_stats.csv", "nawl": "NAWL_12_stats.csv", "tsl": "TSL_12_stats.csv", "bsl": "BSL_120_stats.csv"}
d = json.load(open("src/data/vocab/words.json", encoding="utf-8"))
members = {}
for key, f in LISTS.items():
    rows = list(csv.reader(open(f"data-src/lists/{f}", encoding="latin-1")))[1:]
    for r in rows:
        if r and r[0].strip():
            members.setdefault(r[0].strip().lower(), set()).add(key)
new = {}
for f in sorted(glob.glob("data-src/lists/new_vi_*.txt")):
    for l in open(f, encoding="utf-8"):
        l = l.rstrip("\n")
        if "=" not in l: continue
        w, rest = l.split("=", 1)
        pos, vi = rest.split("|", 1)
        if pos == "prefix": continue
        new[w] = (pos, vi)
have = {e["w"].lower() for e in d}
nid = max(e["id"] for e in d) + 1
added = 0
for w, (pos, vi) in new.items():
    if w.lower() in have: continue
    ls = members.get(w.lower(), set())
    level = "B2" if ls & {"ngsl", "tsl"} else "C1"
    d.append({"w": w, "alt": [], "pos": [pos], "level": level, "topics": [], "id": nid, "vi": vi}); nid += 1; added += 1
for e in d:
    ls = set(members.get(e["w"].lower(), set()))
    for a in e["alt"]: ls |= members.get(a.lower(), set())
    if ls: e["lists"] = sorted(ls)
    elif "lists" in e: del e["lists"]
json.dump(d, open("src/data/vocab/words.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
from collections import Counter
print("added", added, "total", len(d), Counter(l for e in d for l in e.get("lists", [])))

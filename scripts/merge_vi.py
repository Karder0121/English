# Merge Vietnamese meanings (data-src/vi*.txt, "word=meaning" per line) into src/data/vocab/words.json
import json, glob
d = json.load(open("src/data/vocab/words.json", encoding="utf-8"))
vi = {}
for f in sorted(glob.glob("data-src/vi*.txt")):
    for l in open(f, encoding="utf-8"):
        l = l.rstrip("\n")
        if "=" in l:
            k, v = l.split("=", 1)
            vi[k] = v
n = 0
for e in d:
    if e["w"] in vi:
        e["vi"] = vi[e["w"]]; n += 1
json.dump(d, open("src/data/vocab/words.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("merged", n)

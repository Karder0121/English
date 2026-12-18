# Builds src/data/vocab/examples.json: up to 3 short human-translated English–Vietnamese example
# sentences per word from Tatoeba (CC BY 2.0 FR).
import json, re
BAD = re.compile(r"\b(sex|sexual|semen|naked|nude|suicide|rape|bitch|fuck|shit|porn|prostitute|underwear)\b", re.I)
words = json.load(open("src/data/vocab/words.json", encoding="utf-8"))
pairs = []
for line in open("data-src/tatoeba_en_vi.tsv", encoding="utf-8"):
    if line.startswith("#"): continue
    eid, vid, en, vi = line.rstrip("\n").split("\t")
    n = len(en.split())
    if n < 4 or n > 16 or BAD.search(en) or '"' in en: continue
    pairs.append((n, en, vi))
pairs.sort()
index = {}
for i, (n, en, vi) in enumerate(pairs):
    for t in set(re.findall(r"[a-z]+(?:[-'][a-z]+)*", en.lower())):
        index.setdefault(t, []).append(i)
def forms(w):
    w = w.lower()
    f = {w, w + "s", w + "es", w + "ed", w + "d", w + "ing", w + "er", w + "est"}
    if w.endswith("e"): f |= {w[:-1] + "ing", w[:-1] + "ed"}
    if w.endswith("y"): f |= {w[:-1] + "ies", w[:-1] + "ied"}
    if re.match(r".*[^aeiou][aeiou][bdgmnprt]$", w): f |= {w + w[-1] + "ed", w + w[-1] + "ing"}
    return f
out = {}
for wd in words:
    key = wd["w"]
    if key in out or " " in key or len(key) < 2 or not key.isalpha(): continue
    hits = sorted({i for f in forms(key) for i in index.get(f, [])})
    ex, seen = [], set()
    for i in hits:
        n, en, vi = pairs[i]
        if en in seen: continue
        seen.add(en); ex.append([en, vi])
        if len(ex) == 3: break
    if ex: out[key] = ex
json.dump(out, open("src/data/vocab/examples.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("words with examples:", len(out), "of", len({w["w"] for w in words}))

# Rebuilds word topics: CEFR-J topics mapped to Lexi topics + hand tags in data-src/topics/*.txt
# ("code: word, word, ..."). Original CEFR-J topics are kept in "src" field for re-runs.
import json, glob
MAP = {"Personal identification": "people", "Free time, entertainment": "leisure", "Work and Jobs": "work", "Education": "edu",
  "Shopping": "shop", "Objects and rooms": "home", "House and home, environment": "home", "News, lifestyles and current affairs": "media",
  "Food and drink": "food", "Things in the town, shops and shopping": "city", "Travel": "travel", "Travel and services vocab": "travel",
  "Health and body care": "body", "Hobbies and pastimes": "leisure", "Relations with other people": "family", "Services": "city",
  "Leisure activities": "leisure", "Family life": "family", "Nationalities and countries": "society", "Clothes": "clothes", "Media": "media",
  "Books and literature": "arts", "Personal information": "people", "Ways of travelling": "transport", "Ways of traveling": "transport",
  "Language": "lang", "Daily life": "daily", "Weather": "env", "Arts": "arts", "Places": "city", "Colours": "desc",
  "Technical and legal language": "law", "Film": "arts", "Holidays": "travel", "Scientific development": "sci",
  "Adjectives: personality, description, feelings": "people", "Hobbies and lifestyles": "leisure"}
CODES = {"people","feel","family","body","food","home","clothes","daily","shop","money","work","biz","edu","lang","think","tech","sci","nature","env","city","transport","travel","sport","leisure","arts","media","gov","law","society","time","desc"}
tags = {}
for f in sorted(glob.glob("data-src/topics/*.txt")):
    for line in open(f, encoding="utf-8"):
        line = line.strip()
        if not line or line.startswith("#") or ":" not in line: continue
        code, words = line.split(":", 1)
        code = code.strip()
        assert code in CODES, (f, code)
        for w in words.split(","):
            w = w.strip()
            if w: tags.setdefault(w.lower(), set()).add(code)
d = json.load(open("src/data/vocab/words.json", encoding="utf-8"))
for e in d:
    if "src" not in e: e["src"] = e["topics"]
    t = {MAP[x] for x in e["src"] if x in MAP} | tags.get(e["w"].lower(), set())
    e["topics"] = sorted(t)
json.dump(d, open("src/data/vocab/words.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
from collections import Counter
c = Counter(x for e in d for x in e["topics"])
print("tagged", sum(1 for e in d if e["topics"]), "of", len(d)); print(sorted(c.items(), key=lambda x: -x[1]))

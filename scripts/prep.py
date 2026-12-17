import csv, json, sys, re
order={'A1':1,'A2':2,'B1':3,'B2':4,'C1':5,'C2':6}
words={}
def add(head,pos,lvl,topics):
    parts=[p.strip() for p in head.split('/') if p.strip()]
    w=parts[0]; key=w.lower()
    e=words.get(key)
    if not e:
        e=words[key]={'w':w,'alt':[p for p in parts[1:] if p.lower()!=w.lower()],'pos':[],'level':lvl,'topics':[]}
    if pos not in e['pos']: e['pos'].append(pos)
    if order[lvl]<order[e['level']]: e['level']=lvl
    for t in topics:
        if t and t not in e['topics']: e['topics'].append(t)
for r in csv.DictReader(open(sys.argv[1],encoding='utf-8')):
    add(r['headword'],r['pos'],r['CEFR'],[r['CoreInventory 1'],r['CoreInventory 2'],r['Threshold']])
for r in csv.DictReader(open(sys.argv[2],encoding='utf-8')):
    if r['headword'].lower() in words: continue
    add(r['headword'],r['pos'],r['CEFR'],[])
out=sorted(words.values(),key=lambda e:(order[e['level']],e['w'].lower()))
for i,e in enumerate(out): e['id']=i+1
json.dump(out,open(sys.argv[3],'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
from collections import Counter
print(len(out),Counter(e['level'] for e in out))
print(Counter(t for e in out for t in e['topics']).most_common(40))

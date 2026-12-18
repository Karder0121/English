# Builds src/data/vocab/sentences.json: longer English–Vietnamese sentences from Tatoeba (CC BY 2.0 FR),
# grouped into everyday communication categories by keywords.
import json, re
CATS = [
  ("xa-giao", "Chào hỏi, xã giao, cảm ơn, xin lỗi", "hello hi meet nice name introduce thank thanks sorry excuse welcome congratulations birthday invite invitation party glad pleasure goodbye bye"),
  ("an-uong", "Ăn uống, nhà hàng", "eat ate eaten food restaurant coffee tea drink breakfast lunch dinner hungry cook cooked meal menu order delicious taste bread rice soup fruit milk beer wine cake kitchen waiter"),
  ("mua-sam", "Mua sắm, tiền bạc", "buy bought shop store price cost money pay paid cheap expensive sell sold dollar dollars yen market credit cash bank discount"),
  ("di-lai", "Đi lại, du lịch", "station train bus taxi car airport plane flight ticket hotel trip travel travelled traveled visit way road map street drive drove abroad holiday vacation country city passport"),
  ("cong-viec", "Công việc, văn phòng", "work worked working job office company boss meeting manager business salary report employee customer client colleague career hire hired"),
  ("hoc-tap", "Học tập, ngôn ngữ", "school study studied student teacher class lesson exam test university college learn learned homework English French language book books read"),
  ("suc-khoe", "Sức khỏe, cơ thể", "sick ill doctor hospital medicine headache cold fever hurt pain health healthy tired sleep slept dentist exercise"),
  ("gia-dinh", "Gia đình, bạn bè, tình cảm", "mother father mom dad parents brother sister family wife husband son daughter children child kids friend friends love married marry girlfriend boyfriend baby"),
  ("cam-xuc", "Cảm xúc, ý kiến", "think believe feel felt happy sad angry afraid worried hope wish want opinion agree disagree sure surprised disappointed proud like hate prefer"),
  ("thoi-gian", "Thời gian, thời tiết, kế hoạch", "today tomorrow yesterday weekend morning evening night time hour week month year rain raining snow weather hot cold summer winter plan plans early late o'clock"),
  ("nha-cua", "Nhà cửa, sinh hoạt hằng ngày", "home house room door window bed clean wash phone call called television tv computer car garden dog cat"),
]
BAD = re.compile(r"\b(sex|sexual|semen|naked|nude|kill|killed|killing|murder|suicide|gun|drunk|rape|bitch|damn|hell|fuck|shit|ass|breasts?|underwear|drugs?|blood|corpse|dead|die|died|prostitute|porn)\b", re.I)
cat_words = [(cid, set(kw.split())) for cid, _, kw in CATS]
rows = []
for line in open("data-src/tatoeba_en_vi.tsv", encoding="utf-8"):
    if line.startswith("#"):
        continue
    eid, vid, en, vi = line.rstrip("\n").split("\t")
    n = len(en.split())
    if n < 8 or n > 26 or BAD.search(en) or '"' in en or en.count(".") > 2:
        continue
    toks = set(re.findall(r"[a-z']+", en.lower()))
    best, hits = "khac", 0
    for cid, kws in cat_words:
        h = len(toks & kws)
        if h > hits:
            best, hits = cid, h
    rows.append({"id": int(eid), "en": en, "vi": vi, "c": best, "n": n})
rows.sort(key=lambda r: (r["n"], r["id"]))
cats = [{"id": c, "title": t} for c, t, _ in CATS] + [{"id": "khac", "title": "Câu thông dụng khác"}]
json.dump({"cats": cats, "rows": rows}, open("src/data/vocab/sentences.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
from collections import Counter
print(len(rows), Counter(r["c"] for r in rows).most_common())

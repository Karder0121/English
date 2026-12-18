// Reading sets, batch 2. All texts and questions are original, written for Lexi.
import type { ExamSet, ChoiceItem, GapItem } from "./index";

const C = (q: string, options: string[], answer: number, explain: string): ChoiceItem => ({ kind: "choice", q, options, answer, explain });
const G = (q: string, answer: string[], explain: string): GapItem => ({ kind: "gap", q, answer, explain });
const TFNG = ["True", "False", "Not Given"];
const TF = ["True", "False"];

export const READING_MORE2: ExamSet[] = [
  {
    id: "read-a1-family", exam: "general", skill: "reading", part: "A1", title: "My family", minutes: 4,
    vi: "Đọc đoạn văn ngắn rồi chọn True/False và trả lời câu hỏi.",
    passage: `Hello! My name is Tuan. I am twelve years old. I live in a small house in Hue with my family.

There are five people in my family: my father, my mother, my sister, my grandmother and me. My father is a teacher. My mother is a nurse. She works at a big hospital. My sister, Lan, is sixteen. She likes music and she plays the guitar.

My grandmother is seventy. She gets up very early and she cooks breakfast for us every day. I love her soup!

We have a cat. Its name is Mimi. It is white and very lazy.`,
    items: [
      C("1. Tuan lives in Hue.", TF, 0, "'I live in a small house in Hue' → True."),
      C("2. There are four people in Tuan's family.", TF, 1, "'There are five people' → False."),
      C("3. Tuan's mother is a teacher.", TF, 1, "Mẹ là y tá: 'My mother is a nurse' → False."),
      C("4. How old is Lan?", ["Twelve", "Sixteen", "Seventy", "Six"], 1, "'My sister, Lan, is sixteen'."),
      C("5. Who cooks breakfast every day?", ["Tuan's mother", "Tuan's father", "Tuan's grandmother", "Lan"], 2, "'My grandmother ... cooks breakfast for us every day'."),
      G("6. The cat's name is ____.", ["mimi"], "'Its name is Mimi'."),
    ],
  },
  {
    id: "read-a2-notice", exam: "general", skill: "reading", part: "A2", title: "Notices and signs", minutes: 5,
    vi: "Đọc 6 thông báo ngắn. Chọn câu đúng nghĩa với mỗi thông báo.",
    items: [
      C("1. 'Library closed on Sundays. Books can be returned in the box outside.'", ["You can borrow books on Sunday.", "You can return books on Sunday.", "The library is open every day.", "There are no books in the box."], 1, "Thư viện đóng cửa Chủ nhật nhưng có thể trả sách vào hộp bên ngoài."),
      C("2. 'Please do not feed the animals. They have a special diet.'", ["The animals are hungry.", "You must not give food to the animals.", "You can buy food for the animals.", "The animals eat everything."], 1, "'do not feed' = không cho ăn."),
      C("3. 'SALE: Buy one T-shirt, get the second half price.'", ["Two T-shirts cost the same as one.", "The second T-shirt is 50% cheaper.", "All T-shirts are half price.", "T-shirts are free."], 1, "'half price' = giảm 50% cho chiếc thứ hai."),
      C("4. 'Lift out of order. Please use the stairs.'", ["The lift is not working.", "The lift is very fast.", "The stairs are closed.", "Wait for the lift."], 0, "'out of order' = bị hỏng."),
      C("5. 'Swimming pool: children under 8 must be with an adult.'", ["Children can't swim.", "Adults can't swim with children.", "A 6-year-old needs an adult with them.", "The pool is only for adults."], 2, "Dưới 8 tuổi phải có người lớn đi cùng."),
      C("6. 'Hi Mai, the meeting is now at 3, not 2. Same room. – Ken'", ["The meeting is cancelled.", "The meeting is one hour later.", "The meeting is in a different room.", "The meeting is one hour earlier."], 1, "Từ 2 giờ đổi sang 3 giờ → muộn hơn một tiếng, phòng không đổi."),
    ],
  },
  {
    id: "read-a2-weekend", exam: "general", skill: "reading", part: "A2", title: "A camping weekend", minutes: 6,
    vi: "Đọc bài viết rồi chọn đáp án và điền một từ lấy từ bài.",
    passage: `Last month, my friends and I went camping in the mountains for the first time. We took a bus to a small village and then walked for three hours to the campsite. Our bags were very heavy because we carried tents, food and lots of water.

When we arrived, it started to rain. We put up the tents quickly, but my tent had a small hole, and my sleeping bag got wet. My friend Phong let me sleep in his tent. It was very small for two people!

The next morning, the sky was clear and the view was amazing. We could see the clouds below us. We cooked noodles on a little stove and drank hot coffee. In the afternoon, we swam in a cold river.

It wasn't a comfortable trip, but it was one of the best weekends of my life. Next time, I will check my tent before I go!`,
    items: [
      C("1. How did they travel to the village?", ["By car", "By bus", "By motorbike", "On foot"], 1, "'We took a bus to a small village'."),
      C("2. How long did they walk?", ["One hour", "Two hours", "Three hours", "All day"], 2, "'walked for three hours'."),
      C("3. Why did the writer's sleeping bag get wet?", ["He left it outside.", "His tent had a hole.", "He fell in the river.", "Phong spilled water."], 1, "'my tent had a small hole'."),
      C("4. What did they do in the afternoon?", ["Cooked noodles", "Slept", "Swam in a river", "Walked to the village"], 2, "'we swam in a cold river'."),
      G("5. In the morning, they could see the ____ below them.", ["clouds"], "'We could see the clouds below us'."),
      G("6. Next time, the writer will check his ____.", ["tent"], "'I will check my tent before I go'."),
    ],
  },
  {
    id: "read-b1-coffee", exam: "general", skill: "reading", part: "B1", title: "The journey of a coffee bean", minutes: 8,
    vi: "Đọc bài rồi chọn True/False/Not Given và hoàn thành câu.",
    passage: `Vietnam is the world's second-largest coffee producer, after Brazil. Most Vietnamese coffee is robusta, a type of bean that grows well at lower altitudes and has a stronger, more bitter taste than arabica.

The journey begins in the Central Highlands, where most of the country's coffee farms are located. The coffee plant produces small red fruits called cherries. Harvesting usually takes place between October and January, and on many small farms the cherries are still picked by hand.

After harvesting, the cherries are dried in the sun for several weeks. Farmers spread them out on large concrete yards and turn them regularly so that they dry evenly. Once they are dry, machines remove the outer skin to reveal the green beans inside.

These green beans are then sold to traders and exported around the world, where they are roasted. Roasting is what gives coffee its brown colour and its familiar smell. In recent years, however, more Vietnamese companies have started roasting their own beans and selling them under local brands, which allows farmers and businesses to earn more from each kilogram.`,
    items: [
      C("1. Vietnam produces more coffee than any other country.", TFNG, 1, "Việt Nam đứng thứ hai sau Brazil → False."),
      C("2. Robusta has a stronger taste than arabica.", TFNG, 0, "'a stronger, more bitter taste than arabica' → True."),
      C("3. All coffee in Vietnam is picked by machines.", TFNG, 1, "'on many small farms the cherries are still picked by hand' → False."),
      C("4. Coffee prices rose last year.", TFNG, 2, "Bài không nói giá cà phê → Not Given."),
      C("5. Why do farmers turn the cherries regularly?", ["To clean them", "So they dry evenly", "To remove the skin", "To change their colour"], 1, "'turn them regularly so that they dry evenly'."),
      G("6. Most coffee farms are in the Central ____.", ["highlands"], "'in the Central Highlands'."),
      G("7. ____ gives coffee its brown colour and smell.", ["roasting"], "'Roasting is what gives coffee its brown colour'."),
    ],
  },
  {
    id: "read-b1-review", exam: "general", skill: "reading", part: "B1", title: "Three hotel reviews", minutes: 8,
    vi: "Đọc 3 nhận xét khách sạn (A, B, C). Chọn nhận xét phù hợp với mỗi câu hỏi.",
    passage: `A – "The location was perfect, just two minutes from the beach. The room was small, but clean, and the staff were incredibly helpful. They even booked a boat trip for us. The only problem was the noise from the bar downstairs until midnight."

B – "We chose this hotel because of the swimming pool, and the kids loved it. Breakfast was excellent, with lots of fresh fruit. However, it's quite far from the centre, so we had to take a taxi everywhere, which got expensive."

C – "Great value for money. The room was huge, with a balcony overlooking the mountains. It was very quiet, which was exactly what we needed. Breakfast was disappointing, though – the same bread and eggs every day."`,
    items: [
      C("1. Which reviewer complains about noise?", ["A", "B", "C"], 0, "A: 'the noise from the bar downstairs'."),
      C("2. Which reviewer travelled with children?", ["A", "B", "C"], 1, "B: 'the kids loved it'."),
      C("3. Which reviewer did NOT like the breakfast?", ["A", "B", "C"], 2, "C: 'Breakfast was disappointing'."),
      C("4. Which hotel is close to the beach?", ["A", "B", "C"], 0, "A: 'two minutes from the beach'."),
      C("5. Which reviewer spent extra money on transport?", ["A", "B", "C"], 1, "B: 'had to take a taxi everywhere, which got expensive'."),
      C("6. Which reviewer had a large room?", ["A", "B", "C"], 2, "C: 'The room was huge'."),
    ],
  },
  {
    id: "read-b2-sleep", exam: "general", skill: "reading", part: "B2", title: "The myth of the eight-hour night", minutes: 10,
    vi: "Đọc bài rồi làm True/False/Not Given, chọn đáp án và điền từ (KHÔNG QUÁ HAI TỪ).",
    passage: `A. We are often told that healthy adults need eight hours of uninterrupted sleep. Yet historical evidence suggests that this pattern may be relatively recent. Records from pre-industrial Europe frequently refer to a "first sleep" and a "second sleep", separated by a period of wakefulness in the middle of the night.

B. During this hour or so, people did not simply lie awake worrying. Diaries, court documents and medical texts describe them praying, reading by candlelight, talking quietly with family members or even visiting neighbours. The waking period appears to have been considered completely normal.

C. Historians believe that the spread of artificial lighting in the nineteenth century changed this pattern. As streets and homes became brighter, people went to bed later, and the two sleeps gradually merged into a single block. By the early twentieth century, references to "first sleep" had almost disappeared.

D. Interestingly, a modern experiment supports this theory. When volunteers were kept in darkness for fourteen hours each night for several weeks, many of them began to sleep in two separate periods, waking for one to two hours in between, without any instruction to do so.

E. For sleep researchers, this has a practical implication. People who wake in the middle of the night often become anxious that something is wrong, and this anxiety itself makes it harder to fall back asleep. Knowing that night waking may be a natural pattern could help some of them relax.`,
    items: [
      C("1. The idea of eight hours of continuous sleep may be fairly modern.", TFNG, 0, "Đoạn A: 'this pattern may be relatively recent' → True."),
      C("2. People in pre-industrial Europe usually felt worried during their night waking.", TFNG, 1, "Đoạn B: 'did not simply lie awake worrying ... considered completely normal' → False."),
      C("3. Artificial lighting led people to go to bed later.", TFNG, 0, "Đoạn C: 'people went to bed later' → True."),
      C("4. The modern experiment took place in Europe.", TFNG, 2, "Bài không nói nơi làm thí nghiệm → Not Given."),
      C("5. In the experiment, volunteers", ["were told to wake up at midnight", "slept in two periods without being asked to", "slept for fourteen hours without waking", "could not sleep at all"], 1, "'without any instruction to do so'."),
      C("6. What is the main practical point in paragraph E?", ["People should sleep less.", "Night waking may be natural, so people need not worry.", "Candles help people sleep.", "Anxiety is caused by lighting."], 1, "Biết thức giấc giữa đêm là tự nhiên giúp người ta bớt lo."),
      G("7. People sometimes read by ____ during the waking period.", ["candlelight"], "Đoạn B: 'reading by candlelight'."),
      G("8. Anxiety makes it harder to fall back ____.", ["asleep"], "Đoạn E: 'harder to fall back asleep'."),
    ],
  },
  {
    id: "read-b2-language", exam: "general", skill: "reading", part: "B2", title: "Can adults learn languages like children?", minutes: 10,
    vi: "Đọc bài rồi chọn đáp án và hoàn thành tóm tắt (KHÔNG QUÁ HAI TỪ lấy từ bài).",
    passage: `It is widely believed that children are better language learners than adults. Watch a family move abroad, and within a year the children are often chatting with friends in the new language while their parents are still struggling with basic conversations.

However, research paints a more complicated picture. In controlled studies, adults and older teenagers actually learn grammar and vocabulary faster than young children in the early stages. They can use their knowledge of their first language, apply rules consciously and use learning strategies that children have not yet developed.

Where children have a clear advantage is pronunciation. Those who start learning before the age of about ten are much more likely to sound like native speakers. Children also tend to receive far more exposure to the new language, through school, play and television, and they are usually less afraid of making mistakes.

The lesson for adult learners is encouraging. Age is less important than the amount of meaningful contact with the language. Adults who create opportunities to listen and speak every day, and who accept that mistakes are part of the process, can reach a very high level, even if a slight accent remains.`,
    items: [
      C("1. In the early stages, who learns grammar and vocabulary faster?", ["Young children", "Adults and older teenagers", "Both equally", "Native speakers"], 1, "'adults and older teenagers actually learn grammar and vocabulary faster'."),
      C("2. In which area do children clearly have an advantage?", ["Grammar", "Writing", "Pronunciation", "Reading"], 2, "'Where children have a clear advantage is pronunciation'."),
      C("3. According to the writer, what matters most for success?", ["Starting age", "The amount of meaningful contact", "Having a good teacher", "Studying grammar rules"], 1, "'Age is less important than the amount of meaningful contact'."),
      G("4. Adults can use knowledge of their first ____.", ["language"], "'use their knowledge of their first language'."),
      G("5. Children are usually less afraid of making ____.", ["mistakes"], "'less afraid of making mistakes'."),
      G("6. Successful adult learners may still keep a slight ____.", ["accent"], "'even if a slight accent remains'."),
    ],
  },
  {
    id: "read-c1-attention", exam: "general", skill: "reading", part: "C1", title: "The attention economy", minutes: 12,
    vi: "Bài đọc nâng cao. Chọn đáp án đúng và làm True/False/Not Given.",
    passage: `In an age of information abundance, it is not information that is scarce but the attention needed to consume it. This insight, first articulated by the economist Herbert Simon in the 1970s, has become the organising principle of much of the modern internet. Platforms that offer their services for free are, in effect, competing to capture and sell our attention to advertisers.

The techniques they employ are well documented. Infinite scroll removes natural stopping points; notifications exploit our sensitivity to social signals; and variable rewards, such as the unpredictable arrival of "likes", tap into the same psychological mechanisms that make gambling so compelling. None of these features is accidental. Each is refined through constant experimentation, with designers measuring precisely which version keeps users engaged for longest.

Critics argue that the consequences extend well beyond wasted time. Fragmented attention, they claim, undermines our capacity for the sustained concentration required for deep reading, complex problem-solving and genuine conversation. Some even suggest that the polarisation of public debate is partly a by-product of systems that reward content provoking strong emotional reactions.

Defenders of the industry counter that users are not passive victims. People choose which apps to install and how to use them, and many derive real value from staying connected. Moreover, they point out, earlier technologies, from the novel to television, prompted similar anxieties that now seem exaggerated.

Both perspectives contain some truth. Yet the asymmetry is striking: on one side, individuals relying on willpower; on the other, teams of engineers with vast amounts of behavioural data. Increasingly, the question is not whether individuals should exercise self-control, but whether the burden should rest on them alone.`,
    items: [
      C("1. According to the first paragraph, what is scarce today?", ["Information", "Attention", "Advertising", "Free services"], 1, "'it is not information that is scarce but the attention'."),
      C("2. Why does the writer compare 'likes' to gambling?", ["Both cost money.", "Both rely on unpredictable rewards.", "Both are illegal.", "Both are designed by the same people."], 1, "'variable rewards ... tap into the same psychological mechanisms that make gambling so compelling'."),
      C("3. The features described are the result of careful testing.", TFNG, 0, "'None of these features is accidental. Each is refined through constant experimentation' → True."),
      C("4. Herbert Simon worked for an advertising company.", TFNG, 2, "Bài chỉ nói ông là nhà kinh tế học → Not Given."),
      C("5. Defenders of the industry believe earlier technologies caused more harm.", TFNG, 1, "Họ nói những lo ngại trước đây 'now seem exaggerated', không nói gây hại nhiều hơn → False."),
      C("6. What 'asymmetry' does the writer point out?", ["Rich vs. poor users", "Individuals' willpower vs. engineers with data", "Old vs. new technologies", "Readers vs. writers"], 1, "'individuals relying on willpower; on the other, teams of engineers with vast amounts of behavioural data'."),
      C("7. What is the writer's overall position?", ["Users are entirely to blame.", "Technology companies are harmless.", "Responsibility should not rest only on individuals.", "The internet should be banned."], 2, "Câu cuối: liệu gánh nặng có nên chỉ đặt lên cá nhân không."),
    ],
  },

  /* ============ TOEIC ============ */
  {
    id: "toeic-p5-4", exam: "toeic", skill: "reading", part: "Part 5", title: "Hoàn thành câu (Bộ 4)", minutes: 8,
    vi: "Chọn từ hoặc cụm từ đúng nhất để điền vào chỗ trống.",
    items: [
      C("The marketing director asked the team to submit ____ ideas by Wednesday.", ["they", "their", "them", "theirs"], 1, "Trước danh từ 'ideas' cần tính từ sở hữu: their."),
      C("Our new office is ____ located near the train station.", ["convenience", "convenient", "conveniently", "convene"], 2, "Bổ nghĩa cho phân từ 'located' → trạng từ conveniently."),
      C("Please contact the front desk ____ you need extra towels.", ["if", "unless", "despite", "whether"], 0, "Điều kiện 'nếu bạn cần' → if."),
      C("The company's profits have risen ____ since the new CEO was appointed.", ["steady", "steadily", "steadiness", "steadied"], 1, "Bổ nghĩa động từ 'risen' → trạng từ steadily."),
      C("Applicants must have ____ three years of experience in sales.", ["at least", "at last", "at most", "at first"], 0, "'at least' = ít nhất."),
      C("The seminar was postponed ____ the speaker's flight was cancelled.", ["because of", "because", "due", "since of"], 1, "Sau chỗ trống là mệnh đề (có chủ ngữ + động từ) → because."),
      C("Ms. Ito is the person ____ handles all international orders.", ["who", "which", "whom", "whose"], 0, "Đại từ quan hệ chỉ người làm chủ ngữ → who."),
      C("The museum will be closed ____ renovations until June.", ["for", "to", "by", "with"], 0, "'closed for renovations' = đóng cửa để tu sửa."),
      C("Mr. Lee ____ the report before the meeting started.", ["has finished", "had finished", "finishes", "will finish"], 1, "Hành động xảy ra trước một hành động quá khứ khác → quá khứ hoàn thành."),
      C("All employees are encouraged to ____ in the annual charity run.", ["participate", "participation", "participant", "participating"], 0, "Sau 'to' cần động từ nguyên mẫu."),
      C("The new policy will take ____ on the first of next month.", ["effect", "affect", "effective", "effectively"], 0, "Cụm cố định 'take effect' = có hiệu lực."),
      C("____ the bad weather, the outdoor concert went ahead as planned.", ["Although", "Despite", "Because", "However"], 1, "Trước cụm danh từ, nghĩa tương phản → Despite."),
    ],
  },
  {
    id: "toeic-p7-5", exam: "toeic", skill: "reading", part: "Part 7", title: "Đọc hiểu: Lịch trình hội thảo", minutes: 6,
    vi: "Đọc lịch trình rồi trả lời câu hỏi.",
    passage: `REGIONAL SMALL BUSINESS CONFERENCE
Saturday, 12 April · Harbour Convention Centre

8:30 – 9:00   Registration and coffee (Main Hall)
9:00 – 10:00  Keynote: "Growing Online" – Dana Whitfield, founder of ShopLocal
10:15 – 11:30 Workshops (choose one)
               A: Social media on a small budget (Room 2)
               B: Managing cash flow (Room 3)
               C: Hiring your first employee (Room 4)
11:30 – 12:30 Lunch (Garden Terrace)
12:30 – 1:30  Panel: "Lessons from local success stories"
1:45          Closing remarks

Tickets: $45 · Members of the Chamber of Commerce: $30
Note: Workshop C is fully booked. Lunch is included in all tickets.`,
    items: [
      C("1. Where will lunch be served?", ["Main Hall", "Room 2", "Garden Terrace", "Room 4"], 2, "'Lunch (Garden Terrace)'."),
      C("2. Who is Dana Whitfield?", ["A workshop leader", "The founder of a company", "A Chamber of Commerce member", "The conference organizer"], 1, "'founder of ShopLocal'."),
      C("3. Which workshop can no longer be selected?", ["Social media", "Cash flow", "Hiring employees", "Online growth"], 2, "'Workshop C is fully booked' (Hiring your first employee)."),
      C("4. How much does a member pay?", ["$15", "$30", "$45", "Nothing"], 1, "'Members of the Chamber of Commerce: $30'."),
      C("5. What is true about the tickets?", ["They include lunch.", "They are only for members.", "They must be bought on the day.", "They include a free book."], 0, "'Lunch is included in all tickets'."),
    ],
  },
  {
    id: "toeic-p6-4", exam: "toeic", skill: "reading", part: "Part 6", title: "Hoàn thành đoạn văn: Chính sách hoàn tiền", minutes: 5,
    vi: "Đọc thông báo và chọn đáp án đúng cho mỗi chỗ trống (1)–(4).",
    passage: `Return Policy – Northwind Electronics

We want you to be completely (1) ____ with every purchase. If you are not, you may return any item within 30 days of purchase for a full refund.

Items must be returned in their original packaging, (2) ____ all accessories and instruction manuals. A receipt or proof of purchase is required.

Please note that opened software and personalised items cannot be returned. (3) ____

Refunds will be made to the original payment method and usually appear in your account within five (4) ____ days.`,
    items: [
      C("(1)", ["satisfy", "satisfied", "satisfying", "satisfaction"], 1, "'be satisfied with' = hài lòng với."),
      C("(2)", ["include", "included", "including", "inclusion"], 2, "'including all accessories' = bao gồm tất cả phụ kiện."),
      C("(3)", ["Faulty items, however, can be exchanged at any time within the warranty period.", "Our store opened in 1998.", "We sell televisions and laptops.", "Please arrive early for the sale."], 0, "Câu liên quan đến chính sách đổi trả, bổ sung ngoại lệ hợp lý."),
      C("(4)", ["work", "working", "worked", "works"], 1, "Cụm cố định 'working days' = ngày làm việc."),
    ],
  },

  /* ============ IELTS ============ */
  {
    id: "ielts-r4-1", exam: "ielts", skill: "reading", part: "Reading", title: "Vertical farming", minutes: 20,
    vi: "Đọc bài và làm True/False/Not Given, chọn đáp án và hoàn thành câu (KHÔNG QUÁ HAI TỪ lấy từ bài).",
    passage: `A. By 2050, around two-thirds of the world's population is expected to live in cities. Feeding them will require either more farmland, which is already in short supply, or new ways of growing food. One proposed solution is vertical farming: growing crops in stacked layers inside buildings, often in the heart of urban areas.

B. In a typical vertical farm, plants are grown without soil. Their roots are placed in a nutrient-rich water solution, a method known as hydroponics, or sprayed with a fine mist. LED lights replace the sun, and computers control temperature, humidity and light levels around the clock. Because the environment is sealed, pesticides are rarely needed.

C. Supporters highlight several advantages. Vertical farms can use up to ninety-five percent less water than conventional fields, since water is recycled within the system. Crops can be harvested all year round, unaffected by droughts or storms, and because farms are located near consumers, transport distances and food waste are greatly reduced.

D. The main obstacle is energy. Artificial lighting and climate control consume large amounts of electricity, which makes vertical farming expensive and, if the power comes from fossil fuels, not necessarily environmentally friendly. Several well-funded companies have gone out of business in recent years after failing to make a profit.

E. For now, vertical farms are best suited to fast-growing, high-value crops such as lettuce, herbs and strawberries. Staple crops like wheat and rice, which require large areas and long growing periods, remain far cheaper to grow outdoors. Most experts therefore see vertical farming as a complement to traditional agriculture rather than a replacement for it.`,
    items: [
      C("1. Most of the world's population will live in cities by 2050.", TFNG, 0, "Đoạn A: 'around two-thirds ... expected to live in cities' → True."),
      C("2. Vertical farms always need large amounts of pesticides.", TFNG, 1, "Đoạn B: 'pesticides are rarely needed' → False."),
      C("3. Vertical farms are more popular in Asia than in Europe.", TFNG, 2, "Bài không so sánh các châu lục → Not Given."),
      C("4. Some vertical farming companies have failed financially.", TFNG, 0, "Đoạn D: 'Several well-funded companies have gone out of business' → True."),
      C("5. What replaces sunlight in vertical farms?", ["Mirrors", "LED lights", "Solar panels", "Glass roofs"], 1, "Đoạn B: 'LED lights replace the sun'."),
      C("6. What is the main problem with vertical farming?", ["Lack of water", "High energy use", "Poor-quality crops", "Too many pests"], 1, "Đoạn D: 'The main obstacle is energy'."),
      C("7. Which crop is LEAST suitable for vertical farms?", ["Lettuce", "Herbs", "Strawberries", "Rice"], 3, "Đoạn E: lúa và lúa mì rẻ hơn khi trồng ngoài trời."),
      G("8. Growing plants with roots in water is called ____.", ["hydroponics"], "Đoạn B: 'a method known as hydroponics'."),
      G("9. Vertical farms can use up to ninety-five percent less ____.", ["water"], "Đoạn C."),
      G("10. Experts see vertical farming as a ____ to traditional agriculture.", ["complement"], "Đoạn E: 'a complement to traditional agriculture'."),
    ],
  },
];

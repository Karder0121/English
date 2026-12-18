// More reading sets for Luyện tập > Đọc. All texts and questions are original, written for Lexi.
import type { ExamSet, ChoiceItem, GapItem } from "./exams";

const C = (q: string, options: string[], answer: number, explain: string): ChoiceItem => ({ kind: "choice", q, options, answer, explain });
const G = (q: string, answer: string[], explain: string): GapItem => ({ kind: "gap", q, answer, explain });
const TFNG = ["True", "False", "Not Given"];
const TF = ["True", "False"];

export const READING_MORE: ExamSet[] = [
  /* ============ Đọc hiểu theo trình độ ============ */
  {
    id: "read-a2-market", exam: "general", skill: "reading", part: "A2", title: "A Saturday at the market", minutes: 6,
    vi: "Đọc câu chuyện ngắn rồi chọn True/False và trả lời câu hỏi.",
    passage: `Every Saturday morning, Mai goes to the market with her grandmother. The market is not far from their house, so they always walk there. It opens at six o'clock, and it is very busy by seven.

First, they buy vegetables from Mrs. Tam. She has the freshest tomatoes and cucumbers in the market, and she always gives Mai a free banana. Then they go to the fish stall. Mai doesn't like the smell, so she waits outside while her grandmother chooses the fish.

After shopping, they sit at a small café and have a glass of iced tea. Her grandmother tells her stories about the market fifty years ago, when there were no plastic bags and people carried everything in baskets.

Mai thinks the supermarket is more comfortable, but she loves Saturday mornings with her grandmother.`,
    items: [
      C("1. Mai and her grandmother go to the market by bus.", TF, 1, "'they always walk there' → đi bộ, nên False."),
      C("2. The market is very busy at seven o'clock.", TF, 0, "'it is very busy by seven' → True."),
      C("3. Mrs. Tam sells fish.", TF, 1, "Mrs. Tam bán rau: 'they buy vegetables from Mrs. Tam' → False."),
      C("4. Why does Mai wait outside the fish stall?", ["She is tired.", "She doesn't like the smell.", "She wants to buy a banana.", "It is too crowded."], 1, "'Mai doesn't like the smell'."),
      C("5. What do they drink at the café?", ["Coffee", "Milk", "Iced tea", "Orange juice"], 2, "'have a glass of iced tea'."),
      C("6. Fifty years ago, people carried their shopping in", ["plastic bags", "boxes", "baskets", "their hands"], 2, "'people carried everything in baskets'."),
    ],
  },
  {
    id: "read-a2-email", exam: "general", skill: "reading", part: "A2", title: "An email from a new friend", minutes: 6,
    vi: "Đọc email rồi trả lời câu hỏi và điền một từ lấy từ bài.",
    passage: `Hi Linh,

Thanks for your email! It was great to meet you at the English club last week. You asked me about my new job, so here is some news.

I started working at a hotel in the city centre two weeks ago. I work at the reception desk, so I check guests in and answer their questions. Most of our guests come from Korea and Australia, so I speak English every day. My shift starts at two in the afternoon and finishes at ten at night. It's a bit late, but I can sleep in the morning!

My colleagues are very friendly. My favourite is Duc, who works in the kitchen. He sometimes brings me a piece of cake at the end of the evening.

Are you coming to the club again next Thursday? We could have dinner together after the meeting.

Best wishes,
Hana`,
    items: [
      C("1. Where did Hana and Linh meet?", ["At a hotel", "At the English club", "At school", "At a restaurant"], 1, "'great to meet you at the English club last week'."),
      C("2. How long has Hana worked at the hotel?", ["Two days", "One week", "Two weeks", "Two months"], 2, "'I started working ... two weeks ago'."),
      C("3. What time does Hana finish work?", ["2 p.m.", "8 p.m.", "10 p.m.", "Midnight"], 2, "'finishes at ten at night'."),
      C("4. Who is Duc?", ["A guest", "Hana's manager", "A cook at the hotel", "Linh's brother"], 2, "'Duc, who works in the kitchen' → làm ở bếp."),
      G("5. Most guests come from Korea and ____.", ["australia"], "'Most of our guests come from Korea and Australia'."),
      G("6. Hana wants to have ____ with Linh after the meeting.", ["dinner"], "'We could have dinner together after the meeting'."),
    ],
  },
  {
    id: "read-b1-volunteer", exam: "general", skill: "reading", part: "B1", title: "Why I became a volunteer", minutes: 8,
    vi: "Đọc bài chia sẻ rồi chọn True/False/Not Given và trả lời câu hỏi.",
    passage: `When I lost my job at a design company two years ago, I felt completely useless. I spent most of my days at home, sending applications and waiting for replies that never came. A friend suggested that I should try volunteering, just to get out of the house.

I joined a group that teaches basic computer skills to elderly people at a community centre. At first, I was nervous because I had never taught anyone before. My first student, Mr. Binh, was seventy-eight and had never used a computer mouse. By the end of the month, he was sending emails to his grandchildren in Canada. I can't describe how proud I felt.

Volunteering changed me in ways I didn't expect. I became more patient, and I realised that I enjoyed explaining things. I also met people from many different backgrounds, and one of them told me about a job opening at an online learning company.

Today I design training materials for that company. I still volunteer every Saturday morning, not because I need to, but because it reminds me why I enjoy my work.`,
    items: [
      C("1. The writer lost her job because the company closed.", TFNG, 2, "Bài chỉ nói 'lost my job', không nói lý do → Not Given."),
      C("2. The writer had teaching experience before volunteering.", TFNG, 1, "'I had never taught anyone before' → False."),
      C("3. Mr. Binh learned to send emails within a month.", TFNG, 0, "'By the end of the month, he was sending emails' → True."),
      C("4. Mr. Binh's grandchildren live in Canada.", TFNG, 0, "'his grandchildren in Canada' → True."),
      C("5. How did the writer find her current job?", ["Through an advertisement", "Through someone she met while volunteering", "Through her old company", "Through Mr. Binh"], 1, "'one of them told me about a job opening' → người quen khi làm tình nguyện."),
      C("6. Why does the writer still volunteer?", ["She needs the money.", "Her company requires it.", "It reminds her why she enjoys her work.", "She wants to meet Mr. Binh."], 2, "'because it reminds me why I enjoy my work'."),
      C("7. Which word best describes how the writer changed?", ["More patient", "More nervous", "Less sociable", "More tired"], 0, "'I became more patient'."),
    ],
  },
  {
    id: "read-b1-screen", exam: "general", skill: "reading", part: "B1", title: "Teenagers and screen time", minutes: 8,
    vi: "Đọc bài báo ngắn rồi chọn đáp án và hoàn thành câu (KHÔNG QUÁ HAI TỪ).",
    passage: `A recent survey of 2,000 teenagers found that they spend an average of seven hours a day looking at screens, not including time spent on schoolwork. Many parents are worried, but experts say that the number of hours is not the only thing that matters.

"What teenagers do online is more important than how long they do it," explains Dr. Sarah Lee, a child psychologist. "Chatting with friends, learning a new skill or creating videos can be positive. Scrolling endlessly through social media late at night is a different story."

Late-night screen use is a particular concern. The blue light from phones can make it harder to fall asleep, and teenagers who sleep less often find it difficult to concentrate at school. Dr. Lee recommends that families agree on a simple rule: all phones stay outside the bedroom after ten o'clock.

She also suggests that parents look at their own habits. "Children copy what they see. If parents check their phones during every meal, it's hard to ask teenagers not to."`,
    items: [
      C("1. How many teenagers took part in the survey?", ["200", "700", "2,000", "7,000"], 2, "'A recent survey of 2,000 teenagers'."),
      C("2. The seven hours a day do NOT include", ["social media", "watching videos", "schoolwork", "gaming"], 2, "'not including time spent on schoolwork'."),
      C("3. According to Dr. Lee, what matters most?", ["The total number of hours", "What teenagers do online", "The type of phone", "The time of day"], 1, "'What teenagers do online is more important than how long'."),
      C("4. What problem can blue light cause?", ["Headaches", "Difficulty falling asleep", "Bad eyesight", "Weight gain"], 1, "'make it harder to fall asleep'."),
      G("5. Dr. Lee suggests phones stay outside the ____ after 10 p.m.", ["bedroom"], "'all phones stay outside the bedroom after ten o'clock'."),
      G("6. Parents should think about their own ____.", ["habits"], "'parents look at their own habits'."),
    ],
  },
  {
    id: "read-b2-fourday", exam: "general", skill: "reading", part: "B2", title: "Is the four-day week the future?", minutes: 10,
    vi: "Đọc bài phân tích rồi làm True/False/Not Given, chọn đáp án và điền từ (KHÔNG QUÁ HAI TỪ).",
    passage: `A. The idea of working four days a week for the same salary once sounded like a fantasy. Yet over the past few years, trials in several countries have turned it into a serious topic of debate. In one of the largest, around sixty companies reduced working hours by twenty percent for six months without cutting pay.

B. The results were striking. Most companies reported that productivity stayed the same or even improved, while employees said they felt less stressed and slept better. Sick days fell, and fewer staff left their jobs during the trial period. At the end, the vast majority of the companies decided to continue with the new schedule.

C. Supporters argue that the traditional five-day week is a product of the industrial age and no longer reflects how modern knowledge work is done. Many office workers, they point out, spend hours each week in unnecessary meetings or answering emails that add little value. A shorter week forces organisations to cut out this waste.

D. Critics, however, warn that the model does not suit every industry. Hospitals, schools and restaurants cannot simply close for an extra day, and covering the gap would require hiring additional staff, which is expensive. Some employees in trials also reported that their four working days became more intense, leaving them exhausted by Thursday evening.

E. It seems likely, then, that the four-day week will spread unevenly. Companies whose work can be measured by results rather than hours are best placed to adopt it, while others may experiment with more flexible arrangements instead, such as shorter days or staggered shifts.`,
    items: [
      C("1. In the large trial, employees received less pay for working fewer hours.", TFNG, 1, "'without cutting pay' → lương giữ nguyên, nên False."),
      C("2. Most companies in the trial chose to keep the four-day week.", TFNG, 0, "'the vast majority of the companies decided to continue' → True."),
      C("3. Employees in the trial took more sick days than before.", TFNG, 1, "'Sick days fell' → False."),
      C("4. The trial took place mainly in technology companies.", TFNG, 2, "Bài không nói ngành của các công ty → Not Given."),
      C("5. According to supporters, the five-day week", ["is essential for productivity", "comes from the industrial age", "was invented by office workers", "is popular with critics"], 1, "Đoạn C: 'a product of the industrial age'."),
      C("6. Why is the model difficult for hospitals and schools?", ["Staff do not want it.", "They cannot close for a day without extra staff.", "Their work is easy to measure.", "They already work four days."], 1, "Đoạn D: 'cannot simply close ... would require hiring additional staff'."),
      C("7. What does the writer conclude?", ["Every company will adopt it soon.", "It will be banned.", "It will spread unevenly across industries.", "It has failed."], 2, "Đoạn E: 'will spread unevenly'."),
      G("8. Some workers found their four days more ____.", ["intense"], "Đoạn D: 'their four working days became more intense'."),
      G("9. Some firms may try shorter days or ____ shifts.", ["staggered"], "Đoạn E: 'shorter days or staggered shifts'."),
    ],
  },
  {
    id: "read-b2-bees", exam: "general", skill: "reading", part: "B2", title: "Cities that welcome bees", minutes: 10,
    vi: "Đọc bài rồi chọn đáp án và hoàn thành tóm tắt (KHÔNG QUÁ HAI TỪ lấy từ bài).",
    passage: `Bees are essential to our food supply: roughly one in every three mouthfuls we eat depends on pollination by insects. Yet in many parts of the world, bee populations have fallen sharply because of pesticides, disease and the loss of wild flowers on farmland.

Surprisingly, cities may offer part of the solution. Because urban parks and gardens contain a wide variety of plants that flower at different times of the year, they can provide bees with food for longer periods than the huge single-crop fields found in the countryside. Pesticide use in cities is also often lower.

Some city governments are taking deliberate action. Oslo, for example, has created what it calls a "bee highway": a chain of green roofs, balconies and gardens across the city, each offering flowers and shelter, so that bees can travel safely from one area to another. Residents are encouraged to plant bee-friendly flowers and to leave parts of their lawns uncut.

Not everyone agrees that this is enough. Some scientists warn that placing large numbers of honeybee hives on city rooftops, which has become fashionable, may actually harm wild bees by competing with them for limited flowers. In their view, the priority should be planting more flowers rather than adding more hives.`,
    items: [
      C("1. About how much of our food depends on insect pollination?", ["One-tenth", "One-third", "Half", "Two-thirds"], 1, "'one in every three mouthfuls'."),
      C("2. Why can cities be good for bees?", ["They are warmer.", "Plants flower at different times, so food lasts longer.", "There are more beekeepers.", "There are no pesticides at all."], 1, "Đoạn 2: plants that flower at different times → food for longer periods. Bài nói pesticide 'often lower', không phải 'không có'."),
      C("3. What is the purpose of Oslo's 'bee highway'?", ["To sell honey", "To help bees travel safely across the city", "To reduce traffic", "To study bee diseases"], 1, "'so that bees can travel safely from one area to another'."),
      C("4. Some scientists believe rooftop honeybee hives", ["are the best solution", "may harm wild bees", "should be banned in Oslo", "produce better honey"], 1, "'may actually harm wild bees by competing with them'."),
      G("5. Bee numbers have fallen because of pesticides, disease and the loss of wild ____.", ["flowers"], "'the loss of wild flowers on farmland'."),
      G("6. Oslo's network includes balconies, gardens and green ____.", ["roofs"], "'a chain of green roofs, balconies and gardens'."),
      G("7. Residents are asked to leave parts of their ____ uncut.", ["lawns"], "'leave parts of their lawns uncut'."),
      G("8. Some scientists think the priority should be planting more ____.", ["flowers"], "'the priority should be planting more flowers rather than adding more hives'."),
    ],
  },

  /* ============ TOEIC ============ */
  {
    id: "toeic-p5-3", exam: "toeic", skill: "reading", part: "Part 5", title: "Hoàn thành câu (Bộ 3)", minutes: 8,
    vi: "Chọn từ hoặc cụm từ đúng nhất để điền vào chỗ trống.",
    items: [
      C("Ms. Romero will be ____ for approving all expenses while the manager is away.", ["responsible", "responsibility", "responsibly", "respond"], 0, "Sau 'be' cần tính từ: responsible for (chịu trách nhiệm)."),
      C("The conference room must be booked at least two days in ____.", ["advance", "front", "early", "before"], 0, "Cụm cố định 'in advance' = trước."),
      C("Neither the sales team ____ the marketing team attended the workshop.", ["or", "nor", "and", "but"], 1, "Cấu trúc 'neither ... nor ...'."),
      C("Customers who ____ online before Friday will receive a ten percent discount.", ["register", "registers", "registering", "to register"], 0, "Chủ ngữ 'who' thay cho 'Customers' (số nhiều) → register."),
      C("The factory has increased production ____ the high demand for its products.", ["because", "due to", "although", "so that"], 1, "Sau chỗ trống là cụm danh từ → 'due to' (không dùng 'because' + danh từ)."),
      C("Please read the safety instructions ____ before using the machine.", ["care", "careful", "carefully", "caring"], 2, "Bổ nghĩa cho động từ 'read' → trạng từ carefully."),
      C("The new branch is expected to open ____ the end of the year.", ["at", "by", "in", "on"], 1, "'by the end of the year' = trước/chậm nhất cuối năm."),
      C("Mr. Chen has worked for the company ____ more than fifteen years.", ["since", "for", "during", "from"], 1, "'for + khoảng thời gian'."),
      C("All ____ must wear identification badges inside the building.", ["visit", "visited", "visitors", "visiting"], 2, "Sau 'All' cần danh từ số nhiều làm chủ ngữ: visitors."),
      C("The report was ____ detailed that it took two hours to read.", ["such", "so", "very", "too"], 1, "'so + tính từ + that' (quá ... đến nỗi)."),
      C("If the shipment ____ late, we will contact the customer immediately.", ["arrives", "will arrive", "arrived", "arriving"], 0, "Câu điều kiện loại 1: If + hiện tại đơn."),
      C("The museum offers free entry to students ____ a valid ID card.", ["with", "of", "at", "for"], 0, "'students with a valid ID card' = sinh viên có thẻ hợp lệ."),
    ],
  },
  {
    id: "toeic-p6-3", exam: "toeic", skill: "reading", part: "Part 6", title: "Hoàn thành đoạn văn: Thư mời sự kiện", minutes: 5,
    vi: "Đọc thư và chọn đáp án đúng cho mỗi chỗ trống (1)–(4).",
    passage: `Dear Mr. Okafor,

On behalf of the Riverside Business Association, I am delighted to (1) ____ you to our annual awards dinner, which will take place on Friday, 21 November, at the Grand Palace Hotel.

The evening will begin with a drinks reception at 7:00 p.m., (2) ____ by dinner and the awards ceremony. This year, we will present awards in six categories, including Best New Business and Community Champion.

(3) ____ You can reply by email or by calling our office at 555-0148. Please also let us know if you have any special (4) ____ requirements.

We very much hope you will be able to join us.

Kind regards,
Amelia Grant
Events Coordinator`,
    items: [
      C("(1)", ["invite", "invitation", "inviting", "invited"], 0, "Sau 'to' (be delighted to) cần động từ nguyên mẫu: invite."),
      C("(2)", ["following", "followed", "follows", "to follow"], 1, "Mệnh đề rút gọn bị động: 'followed by dinner' = tiếp theo là bữa tối."),
      C("(3)", ["Please confirm your attendance by 7 November.", "The hotel was built in 1920.", "Our association has a new logo.", "Last year's dinner was cancelled."], 0, "Câu sau nói cách trả lời (reply by email...) → câu trước phải yêu cầu xác nhận tham dự."),
      C("(4)", ["diet", "dietary", "dieting", "dietician"], 1, "Trước danh từ 'requirements' cần tính từ: dietary requirements (yêu cầu ăn uống)."),
    ],
  },
  {
    id: "toeic-p7-3", exam: "toeic", skill: "reading", part: "Part 7", title: "Đọc hiểu: Email và hóa đơn", minutes: 8,
    vi: "Đọc hai văn bản liên quan (email và hóa đơn) rồi trả lời câu hỏi. Một số câu cần kết hợp thông tin từ cả hai.",
    passage: `EMAIL
To: orders@sunrisestationery.com
From: p.nguyen@lotuscafe.vn
Date: 3 October
Subject: Order #5521

Hello,

I received my order this morning, thank you. However, there is a problem. I ordered 200 paper cups, but only 100 were delivered. Also, the invoice charges me for express delivery, but I chose standard delivery when I ordered.

Could you please send the missing cups and correct the invoice? We are opening a second café next week, so I need the cups by Friday.

Best regards,
Phuong Nguyen
Manager, Lotus Café

INVOICE – Sunrise Stationery
Order #5521 · Customer: Lotus Café

Item                       Quantity   Price
Paper cups (12 oz)         200        $40.00
Paper napkins (pack)       10         $15.00
Wooden stirrers (box)      5          $10.00
Express delivery           –          $12.00
TOTAL                                 $77.00`,
    items: [
      C("1. Why did Ms. Nguyen write the email?", ["To place a new order", "To report problems with an order", "To cancel an order", "To ask about prices"], 1, "Cô báo thiếu cốc và sai phí giao hàng."),
      C("2. How many paper cups were delivered?", ["50", "100", "200", "300"], 1, "'only 100 were delivered'."),
      C("3. Which charge on the invoice is incorrect?", ["$40.00", "$15.00", "$10.00", "$12.00"], 3, "Cô chọn giao thường nhưng bị tính 'Express delivery $12.00' → kết hợp email và hóa đơn."),
      C("4. Why does Ms. Nguyen need the cups by Friday?", ["A customer complained.", "A new café is opening.", "Prices will rise.", "The shop will close."], 1, "'We are opening a second café next week'."),
      C("5. If the invoice is corrected, what should the total be?", ["$53.00", "$65.00", "$77.00", "$89.00"], 1, "77 − 12 (phí express) = 65."),
    ],
  },
  {
    id: "toeic-p7-4", exam: "toeic", skill: "reading", part: "Part 7", title: "Đọc hiểu: Bài báo doanh nghiệp", minutes: 7,
    vi: "Đọc bài báo rồi trả lời câu hỏi.",
    passage: `GREENFIELD FOODS TO OPEN NEW DISTRIBUTION CENTRE

Greenfield Foods, the region's largest supplier of fresh vegetables to supermarkets, announced on Monday that it will open a new distribution centre in Westport next spring.

The 12,000-square-metre facility will allow the company to deliver produce to stores within 24 hours of harvest, compared with the current 48 hours. "Freshness is what our customers value most," said CEO Martin Hale. "This centre will cut our delivery times in half."

The project is expected to create around 150 jobs, mostly in warehouse operations and transport. Recruitment will begin in January, and the company plans to give priority to local residents.

Westport was chosen because of its location near the main highway and the port. However, some residents have raised concerns about the increase in truck traffic. The company has promised to build a new access road so that trucks do not pass through the town centre.`,
    items: [
      C("1. What is the article mainly about?", ["A new supermarket", "A company's new facility", "A road accident", "A change of CEO"], 1, "Bài nói về trung tâm phân phối mới."),
      C("2. How long does delivery currently take after harvest?", ["12 hours", "24 hours", "48 hours", "One week"], 2, "'compared with the current 48 hours'."),
      C("3. When will hiring start?", ["Next spring", "On Monday", "In January", "Next summer"], 2, "'Recruitment will begin in January'."),
      C("4. Why was Westport selected?", ["Land was cheap.", "It is close to a highway and a port.", "The CEO lives there.", "There are many farms."], 1, "'because of its location near the main highway and the port'."),
      C("5. What has the company promised to do?", ["Reduce prices", "Build a new access road", "Hire only drivers", "Close the town centre"], 1, "'promised to build a new access road'."),
    ],
  },

  /* ============ IELTS ============ */
  {
    id: "ielts-r3-1", exam: "ielts", skill: "reading", part: "Reading", title: "The science of habits", minutes: 20,
    vi: "Đọc bài và làm True/False/Not Given, chọn đáp án và hoàn thành câu (KHÔNG QUÁ HAI TỪ lấy từ bài).",
    passage: `A. Psychologists estimate that around forty percent of our daily actions are not the result of conscious decisions but of habits. Brushing our teeth, checking our phones and taking the same route to work are all carried out with very little thought. This is not a weakness: by automating routine behaviour, the brain saves energy for more demanding tasks.

B. Research describes habits as a loop made of three parts. First comes a cue, a signal such as a time of day, a place or a feeling. This triggers a routine, the behaviour itself. Finally, there is a reward, which tells the brain that the loop is worth remembering. Over time, the brain begins to expect the reward as soon as it notices the cue, which is why habits can feel so difficult to resist.

C. How long does it take to form a new habit? A popular claim says twenty-one days, but this figure has little scientific support. One study that followed volunteers trying to adopt behaviours such as drinking water after breakfast found that the time needed ranged from 18 to 254 days, with an average of around 66. Simple habits formed faster than complex ones, and missing a single day did not seriously affect the process.

D. Breaking a bad habit is often harder than building a good one, because the old loop does not disappear; it simply becomes less active. Experts therefore recommend keeping the cue and the reward but replacing the routine. A person who snacks when bored at work, for instance, might take a short walk instead, which also provides a break and a change of scene.

E. The environment also plays a powerful role. People who move house or change jobs often find it easier to change their habits, because many of the old cues have vanished. Small changes, such as keeping fruit on the kitchen table or leaving running shoes by the door, can make desired behaviour the easiest option.`,
    items: [
      C("1. Habits allow the brain to save energy for harder tasks.", TFNG, 0, "Đoạn A: 'the brain saves energy for more demanding tasks' → True."),
      C("2. Scientific research strongly supports the twenty-one-day rule.", TFNG, 1, "Đoạn C: 'this figure has little scientific support' → False."),
      C("3. Missing one day completely stopped volunteers from forming habits.", TFNG, 1, "'missing a single day did not seriously affect the process' → False."),
      C("4. Women formed habits faster than men in the study.", TFNG, 2, "Bài không so sánh nam và nữ → Not Given."),
      C("5. According to paragraph B, what is the correct order of the habit loop?", ["Reward, cue, routine", "Cue, routine, reward", "Routine, reward, cue", "Cue, reward, routine"], 1, "'First comes a cue ... triggers a routine ... Finally, there is a reward'."),
      C("6. What is the average time to form a habit in the study?", ["18 days", "21 days", "About 66 days", "254 days"], 2, "'with an average of around 66'."),
      C("7. To break a bad habit, experts suggest changing the", ["cue", "reward", "routine", "environment only"], 2, "Đoạn D: 'keeping the cue and the reward but replacing the routine'."),
      G("8. When a bad habit is broken, the old loop becomes less ____.", ["active"], "Đoạn D: 'it simply becomes less active'."),
      G("9. Moving house can help because many old ____ disappear.", ["cues"], "Đoạn E: 'many of the old cues have vanished'."),
      G("10. Leaving ____ by the door can encourage exercise.", ["running shoes"], "Đoạn E: 'leaving running shoes by the door'."),
    ],
  },
];

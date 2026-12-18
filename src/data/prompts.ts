// Speaking and writing tasks, written for Lexi. Exam-style tasks only follow the formats.
export type Level = "A1" | "A2" | "B1" | "B2";

export type WritingTask = {
  id: string; level: Level; type: string; title: string;
  task: string; vi: string; minWords: number; maxWords: number; sample: string;
};

export type SpeakingTask = {
  id: string; level: Level; part: string; question: string; vi: string; tips: string; sample: string;
};

export const WRITING: WritingTask[] = [
  {
    id: "w-myself", level: "A1", type: "Đoạn văn", title: "About me",
    task: "Write about yourself. Say your name, your age, where you live, your family and what you like doing.",
    vi: "Viết về bản thân: tên, tuổi, nơi sống, gia đình và sở thích.", minWords: 30, maxWords: 60,
    sample: "My name is Hoa and I am nineteen years old. I live in Da Nang with my parents and my younger brother. I am a student at a university. In my free time, I like reading books and going to the beach with my friends. I also love cooking for my family.",
  },
  {
    id: "w-room", level: "A1", type: "Đoạn văn", title: "My room",
    task: "Describe your bedroom. What is in it? What colour is it? Do you like it? Why?",
    vi: "Mô tả phòng ngủ của bạn: có gì trong phòng, màu gì, bạn có thích không và vì sao.", minWords: 30, maxWords: 60,
    sample: "My bedroom is small but very bright. The walls are light blue. There is a bed, a desk and a big window next to the desk. I have a lot of books on a shelf above my bed. I like my room because it is quiet and I can study there.",
  },
  {
    id: "w-weekend", level: "A2", type: "Đoạn văn", title: "Last weekend",
    task: "Write about what you did last weekend. Where did you go? Who were you with? Did you enjoy it?",
    vi: "Kể về cuối tuần vừa rồi: bạn đi đâu, với ai, có vui không.", minWords: 50, maxWords: 90,
    sample: "Last weekend I visited my grandparents in the countryside with my parents. On Saturday morning, we helped my grandfather in his garden and picked some vegetables. In the afternoon, my grandmother cooked a delicious lunch. On Sunday, I went fishing with my cousin, but we didn't catch anything! It was a relaxing weekend and I really enjoyed spending time with my family.",
  },
  {
    id: "w-email-friend", level: "A2", type: "Email", title: "An email to a friend",
    task: "Your friend is coming to visit your city next month. Write an email to your friend. Say where you will take them, what food they should try, and what they should bring.",
    vi: "Bạn của bạn sắp đến thăm thành phố của bạn. Viết email gợi ý nơi sẽ đưa bạn đi, món nên thử và nên mang theo gì.", minWords: 60, maxWords: 100,
    sample: "Hi Tom,\nI'm so happy you are coming next month! First, I will take you to the Old Quarter. We can walk around the lake and visit some small cafés. You must try bun cha, it's my favourite dish. We can also have egg coffee in the afternoon. The weather will be quite cold, so please bring a warm jacket and comfortable shoes.\nSee you soon,\nMinh",
  },
  {
    id: "w-complaint", level: "B1", type: "Email", title: "A complaint email",
    task: "You bought headphones online, but they arrived broken and late. Write an email to the shop. Explain the problem, say how you feel, and say what you want them to do.",
    vi: "Bạn mua tai nghe online nhưng giao trễ và bị hỏng. Viết email cho cửa hàng: nêu vấn đề, cảm nhận của bạn và yêu cầu cách giải quyết.", minWords: 100, maxWords: 150,
    sample: "Dear Sir or Madam,\nI am writing to complain about an order I placed on your website on 3 May (order number 48215). I ordered a pair of wireless headphones which were supposed to arrive within three days. However, they were delivered almost two weeks later. Even worse, when I opened the box, I found that the left earphone does not work at all.\nI am very disappointed, as I needed the headphones for an online course. I would like you to send me a replacement as soon as possible, or give me a full refund.\nI look forward to hearing from you.\nYours faithfully,\nLan Nguyen",
  },
  {
    id: "w-technology", level: "B1", type: "Đoạn văn ý kiến", title: "Phones at school",
    task: "Some people think students should not be allowed to use mobile phones at school. Do you agree? Give your opinion and reasons.",
    vi: "Có người cho rằng học sinh không nên được dùng điện thoại ở trường. Bạn có đồng ý không? Nêu ý kiến và lý do.", minWords: 100, maxWords: 150,
    sample: "In my opinion, students should be allowed to bring phones to school, but they should only use them at certain times. On the one hand, phones can be very distracting during lessons, and some students spend the whole break playing games instead of talking to their friends. On the other hand, phones are useful in an emergency, and they can help students look up information or use learning apps. Therefore, I think the best solution is clear rules: phones must be switched off in class, but students can use them during breaks or when the teacher asks them to.",
  },
  {
    id: "w-review", level: "B1", type: "Bài đánh giá", title: "A restaurant review",
    task: "Write a review of a restaurant or café you have visited recently. Describe the place, the food and the service, and say whether you would recommend it.",
    vi: "Viết bài đánh giá một nhà hàng hoặc quán cà phê bạn mới đến: không gian, đồ ăn, phục vụ và có nên giới thiệu không.", minWords: 100, maxWords: 150,
    sample: "Last Friday I had dinner at Little Saigon, a small family restaurant near the river. The place is simple but cosy, with wooden tables and soft music. I ordered grilled pork with rice and a fresh spring roll salad. The food was tasty and generous, although the soup was a little too salty for me. The staff were friendly and the dishes arrived quickly, even though the restaurant was busy. Prices are reasonable, about 150,000 dong per person. Overall, I would definitely recommend it to anyone looking for good home-style food.",
  },
  {
    id: "w-ielts-cities", level: "B2", type: "Kiểu IELTS Task 2", title: "Living in big cities",
    task: "More and more people are moving from the countryside to big cities. What are the reasons for this, and is it a positive or negative development?",
    vi: "Ngày càng nhiều người chuyển từ nông thôn lên thành phố lớn. Nguyên nhân là gì và đây là xu hướng tích cực hay tiêu cực?", minWords: 200, maxWords: 300,
    sample: "In many countries, young people are leaving rural areas in large numbers to settle in major cities. This essay will examine the main causes of this trend and argue that, although it brings economic benefits, it also creates serious problems.\nThe most important reason for urban migration is employment. Cities offer a far wider range of jobs, particularly in industry and services, and salaries are usually higher than in agriculture. In addition, cities provide better access to education and healthcare, which attracts families who want more opportunities for their children.\nThis movement has clear advantages. Workers can earn more and send money back to their home villages, and businesses benefit from a larger workforce. However, the disadvantages are significant. Rapid population growth puts pressure on housing, transport and public services, leading to traffic congestion and pollution. Meanwhile, the countryside loses its young people, and many villages are left with an ageing population.\nIn conclusion, people move to cities mainly for work and better services. While this can boost the economy, I believe it is largely a negative development unless governments invest in rural areas and plan urban growth more carefully.",
  },
  {
    id: "w-ielts-online", level: "B2", type: "Kiểu IELTS Task 2", title: "Online learning",
    task: "Some people believe that online courses will eventually replace traditional classrooms. To what extent do you agree or disagree?",
    vi: "Có người tin rằng khóa học online rồi sẽ thay thế lớp học truyền thống. Bạn đồng ý đến mức nào?", minWords: 200, maxWords: 300,
    sample: "Over the last decade, online education has grown dramatically, and some people predict that physical classrooms will soon disappear. While I accept that online courses will become increasingly important, I disagree that they will completely replace traditional schools.\nThere is no doubt that online learning has strong advantages. It allows learners to study at their own pace and from any location, which is ideal for working adults and people in remote areas. Furthermore, it is often cheaper, since students do not need to pay for travel or accommodation.\nNevertheless, classrooms offer things that are difficult to reproduce online. Young children in particular need face-to-face interaction to develop social skills and learn to cooperate. Teachers in a real classroom can also notice immediately when a student is confused or unmotivated. Finally, many practical subjects, such as science experiments or sports, require physical spaces and equipment.\nIn conclusion, online courses are likely to complement traditional education rather than replace it. A combination of the two, often called blended learning, seems to be the most effective approach for the future.",
  },
  {
    id: "w-routine", level: "A1", type: "Đoạn văn", title: "My daily routine",
    task: "Describe a normal weekday for you. What time do you get up? What do you do in the morning, afternoon and evening?",
    vi: "Mô tả một ngày bình thường của bạn: mấy giờ dậy, sáng, chiều, tối làm gì.", minWords: 30, maxWords: 60,
    sample: "I usually get up at six o'clock. I have breakfast with my family and then I go to work by motorbike. I work in an office from eight to five. In the evening, I cook dinner, watch TV and study English for thirty minutes. I go to bed at about eleven.",
  },
  {
    id: "w-thanks", level: "A2", type: "Tin nhắn / Thư ngắn", title: "A thank-you note",
    task: "A friend helped you move to a new apartment last weekend. Write a short note to thank them. Say what they did, how it helped you and invite them for dinner.",
    vi: "Một người bạn đã giúp bạn chuyển nhà cuối tuần trước. Viết thư ngắn cảm ơn: bạn ấy đã làm gì, giúp bạn thế nào, và mời bạn ấy ăn tối.", minWords: 50, maxWords: 80,
    sample: "Dear Linh,\nThank you so much for helping me move last Saturday. You carried all those heavy boxes and helped me put the furniture together. Without you, it would have taken me the whole weekend! My new apartment looks great now. I'd like to cook dinner for you next Friday to say thank you. Are you free?\nLove,\nMai",
  },
  {
    id: "w-toeic-request", level: "B1", type: "Email kiểu TOEIC Writing", title: "Reply to a customer",
    task: "You work at a hotel. A customer has emailed to ask whether the hotel has a meeting room for 15 people next month and whether lunch can be provided. Write a reply. Answer both questions and ask for ONE piece of information you need.",
    vi: "Bạn làm ở khách sạn. Khách hỏi có phòng họp cho 15 người vào tháng sau không và có phục vụ bữa trưa không. Viết email trả lời cả hai câu hỏi và hỏi lại MỘT thông tin bạn cần.", minWords: 80, maxWords: 130,
    sample: "Dear Mr. Evans,\nThank you for your interest in the Riverside Hotel. I am pleased to tell you that our Garden Room can comfortably seat up to 20 people, so it would be ideal for your group of 15. It has a projector and free Wi-Fi.\nWe can also provide lunch. We offer a buffet menu or a set menu, both including vegetarian options.\nCould you please let me know the exact date of your meeting so that I can check availability?\nBest regards,\nAnna Tran\nEvents Coordinator",
  },
  {
    id: "w-ielts-tourism", level: "B2", type: "Kiểu IELTS Task 2", title: "Tourism",
    task: "International tourism has brought enormous benefits to many places. At the same time, there is concern about its impact on local people and the environment. Do the disadvantages of international tourism outweigh the advantages?",
    vi: "Du lịch quốc tế mang lại nhiều lợi ích nhưng cũng gây lo ngại về tác động đến người dân địa phương và môi trường. Nhược điểm có lớn hơn ưu điểm không?", minWords: 250, maxWords: 320,
    sample: "International tourism has grown rapidly in recent decades, and while it brings significant economic benefits, it can also damage communities and natural environments. In my opinion, the advantages outweigh the disadvantages, provided that tourism is properly managed.\nThe most obvious benefit is economic. Tourism creates millions of jobs, not only in hotels and restaurants but also in transport, handicrafts and agriculture. In many developing regions, money from visitors funds new roads, airports and hospitals that also serve local residents. Tourism can also encourage people to preserve traditional culture, since festivals, crafts and historic buildings become attractions that bring income.\nOn the other hand, the problems are real. Popular destinations can become overcrowded, pushing up housing prices so that local people can no longer afford to live in their own neighbourhoods. Large numbers of visitors also produce waste and pollution, and fragile places such as coral reefs and mountains can be seriously damaged.\nHowever, these problems are largely the result of poor planning rather than tourism itself. Governments can limit visitor numbers at sensitive sites, introduce tourist taxes to pay for environmental protection, and control the conversion of homes into holiday rentals. Several destinations have already shown that such measures work.\nIn conclusion, although international tourism can harm local communities and the environment, its economic and cultural benefits are considerable. With careful regulation, I believe the advantages clearly outweigh the drawbacks.",
  },
];

export const SPEAKING: SpeakingTask[] = [
  { id: "s-free-time", level: "A1", part: "Giới thiệu bản thân", question: "What do you like to do in your free time?", vi: "Bạn thích làm gì vào thời gian rảnh?", tips: "Nói 2–3 câu: hoạt động, khi nào, vì sao thích.", sample: "In my free time, I like listening to music and playing badminton. I usually play badminton with my friends on Sunday mornings. It is fun and it helps me stay healthy." },
  { id: "s-hometown", level: "A1", part: "Giới thiệu bản thân", question: "Where are you from? Can you describe your hometown?", vi: "Bạn đến từ đâu? Hãy mô tả quê bạn.", tips: "Tên nơi, nó ở đâu, có gì đặc biệt.", sample: "I'm from Hue, a city in the centre of Vietnam. It is a quiet and beautiful city with a big river and many old buildings. The food there is quite spicy, and I really love it." },
  { id: "s-breakfast", level: "A1", part: "Thói quen hằng ngày", question: "What do you usually have for breakfast?", vi: "Bạn thường ăn gì vào bữa sáng?", tips: "Món ăn, ăn ở đâu, ăn với ai.", sample: "I usually have a bowl of pho or a banh mi for breakfast. On weekdays I eat quickly at a small shop near my office. On weekends, I have breakfast at home with my family." },
  { id: "s-best-friend", level: "A2", part: "Con người", question: "Tell me about your best friend.", vi: "Hãy kể về người bạn thân nhất của bạn.", tips: "Tên, quen nhau thế nào, người đó ra sao, hai bạn hay làm gì.", sample: "My best friend is called Lan. We met at high school about eight years ago. She is very kind and funny, and she always listens when I have a problem. We often go to the cinema together or try new cafés at the weekend." },
  { id: "s-last-holiday", level: "A2", part: "Trải nghiệm", question: "Tell me about your last holiday.", vi: "Hãy kể về kỳ nghỉ gần đây nhất của bạn.", tips: "Dùng thì quá khứ: đi đâu, với ai, làm gì, cảm thấy thế nào.", sample: "My last holiday was in Nha Trang last summer. I went there with my family for four days. We swam in the sea every morning and ate a lot of fresh seafood. It was very relaxing, and I would love to go back." },
  { id: "s-weather", level: "A2", part: "Thói quen hằng ngày", question: "What kind of weather do you like best? Why?", vi: "Bạn thích kiểu thời tiết nào nhất? Vì sao?", tips: "Kiểu thời tiết, lý do, bạn thường làm gì khi trời như vậy.", sample: "I like cool and sunny weather best, like in autumn. It's not too hot, so I can go for a walk or ride my bike around the lake. When it's very hot, I feel tired and I just want to stay inside." },
  { id: "s-technology", level: "B1", part: "Ý kiến", question: "How has technology changed the way people communicate?", vi: "Công nghệ đã thay đổi cách mọi người giao tiếp như thế nào?", tips: "Nêu 2 thay đổi, cho ví dụ, nói ý kiến tốt hay xấu.", sample: "Technology has made communication much faster and cheaper. For example, I can video call my cousin in Australia for free every week. However, I think people talk face to face less than before, and sometimes friends sit together but look at their phones instead of chatting." },
  { id: "s-learning-english", level: "B1", part: "Ý kiến", question: "Why are you learning English, and what is the most difficult part for you?", vi: "Vì sao bạn học tiếng Anh, và phần nào khó nhất với bạn?", tips: "Lý do, phần khó nhất, bạn làm gì để cải thiện.", sample: "I'm learning English mainly because I want to work for an international company. It will also help me travel and read more information online. The most difficult part for me is listening, because native speakers talk very fast. To improve, I try to watch English videos with subtitles every day." },
  { id: "s-describe-place", level: "B1", part: "Mô tả (kiểu IELTS Part 2)", question: "Describe a place in your city where you like to relax. Say where it is, what you do there, and why you like it.", vi: "Mô tả một nơi trong thành phố mà bạn thích đến để thư giãn: ở đâu, làm gì, vì sao thích.", tips: "Nói khoảng 1 phút, theo đủ 3 ý của đề.", sample: "I'd like to talk about a small park near my house. It's only five minutes from where I live, next to a lake. I usually go there in the early evening after work. I walk around the lake, listen to podcasts, or just sit on a bench and watch people doing exercise. I like it because it's peaceful and there are lots of trees, which is quite rare in my busy city. After half an hour there, I always feel calmer and ready for the next day." },
  { id: "s-work-from-home", level: "B2", part: "Thảo luận (kiểu IELTS Part 3)", question: "Do you think more people will work from home in the future? What are the advantages and disadvantages?", vi: "Bạn có nghĩ trong tương lai nhiều người sẽ làm việc tại nhà hơn không? Ưu và nhược điểm là gì?", tips: "Nêu quan điểm, 2 ưu điểm, 2 nhược điểm, kết luận.", sample: "Yes, I think working from home will become more common, especially in jobs that only need a computer. The main advantages are that people save time on commuting and can organise their day more flexibly. Companies can also save money on office space. On the other hand, working from home can be lonely, and it's harder to separate work from personal life. Some people also find it difficult to stay focused without colleagues around. So I believe a mix of office days and home days is probably the best solution." },
  { id: "s-environment", level: "B2", part: "Thảo luận (kiểu IELTS Part 3)", question: "Who should be responsible for protecting the environment: governments, companies or individuals?", vi: "Ai nên chịu trách nhiệm bảo vệ môi trường: chính phủ, doanh nghiệp hay mỗi người?", tips: "Đưa quan điểm rõ ràng, lý do và ví dụ cho từng bên.", sample: "In my view, all three have a role, but governments and companies have the greatest responsibility. Governments can pass laws, for example banning single-use plastic or taxing pollution, which change behaviour on a large scale. Companies produce most of the waste and emissions, so they need to invest in cleaner technology. Individuals matter too, because our choices, like using public transport or recycling, create demand for greener products. But without strong rules from the top, individual efforts alone won't be enough." },
  { id: "s-job", level: "A1", part: "Giới thiệu bản thân", question: "Do you work or are you a student?", vi: "Bạn đang đi làm hay đi học?", tips: "Công việc/ngành học, ở đâu, bạn có thích không.", sample: "I'm a student. I study accounting at a university in Ho Chi Minh City. I'm in my second year. I like my subject because I'm good at numbers, but sometimes the exams are quite difficult." },
  { id: "s-shopping", level: "A2", part: "Thói quen hằng ngày", question: "Do you prefer shopping online or in shops? Why?", vi: "Bạn thích mua sắm online hay ở cửa hàng? Vì sao?", tips: "Chọn một cách, đưa 2 lý do, có thể nói thêm khi nào bạn dùng cách còn lại.", sample: "I prefer shopping online because it saves time and I can compare prices easily. I often buy books and clothes on shopping apps. However, when I buy shoes, I like going to a shop because I need to try them on first." },
  { id: "s-childhood", level: "A2", part: "Trải nghiệm", question: "What did you like doing when you were a child?", vi: "Hồi nhỏ bạn thích làm gì?", tips: "Dùng thì quá khứ và 'used to'.", sample: "When I was a child, I used to play football with my neighbours every afternoon. We played in a small field behind my house until it got dark. I also loved reading comic books. Those were really happy days." },
  { id: "s-describe-person", level: "B1", part: "Mô tả (kiểu IELTS Part 2)", question: "Describe a person who has influenced you. Say who they are, how you know them, what they did, and why they influenced you.", vi: "Mô tả một người có ảnh hưởng đến bạn: là ai, bạn biết họ thế nào, họ đã làm gì và vì sao họ ảnh hưởng đến bạn.", tips: "Nói 1–2 phút, đủ 4 ý, có ví dụ cụ thể.", sample: "I'd like to talk about my high school English teacher, Ms. Hanh. She taught me for three years. What I remember most is that she never just taught grammar from the book. She brought English songs and films into class and encouraged us to speak even when we made mistakes. Before her classes, I was very shy and afraid of speaking English. Thanks to her, I became more confident, and that's actually the reason I decided to keep studying English after school. She showed me that learning can be fun." },
  { id: "s-cities-future", level: "B2", part: "Thảo luận (kiểu IELTS Part 3)", question: "How do you think cities will change in the next twenty years?", vi: "Bạn nghĩ các thành phố sẽ thay đổi thế nào trong 20 năm tới?", tips: "Nêu 2–3 dự đoán (giao thông, nhà ở, công nghệ), giải thích và cho ví dụ.", sample: "I think cities will change quite dramatically. First, transport will probably become cleaner, with more electric buses and metro lines, and perhaps fewer private cars in city centres. Second, because populations are growing, we'll likely see more high-rise apartments and smaller living spaces. Finally, technology will be everywhere, for example smart traffic lights that respond to traffic in real time. That said, I hope cities also create more green spaces, because people need places to relax." },
];

export const getWriting = (id: string) => WRITING.find((w) => w.id === id);
export const getSpeaking = (id: string) => SPEAKING.find((s) => s.id === id);

// keep lists ordered by level
WRITING.sort((a, b) => a.level.localeCompare(b.level));
SPEAKING.sort((a, b) => a.level.localeCompare(b.level));

// Listening & dictation lessons. All texts are original, written for Lexi
// (TOEIC/IELTS lessons only follow the exam formats; nothing is taken from real tests).
export type Line = { en: string; s?: "A" | "B"; say?: string };
export type Gen = "numbers" | "prices" | "time" | "phone" | "spelling";
export type Lesson = {
  id: string;
  cat: CatId;
  title: string;
  vi: string;
  level: "A1" | "A2" | "B1" | "B2";
  speakers?: [string, string];
  lines?: Line[];
  gen?: Gen;
};
export type CatId = "stories" | "conversations" | "toeic" | "ielts" | "numbers";

export const CATEGORIES: { id: CatId; icon: string; title: string; desc: string }[] = [
  { id: "stories", icon: "📖", title: "Truyện ngắn", desc: "Câu chuyện đời thường, câu ngắn rõ ràng" },
  { id: "conversations", icon: "💬", title: "Hội thoại", desc: "Hai người nói chuyện trong tình huống quen thuộc" },
  { id: "toeic", icon: "💼", title: "Kiểu TOEIC", desc: "Mô tả tranh, hỏi đáp, hội thoại công sở, thông báo" },
  { id: "ielts", icon: "🎓", title: "Kiểu IELTS", desc: "Điền thông tin, bài nói giới thiệu, bài giảng ngắn" },
  { id: "numbers", icon: "🔢", title: "Số và đánh vần", desc: "Số, giá tiền, giờ, số điện thoại, đánh vần tên. Mỗi lần làm là một đề mới" },
];

const story = (id: string, level: Lesson["level"], title: string, vi: string, text: string[]): Lesson =>
  ({ id, cat: "stories", level, title, vi, lines: text.map((en) => ({ en })) });

const talk = (id: string, cat: CatId, level: Lesson["level"], title: string, vi: string, speakers: [string, string], text: string[]): Lesson =>
  ({ id, cat, level, title, vi, speakers, lines: text.map((t, i) => ({ en: t, s: i % 2 === 0 ? "A" : "B" })) });

export const LESSONS: Lesson[] = [
  /* ---------------- Short stories ---------------- */
  story("my-morning", "A1", "My Morning", "Buổi sáng của tôi", [
    "My name is Lan and I live in Hanoi.",
    "I get up at six o'clock every day.",
    "First, I wash my face and brush my teeth.",
    "Then I eat a bowl of noodles with my family.",
    "My father drinks black coffee.",
    "My little brother drinks milk.",
    "At seven, I ride my bike to school.",
    "I like my mornings because they are calm.",
  ]),
  story("a-new-friend", "A1", "A New Friend", "Một người bạn mới", [
    "There is a new girl in my class.",
    "Her name is Mai and she is from Hue.",
    "She has long black hair and a big smile.",
    "On Monday, she sat next to me.",
    "We talked about our favorite books.",
    "She likes stories about animals.",
    "After school, we walked home together.",
    "Now Mai is my best friend.",
  ]),
  story("the-lost-cat", "A1", "The Lost Cat", "Con mèo đi lạc", [
    "Tom has a small white cat called Snow.",
    "One evening, Snow did not come home.",
    "Tom looked under the bed and in the garden.",
    "He asked his neighbors, but nobody saw her.",
    "Tom was very sad and could not sleep.",
    "The next morning, he heard a sound on the roof.",
    "It was Snow, and she was hungry.",
    "Tom gave her some fish and a big hug.",
  ]),
  story("rainy-saturday", "A2", "A Rainy Saturday", "Một ngày thứ Bảy mưa", [
    "We wanted to go to the beach on Saturday.",
    "But when we woke up, it was raining heavily.",
    "My sister was disappointed and stayed in bed.",
    "So I made pancakes for the whole family.",
    "After breakfast, we played board games in the living room.",
    "My dad won every game, which was a little annoying.",
    "In the afternoon, we watched an old movie together.",
    "In the end, it was one of the best days of the summer.",
  ]),
  story("grandmas-kitchen", "A2", "Grandma's Kitchen", "Căn bếp của bà", [
    "Every Sunday, I visit my grandmother in the countryside.",
    "Her kitchen always smells of ginger and fresh herbs.",
    "She never uses a recipe, but her food is always perfect.",
    "Last week, she taught me how to make spring rolls.",
    "My first rolls were too fat and they broke in the pan.",
    "Grandma laughed and showed me again, very slowly.",
    "By the end of the afternoon, mine looked almost like hers.",
    "I'm going to make them for my friends next weekend.",
  ]),
  story("the-wrong-bus", "A2", "The Wrong Bus", "Lên nhầm xe buýt", [
    "Yesterday I had an important exam at nine o'clock.",
    "I was in a hurry, so I jumped on the first bus I saw.",
    "After ten minutes, I didn't recognize any of the streets.",
    "I asked the driver, and he said I was going the wrong way.",
    "I got off and ran to the other side of the road.",
    "Luckily, a taxi was waiting at the corner.",
    "I arrived at the school with two minutes to spare.",
    "From now on, I will always check the bus number twice.",
  ]),
  story("the-job-interview", "B1", "The Job Interview", "Buổi phỏng vấn xin việc", [
    "Minh had been looking for a job for almost three months.",
    "Finally, a software company invited him for an interview.",
    "The night before, he practiced answering questions in front of a mirror.",
    "On the day of the interview, he arrived twenty minutes early.",
    "The manager asked him why he wanted to work for the company.",
    "Minh explained that he admired their apps and wanted to learn from experienced developers.",
    "He was nervous at first, but he soon began to relax.",
    "A week later, he received an email offering him the position.",
    "He called his parents immediately to share the good news.",
  ]),
  story("a-trip-to-da-lat", "B1", "A Trip to Da Lat", "Chuyến đi Đà Lạt", [
    "Last December, my friends and I decided to escape the busy city for a few days.",
    "We took an overnight bus and arrived in Da Lat just before sunrise.",
    "The air was so cold that we could see our breath.",
    "We spent the first morning walking around the lake and drinking hot soy milk.",
    "In the afternoon, we rented motorbikes and rode through the pine forests.",
    "At night, the market was full of people selling grilled food and warm clothes.",
    "I bought a thick scarf, even though I probably won't need it at home.",
    "It was a short trip, but it gave us exactly the rest we needed.",
  ]),
  story("learning-to-swim", "B1", "Learning to Swim", "Học bơi", [
    "I didn't learn to swim until I was twenty-five years old.",
    "As a child, I was afraid of deep water and always made excuses.",
    "Last year, a colleague persuaded me to join a class for adults.",
    "During the first lesson, I couldn't even put my face in the water.",
    "The instructor was patient and never made me feel embarrassed.",
    "Little by little, I learned to breathe properly and float on my back.",
    "After two months, I swam the whole length of the pool without stopping.",
    "Now I go swimming twice a week, and it has become my favorite way to relax.",
  ]),
  story("the-night-market", "B2", "The Night Market", "Chợ đêm", [
    "As soon as the sun sets, the quiet street in front of my apartment transforms completely.",
    "Vendors arrive on motorbikes loaded with folding tables, gas stoves and plastic stools.",
    "Within half an hour, the whole area is filled with the smell of grilled corn and sizzling seafood.",
    "Tourists wander slowly between the stalls, taking photos of everything they see.",
    "Local families, on the other hand, know exactly where they are going and rarely stop to look around.",
    "Bargaining is expected, although most prices are already surprisingly reasonable.",
    "By midnight, the crowds have disappeared and the street is swept clean.",
    "If you walked past the next morning, you would never guess what had happened there.",
  ]),

  /* ---------------- Conversations ---------------- */
  talk("at-the-bakery", "conversations", "A1", "At the Bakery", "Ở tiệm bánh", ["Customer", "Baker"], [
    "Good morning. Do you have any chocolate cake today?",
    "Yes, we do. Would you like a small one or a big one?",
    "A small one, please. How much is it?",
    "It's eight dollars.",
    "Can I also have two croissants?",
    "Of course. That's eleven dollars in total.",
    "Here you are. Thank you very much.",
    "You're welcome. Have a nice day!",
  ]),
  talk("where-is-the-library", "conversations", "A1", "Where Is the Library?", "Thư viện ở đâu?", ["Student", "Woman"], [
    "Excuse me. Is there a library near here?",
    "Yes, there is. It's on Green Street.",
    "How do I get there?",
    "Go straight and turn left at the bank.",
    "Is it far from here?",
    "No, it's only five minutes on foot.",
    "Is it open on Sundays?",
    "I think it closes at noon on Sundays.",
  ]),
  talk("weekend-plans", "conversations", "A2", "Making Weekend Plans", "Lên kế hoạch cuối tuần", ["Linh", "Sam"], [
    "Are you doing anything this weekend?",
    "Not really. I might just stay at home and rest.",
    "Do you want to go hiking with me on Sunday?",
    "That sounds fun. Where are you thinking of going?",
    "There's a nice trail about an hour outside the city.",
    "What time should we leave?",
    "Let's meet at the station at seven in the morning.",
    "Seven is a bit early, but okay. I'll bring some snacks.",
  ]),
  talk("at-the-doctors", "conversations", "A2", "At the Doctor's", "Đi khám bệnh", ["Doctor", "Patient"], [
    "Hello. What seems to be the problem?",
    "I've had a sore throat and a headache since Tuesday.",
    "Do you have a fever as well?",
    "Yes, I felt quite hot last night.",
    "Let me have a look. Open your mouth, please.",
    "Is it serious?",
    "No, it's just a bad cold. You need to rest and drink plenty of water.",
    "Should I take any medicine?",
    "Take these tablets twice a day after meals.",
    "Thank you, doctor.",
  ]),
  talk("booking-a-table", "conversations", "A2", "Booking a Table", "Đặt bàn nhà hàng", ["Receptionist", "Caller"], [
    "Good afternoon, Riverside Restaurant. How can I help you?",
    "Hi. I'd like to book a table for Friday evening.",
    "Certainly. How many people will there be?",
    "There will be six of us.",
    "What time would you like to come?",
    "Around half past seven, if possible.",
    "Let me check. Yes, we have a table by the window.",
    "Perfect. The booking is under the name Nguyen.",
    "Thank you. We'll see you on Friday.",
  ]),
  talk("returning-a-jacket", "conversations", "B1", "Returning a Jacket", "Đổi trả áo khoác", ["Customer", "Assistant"], [
    "Hi, I bought this jacket here last week, but I'd like to return it.",
    "Of course. Is there a problem with it?",
    "The zipper broke the second time I wore it.",
    "I'm sorry to hear that. Do you have the receipt?",
    "Yes, here it is.",
    "Would you prefer a refund, or would you like to exchange it for another one?",
    "I really like the style, so I'll take the same one in a different size if you have it.",
    "Let me check the storeroom. We should have a medium in stock.",
    "Great, thanks for your help.",
  ]),
  talk("problem-at-work", "conversations", "B1", "A Problem at Work", "Rắc rối ở chỗ làm", ["Anna", "David"], [
    "David, have you got a minute? I need to talk to you about the report.",
    "Sure. Is something wrong?",
    "The client called this morning. They said some of the figures don't match.",
    "Oh no. I must have used last month's data by mistake.",
    "That's what I thought. Can you fix it today?",
    "Yes, I'll correct it this afternoon and send it to you by four.",
    "Thanks. I'll let the client know they'll have the new version tomorrow.",
    "I'm really sorry about this. I'll double-check everything next time.",
  ]),
  talk("birthday-party", "conversations", "B1", "Planning a Birthday Party", "Lên kế hoạch tiệc sinh nhật", ["Jess", "Huy"], [
    "Mom's birthday is next Saturday. Should we organize a surprise party?",
    "Good idea, but we'll have to keep it secret. She always finds out everything.",
    "We could invite her friends from the choir and a few neighbors.",
    "How many people are we talking about?",
    "Maybe fifteen, including the family.",
    "Then the living room is big enough. I'll order the cake from her favorite bakery.",
    "And I'll ask Dad to take her shopping in the afternoon so we can decorate.",
    "Perfect. Let's make a list of everything we need tonight.",
  ]),

  /* ---------------- TOEIC-style (original) ---------------- */
  { ...story("toeic-photos-1", "A2", "Photographs 1", "Mô tả tranh 1", [
    "A man is typing on a laptop.",
    "Some people are waiting in line at a counter.",
    "A woman is watering plants on a balcony.",
    "Boxes have been stacked against a wall.",
    "Two workers are carrying a ladder.",
    "The chairs are arranged in a circle.",
    "A bicycle is parked next to a tree.",
    "Some documents are spread out on a desk.",
  ]), cat: "toeic" },
  { ...story("toeic-photos-2", "B1", "Photographs 2", "Mô tả tranh 2", [
    "A customer is trying on a pair of shoes.",
    "A ship is being loaded at the harbor.",
    "The woman is reaching for a file on the top shelf.",
    "Lights have been hung above the stage.",
    "Some passengers are boarding a train.",
    "A man is leaning against a railing.",
    "The road is being repaired by a group of workers.",
    "Several cups have been left on the table.",
  ]), cat: "toeic" },
  talk("toeic-qr-1", "toeic", "A2", "Question–Response 1", "Hỏi – đáp 1", ["Speaker 1", "Speaker 2"], [
    "Where should I put these boxes?",
    "In the storage room, please.",
    "When does the meeting start?",
    "At ten thirty, I believe.",
    "Who's in charge of the new project?",
    "Ms. Tran from the marketing team.",
    "Would you like some coffee?",
    "No, thanks. I've just had one.",
    "Why is the office so quiet today?",
    "Most people are at the conference.",
    "How long will the repairs take?",
    "About two weeks.",
  ]),
  talk("toeic-qr-2", "toeic", "B1", "Question–Response 2", "Hỏi – đáp 2", ["Speaker 1", "Speaker 2"], [
    "Have you sent the invoice to the client yet?",
    "I'm doing it right now.",
    "Didn't the printer get fixed last week?",
    "Yes, but it's broken again.",
    "Should we take a taxi or walk to the restaurant?",
    "It's only two blocks, so let's walk.",
    "Which supplier offered the lowest price?",
    "The one in Da Nang.",
    "Could you cover my shift on Thursday?",
    "Sorry, I'm already working that day.",
    "The new manager starts on Monday, doesn't she?",
    "That's what the email said.",
  ]),
  talk("toeic-office-talk", "toeic", "B1", "Short Conversation: The Conference Room", "Hội thoại công sở: Phòng họp", ["Woman", "Man"], [
    "Hi Ben, did you book the large conference room for tomorrow's training?",
    "I tried, but the sales department already reserved it for the whole day.",
    "That's a problem. We have twenty people coming.",
    "What about the room on the third floor? It holds about twenty-five.",
    "Does it have a projector?",
    "It does, but the screen is quite small. I can ask facilities to bring a bigger one.",
    "Please do. And could you order lunch for everyone as well?",
    "Sure. I'll send you the menu options before noon.",
  ]),
  { ...story("toeic-announcement", "B1", "Talk: Airport Announcement", "Bài nói: Thông báo ở sân bay", [
    "Good afternoon, passengers, and welcome to Terminal Two.",
    "Flight VN two-four-seven to Singapore has been delayed due to bad weather.",
    "The new departure time is five fifteen this afternoon.",
    "Boarding will now take place at gate twelve instead of gate eight.",
    "Passengers with small children may board first.",
    "Meal vouchers are available at the information desk near the main entrance.",
    "Please keep your boarding pass with you at all times.",
    "We apologize for the inconvenience and thank you for your patience.",
  ]), cat: "toeic" },

  /* ---------------- IELTS-style (original) ---------------- */
  talk("ielts-gym", "ielts", "A2", "Section 1: Joining a Gym", "Phần 1: Đăng ký phòng gym", ["Receptionist", "Customer"], [
    "Good morning, City Fitness. How can I help?",
    "Hi, I'd like to become a member. Could you tell me about the options?",
    "Sure. The standard membership is thirty-five dollars a month.",
    "Does that include the swimming pool?",
    "No, the pool is only included in the premium plan, which is fifty dollars.",
    "I'll take the premium one. What information do you need?",
    "Can I have your full name, please?",
    "It's Sarah Kwan. That's K-W-A-N.",
    "And your phone number?",
    "It's zero seven seven, four five two, nine one six.",
    "When would you like to start?",
    "From the first of March, if that's possible.",
  ]),
  talk("ielts-hotel", "ielts", "B1", "Section 1: A Hotel Booking", "Phần 1: Đặt phòng khách sạn", ["Clerk", "Guest"], [
    "Sea View Hotel, this is Mark speaking.",
    "Hello, I'm calling to book a room for three nights from the twelfth of July.",
    "Certainly. Would you like a single or a double room?",
    "A double, please, preferably with a balcony.",
    "We have one available on the fourth floor. It's ninety-five pounds per night, including breakfast.",
    "That's fine. Is there parking at the hotel?",
    "Yes, there's a car park behind the building, and it costs ten pounds a day.",
    "Great. Could you also arrange an airport pick-up?",
    "Of course. What time does your flight land?",
    "At eight forty in the evening.",
  ]),
  { ...story("ielts-museum", "B1", "Section 2: Museum Tour", "Phần 2: Giới thiệu bảo tàng", [
    "Welcome to the Riverside Museum, and thank you for joining today's tour.",
    "The museum was originally a cotton factory, built in eighteen ninety.",
    "It was converted into a museum about thirty years ago.",
    "On the ground floor, you'll find our collection of old machines and tools.",
    "The first floor is dedicated to the lives of the workers and their families.",
    "Please note that photography is allowed, but flash is not.",
    "The café on the top floor has a wonderful view of the river.",
    "The tour will finish in the gift shop at around eleven fifteen.",
  ]), cat: "ielts" },
  { ...story("ielts-lecture-sleep", "B2", "Section 4: A Lecture on Sleep", "Phần 4: Bài giảng về giấc ngủ", [
    "Today I'd like to look at why sleep is so important for learning.",
    "For a long time, scientists believed the brain was mostly inactive during sleep.",
    "We now know that this is far from true.",
    "During deep sleep, the brain appears to replay and organize information from the day.",
    "In one study, students who slept after studying remembered significantly more than those who stayed awake.",
    "Interestingly, even a short nap of around twenty minutes produced a measurable benefit.",
    "However, the use of phones late at night can delay sleep and reduce its quality.",
    "So the advice for students is simple: protect your sleep, especially before an exam.",
  ]), cat: "ielts" },

  /* ---------------- More lessons (added) ---------------- */
  story("lost-phone", "A2", "The Lost Phone", "Chiếc điện thoại bị mất", [
    "Last Friday, I left my phone on the bus.",
    "I only noticed when I got home and wanted to call my mother.",
    "I felt terrible because all my photos were on it.",
    "My sister called my number from her phone.",
    "A kind woman answered and said she had found it under a seat.",
    "She lived near the bus station, so we met there the next morning.",
    "I wanted to give her some money, but she refused.",
    "So I bought her a big box of chocolates instead.",
  ]),
  story("first-job", "B1", "My First Job", "Công việc đầu tiên", [
    "When I was eighteen, I got my first job as a waiter in a busy seafood restaurant.",
    "On my first evening, I dropped a whole tray of glasses in front of the customers.",
    "I was so embarrassed that I wanted to quit immediately.",
    "But the manager just laughed and told me that everyone breaks something on their first day.",
    "Over the next few months, I learned how to stay calm when the restaurant was full.",
    "I also learned to remember long orders without writing them down.",
    "The pay wasn't great, but the tips were surprisingly good.",
    "Looking back, that job taught me more about people than any class at school.",
  ]),
  story("moving-city", "B1", "Moving to a New City", "Chuyển đến thành phố mới", [
    "Two years ago, I moved from a small town to Ho Chi Minh City for university.",
    "At first, everything seemed too loud, too fast and too crowded.",
    "I didn't know anyone, and I spent most weekends alone in my room.",
    "Then a classmate invited me to join a volunteer group that cleans up the river banks.",
    "Through the group, I met people from all over the country.",
    "Now I know the best places to eat cheap noodles and the quietest coffee shops to study in.",
    "I still miss my hometown, especially my mother's cooking.",
    "But this city has slowly become my second home.",
  ]),
  story("plastic-free", "B2", "A Month Without Plastic", "Một tháng không dùng nhựa", [
    "Last March, I decided to spend an entire month without buying any single-use plastic.",
    "I expected it to be a minor inconvenience, but it turned out to be surprisingly difficult.",
    "Almost everything in the supermarket, from fruit to toothbrushes, came wrapped in plastic.",
    "I ended up shopping at the local market, where I could bring my own bags and containers.",
    "Some sellers looked at me strangely at first, but most were happy to help.",
    "The biggest challenge was takeaway coffee, so I started carrying a reusable cup everywhere.",
    "By the end of the month, my rubbish bin was almost empty.",
    "I haven't been perfect since then, but the experiment permanently changed the way I shop.",
  ]),
  talk("doctor-visit", "conversations", "A2", "At the Doctor's", "Đi khám bác sĩ", ["Doctor", "Minh"], [
    "Good morning. What seems to be the problem?",
    "I've had a sore throat and a headache for three days.",
    "Do you have a fever as well?",
    "Yes, a little. It was thirty-eight degrees last night.",
    "Let me have a look. Open your mouth, please.",
    "Is it serious, doctor?",
    "No, it's just a bad cold. Drink plenty of water and get some rest.",
    "Thank you. Should I take any medicine?",
  ]),
  talk("flat-share", "conversations", "B1", "Sharing a Flat", "Ở ghép", ["Kim", "Tuan"], [
    "Tuan, can we talk about the kitchen? There were dirty dishes in the sink again this morning.",
    "Sorry, I got home really late last night and I was too tired to wash them.",
    "I understand, but it's the third time this week.",
    "You're right. Maybe we should make a cleaning schedule.",
    "Good idea. I could do the kitchen on Mondays and Thursdays.",
    "And I'll take the bathroom and take out the rubbish.",
    "Let's stick it on the fridge so we don't forget.",
    "Deal. And I'll wash those dishes right now.",
  ]),
  talk("career-advice", "conversations", "B2", "Career Advice", "Lời khuyên nghề nghiệp", ["Mentor", "Lan"], [
    "So, Lan, you said you're thinking about changing careers?",
    "Yes. I've been an accountant for five years, but I'd really like to work in data analysis.",
    "That's actually a natural move. You already work with numbers every day.",
    "True, but I don't have any programming experience.",
    "Then I'd start with an online course in Python or SQL, just a few hours a week.",
    "Should I quit my job to study full-time?",
    "I wouldn't. Try to use data skills in your current role first, so you can build a portfolio.",
    "That makes sense. It feels less risky that way.",
  ]),
  talk("news-discussion", "conversations", "B2", "Discussing the News", "Bàn về tin tức", ["Sam", "Hoa"], [
    "Did you see the news about the new metro line? They've delayed it again.",
    "Yes, apparently it's now going to open next year at the earliest.",
    "It's frustrating. The traffic is getting worse every month.",
    "I agree, but large projects like that almost always take longer than planned.",
    "Maybe, but I think the city should have been more honest from the beginning.",
    "That's a fair point. They kept promising dates they couldn't meet.",
    "Still, once it's finished, it'll make a huge difference to commuters.",
    "Definitely. I just hope I'm not retired by then!",
  ]),
  { ...story("toeic-voicemail", "B1", "Talk: Voicemail Message", "Bài nói: Tin nhắn thoại", [
    "Hi, this is Karen from Delta Office Supplies, returning your call.",
    "You asked about ordering fifty ergonomic chairs for your new office.",
    "I'm happy to confirm that we have them in stock in black and grey.",
    "Because it's a large order, we can offer you a twelve percent discount.",
    "Delivery would take about five working days.",
    "We can also send a technician to assemble the chairs at no extra cost.",
    "Please call me back at 555-0136 before Friday to confirm the colour.",
    "Thanks, and have a great day.",
  ]), cat: "toeic" },
  { ...story("toeic-meeting", "B1", "Talk: Staff Meeting", "Bài nói: Họp nhân viên", [
    "Good morning, everyone. I'll keep this meeting short.",
    "First, the new customer database will go live next Monday.",
    "Training sessions will be held on Wednesday and Thursday afternoon.",
    "Please sign up for one of them by the end of today.",
    "Second, the parking lot will be repainted this weekend.",
    "On Monday, please use the visitor spaces on the east side of the building.",
    "Finally, congratulations to the sales team for exceeding their target this quarter.",
    "There will be a small celebration in the cafeteria on Friday at four.",
  ]), cat: "toeic" },
  { ...story("ielts-accommodation", "A2", "Section 1: Booking a Homestay", "Phần 1: Đặt chỗ ở homestay", [
    "Good afternoon, Green Leaf Homestay. How can I help you?",
    "I'd like to book a room for two weeks, starting on the fifteenth of July.",
    "Certainly. Could I have your full name, please?",
    "It's Daniel Fischer. That's F-I-S-C-H-E-R.",
    "Would you prefer a single room or a double room?",
    "A single room, please, with breakfast and dinner included.",
    "That will be two hundred and ten pounds per week.",
    "Could you give me a contact number in case we need to reach you?",
  ]), cat: "ielts" },
  { ...story("ielts-lecture-cities", "B2", "Section 4: Green Cities", "Phần 4: Thành phố xanh", [
    "In today's lecture, we'll examine how cities can adapt to rising temperatures.",
    "Urban areas are often several degrees warmer than the surrounding countryside.",
    "This effect, known as the urban heat island, is caused largely by concrete and asphalt.",
    "These materials absorb heat during the day and release it slowly at night.",
    "One effective solution is to increase the number of trees along streets.",
    "Trees provide shade and cool the air as water evaporates from their leaves.",
    "Some cities are also painting roofs white to reflect sunlight back into the sky.",
    "Next week, we'll compare the costs and benefits of these different approaches.",
  ]), cat: "ielts" },

  /* ---------------- More lessons (batch 2) ---------------- */
  story("rainy-day", "A1", "A Rainy Day", "Một ngày mưa", [
    "Today it is raining all day.",
    "I can't go to the park with my friends.",
    "I stay at home with my little brother.",
    "We watch a funny film on TV.",
    "Then we make pancakes with our mother.",
    "My brother puts too much sugar on his pancake.",
    "In the evening, the rain stops.",
    "We go outside and see a beautiful rainbow.",
  ]),
  story("new-neighbour", "A2", "Our New Neighbour", "Người hàng xóm mới", [
    "A new family moved into the house next to ours last week.",
    "On Sunday, my mother made a cake and we took it to them.",
    "The father is a doctor, and the mother teaches music.",
    "They have a son who is the same age as me.",
    "His name is Khoa, and he loves playing chess.",
    "We played three games and he won all of them.",
    "Now we walk to school together every morning.",
    "I'm really happy they moved here.",
  ]),
  story("cooking-class", "B1", "The Cooking Class", "Lớp học nấu ăn", [
    "For my birthday, my friends gave me a ticket to an Italian cooking class.",
    "I was a bit nervous because I can hardly boil an egg.",
    "There were eight of us in the class, and the chef was very patient.",
    "First, we learned how to make fresh pasta using only flour, eggs and a little salt.",
    "My pasta was too thick at first, but the chef showed me how to roll it more thinly.",
    "Then we made a simple tomato sauce with garlic and fresh basil.",
    "At the end, we all sat down together and ate what we had cooked.",
    "It was delicious, and I've already made it twice at home.",
  ]),
  story("marathon", "B2", "Running My First Marathon", "Chạy marathon đầu tiên", [
    "A year ago, I could barely run five kilometres without stopping.",
    "So when a colleague suggested we sign up for a marathon, I laughed.",
    "Somehow, she persuaded me, and we started training four mornings a week.",
    "The hardest part wasn't the distance but getting out of bed at five o'clock.",
    "By the day of the race, I had run more than eight hundred kilometres in total.",
    "Around kilometre thirty, my legs felt like stone and I seriously considered giving up.",
    "Then I saw my family at the side of the road, holding a sign with my name on it.",
    "I crossed the finish line four hours and forty minutes later, exhausted but incredibly proud.",
  ]),
  talk("booking-trip", "conversations", "A2", "Booking a Trip", "Đặt chuyến du lịch", ["Agent", "Mai"], [
    "Good morning. How can I help you?",
    "I'd like to book a trip to Da Lat for two people next weekend.",
    "Would you prefer to travel by bus or by plane?",
    "By bus, please. It's cheaper.",
    "There's a sleeper bus on Friday night at ten o'clock.",
    "That's perfect. How much is it?",
    "It's three hundred thousand dong per person, one way.",
    "Great. Can I also book a hotel near the lake?",
  ]),
  talk("returning-item", "conversations", "B1", "Returning a Jacket", "Trả lại áo khoác", ["Assistant", "Nga"], [
    "Hello. Can I help you?",
    "Yes, I bought this jacket here last week, but the zip is already broken.",
    "I'm sorry to hear that. Do you have the receipt?",
    "Yes, here it is. I'd like to exchange it for a new one, please.",
    "Unfortunately, we don't have that colour in your size any more.",
    "Oh no. Could I get a refund instead?",
    "Of course. The money will go back onto your card within three days.",
    "Thank you, that's fine.",
  ]),
  talk("team-project", "conversations", "B2", "A Team Project", "Dự án nhóm", ["Linh", "Mark"], [
    "Mark, I'm a bit worried about our deadline. We still haven't finished the market research.",
    "I know. The survey results came in later than expected.",
    "Do you think we should ask the manager for an extension?",
    "I'd rather not, unless there's really no alternative.",
    "Then maybe we could divide the analysis between us and work on it over the weekend.",
    "That sounds reasonable. I'll take the customer interviews, and you can handle the statistics.",
    "Fine. Let's meet on Monday morning to put everything together.",
    "Agreed. If we stay focused, we should just about make it.",
  ]),
  { ...story("toeic-weather", "B1", "Talk: Weather Report", "Bài nói: Bản tin thời tiết", [
    "Good evening, and here's the weather for the weekend.",
    "Saturday will start cloudy, with a chance of light showers in the morning.",
    "By the afternoon, the clouds will clear and temperatures will reach twenty-eight degrees.",
    "On Sunday, however, a storm is expected to arrive from the coast.",
    "Heavy rain and strong winds could cause delays on the roads.",
    "If you're planning to travel, we recommend leaving on Saturday instead.",
    "The storm should pass by Monday morning.",
    "Stay tuned for our next update at nine o'clock.",
  ]), cat: "toeic" },
  { ...story("ielts-library", "B1", "Section 2: Library Tour", "Phần 2: Giới thiệu thư viện", [
    "Welcome to the university library. I'll give you a quick overview before you start using it.",
    "On the ground floor, you'll find the help desk, the café and the printing area.",
    "The first floor is our main study area, and group discussions are allowed there.",
    "If you need complete silence, please go to the second floor.",
    "Students can borrow up to ten books at a time for three weeks.",
    "Books can be renewed online, unless another student has requested them.",
    "Laptops are available to borrow for four hours from the help desk.",
    "The library is open twenty-four hours a day during the exam period.",
  ]), cat: "ielts" },
  { ...story("ielts-lecture-memory", "B2", "Section 4: Memory and Smell", "Phần 4: Trí nhớ và khứu giác", [
    "Today we're going to look at the connection between smell and memory.",
    "Many people report that a particular smell can suddenly bring back a vivid childhood memory.",
    "This is sometimes called the Proust effect, after the French writer who described it.",
    "Scientists believe the effect is linked to the structure of the brain.",
    "Signals from the nose travel directly to areas involved in emotion and memory.",
    "Other senses, such as sight and hearing, take a less direct route.",
    "This may explain why memories triggered by smell often feel more emotional.",
    "Some care homes now use familiar smells to help patients with memory loss.",
  ]), cat: "ielts" },

  /* ---------------- Numbers & spelling (generated each time) ---------------- */
  { id: "numbers", cat: "numbers", level: "A1", title: "Numbers", vi: "Số đếm", gen: "numbers" },
  { id: "prices", cat: "numbers", level: "A1", title: "Prices", vi: "Giá tiền", gen: "prices" },
  { id: "time", cat: "numbers", level: "A1", title: "Times and Dates", vi: "Giờ và ngày tháng", gen: "time" },
  { id: "phone", cat: "numbers", level: "A2", title: "Phone Numbers", vi: "Số điện thoại", gen: "phone" },
  { id: "spelling", cat: "numbers", level: "A2", title: "Spelling Names", vi: "Đánh vần tên", gen: "spelling" },
];

export const getLesson = (id: string) => LESSONS.find((l) => l.id === id);

/* ---------- generated lessons ---------- */
const rnd = (n: number) => Math.floor(Math.random() * n);
const pick = <T,>(a: T[]) => a[rnd(a.length)];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const NAMES = ["Baker", "Wilson", "Taylor", "Morgan", "Fisher", "Hughes", "Carter", "Patel", "Nguyen", "Tran", "Pham", "Le", "Hoang", "Garcia", "Kim", "Lopez", "Jensen", "Murphy", "Walsh", "Okafor"];
const FIRST = ["Emma", "James", "Linh", "Oliver", "Sophie", "Daniel", "Hana", "Lucas", "Mia", "Ryan", "Chloe", "Anh", "Peter", "Grace"];
const ordinal = (d: number) => d + (d % 10 === 1 && d !== 11 ? "st" : d % 10 === 2 && d !== 12 ? "nd" : d % 10 === 3 && d !== 13 ? "rd" : "th");

export function generate(gen: Gen): Line[] {
  const out: Line[] = [];
  for (let i = 0; i < 8; i++) {
    if (gen === "numbers") {
      const n = pick([rnd(20) + 1, rnd(90) + 10, rnd(900) + 100, rnd(9000) + 1000]);
      out.push({ en: pick([`There are ${n} students in the school.`, `The room number is ${n}.`, `I have read ${n} pages.`, `The bridge is ${n} meters long.`]) });
    } else if (gen === "prices") {
      const d = rnd(200) + 1, c = rnd(100);
      const cents = c ? `.${String(c).padStart(2, "0")}` : "";
      out.push({ en: pick([`The ticket costs $${d}${cents}.`, `It's $${d}${cents} for two.`, `The total is $${d}${cents}.`]) });
    } else if (gen === "time") {
      const h = rnd(12) + 1, m = pick([0, 5, 15, 20, 30, 45, 50]);
      const t = `${h}:${String(m).padStart(2, "0")}`;
      out.push(i % 2 === 0
        ? { en: `The train leaves at ${t}.`, say: `The train leaves at ${m === 0 ? `${h} o'clock` : t}.` }
        : { en: `The meeting is on ${pick(DAYS)}, ${pick(MONTHS)} ${ordinal(rnd(28) + 1)}.` });
    } else if (gen === "phone") {
      const digits = "0" + pick(["9", "8", "3", "7"]) + Array.from({ length: 8 }, () => rnd(10)).join("");
      const groups = [digits.slice(0, 4), digits.slice(4, 7), digits.slice(7)];
      const spoken = groups.map((g) => g.split("").map((x) => (x === "0" ? "zero" : x)).join(" ")).join(", ");
      out.push({ en: `My number is ${groups.join(" ")}.`, say: `My number is ${spoken}.` });
    } else {
      const name = i % 2 === 0 ? pick(NAMES) : pick(FIRST);
      out.push({ en: name, say: `${i % 2 === 0 ? "My surname is" : "My first name is"} ${name}. That's ${name.toUpperCase().split("").join(", ")}.` });
    }
  }
  return out;
}

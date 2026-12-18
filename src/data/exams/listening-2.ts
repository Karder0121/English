// Listening sets, batch 2. All scripts and questions are original, written for Lexi.
import type { ExamSet, ChoiceItem, GapItem } from "./index";

const C = (q: string, options: string[], answer: number, explain: string): ChoiceItem => ({ kind: "choice", q, options, answer, explain });
const G = (q: string, answer: string[], explain: string): GapItem => ({ kind: "gap", q, answer, explain });
const P2 = (question: string, opts: [string, string, string], answer: number, explain: string): ChoiceItem => ({
  kind: "choice", q: "Nghe và chọn A, B hoặc C.", options: ["A", "B", "C"], answer, explain, hideOptions: true,
  audio: [{ s: "A", en: question }, { s: "B", en: `A. ${opts[0]}` }, { s: "B", en: `B. ${opts[1]}` }, { s: "B", en: `C. ${opts[2]}` }],
});

export const LISTENING_MORE2: ExamSet[] = [
  {
    id: "toeic-p2-3", exam: "toeic", skill: "listening", part: "Part 2", title: "Hỏi – đáp (Bộ 3)", minutes: 6,
    vi: "Nghe câu hỏi và ba câu đáp A, B, C (không in trên đề). Chọn câu đáp phù hợp nhất.",
    items: [
      P2("Where is the nearest post office?", ["Two blocks from here.", "I posted it yesterday.", "At eight o'clock."], 0, "Where → nơi chốn."),
      P2("How long will the renovation take?", ["About three weeks.", "It's very modern.", "In the lobby."], 0, "How long → khoảng thời gian."),
      P2("Isn't Mr. Green supposed to be here today?", ["He called in sick.", "The green one, please.", "Yes, it's here."], 0, "Hỏi về sự vắng mặt → giải thích lý do 'He called in sick'."),
      P2("Would you rather meet in the morning or the afternoon?", ["The morning works better for me.", "Yes, I would.", "We met last week."], 0, "Câu hỏi lựa chọn → chọn một."),
      P2("Who should I give these receipts to?", ["To the accounting office.", "Yes, I received them.", "Thirty dollars."], 0, "Who → đưa cho ai/bộ phận nào."),
      P2("The client wants to change the delivery date.", ["Let me check our schedule.", "It was delivered.", "A new client."], 0, "Câu trần thuật → phản hồi hợp lý: kiểm tra lịch."),
      P2("Why is the parking lot so full today?", ["There's a job fair in the building.", "I park on the street.", "Yes, it's full."], 0, "Why → lý do."),
      P2("Do you know whose jacket this is?", ["I think it's Sarah's.", "It's a nice colour.", "I don't need one."], 0, "Hỏi sở hữu → 'It's Sarah's'."),
      P2("When are the quarterly results being announced?", ["At the end of the week.", "They're very good.", "In the board room."], 0, "When → thời gian."),
      P2("Let's order some pizza for the team.", ["Good idea, I'm starving.", "The team won.", "I ordered a laptop."], 0, "Lời đề nghị 'Let's...' → đồng ý."),
    ],
  },
  {
    id: "toeic-p3-5", exam: "toeic", skill: "listening", part: "Part 3", title: "Hội thoại: chuyển văn phòng", minutes: 4,
    vi: "Nghe hội thoại rồi trả lời 3 câu hỏi.",
    audio: [
      { s: "A", en: "Peter, have you heard? Our department is moving to the new building on Elm Street next month." },
      { s: "B", en: "Yes, I saw the email. I'm actually looking forward to it. The new offices are much bigger." },
      { s: "A", en: "True, but it's further from the train station. It'll add about twenty minutes to my commute." },
      { s: "B", en: "The company is providing a free shuttle bus from the station every fifteen minutes, though." },
      { s: "A", en: "Oh, I didn't know that. That makes a big difference. I'll check the timetable on the intranet." },
    ],
    items: [
      C("1. What are the speakers discussing?", ["A new client", "An office move", "A train delay", "A job offer"], 1, "'Our department is moving to the new building'."),
      C("2. What is the woman concerned about?", ["The office size", "A longer commute", "Parking costs", "Her new manager"], 1, "'It'll add about twenty minutes to my commute'."),
      C("3. What will the woman probably do next?", ["Buy a car", "Check a shuttle timetable", "Call the station", "Write an email"], 1, "'I'll check the timetable on the intranet'."),
    ],
  },
  {
    id: "toeic-p4-3", exam: "toeic", skill: "listening", part: "Part 4", title: "Bài nói: hướng dẫn chuyến tham quan nhà máy", minutes: 4,
    vi: "Nghe bài nói rồi trả lời 3 câu hỏi.",
    audio: [
      { s: "N", en: "Good morning and welcome to the Sunfield Juice factory. My name is Alan, and I'll be your guide today." },
      { s: "N", en: "Before we begin, please put on the safety glasses and hairnets you received at the entrance." },
      { s: "N", en: "First, we'll visit the area where fresh oranges are washed and sorted. Then you'll see our bottling line, which fills over ten thousand bottles an hour." },
      { s: "N", en: "Please don't touch any of the machines. At the end of the tour, about forty-five minutes from now, you're invited to taste our new mango juice in the visitor centre." },
    ],
    items: [
      C("1. Who is the speaker?", ["A factory manager", "A tour guide", "A farmer", "A safety inspector"], 1, "'I'll be your guide today'."),
      C("2. What are visitors asked to wear?", ["Gloves and boots", "Safety glasses and hairnets", "Helmets", "Name badges"], 1, "'put on the safety glasses and hairnets'."),
      C("3. What will happen at the end of the tour?", ["Visitors will buy oranges.", "Visitors will try a new product.", "Visitors will watch a film.", "Visitors will meet the owner."], 1, "'taste our new mango juice'."),
    ],
  },
  {
    id: "ielts-l2-2", exam: "ielts", skill: "listening", part: "Section 2", title: "Giới thiệu lễ hội ẩm thực", minutes: 7,
    vi: "Nghe bài giới thiệu và điền thông tin (KHÔNG QUÁ HAI TỪ VÀ/HOẶC MỘT SỐ).",
    audio: [
      { s: "N", en: "Hello everyone, and thanks for tuning in to City Radio. I'm here to tell you about this year's Riverside Food Festival." },
      { s: "N", en: "The festival runs for three days, from Friday the ninth to Sunday the eleventh of August, in Victoria Park." },
      { s: "N", en: "This year there will be more than sixty food stalls, representing over twenty countries." },
      { s: "N", en: "A new feature is the cookery tent, where well-known chefs will give live demonstrations every hour." },
      { s: "N", en: "Entry is free, but if you'd like to join one of the cooking classes, you'll need to book online, and each class costs fifteen pounds." },
      { s: "N", en: "Because parking near the park is very limited, we strongly recommend coming by tram. Line four stops right at the main gate." },
      { s: "N", en: "And finally, please bring your own water bottle. There are free refill stations, as we're trying to reduce plastic waste." },
    ],
    items: [
      G("The festival is held in ____ Park.", ["victoria"], "'in Victoria Park'."),
      G("Number of food stalls: more than ____", ["60", "sixty"], "'more than sixty food stalls'."),
      G("New this year: the cookery ____", ["tent"], "'A new feature is the cookery tent'."),
      G("Cooking classes cost £____ each.", ["15", "fifteen"], "'each class costs fifteen pounds'."),
      G("Best way to travel: by ____", ["tram"], "'we strongly recommend coming by tram'."),
      G("Visitors should bring their own water ____", ["bottle"], "'bring your own water bottle'."),
    ],
  },
  {
    id: "ielts-l4-1", exam: "ielts", skill: "listening", part: "Section 4", title: "Bài giảng: lịch sử của muối", minutes: 8,
    vi: "Nghe bài giảng và hoàn thành ghi chú (CHỈ MỘT TỪ).",
    audio: [
      { s: "N", en: "Today's lecture is about salt, a substance we now take for granted but which has shaped human history." },
      { s: "N", en: "Before refrigeration, salt was the main way to preserve food, especially meat and fish, for long journeys and for the winter." },
      { s: "N", en: "Because it was so valuable, salt was heavily taxed by many governments. In some regions it was even used as a form of money." },
      { s: "N", en: "The English word 'salary' is often said to come from the Latin word for salt, although historians now question this story." },
      { s: "N", en: "Salt was traditionally produced in two ways: by evaporating sea water in shallow pools, or by mining it from underground deposits." },
      { s: "N", en: "Trade routes developed to transport it. In West Africa, for example, salt from the desert was exchanged for gold, sometimes weight for weight." },
      { s: "N", en: "Today, only a small percentage of the salt produced is used in food. Most of it goes to the chemical industry, and a large amount is spread on roads in winter to melt ice." },
    ],
    items: [
      G("Before refrigeration, salt was used to ____ food.", ["preserve"], "'the main way to preserve food'."),
      G("Governments often placed a high ____ on salt.", ["tax"], "'heavily taxed' → a high tax."),
      G("Historians now doubt the link between salt and the word '____'.", ["salary"], "'The English word salary ... historians now question this story'."),
      G("Salt can be produced by evaporating sea water or by ____.", ["mining"], "'or by mining it from underground deposits'."),
      G("In West Africa, salt was traded for ____.", ["gold"], "'exchanged for gold'."),
      G("Most salt today is used by the ____ industry.", ["chemical"], "'Most of it goes to the chemical industry'."),
      G("In winter, salt is spread on roads to melt ____.", ["ice"], "'to melt ice'."),
    ],
  },
];

// More listening sets (TOEIC / IELTS formats). All scripts and questions are original, written for Lexi.
import type { ExamSet, ChoiceItem, GapItem } from "./index";

const C = (q: string, options: string[], answer: number, explain: string): ChoiceItem => ({ kind: "choice", q, options, answer, explain });
const G = (q: string, answer: string[], explain: string): GapItem => ({ kind: "gap", q, answer, explain });
const P2 = (question: string, opts: [string, string, string], answer: number, explain: string): ChoiceItem => ({
  kind: "choice", q: "Nghe và chọn A, B hoặc C.", options: ["A", "B", "C"], answer, explain, hideOptions: true,
  audio: [{ s: "A", en: question }, { s: "B", en: `A. ${opts[0]}` }, { s: "B", en: `B. ${opts[1]}` }, { s: "B", en: `C. ${opts[2]}` }],
});

export const LISTENING_MORE: ExamSet[] = [
  {
    id: "toeic-p2-2", exam: "toeic", skill: "listening", part: "Part 2", title: "Hỏi – đáp (Bộ 2)", minutes: 6,
    vi: "Nghe câu hỏi và ba câu đáp A, B, C (không in trên đề). Chọn câu đáp phù hợp nhất.",
    items: [
      P2("What time does the bank close today?", ["At the corner of Main Street.", "At four thirty.", "I opened an account."], 1, "What time → giờ: 'At four thirty'."),
      P2("Who will lead the training workshop?", ["Mr. Davis from human resources.", "Next Tuesday.", "It was very useful."], 0, "Who → người."),
      P2("How much does the new printer cost?", ["About three hundred dollars.", "It prints in colour.", "Two pages per minute."], 0, "How much → giá tiền."),
      P2("Did you get the email about the schedule change?", ["Yes, I read it this morning.", "The schedule is on the wall.", "I'll change my shoes."], 0, "Câu hỏi Yes/No → 'Yes, I read it'."),
      P2("Why don't we take a taxi to the airport?", ["That's a good idea.", "The airport is new.", "Because I was late."], 0, "'Why don't we...' là lời đề nghị, không hỏi lý do → đồng ý."),
      P2("Which hotel are you staying at?", ["For three nights.", "The one near the station.", "Yes, it's very comfortable."], 1, "Which → chọn cái nào: 'The one near the station'."),
      P2("Where can I find the conference schedule?", ["It's posted on our website.", "It starts at nine.", "About two hundred people."], 0, "Where → nơi: 'on our website'."),
      P2("You've been to Tokyo before, haven't you?", ["Yes, twice for business.", "The flight is ten hours.", "I'd like a ticket."], 0, "Câu hỏi đuôi → xác nhận: 'Yes, twice'."),
      P2("When will the new manager start?", ["Ms. Clark will.", "At the beginning of next month.", "In the sales department."], 1, "When → thời gian."),
      P2("Could you print twenty copies of this agenda?", ["Sure, I'll do it now.", "The agenda was long.", "It's twenty dollars."], 0, "Lời nhờ → 'Sure, I'll do it now'."),
    ],
  },
  {
    id: "toeic-p3-3", exam: "toeic", skill: "listening", part: "Part 3", title: "Hội thoại: sửa máy photocopy", minutes: 4,
    vi: "Nghe hội thoại rồi trả lời 3 câu hỏi.",
    audio: [
      { s: "A", en: "Hi, Ken. The photocopier on our floor keeps jamming. I've tried to fix it twice this morning." },
      { s: "B", en: "That machine is almost ten years old. I'll call the repair company, but they usually can't come the same day." },
      { s: "A", en: "The problem is I need to copy forty handbooks for the new employees by two o'clock." },
      { s: "B", en: "In that case, use the machine in the accounting department on the fifth floor. Just ask Maria for the access code." },
      { s: "A", en: "Great, I'll go up there now. Thanks, Ken." },
    ],
    items: [
      C("1. What is the problem?", ["A computer is broken.", "A photocopier keeps jamming.", "The lights are off.", "A meeting was cancelled."], 1, "'The photocopier on our floor keeps jamming'."),
      C("2. What does the woman need to copy?", ["Contracts", "Handbooks for new staff", "Meeting notes", "Invoices"], 1, "'forty handbooks for the new employees'."),
      C("3. What will the woman do next?", ["Call a repair company", "Go to the fifth floor", "Buy a new machine", "Wait for Ken"], 1, "'I'll go up there now' (máy ở tầng năm)."),
    ],
  },
  {
    id: "toeic-p3-4", exam: "toeic", skill: "listening", part: "Part 3", title: "Hội thoại: đặt bàn cho khách", minutes: 4,
    vi: "Nghe hội thoại rồi trả lời 3 câu hỏi.",
    audio: [
      { s: "B", en: "Lakeside Restaurant, good afternoon." },
      { s: "A", en: "Hello, I'd like to reserve a table for eight people this Thursday evening. It's a business dinner with some clients." },
      { s: "B", en: "Certainly. We have a private room available at seven thirty. Would that work?" },
      { s: "A", en: "Perfect. One of our guests is vegetarian. Do you have vegetarian options?" },
      { s: "B", en: "Yes, our chef can prepare a special menu. I'll just need a name and a phone number for the booking." },
    ],
    items: [
      C("1. Why is the woman calling?", ["To order food for delivery", "To make a reservation", "To apply for a job", "To complain about a meal"], 1, "'I'd like to reserve a table'."),
      C("2. How many people will attend?", ["Four", "Six", "Eight", "Ten"], 2, "'a table for eight people'."),
      C("3. What does the woman ask about?", ["Parking", "Vegetarian food", "Prices", "Live music"], 1, "'Do you have vegetarian options?'"),
    ],
  },
  {
    id: "toeic-p4-1", exam: "toeic", skill: "listening", part: "Part 4", title: "Bài nói: tin nhắn thoại", minutes: 4,
    vi: "Nghe một người nói (tin nhắn thoại) rồi trả lời 3 câu hỏi.",
    audio: [
      { s: "N", en: "Hello, this is Rachel Moore from Bright Smile Dental Clinic, calling for Mr. Thomas Reed." },
      { s: "N", en: "I'm calling about your appointment this Wednesday at ten a.m. Unfortunately, Dr. Patel will be attending a conference that day, so we need to reschedule." },
      { s: "N", en: "We have openings on Thursday at nine or Friday at three in the afternoon." },
      { s: "N", en: "Please call us back at 555-0177 to let us know which time suits you. If neither works, we'll be happy to find another time next week. Thank you." },
    ],
    items: [
      C("1. Why is the speaker calling?", ["To confirm an appointment", "To change an appointment", "To ask for payment", "To offer a job"], 1, "'we need to reschedule'."),
      C("2. Why is Dr. Patel unavailable?", ["She is sick.", "She is on holiday.", "She is attending a conference.", "She has moved clinics."], 2, "'will be attending a conference'."),
      C("3. What is the listener asked to do?", ["Visit the clinic", "Send an email", "Call the clinic back", "Pay online"], 2, "'Please call us back at 555-0177'."),
    ],
  },
  {
    id: "toeic-p4-2", exam: "toeic", skill: "listening", part: "Part 4", title: "Bài nói: thông báo trong cửa hàng", minutes: 4,
    vi: "Nghe thông báo rồi trả lời 3 câu hỏi.",
    audio: [
      { s: "N", en: "Attention, shoppers. Thank you for shopping at Valley Home Store." },
      { s: "N", en: "For the next two hours only, all kitchen appliances, including coffee machines and blenders, are thirty percent off." },
      { s: "N", en: "Also, members of our Home Club receive free delivery on any purchase over one hundred dollars." },
      { s: "N", en: "Not a member yet? Joining is free. Just visit the customer service desk next to the main entrance. Please note that the store will close early today, at six p.m., for stocktaking." },
    ],
    items: [
      C("1. What products are on sale?", ["Furniture", "Kitchen appliances", "Clothing", "Garden tools"], 1, "'all kitchen appliances ... are thirty percent off'."),
      C("2. What do Home Club members receive?", ["A free gift", "Free delivery on large purchases", "Extra discounts", "Early opening hours"], 1, "'free delivery on any purchase over one hundred dollars'."),
      C("3. Why will the store close early?", ["For a holiday", "For repairs", "For stocktaking", "For a staff meeting"], 2, "'close early today ... for stocktaking' (kiểm kê)."),
    ],
  },
  {
    id: "ielts-l1-2", exam: "ielts", skill: "listening", part: "Section 1", title: "Thuê xe đạp du lịch", minutes: 8,
    vi: "Nghe cuộc gọi và điền vào phiếu (KHÔNG QUÁ HAI TỪ VÀ/HOẶC MỘT SỐ).",
    audio: [
      { s: "B", en: "Good morning, City Cycle Hire. How can I help?" },
      { s: "A", en: "Hi, I'd like to hire two bikes for this weekend." },
      { s: "B", en: "Sure. Can I take your name, please?" },
      { s: "A", en: "It's Laura Benson. That's B-E-N-S-O-N." },
      { s: "B", en: "Thank you. Would you like standard bikes or electric bikes?" },
      { s: "A", en: "Electric, please. We're planning to ride up to the lighthouse, and I hear it's quite steep." },
      { s: "B", en: "It is. Electric bikes are twenty-five pounds per day each. So for Saturday and Sunday, that's one hundred pounds in total." },
      { s: "A", en: "That's fine. Do we need to bring anything?" },
      { s: "B", en: "Just some photo ID, like a driving licence. Helmets are included, but if you want a child seat, that's five pounds extra." },
      { s: "A", en: "No, it's just two adults. What time can we collect them?" },
      { s: "B", en: "We open at eight thirty. And please return them by six p.m. on Sunday." },
      { s: "A", en: "Great. And your address is on Harbour Road, isn't it?" },
      { s: "B", en: "That's right, number forty-two, opposite the ferry terminal." },
    ],
    items: [
      G("Customer surname: ____", ["benson"], "Cô đánh vần B-E-N-S-O-N."),
      G("Type of bike: ____", ["electric", "electric bike", "electric bikes"], "'Electric, please'."),
      G("Reason: route to the lighthouse is very ____", ["steep"], "'I hear it's quite steep'."),
      G("Total cost: £____", ["100", "one hundred"], "25 × 2 xe × 2 ngày = 100 bảng."),
      G("Bring: photo ID, e.g. a driving ____", ["licence", "license"], "'like a driving licence'."),
      G("Return by: 6 p.m. on ____", ["sunday"], "'return them by six p.m. on Sunday'."),
      G("Shop address: 42 Harbour Road, opposite the ____ terminal", ["ferry"], "'opposite the ferry terminal'."),
    ],
  },
  {
    id: "ielts-l3-1", exam: "ielts", skill: "listening", part: "Section 3", title: "Hai sinh viên bàn bài thuyết trình", minutes: 8,
    vi: "Nghe hai sinh viên thảo luận về bài tập nhóm rồi chọn đáp án đúng.",
    audio: [
      { s: "A", en: "So, Tom, we need to decide on a topic for our presentation on urban transport. Any ideas?" },
      { s: "B", en: "I was thinking about bike-sharing schemes. There's a lot of data available, and our city launched one last year." },
      { s: "A", en: "That's true, but I'm worried that half the class will choose the same topic. What about electric scooters? They're more controversial." },
      { s: "B", en: "Good point. And there's the debate about safety on pavements. We could interview people on campus." },
      { s: "A", en: "I like that. A short survey would give us original data, which the tutor said would earn extra marks." },
      { s: "B", en: "How many people should we ask? I'd say at least fifty." },
      { s: "A", en: "Let's aim for eighty, so we have enough if some answers aren't usable. I can design the questions this week." },
      { s: "B", en: "Then I'll research the regulations in other countries. I know Paris banned rental scooters, so that's a useful case." },
      { s: "A", en: "Great. Shall we meet again on Thursday to put the slides together?" },
      { s: "B", en: "Thursday's difficult for me. How about Friday afternoon in the library?" },
      { s: "A", en: "Friday works. See you then." },
    ],
    items: [
      C("1. Why does the woman reject bike-sharing as a topic?", ["There is not enough data.", "Many other students may choose it.", "The tutor does not like it.", "It is too controversial."], 1, "'I'm worried that half the class will choose the same topic'."),
      C("2. What topic do they finally choose?", ["Bike-sharing", "Electric scooters", "Public buses", "Car parking"], 1, "Họ đồng ý chọn xe scooter điện."),
      C("3. Why do they decide to do a survey?", ["It is required.", "It is quick.", "Original data earns extra marks.", "The tutor will help."], 2, "'original data, which the tutor said would earn extra marks'."),
      C("4. How many people will they try to survey?", ["50", "60", "80", "100"], 2, "'Let's aim for eighty'."),
      C("5. What will Tom research?", ["Survey questions", "Regulations in other countries", "Scooter prices", "Accident statistics on campus"], 1, "'I'll research the regulations in other countries'."),
      C("6. When will they meet next?", ["Thursday morning", "Thursday afternoon", "Friday afternoon", "Saturday"], 2, "'How about Friday afternoon' – 'Friday works'."),
    ],
  },
];

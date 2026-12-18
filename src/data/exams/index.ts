// IELTS / TOEIC practice sets. Everything here is written for Lexi: the sets follow the
// official task formats, but no question or text is taken from real exams or prep books.

export type Speaker = "A" | "B" | "N"; // N = narrator / single speaker
export type Line = { s: Speaker; en: string };

export type ChoiceItem = {
  kind: "choice";
  q: string;            // question, or sentence with ____ for a blank
  options: string[];
  answer: number;
  explain: string;      // Vietnamese explanation
  audio?: Line[];       // per-question audio (TOEIC Part 2)
  hideOptions?: boolean; // options are only heard (TOEIC Part 2)
};
export type GapItem = {
  kind: "gap";
  q: string;            // text with ____
  answer: string[];     // accepted answers (lower case)
  explain: string;
};
export type Item = ChoiceItem | GapItem;

export type ExamSet = {
  id: string;
  exam: "toeic" | "ielts" | "general";
  skill: "listening" | "reading" | "grammar";
  part: string;         // e.g. "Part 5"
  title: string;
  vi: string;           // instructions in Vietnamese
  minutes: number;      // suggested time
  passage?: string;     // reading text (paragraphs separated by blank lines)
  audio?: Line[];       // listening script, read by browser voices
  items: Item[];
};

const C = (q: string, options: string[], answer: number, explain: string): ChoiceItem => ({ kind: "choice", q, options, answer, explain });
const G = (q: string, answer: string[], explain: string): GapItem => ({ kind: "gap", q, answer, explain });
const TFNG = ["True", "False", "Not Given"];
const P2 = (question: string, opts: [string, string, string], answer: number, explain: string): ChoiceItem => ({
  kind: "choice", q: "Nghe và chọn A, B hoặc C.", options: ["A", "B", "C"], answer, explain, hideOptions: true,
  audio: [{ s: "A", en: question }, { s: "B", en: `A. ${opts[0]}` }, { s: "B", en: `B. ${opts[1]}` }, { s: "B", en: `C. ${opts[2]}` }],
});

import { READING_MORE } from "./reading-1";
import { LISTENING_MORE } from "./listening-1";
import { READING_MORE2 } from "./reading-2";
import { LISTENING_MORE2 } from "./listening-2";
import { GRAMMAR_SETS } from "../grammar";

export const EXAMS: ExamSet[] = [
  /* ===================== TOEIC ===================== */
  {
    id: "toeic-p2-1", exam: "toeic", skill: "listening", part: "Part 2", title: "Hỏi – đáp (Question–Response)", minutes: 6,
    vi: "Mỗi câu bạn nghe một câu hỏi và ba câu đáp A, B, C (không in trên đề). Chọn câu đáp phù hợp nhất. Bấm 🔊 để nghe.",
    items: [
      P2("When does the training session start?", ["In the main conference room.", "At nine thirty tomorrow.", "Yes, I trained for it."], 1, "Hỏi When → cần thời gian: 'At nine thirty tomorrow'. A trả lời nơi chốn, C lặp âm 'train' để gây nhiễu."),
      P2("Who's in charge of the new marketing campaign?", ["Ms. Patel from the sales team.", "It was quite expensive.", "The campaign starts in May."], 0, "Hỏi Who → cần người: 'Ms. Patel'."),
      P2("Where should I put these boxes?", ["They're very heavy.", "Next to the printer, please.", "About twenty of them."], 1, "Hỏi Where → nơi chốn: 'Next to the printer'."),
      P2("Why was the flight delayed?", ["Because of the bad weather.", "Gate fourteen.", "I'd prefer a window seat."], 0, "Hỏi Why → lý do: 'Because of the bad weather'."),
      P2("Would you like me to send you the report?", ["Yes, that would be helpful.", "It's a monthly report.", "I sent it last week."], 0, "Lời đề nghị 'Would you like me to...' → đồng ý/từ chối: 'Yes, that would be helpful'."),
      P2("Haven't you finished the budget yet?", ["The budget is too small.", "Almost, I just need to check the figures.", "Yes, I'll buy it."], 1, "Câu hỏi phủ định vẫn trả lời theo thực tế: 'Almost...' (sắp xong)."),
      P2("How often do you visit the factory?", ["By train.", "About twice a month.", "For three hours."], 1, "How often → tần suất: 'twice a month'. A là phương tiện (How), C là khoảng thời gian (How long)."),
      P2("Should we order lunch now or wait for Mr. Kim?", ["Let's wait a few more minutes.", "I had a sandwich.", "He's from Seoul."], 0, "Câu hỏi lựa chọn → chọn một trong hai: 'Let's wait'."),
      P2("The printer on the third floor isn't working.", ["I'll call the technician.", "Three copies, please.", "It's on the fourth floor."], 0, "Câu trần thuật báo sự cố → phản hồi hợp lý: gọi kỹ thuật viên."),
      P2("Can you help me set up the projector?", ["It's a new project.", "Sure, I'll be right there.", "The meeting went well."], 1, "Lời nhờ vả 'Can you help me...' → 'Sure, I'll be right there'. A gây nhiễu bằng 'project'."),
    ],
  },
  {
    id: "toeic-p3-1", exam: "toeic", skill: "listening", part: "Part 3", title: "Hội thoại: đặt phòng họp", minutes: 4,
    vi: "Nghe một đoạn hội thoại giữa hai người rồi trả lời 3 câu hỏi. Bạn có thể đọc câu hỏi trước khi nghe.",
    audio: [
      { s: "A", en: "Hi, Daniel. I'd like to book the large meeting room for Thursday afternoon. We have clients visiting from Singapore." },
      { s: "B", en: "Let me check. Hmm, the large room is already reserved on Thursday by the finance department. But the small room on the second floor is free." },
      { s: "A", en: "The small room only seats six people, and there will be ten of us. Is the large room available on Friday morning instead?" },
      { s: "B", en: "Yes, it's free all morning on Friday. Shall I book it from nine to twelve?" },
      { s: "A", en: "That's perfect. I'll email the clients to let them know about the change." },
    ],
    items: [
      C("What is the woman trying to do?", ["Hire new staff", "Reserve a room", "Plan a trip to Singapore", "Prepare a budget"], 1, "Câu đầu: 'I'd like to book the large meeting room' → đặt phòng."),
      C("Why is the small room not suitable?", ["It is too expensive.", "It is being repaired.", "It is too small for the group.", "It has no projector."], 2, "'The small room only seats six people, and there will be ten of us'."),
      C("What will the woman probably do next?", ["Contact the clients", "Call the finance department", "Cancel the meeting", "Visit the second floor"], 0, "'I'll email the clients to let them know about the change'."),
    ],
  },
  {
    id: "toeic-p3-2", exam: "toeic", skill: "listening", part: "Part 3", title: "Hội thoại: đơn hàng bị chậm", minutes: 4,
    vi: "Nghe một đoạn hội thoại rồi trả lời 3 câu hỏi.",
    audio: [
      { s: "B", en: "Good morning, Harper Office Supplies. How can I help you?" },
      { s: "A", en: "Hello. I ordered fifty boxes of printer paper last Monday, and they still haven't arrived. My order number is 4-8-2-7." },
      { s: "B", en: "I'm sorry about that. I can see that your order left our warehouse yesterday, but the delivery company had a problem with one of its trucks." },
      { s: "A", en: "We really need the paper by tomorrow. We're printing materials for a conference." },
      { s: "B", en: "I understand. I'll arrange express delivery at no extra cost, so it will reach you before ten tomorrow morning." },
    ],
    items: [
      C("Why is the woman calling?", ["To place a new order", "To ask about a late delivery", "To complain about the price", "To cancel a conference"], 1, "Cô ấy đặt hàng từ thứ Hai nhưng 'still haven't arrived'."),
      C("What caused the problem?", ["A mistake in the order", "Bad weather", "A problem with a truck", "A shortage of paper"], 2, "'the delivery company had a problem with one of its trucks'."),
      C("What does the man offer to do?", ["Give a full refund", "Send a larger order", "Provide free express delivery", "Call the conference organizer"], 2, "'I'll arrange express delivery at no extra cost'."),
    ],
  },
  {
    id: "toeic-p5-1", exam: "toeic", skill: "reading", part: "Part 5", title: "Hoàn thành câu (Bộ 1)", minutes: 8,
    vi: "Chọn từ hoặc cụm từ đúng nhất để điền vào chỗ trống. Mỗi câu nên làm trong khoảng 30 giây.",
    items: [
      C("All employees must submit their travel expenses ____ the end of the month.", ["by", "until", "since", "during"], 0, "'by + thời điểm' = trước hạn chót. 'until' chỉ hành động kéo dài đến lúc đó."),
      C("The new software is ____ easier to use than the old version.", ["very", "much", "more", "most"], 1, "Nhấn mạnh so sánh hơn dùng 'much/far + easier'. Không dùng 'very' trước so sánh hơn."),
      C("Ms. Lopez was promoted because of her ____ performance last year.", ["impress", "impressive", "impression", "impressively"], 1, "Trước danh từ 'performance' cần tính từ: impressive."),
      C("Please ____ the attached form and return it to the reception desk.", ["complete", "completion", "completely", "completing"], 0, "Câu mệnh lệnh 'Please + V nguyên mẫu'."),
      C("The meeting has been postponed ____ the manager is out of town.", ["because of", "although", "because", "despite"], 2, "Sau chỗ trống là mệnh đề (S + V) → 'because'. 'because of/despite' + danh từ."),
      C("Our sales ____ by 15 percent since we launched the online store.", ["increase", "increased", "have increased", "will increase"], 2, "'since + mốc thời gian' → thì hiện tại hoàn thành."),
      C("Neither the manager ____ her assistant was available to answer questions.", ["or", "nor", "and", "but"], 1, "Cấu trúc 'neither ... nor ...'."),
      C("Visitors are asked to sign in ____ entering the building.", ["before", "prior", "ago", "previous"], 0, "'before + V-ing'. 'prior' phải đi với 'to': prior to entering."),
      C("The company offers a ____ salary and excellent benefits.", ["compete", "competition", "competitive", "competitively"], 2, "Trước danh từ 'salary' cần tính từ: competitive (cạnh tranh)."),
      C("Mr. Tanaka asked ____ to review the contract before signing it.", ["we", "our", "us", "ours"], 2, "Sau động từ 'asked' cần tân ngữ: us."),
      C("The conference room is ____ for meetings of up to twenty people.", ["suitable", "suitably", "suit", "suitability"], 0, "Sau 'is' cần tính từ: suitable for."),
      C("If the shipment ____ late, we will contact the customer immediately.", ["arrive", "arrives", "arrived", "will arrive"], 1, "Câu điều kiện loại 1: If + hiện tại đơn; chủ ngữ số ít → arrives."),
    ],
  },
  {
    id: "toeic-p5-2", exam: "toeic", skill: "reading", part: "Part 5", title: "Hoàn thành câu (Bộ 2)", minutes: 8,
    vi: "Chọn từ hoặc cụm từ đúng nhất để điền vào chỗ trống.",
    items: [
      C("The factory will be closed ____ the national holiday.", ["while", "during", "when", "among"], 1, "'during + danh từ' (trong suốt khoảng thời gian). 'while' + mệnh đề."),
      C("Applicants ____ have at least three years of experience in sales.", ["should", "should be", "should to", "should being"], 0, "Động từ khuyết thiếu + V nguyên mẫu: should have."),
      C("The report was written ____ by the research team.", ["careful", "carefully", "care", "caring"], 1, "Bổ nghĩa cho động từ 'was written' cần trạng từ: carefully."),
      C("This is the ____ hotel in the city, with over 800 rooms.", ["large", "larger", "largest", "most large"], 2, "'the + so sánh nhất': the largest."),
      C("Ms. Chen, ____ joined the company in 2019, now leads the design team.", ["which", "who", "whom", "whose"], 1, "Đại từ quan hệ chỉ người, làm chủ ngữ: who."),
      C("Customers can ____ their orders online at any time.", ["track", "tracks", "tracking", "tracked"], 0, "Sau 'can' dùng động từ nguyên mẫu: track."),
      C("We need to hire more staff ____ we can meet the growing demand.", ["so that", "in order", "such as", "as well"], 0, "'so that + mệnh đề' = để mà. 'in order' phải đi với 'to + V'."),
      C("The price of the tickets ____ lunch and a guided tour.", ["include", "includes", "including", "are included"], 1, "Chủ ngữ chính 'The price' số ít → includes."),
      C("Please read the safety instructions ____ before using the machine.", ["thorough", "thoroughly", "thoroughness", "more thorough"], 1, "Bổ nghĩa cho động từ 'read' → trạng từ thoroughly."),
      C("The manager was pleased ____ the results of the customer survey.", ["at", "with", "to", "for"], 1, "'pleased with something' = hài lòng với."),
      C("By the time the guests arrived, the staff ____ the hall.", ["decorate", "decorates", "had decorated", "will decorate"], 2, "'By the time + quá khứ đơn' → hành động xảy ra trước dùng quá khứ hoàn thành."),
      C("All ____ must wear their identification badges at all times.", ["employ", "employees", "employment", "employed"], 1, "Sau 'All' cần danh từ số nhiều chỉ người: employees."),
    ],
  },
  {
    id: "toeic-p6-1", exam: "toeic", skill: "reading", part: "Part 6", title: "Hoàn thành đoạn văn: Email nội bộ", minutes: 5,
    vi: "Đọc email và chọn đáp án đúng cho mỗi chỗ trống (1)–(4). Câu (4) yêu cầu chọn cả một câu phù hợp với mạch văn.",
    passage: `To: All staff
From: Linda Moore, Office Manager
Subject: Kitchen renovation

Dear colleagues,

Please note that the staff kitchen on the fourth floor will be closed from Monday, 10 March, (1) ____ Friday, 14 March. During this time, workers will install new cupboards and a larger refrigerator.

While the work is in progress, you are welcome to use the kitchen on the second floor. (2) ____, please remember that it is shared with our customer service team, so keep it clean and tidy.

We apologise for any (3) ____ this may cause. (4) ____

Thank you for your understanding.
Linda`,
    items: [
      C("(1)", ["to", "for", "at", "with"], 0, "'from ... to ...' = từ ngày ... đến ngày ..."),
      C("(2)", ["Therefore", "However", "For example", "Instead"], 1, "Câu trước cho phép dùng bếp tầng 2, câu sau nêu lưu ý ngược lại một chút → 'However'."),
      C("(3)", ["inconvenience", "inconvenient", "inconveniently", "inconvenienced"], 0, "Sau 'any' cần danh từ: 'apologise for any inconvenience' (cụm rất hay gặp)."),
      C("(4)", ["The new kitchen will be ready to use on Monday, 17 March.", "Our customer service team won an award last year.", "Please send me your sales figures by Friday.", "The refrigerator was bought in 2015."], 0, "Câu phù hợp mạch văn: thông báo khi nào bếp mới dùng lại được. Các câu khác lạc đề."),
    ],
  },
  {
    id: "toeic-p6-2", exam: "toeic", skill: "reading", part: "Part 6", title: "Hoàn thành đoạn văn: Thông báo khách hàng", minutes: 5,
    vi: "Đọc thông báo và chọn đáp án đúng cho mỗi chỗ trống (1)–(4).",
    passage: `Green Valley Fitness Centre – Notice to Members

Starting next month, Green Valley Fitness Centre will (1) ____ its opening hours. The centre will open at 5:30 a.m. instead of 6:00 a.m. on weekdays, giving members more time to exercise before work.

In addition, we are pleased to announce a new yoga class for (2) ____. The class takes place every Saturday at 9:00 a.m. and no previous experience is required.

Members who wish to join the class should register at the front desk. (3) ____ places are limited, we recommend signing up early.

(4) ____ If you have any questions, please contact us at 555-0192.`,
    items: [
      C("(1)", ["extend", "extension", "extensive", "extended"], 0, "Sau 'will' cần động từ nguyên mẫu: extend (kéo dài)."),
      C("(2)", ["begin", "beginners", "beginning", "began"], 1, "Sau giới từ 'for' cần danh từ: beginners. Câu sau 'no previous experience is required' cũng gợi ý người mới."),
      C("(3)", ["Unless", "Although", "Because", "Until"], 2, "Vì số chỗ có hạn nên khuyên đăng ký sớm → 'Because' chỉ lý do."),
      C("(4)", ["We look forward to seeing you at the centre.", "Yoga was first developed in India.", "The centre was painted last year.", "Our prices have never changed."], 0, "Câu kết thông báo lịch sự, hợp với câu cuối hỏi đáp. Các câu khác không liên quan."),
    ],
  },
  {
    id: "toeic-p7-1", exam: "toeic", skill: "reading", part: "Part 7", title: "Đọc hiểu: Quảng cáo tuyển dụng", minutes: 6,
    vi: "Đọc văn bản và trả lời các câu hỏi.",
    passage: `BRIGHTWAY TRAVEL – We're hiring!

Position: Customer Service Assistant (full-time)
Location: Brightway Travel head office, 22 Harbour Street

Brightway Travel, one of the region's fastest-growing travel agencies, is looking for a friendly and organised person to join our customer service team.

Responsibilities:
• Answer customer questions by phone and email
• Help customers change or cancel bookings
• Keep customer records up to date

Requirements:
• At least one year of experience in customer service
• Good computer skills
• A second language is an advantage but not essential

We offer a competitive salary, free travel insurance and two free flights per year for employees with more than one year of service.

To apply, send your CV and a short cover letter to jobs@brightwaytravel.example by 30 June. Interviews will be held in the first week of July.`,
    items: [
      C("What is the main purpose of the advertisement?", ["To advertise holiday packages", "To recruit a new employee", "To announce a new office", "To explain a change in prices"], 1, "'We're hiring!' và mô tả vị trí → tuyển nhân viên."),
      C("What is NOT mentioned as a responsibility of the position?", ["Answering emails", "Changing bookings", "Updating records", "Selling travel insurance"], 3, "Bảo hiểm du lịch là phúc lợi cho nhân viên, không phải nhiệm vụ."),
      C("What is said about speaking a second language?", ["It is required.", "It is helpful but not necessary.", "It will be tested at the interview.", "It is not useful for this job."], 1, "'A second language is an advantage but not essential'."),
      C("Who can receive free flights?", ["All new employees", "Customers who book online", "Employees who have worked there for over a year", "Applicants who apply before 30 June"], 2, "'two free flights per year for employees with more than one year of service'."),
    ],
  },
  {
    id: "toeic-p7-2", exam: "toeic", skill: "reading", part: "Part 7", title: "Đọc hiểu: Chuỗi tin nhắn", minutes: 5,
    vi: "Đọc đoạn tin nhắn và trả lời các câu hỏi.",
    passage: `Kevin Ross (10:02): Hi Mia, are you still at the printing shop?
Mia Santos (10:04): Yes, I'm waiting for the brochures. They said about 20 more minutes.
Kevin Ross (10:05): Great. The client meeting has been moved to 11:30, so we have a bit more time.
Mia Santos (10:06): That's good news. Do you want me to pick up some coffee on the way back?
Kevin Ross (10:07): That would be great. Could you also check that the brochures show the new phone number? The old one was on the first draft.
Mia Santos (10:08): Will do. I'll check every page before I pay.`,
    items: [
      C("Where most likely is Ms. Santos?", ["At a coffee shop", "At a printing business", "At a client's office", "At home"], 1, "'are you still at the printing shop?' – 'Yes'."),
      C("What has changed?", ["The time of a meeting", "The price of the brochures", "The location of the office", "The client's name"], 0, "'The client meeting has been moved to 11:30'."),
      C("At 10:08, what does Ms. Santos mean when she writes, \"Will do\"?", ["She will buy more brochures.", "She will check the phone number.", "She will call the client.", "She will change the meeting time."], 1, "Trả lời yêu cầu ngay trước đó: kiểm tra số điện thoại mới trên tờ rơi."),
    ],
  },

  /* ===================== IELTS ===================== */
  {
    id: "ielts-l1-1", exam: "ielts", skill: "listening", part: "Section 1", title: "Đăng ký câu lạc bộ thể thao", minutes: 8,
    vi: "Nghe cuộc gọi và điền vào phiếu. Mỗi chỗ trống viết KHÔNG QUÁ HAI TỪ VÀ/HOẶC MỘT SỐ. Trong bài thi thật bạn chỉ được nghe một lần.",
    audio: [
      { s: "A", en: "Good morning, Riverside Sports Club. How can I help you?" },
      { s: "B", en: "Hello. I'd like to become a member, please." },
      { s: "A", en: "Of course. Can I have your full name?" },
      { s: "B", en: "Yes, it's Sarah Whitfield. That's W-H-I-T-F-I-E-L-D." },
      { s: "A", en: "Thank you. And your address?" },
      { s: "B", en: "It's 47 Maple Road, in Northbridge." },
      { s: "A", en: "And a contact phone number?" },
      { s: "B", en: "My mobile is 0 7 7 0 0, 9 5 4 3 1 8." },
      { s: "A", en: "Great. Which type of membership would you like? We have standard, which is thirty-five pounds a month, or off-peak, which is twenty-two pounds a month but you can only come before four p.m." },
      { s: "B", en: "I work during the day, so I'll take the standard membership." },
      { s: "A", en: "No problem. And which activity are you most interested in?" },
      { s: "B", en: "Mainly swimming, but I'd also like to try the badminton classes." },
      { s: "A", en: "Badminton classes are on Wednesday evenings. Finally, how did you hear about us?" },
      { s: "B", en: "A colleague recommended you, actually." },
      { s: "A", en: "Wonderful. Your first visit is on Saturday, and please bring a photo for your membership card." },
    ],
    items: [
      G("Surname: ____", ["whitfield"], "Cô ấy đánh vần W-H-I-T-F-I-E-L-D."),
      G("Address: 47 ____ Road, Northbridge", ["maple"], "'47 Maple Road'."),
      G("Mobile: 07700 ____", ["954318", "954 318"], "Số điện thoại đọc từng chữ số: 9 5 4 3 1 8."),
      G("Type of membership: ____", ["standard"], "Cô ấy đi làm ban ngày nên chọn 'standard'."),
      G("Monthly cost: £____", ["35", "thirty-five", "thirty five"], "Gói standard giá 'thirty-five pounds a month'. Chú ý bẫy: 22 là gói off-peak."),
      G("Main activity: ____", ["swimming"], "'Mainly swimming'."),
      G("Badminton classes are on ____ evenings", ["wednesday"], "'Badminton classes are on Wednesday evenings'."),
      G("Heard about the club from a ____", ["colleague"], "'A colleague recommended you'."),
      G("Bring a ____ on the first visit", ["photo", "photograph"], "'please bring a photo for your membership card'."),
    ],
  },
  {
    id: "ielts-l2-1", exam: "ielts", skill: "listening", part: "Section 2", title: "Giới thiệu bảo tàng thành phố", minutes: 6,
    vi: "Nghe một người hướng dẫn giới thiệu và chọn đáp án đúng A, B, C hoặc D.",
    audio: [
      { s: "N", en: "Welcome to the Lakeside City Museum. Before you start your visit, let me give you some information." },
      { s: "N", en: "The museum first opened in 1925 in a small building near the station. It moved to this building, which used to be a textile factory, in 1987." },
      { s: "N", en: "On the ground floor you'll find our most popular exhibition, which tells the story of the city's port and the ships that were built here." },
      { s: "N", en: "The first floor is currently closed while we prepare a new exhibition about local artists, which will open in September." },
      { s: "N", en: "If you're visiting with children, I recommend the discovery room on the second floor, where they can try on historical costumes." },
      { s: "N", en: "Photography is allowed everywhere except in the gallery of old maps, because the flash can damage the paper." },
      { s: "N", en: "Finally, the café on the top floor serves lunch until two thirty, and it has a wonderful view of the lake." },
    ],
    items: [
      C("Before 1987, the museum building was a", ["railway station", "factory", "school", "port office"], 1, "'which used to be a textile factory'."),
      C("The most popular exhibition is about", ["local artists", "historical costumes", "ships and the port", "old maps"], 2, "'our most popular exhibition, which tells the story of the city's port and the ships'."),
      C("Why is the first floor closed?", ["It is being repaired.", "A new exhibition is being prepared.", "It is only for school groups.", "There are not enough staff."], 1, "'closed while we prepare a new exhibition about local artists'."),
      C("Visitors cannot take photos", ["in the discovery room", "in the café", "on the ground floor", "in the map gallery"], 3, "'except in the gallery of old maps'."),
      C("The café", ["is on the ground floor", "closes at 2:30", "stops serving lunch at 2:30", "has a view of the port"], 2, "'serves lunch until two thirty' – không nói quán đóng cửa lúc đó; view là 'of the lake'."),
    ],
  },
  {
    id: "ielts-r1-1", exam: "ielts", skill: "reading", part: "Reading", title: "The return of the city bicycle", minutes: 20,
    vi: "Đọc bài và làm 3 dạng câu hỏi: True/False/Not Given, chọn đáp án, và hoàn thành câu (KHÔNG QUÁ HAI TỪ lấy từ bài).",
    passage: `A. For much of the twentieth century, the bicycle was the main form of transport for millions of city workers. As incomes rose, however, many people switched to motorcycles and cars, and in some cities cycling almost disappeared. Today, the bicycle is making a surprising comeback, encouraged by concerns about air pollution, traffic and public health.

B. One of the most important changes has been the spread of bike-sharing schemes. The first large modern scheme was launched in Lyon, France, in 2005, and it allowed users to pick up a bicycle at one station and return it to another. Since then, similar systems have appeared in hundreds of cities. More recently, "dockless" bikes, which can be left anywhere and unlocked with a smartphone, have become popular, although they have also caused problems when bicycles block pavements.

C. Infrastructure is equally important. Research consistently shows that many people would like to cycle but are put off by the danger of sharing roads with fast traffic. Cities that have built networks of protected bike lanes, physically separated from cars, have seen cycling rates rise much faster than those that have simply painted lines on the road. Copenhagen, where more than forty percent of trips to work or school are made by bicycle, is often given as an example.

D. The benefits extend beyond transport. Regular cyclists tend to have lower rates of heart disease, and some studies suggest they take fewer days off work through illness. Shops in streets with good cycling access have also reported that cyclists, while spending less per visit than drivers, visit more often.

E. Nevertheless, challenges remain. In hot or hilly cities, cycling can be physically demanding, although electric bicycles are helping to solve this problem. Theft is another concern, and many potential cyclists say that the lack of secure parking stops them from buying a bicycle at all.`,
    items: [
      C("1. Cycling has completely disappeared from some cities.", TFNG, 1, "Đoạn A: 'cycling almost disappeared' (gần như biến mất), không phải hoàn toàn → False."),
      C("2. The bike-sharing scheme in Lyon was the first large modern scheme of its kind.", TFNG, 0, "Đoạn B: 'The first large modern scheme was launched in Lyon' → True."),
      C("3. Dockless bikes are cheaper to use than station-based bikes.", TFNG, 2, "Bài không so sánh giá giữa hai loại → Not Given."),
      C("4. Painted bike lanes are as effective as protected lanes in increasing cycling.", TFNG, 1, "Đoạn C: thành phố có làn tách biệt tăng 'much faster than' thành phố chỉ sơn vạch → False."),
      C("5. Cyclists spend more money per shop visit than drivers.", TFNG, 1, "Đoạn D: cyclists 'spending less per visit than drivers' → False."),
      C("6. According to paragraph C, what discourages many people from cycling?", ["The cost of bicycles", "Fear of fast traffic", "Bad weather", "Long distances"], 1, "'put off by the danger of sharing roads with fast traffic'."),
      C("7. Copenhagen is mentioned as an example of a city where", ["bike-sharing began", "dockless bikes caused problems", "a large share of people cycle to work or school", "electric bicycles are most popular"], 2, "'more than forty percent of trips to work or school are made by bicycle'."),
      G("8. Electric bicycles make cycling easier in cities that are hot or ____.", ["hilly"], "Đoạn E: 'In hot or hilly cities'."),
      G("9. Many people do not buy a bicycle because there is no secure ____.", ["parking"], "Đoạn E: 'the lack of secure parking'."),
      G("10. Dockless bikes can be unlocked with a ____.", ["smartphone"], "Đoạn B: 'unlocked with a smartphone'."),
    ],
  },
  {
    id: "ielts-r2-1", exam: "ielts", skill: "reading", part: "Reading", title: "Why we forget", minutes: 20,
    vi: "Đọc bài và trả lời câu hỏi True/False/Not Given, chọn đáp án và hoàn thành tóm tắt (KHÔNG QUÁ HAI TỪ lấy từ bài).",
    passage: `In the 1880s, the German psychologist Hermann Ebbinghaus carried out a series of unusual experiments on himself. He memorised long lists of meaningless syllables, such as "WID" and "ZOF", and then tested how many he could remember after different periods of time. His results produced what is now known as the "forgetting curve": memory drops sharply in the first hours after learning and then declines more slowly over the following days.

Ebbinghaus also discovered something more encouraging. When he reviewed a list again before he had completely forgotten it, he needed less time to relearn it, and his memory of it lasted longer. Repeating this process at gradually increasing intervals made the information more and more stable. This idea, now called spaced repetition, is the basis of many modern flashcard apps.

Later researchers added another important finding. Simply rereading information is far less effective than trying to recall it from memory. In one well-known study, students who read a text once and then practised recalling it remembered considerably more a week later than students who read the same text four times. Psychologists call this the testing effect, and it suggests that the effort of remembering is itself what strengthens memory.

Sleep also plays a role. During sleep, the brain appears to replay and organise information learned during the day. Students who sleep after studying generally perform better on tests the next day than those who stay awake for the same length of time. For language learners, the message is clear: short, regular review sessions, active recall and enough sleep are more effective than long hours of rereading the night before an exam.`,
    items: [
      C("1. Ebbinghaus tested his memory using real words from several languages.", TFNG, 1, "Ông dùng 'meaningless syllables' (âm tiết vô nghĩa) → False."),
      C("2. According to the forgetting curve, most forgetting happens soon after learning.", TFNG, 0, "'memory drops sharply in the first hours after learning' → True."),
      C("3. Ebbinghaus was the first person to design a flashcard app.", TFNG, 1, "Bài nói ý tưởng của ông là nền tảng của app flashcard hiện đại, không nói ông thiết kế app (ông sống thế kỷ 19) → False."),
      C("4. The testing effect works better for children than for adults.", TFNG, 2, "Bài không so sánh trẻ em và người lớn → Not Given."),
      C("5. In the study described, which students remembered more after a week?", ["Those who read the text four times", "Those who read it once and practised recalling it", "Those who slept less", "Those who studied in groups"], 1, "'students who read a text once and then practised recalling it remembered considerably more'."),
      C("6. What is the writer's main advice for language learners?", ["Study for long hours before exams", "Reread notes as often as possible", "Review regularly, recall actively and sleep well", "Learn lists of meaningless words"], 2, "Câu cuối: 'short, regular review sessions, active recall and enough sleep'."),
      G("7. Reviewing at gradually increasing intervals is called ____.", ["spaced repetition"], "Đoạn 2: 'This idea, now called spaced repetition'."),
      G("8. The idea that recalling information strengthens memory is known as the ____.", ["testing effect"], "Đoạn 3: 'Psychologists call this the testing effect'."),
      G("9. During sleep, the brain seems to replay and ____ information.", ["organise", "organize"], "Đoạn 4: 'replay and organise information'."),
    ],
  },
  ...READING_MORE,
  ...LISTENING_MORE,
  ...READING_MORE2,
  ...LISTENING_MORE2,
  ...GRAMMAR_SETS,
];

export const getExam = (id: string) => EXAMS.find((e) => e.id === id);

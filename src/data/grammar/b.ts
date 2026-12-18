// Grammar lessons B1–B2. Written for Lexi.
import type { GrammarLesson } from "./index";
import { C, G } from "./helpers";

export const INTERMEDIATE: GrammarLesson[] = [
  {
    id: "present-perfect", level: "B1", title: "Hiện tại hoàn thành và so sánh với quá khứ đơn", vi: "have/has + V3: trải nghiệm, kết quả, việc kéo dài đến nay.",
    points: [
      { h: "Cấu trúc", text: "have / has + V3 (quá khứ phân từ: worked, gone, seen, done, been...).", ex: [["I have visited Japan twice.", "Tôi đã đến Nhật hai lần."]] },
      { h: "Khi nào dùng", text: "Trải nghiệm (không nói thời điểm), việc vừa xảy ra có kết quả ở hiện tại, việc bắt đầu trong quá khứ và còn tiếp diễn (for / since).", ex: [["She has lost her keys.", "Cô ấy làm mất chìa khóa (giờ vẫn chưa tìm thấy)."], ["We have lived here since 2019.", "Chúng tôi sống ở đây từ năm 2019."]] },
      { h: "Từ đi kèm", text: "ever, never, already, yet, just, for + khoảng thời gian, since + mốc thời gian, so far, recently.", ex: [["Have you ever tried durian?", "Bạn đã bao giờ ăn sầu riêng chưa?"], ["I haven't finished yet.", "Tôi chưa xong."]] },
      { h: "So với quá khứ đơn", text: "Có thời điểm cụ thể trong quá khứ (yesterday, in 2020, ago, last...) → quá khứ đơn.", ex: [["I've seen that film. I saw it last week.", "Tôi xem phim đó rồi. Tôi xem tuần trước."]] },
    ],
    mistakes: [["I have seen him yesterday.", "I saw him yesterday.", "Có thời điểm cụ thể → quá khứ đơn."], ["I live here for five years.", "I have lived here for five years.", "Việc kéo dài đến nay → hiện tại hoàn thành."]],
    items: [
      C("I ____ this book three times.", ["read", "have read", "am reading"], 1, "Trải nghiệm, không nói thời điểm → have read."),
      C("She ____ to London in 2019.", ["has gone", "went", "has been"], 1, "in 2019 → quá khứ đơn."),
      C("We've known each other ____ ten years.", ["since", "for", "ago"], 1, "Khoảng thời gian → for."),
      C("He has worked here ____ March.", ["since", "for", "in"], 0, "Mốc thời gian → since."),
      C("Have you finished your report ____?", ["already", "yet", "just"], 1, "Câu hỏi/phủ định cuối câu → yet."),
      G("I ____ (never / eat) snails.", ["have never eaten", "'ve never eaten", "ve never eaten"], "Trải nghiệm → have never eaten."),
      G("They ____ (just / arrive).", ["have just arrived", "'ve just arrived", "ve just arrived"], "Vừa mới → have just arrived."),
      C("When ____ you start learning English?", ["have", "did", "do"], 1, "Hỏi thời điểm → quá khứ đơn: did."),
    ],
  },
  {
    id: "conditionals", level: "B1", title: "Câu điều kiện loại 0, 1, 2", vi: "Nếu... thì... ở hiện tại và tương lai.",
    points: [
      { h: "Loại 0: sự thật", text: "If + hiện tại đơn, hiện tại đơn.", ex: [["If you heat ice, it melts.", "Nếu đun nóng đá, nó tan."]] },
      { h: "Loại 1: có thể xảy ra", text: "If + hiện tại đơn, will + V. (Không dùng will sau if.)", ex: [["If it rains, we'll stay at home.", "Nếu trời mưa, chúng tôi sẽ ở nhà."]] },
      { h: "Loại 2: không có thật / khó xảy ra ở hiện tại", text: "If + quá khứ đơn, would + V. Với to be thường dùng were cho mọi ngôi.", ex: [["If I had more time, I would learn the guitar.", "Nếu có nhiều thời gian hơn, tôi sẽ học guitar."], ["If I were you, I'd apply.", "Nếu tôi là bạn, tôi sẽ nộp đơn."]] },
      { h: "unless", text: "unless = if ... not.", ex: [["You'll miss the bus unless you hurry.", "Bạn sẽ lỡ xe buýt nếu không nhanh lên."]] },
    ],
    mistakes: [["If it will rain, I'll stay home.", "If it rains, I'll stay home.", "Không dùng will trong mệnh đề if."], ["If I would be rich, I'd travel.", "If I were rich, I'd travel.", "Mệnh đề if loại 2 dùng quá khứ."]],
    items: [
      C("If you ____ water to 100°C, it boils.", ["heat", "will heat", "heated"], 0, "Loại 0 → hiện tại đơn."),
      C("If she studies hard, she ____ the exam.", ["passes", "will pass", "would pass"], 1, "Loại 1 → will + V."),
      C("If I ____ a car, I would drive to work.", ["have", "had", "will have"], 1, "Loại 2 → quá khứ đơn."),
      C("If I ____ you, I would accept the offer.", ["am", "was", "were"], 2, "If I were you (lời khuyên)."),
      C("We'll be late ____ we leave now.", ["if", "unless", "when"], 1, "unless = if not."),
      G("If it ____ (be) sunny tomorrow, we'll go to the beach.", ["is"], "Loại 1, mệnh đề if dùng hiện tại đơn."),
      G("What ____ you do if you won the lottery?", ["would"], "Loại 2 → would."),
      C("If he ____ more, he wouldn't be so tired.", ["slept", "sleeps", "will sleep"], 0, "Loại 2 → quá khứ đơn."),
    ],
  },
  {
    id: "passive", level: "B1", title: "Câu bị động", vi: "Khi hành động quan trọng hơn người làm.",
    points: [
      { h: "Cấu trúc", text: "be (chia theo thì) + V3. Người thực hiện (nếu cần) đứng sau by.", ex: [["English is spoken here.", "Ở đây người ta nói tiếng Anh."], ["The bridge was built in 1990.", "Cây cầu được xây năm 1990."]] },
      { h: "Các thì thường gặp", text: "Hiện tại: is/are made. Quá khứ: was/were made. Hiện tại hoàn thành: has/have been made. Tương lai/modal: will be made, can be made. Tiếp diễn: is being made.", ex: [["The room is being cleaned.", "Phòng đang được dọn."], ["Your order has been sent.", "Đơn hàng của bạn đã được gửi."]] },
      { h: "Khi nào dùng", text: "Không biết hoặc không quan trọng ai làm; văn phong trang trọng, báo cáo, thông báo.", ex: [["Breakfast is served from 6 to 10.", "Bữa sáng phục vụ từ 6 đến 10 giờ."]] },
    ],
    items: [
      C("This song ____ by millions of people every day.", ["listens to", "is listened to", "is listening"], 1, "Bị động hiện tại: is listened to."),
      C("The museum ____ in 1925.", ["opened", "was opened", "is opened"], 1, "Bị động quá khứ."),
      C("Your car ____ now. It'll be ready soon.", ["is repaired", "is being repaired", "repairs"], 1, "Đang được sửa → is being repaired."),
      C("The results ____ next week.", ["will announce", "will be announced", "are announcing"], 1, "Bị động tương lai."),
      G("Two people ____ (injure) in the accident yesterday.", ["were injured"], "Quá khứ, số nhiều → were injured."),
      G("The report ____ (already / finish).", ["has already been finished"], "Hiện tại hoàn thành bị động: has already been finished."),
      C("Choose the passive sentence.", ["They cancelled the flight.", "The flight was cancelled.", "The flight cancelled."], 1, "be + V3."),
    ],
  },
  {
    id: "relative", level: "B1", title: "Mệnh đề quan hệ: who, which, that, where, whose", vi: "Nối câu để bổ sung thông tin cho danh từ.",
    points: [
      { h: "Đại từ quan hệ", text: "who: người. which: vật. that: người hoặc vật (trong mệnh đề xác định). whose: của ai. where: nơi chốn.", ex: [["The woman who lives next door is a nurse.", "Người phụ nữ sống cạnh nhà là y tá."], ["This is the café where we met.", "Đây là quán cà phê nơi chúng ta gặp nhau."], ["I have a friend whose father is a pilot.", "Tôi có người bạn có bố là phi công."]] },
      { h: "Xác định và không xác định", text: "Không xác định (thông tin thêm, có dấu phẩy): không dùng that.", ex: [["My mother, who is 60, still works.", "Mẹ tôi, năm nay 60 tuổi, vẫn đi làm."]] },
      { h: "Lược bỏ", text: "Có thể bỏ who/which/that khi nó làm tân ngữ trong mệnh đề xác định.", ex: [["The book (that) I bought is great.", "Cuốn sách tôi mua rất hay."]] },
    ],
    items: [
      C("The man ____ called you is my boss.", ["who", "which", "whose"], 0, "Người, làm chủ ngữ → who."),
      C("The laptop ____ I bought last week is broken.", ["who", "which", "where"], 1, "Vật → which."),
      C("That's the hotel ____ we stayed.", ["which", "where", "who"], 1, "Nơi chốn → where."),
      C("She's the student ____ essay won the prize.", ["who", "whose", "which"], 1, "Của ai → whose."),
      C("Da Lat, ____ is in the Central Highlands, is cool all year.", ["that", "which", "where"], 1, "Mệnh đề không xác định (có dấu phẩy) không dùng that."),
      G("I know a girl ____ speaks four languages.", ["who", "that"], "Người → who / that."),
      C("In which sentence can the relative pronoun be omitted?", ["The man who helped me was kind.", "The film which I watched was long.", "My dad, who is a doctor, works hard."], 1, "which làm tân ngữ trong mệnh đề xác định → có thể bỏ."),
    ],
  },
  {
    id: "gerund-infinitive", level: "B1", title: "V-ing hay to V", vi: "enjoy doing, want to do, stop doing / stop to do...",
    points: [
      { h: "Theo sau bởi V-ing", text: "enjoy, finish, mind, avoid, suggest, keep, practise, consider, can't stand; sau giới từ (interested in, good at, before, after, without).", ex: [["I enjoy reading.", "Tôi thích đọc sách."], ["She's good at drawing.", "Cô ấy vẽ giỏi."]] },
      { h: "Theo sau bởi to V", text: "want, decide, hope, plan, agree, refuse, promise, learn, need, would like.", ex: [["We decided to leave early.", "Chúng tôi quyết định đi sớm."]] },
      { h: "Đổi nghĩa", text: "stop doing (bỏ hẳn) / stop to do (dừng lại để làm). remember doing (nhớ đã làm) / remember to do (nhớ phải làm). try doing (thử) / try to do (cố gắng).", ex: [["He stopped smoking.", "Anh ấy đã bỏ thuốc."], ["Remember to lock the door.", "Nhớ khóa cửa nhé."]] },
    ],
    items: [
      C("I don't mind ____ late tonight.", ["to work", "working", "work"], 1, "mind + V-ing."),
      C("She wants ____ a doctor.", ["to become", "becoming", "become"], 0, "want + to V."),
      C("Thank you for ____ me.", ["help", "to help", "helping"], 2, "Sau giới từ for → V-ing."),
      C("They agreed ____ the price.", ["lowering", "to lower", "lower"], 1, "agree + to V."),
      C("I stopped ____ a coffee on my way to work. (dừng lại để mua)", ["buying", "to buy", "buy"], 1, "stop to do = dừng để làm."),
      G("Have you finished ____ (write) the report?", ["writing"], "finish + V-ing."),
      G("Don't forget ____ (call) your mum.", ["to call"], "forget to do = quên phải làm."),
      C("He avoided ____ my question.", ["answering", "to answer", "answer"], 0, "avoid + V-ing."),
    ],
  },
  {
    id: "reported", level: "B1", title: "Câu tường thuật", vi: "Thuật lại lời người khác nói.",
    points: [
      { h: "Lùi thì", text: "Khi động từ tường thuật ở quá khứ (said, told): hiện tại → quá khứ, quá khứ / hiện tại hoàn thành → quá khứ hoàn thành, will → would, can → could.", ex: [["\"I'm tired.\" → She said (that) she was tired.", "Cô ấy nói rằng cô ấy mệt."], ["\"I'll call you.\" → He said he would call me.", "Anh ấy nói sẽ gọi cho tôi."]] },
      { h: "say và tell", text: "say (something); tell + người + (something).", ex: [["He told me he was busy.", "Anh ấy bảo tôi là anh ấy bận."]] },
      { h: "Câu hỏi tường thuật", text: "Không đảo ngữ, không dấu hỏi. Câu hỏi Yes/No dùng if/whether.", ex: [["\"Where do you live?\" → She asked where I lived.", "Cô ấy hỏi tôi sống ở đâu."], ["\"Are you OK?\" → He asked if I was OK.", "Anh ấy hỏi tôi có ổn không."]] },
      { h: "Đổi từ chỉ thời gian, nơi chốn", text: "today → that day, tomorrow → the next day, here → there, this → that.", ex: [] },
    ],
    items: [
      C("\"I like coffee.\" → He said he ____ coffee.", ["likes", "liked", "has liked"], 1, "Lùi thì: like → liked."),
      C("\"We will come.\" → They said they ____ come.", ["will", "would", "can"], 1, "will → would."),
      C("She ____ me that she was leaving.", ["said", "told", "asked"], 1, "tell + người."),
      C("\"Where are you going?\" → He asked me where ____.", ["was I going", "I was going", "am I going"], 1, "Câu hỏi tường thuật không đảo ngữ."),
      C("\"Do you speak English?\" → She asked ____ I spoke English.", ["that", "if", "what"], 1, "Yes/No → if / whether."),
      G("\"I can swim.\" → Mai said she ____ swim.", ["could"], "can → could."),
    ],
  },
  {
    id: "narrative", level: "B2", title: "Các thì kể chuyện: quá khứ tiếp diễn, quá khứ hoàn thành", vi: "Kể lại sự việc trong quá khứ theo đúng trình tự.",
    points: [
      { h: "Quá khứ tiếp diễn", text: "was/were + V-ing: hành động đang diễn ra thì có việc khác xen vào, hoặc làm bối cảnh.", ex: [["I was cooking when the phone rang.", "Tôi đang nấu ăn thì điện thoại reo."]] },
      { h: "Quá khứ hoàn thành", text: "had + V3: việc xảy ra trước một việc khác trong quá khứ.", ex: [["When we arrived, the film had already started.", "Khi chúng tôi đến, phim đã bắt đầu rồi."]] },
      { h: "Quá khứ hoàn thành tiếp diễn", text: "had been + V-ing: việc kéo dài đến trước một thời điểm trong quá khứ.", ex: [["She was tired because she had been working all day.", "Cô ấy mệt vì đã làm việc cả ngày."]] },
    ],
    items: [
      C("While I ____ home, I saw an accident.", ["walked", "was walking", "had walked"], 1, "Đang diễn ra thì việc khác xen vào → was walking."),
      C("By the time the police arrived, the thief ____.", ["escaped", "had escaped", "was escaping"], 1, "Xảy ra trước → had escaped."),
      C("He couldn't pay because he ____ his wallet.", ["lost", "had lost", "was losing"], 1, "Mất ví trước khi trả tiền → had lost."),
      C("They were exhausted. They ____ for hours.", ["had been walking", "walked", "were walking"], 0, "Kéo dài đến trước thời điểm đó → had been walking."),
      G("It ____ (rain) when we left the house.", ["was raining"], "Bối cảnh → quá khứ tiếp diễn."),
      G("I recognised her because I ____ (meet) her before.", ["had met"], "Gặp trước đó → had met."),
      C("When I got to the station, the train ____. I had to wait an hour for the next one.", ["left", "had left", "was leaving"], 1, "Tàu đi trước khi tôi đến → had left."),
    ],
  },
  {
    id: "conditional-3", level: "B2", title: "Câu điều kiện loại 3 và hỗn hợp", vi: "Giả định ngược với quá khứ và hệ quả ở hiện tại.",
    points: [
      { h: "Loại 3", text: "If + had + V3, would have + V3: điều không xảy ra trong quá khứ (thường là tiếc nuối).", ex: [["If I had studied harder, I would have passed.", "Nếu tôi học chăm hơn thì đã đỗ rồi."]] },
      { h: "Hỗn hợp", text: "If + had + V3, would + V (điều kiện quá khứ → kết quả hiện tại).", ex: [["If I had taken the job, I would live in Singapore now.", "Nếu tôi nhận việc đó thì giờ đã sống ở Singapore."]] },
      { h: "Đảo ngữ trang trọng", text: "Had + S + V3 = If + S + had + V3.", ex: [["Had I known, I would have helped.", "Nếu tôi biết thì đã giúp rồi."]] },
    ],
    items: [
      C("If we ____ earlier, we wouldn't have missed the flight.", ["left", "had left", "would leave"], 1, "Loại 3 → had + V3."),
      C("If she had asked me, I ____ her.", ["would help", "would have helped", "had helped"], 1, "Loại 3 → would have + V3."),
      C("If I hadn't eaten so much, I ____ sick now.", ["wouldn't feel", "wouldn't have felt", "didn't feel"], 0, "Hỗn hợp: kết quả ở hiện tại (now) → would + V."),
      C("____ I known about the traffic, I would have taken the train.", ["If", "Had", "Have"], 1, "Đảo ngữ: Had I known."),
      G("If they ____ (not / help) us, we would have failed.", ["hadn't helped", "had not helped"], "Loại 3, phủ định → hadn't helped."),
      G("He would have won if he ____ (train) more.", ["had trained"], "Loại 3 → had trained."),
    ],
  },
  {
    id: "wish", level: "B2", title: "Wish / If only", vi: "Bày tỏ mong ước, tiếc nuối.",
    points: [
      { h: "Ước ở hiện tại", text: "wish + quá khứ đơn (to be: were).", ex: [["I wish I had more free time.", "Ước gì tôi có nhiều thời gian rảnh hơn."], ["I wish I were taller.", "Ước gì tôi cao hơn."]] },
      { h: "Tiếc về quá khứ", text: "wish + had + V3.", ex: [["I wish I hadn't said that.", "Ước gì tôi đã không nói điều đó."]] },
      { h: "Phàn nàn, muốn ai thay đổi", text: "wish + would + V (về hành động của người khác hoặc hoàn cảnh).", ex: [["I wish you would stop interrupting.", "Ước gì bạn thôi ngắt lời."]] },
      { h: "If only", text: "Nghĩa như wish nhưng mạnh hơn.", ex: [["If only I had listened to you!", "Giá mà tôi đã nghe lời bạn!"]] },
    ],
    items: [
      C("I wish I ____ how to drive.", ["know", "knew", "had known"], 1, "Ước ở hiện tại → quá khứ đơn."),
      C("She wishes she ____ that dress. It was a waste of money.", ["didn't buy", "hadn't bought", "wouldn't buy"], 1, "Tiếc quá khứ → hadn't bought."),
      C("I wish the neighbours ____ so much noise.", ["wouldn't make", "don't make", "hadn't made"], 0, "Phàn nàn hành động của người khác → wouldn't make."),
      C("If only I ____ richer!", ["am", "were", "will be"], 1, "Ước ở hiện tại với to be → were."),
      G("I wish I ____ (go) to the party last night. It sounds fun.", ["had gone"], "Tiếc quá khứ → had gone."),
    ],
  },
  {
    id: "linking", level: "B2", title: "Từ nối: although, despite, however, therefore...", vi: "Nối ý mạch lạc, rất cần cho IELTS Writing.",
    points: [
      { h: "Tương phản", text: "although / even though + mệnh đề. despite / in spite of + danh từ hoặc V-ing. however / nevertheless đứng đầu câu, sau dấu chấm, có dấu phẩy. while / whereas: so sánh đối lập.", ex: [["Although it was raining, we went out.", "Dù trời mưa, chúng tôi vẫn ra ngoài."], ["Despite the rain, we went out.", "Bất chấp cơn mưa, chúng tôi vẫn ra ngoài."]] },
      { h: "Nguyên nhân, kết quả", text: "because + mệnh đề; because of / due to + danh từ. so / therefore / as a result: chỉ kết quả.", ex: [["The flight was delayed due to fog.", "Chuyến bay bị trễ do sương mù."], ["Prices rose. As a result, sales fell.", "Giá tăng. Kết quả là doanh số giảm."]] },
      { h: "Bổ sung, mục đích", text: "in addition, moreover, furthermore; so that / in order to.", ex: [["She saves money in order to travel.", "Cô ấy tiết kiệm để đi du lịch."]] },
    ],
    items: [
      C("____ he was tired, he kept working.", ["Despite", "Although", "However"], 1, "Trước mệnh đề → Although."),
      C("____ the high price, the tickets sold out.", ["Although", "Despite", "Because"], 1, "Trước cụm danh từ → Despite."),
      C("The plan is expensive. ____, it will save money in the long run.", ["However", "Although", "Despite"], 0, "Đầu câu, sau dấu chấm → However."),
      C("The match was cancelled ____ the storm.", ["because", "because of", "so"], 1, "Trước danh từ → because of."),
      C("He missed the bus. ____, he was late for work.", ["Therefore", "Despite", "Whereas"], 0, "Kết quả → Therefore."),
      C("Some people prefer cities, ____ others prefer the countryside.", ["whereas", "despite", "therefore"], 0, "So sánh đối lập → whereas."),
      G("In ____ of feeling ill, she went to work.", ["spite"], "in spite of = despite."),
    ],
  },
  {
    id: "modal-deduction", level: "B2", title: "Suy đoán: must, might, can't (have done)", vi: "Nói mức độ chắc chắn về hiện tại và quá khứ.",
    points: [
      { h: "Hiện tại", text: "must + V: chắc chắn đúng. might / may / could + V: có thể. can't + V: chắc chắn không.", ex: [["She must be at home. The lights are on.", "Chắc chắn cô ấy ở nhà. Đèn đang sáng."], ["He can't be hungry. He's just eaten.", "Không thể nào anh ấy đói. Anh ấy vừa ăn xong."]] },
      { h: "Quá khứ", text: "must have + V3, might have + V3, can't / couldn't have + V3.", ex: [["You must have been tired after the trip.", "Chắc hẳn bạn đã mệt sau chuyến đi."], ["She can't have seen me.", "Chắc chắn cô ấy đã không thấy tôi."]] },
      { h: "should have + V3", text: "Lẽ ra nên làm (nhưng đã không làm).", ex: [["You should have told me.", "Lẽ ra bạn nên nói với tôi."]] },
    ],
    items: [
      C("He's been working for 12 hours. He ____ be exhausted.", ["must", "can't", "should"], 0, "Chắc chắn → must."),
      C("That ____ be Tom. He's in Australia now.", ["must", "can't", "might"], 1, "Chắc chắn không → can't."),
      C("I can't find my keys. I ____ left them at the office.", ["might have", "must", "can't have"], 0, "Có thể (quá khứ) → might have."),
      C("The ground is wet. It ____ rained last night.", ["must have", "can't have", "should have"], 0, "Chắc chắn (quá khứ) → must have."),
      C("You failed the test? You ____ studied more.", ["must have", "should have", "might"], 1, "Lẽ ra nên → should have."),
      G("She ____ (can't / steal) the money. She was with me all day.", ["can't have stolen", "couldn't have stolen"], "Chắc chắn không (quá khứ) → can't have stolen."),
    ],
  },
];

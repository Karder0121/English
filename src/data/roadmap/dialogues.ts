// Hội thoại cho từng ngày của lộ trình. Mỗi dòng: "Vai|Tiếng Anh|Tiếng Việt".
// Ngày 3, 4, 6, 11, 14, 16, 20, 22, 24 lấy từ tài liệu của Dương Hải, các ngày còn lại Lexi soạn.
export type DLine = { s: "A" | "B"; en: string; vi: string };
export type DayDialogue = {
  scene: string; // bối cảnh
  a: string;
  b: string;
  me: "A" | "B"; // vai người học lồng tiếng
  lines: DLine[];
  q: { q: string; options: string[]; answer: number };
};

const L = (text: string): DLine[] =>
  text.trim().split("\n").map((row) => {
    const [s, en, vi] = row.trim().split("|");
    return { s: s as "A" | "B", en, vi };
  });

export const DIALOGUES: Record<number, DayDialogue> = {
  1: {
    scene: "Gặp lại bạn cũ trước cổng công ty", a: "Anna", b: "Bạn", me: "B",
    lines: L(`A|Hey, long time no see! How’s it going?|Chào, lâu rồi không gặp! Dạo này sao rồi?
      B|Pretty good, thanks. You?|Khá ổn, cảm ơn. Còn bạn?
      A|I’m great. What have you been up to?|Mình khỏe. Dạo này bạn làm gì thế?
      B|Not much, just working.|Không có gì, đi làm thôi.
      A|You look tired. Are you okay?|Trông bạn mệt thế. Bạn ổn không?
      B|I’m okay. I’m just starving.|Mình ổn. Chỉ là đói lắm.`),
    q: { q: "Vì sao người thứ hai trông mệt?", options: ["Vì bị ốm", "Vì đang rất đói", "Vì mất việc"], answer: 1 },
  },
  2: {
    scene: "Nói chuyện với đồng nghiệp nói nhanh", a: "Tom", b: "Bạn", me: "B",
    lines: L(`A|The meeting is at nine, room twelve.|Cuộc họp lúc chín giờ, phòng mười hai.
      B|Sorry, I didn’t catch that.|Xin lỗi, tôi chưa nghe kịp.
      A|The meeting. It’s at nine, in room twelve.|Cuộc họp ấy. Chín giờ, ở phòng mười hai.
      B|Could you speak more slowly?|Bạn nói chậm hơn được không?
      A|Sure. Nine o’clock. Room twelve.|Được. Chín giờ. Phòng mười hai.
      B|You mean tomorrow, right?|Ý bạn là ngày mai đúng không?
      A|Yes, tomorrow morning.|Ừ, sáng mai.`),
    q: { q: "Cuộc họp diễn ra khi nào?", options: ["Chín giờ sáng mai", "Mười hai giờ trưa nay", "Chín giờ tối nay"], answer: 0 },
  },
  3: {
    scene: "Gặp người mới ở quán", a: "Hải", b: "Emma", me: "A",
    lines: L(`A|Hi, is this seat taken?|Chào bạn, ghế này có ai ngồi chưa?
      B|No, go ahead.|Chưa, bạn ngồi đi.
      A|Thanks. I’m Hai, by the way.|Cảm ơn. À mình là Hải.
      B|Nice to meet you. I’m Emma. Are you from around here?|Rất vui được gặp bạn. Mình là Emma. Bạn người ở đây à?
      A|I’m from Vietnam. How about you?|Mình đến từ Việt Nam. Còn bạn?
      B|I’m from Canada. So what do you do?|Mình đến từ Canada. Thế bạn làm nghề gì?
      A|I work in online marketing. I’m a freelancer.|Mình làm marketing online. Mình làm tự do.
      B|Oh, cool. So you can work from anywhere?|Ồ, hay đấy. Vậy là làm ở đâu cũng được à?
      A|Pretty much. That’s the best part.|Gần như thế. Đó là điều thích nhất.`),
    q: { q: "Hải thích nhất điều gì ở công việc?", options: ["Lương cao", "Làm ở đâu cũng được", "Có nhiều đồng nghiệp"], answer: 1 },
  },
  4: {
    scene: "Nói về gia đình", a: "Lisa", b: "Bạn", me: "B",
    lines: L(`A|Do you have any brothers or sisters?|Bạn có anh chị em không?
      B|I have one sister.|Tôi có một chị gái.
      A|What does she do?|Chị ấy làm nghề gì?
      B|She’s a teacher.|Chị ấy là giáo viên.
      A|Do you see her often?|Bạn hay gặp chị không?
      B|Not really. She lives far away.|Không nhiều. Chị ở xa.`),
    q: { q: "Vì sao họ ít gặp nhau?", options: ["Chị ấy bận dạy học", "Họ không hợp nhau", "Chị ấy ở xa"], answer: 2 },
  },
  5: {
    scene: "Nghỉ giữa giờ ở văn phòng", a: "Mike", b: "Bạn", me: "B",
    lines: L(`A|Are you busy right now?|Giờ bạn có bận không?
      B|A little. I need a break.|Hơi hơi. Tôi cần nghỉ chút.
      A|Me too. Do you want some coffee?|Tôi cũng vậy. Bạn uống cà phê không?
      B|Yes, please. I need some help, too.|Có chứ. Tôi cũng cần giúp một chút.
      A|With what?|Giúp gì thế?
      B|How do you say this in English?|Cái này tiếng Anh nói sao?
      A|Let me see. It’s “receipt”.|Để xem. Là “receipt” (biên lai).`),
    q: { q: "Bạn nhờ Mike giúp việc gì?", options: ["Mua cà phê", "Dịch một từ sang tiếng Anh", "Làm thay ca"], answer: 1 },
  },
  6: {
    scene: "Gọi cà phê mang đi", a: "Nhân viên", b: "Bạn", me: "B",
    lines: L(`A|Hi, what can I get you?|Chào bạn, bạn dùng gì?
      B|Can I get an iced latte, please?|Cho tôi một latte đá.
      A|Sure. What size?|Được. Cỡ nào ạ?
      B|Medium. Less sugar, please.|Cỡ vừa. Ít đường nhé.
      A|For here or to go?|Uống ở đây hay mang đi?
      B|To go. How much is it?|Mang đi. Bao nhiêu tiền?
      A|That’s four fifty.|Bốn đô rưỡi.
      B|Can I pay by card?|Tôi trả bằng thẻ được không?
      A|Of course. Just tap here.|Được chứ. Chạm thẻ vào đây.`),
    q: { q: "Khách phải trả bao nhiêu?", options: ["4 đô 15", "4 đô 50", "14 đô 50"], answer: 1 },
  },
  7: {
    scene: "Ăn tối ở nhà hàng", a: "Phục vụ", b: "Bạn", me: "B",
    lines: L(`A|Good evening. How many people?|Chào buổi tối. Mình đi mấy người ạ?
      B|A table for two, please.|Cho bàn hai người.
      A|Right this way. Are you ready to order?|Mời đi lối này. Mình gọi món chưa ạ?
      B|Not yet. What do you recommend?|Chưa. Quán có món gì ngon?
      A|The chicken curry is very popular.|Cà ri gà được nhiều người gọi lắm.
      B|Is it spicy?|Món này cay không?
      A|A little. We can make it mild.|Hơi cay. Bên em làm ít cay được.
      B|Great. I’m allergic to peanuts, by the way.|Tốt quá. À, tôi bị dị ứng đậu phộng.`),
    q: { q: "Nhà hàng có thể làm gì với món cà ri?", options: ["Làm ít cay hơn", "Thêm đậu phộng", "Giảm giá"], answer: 0 },
  },
  8: {
    scene: "Quán mang nhầm món", a: "Phục vụ", b: "Bạn", me: "B",
    lines: L(`A|Here’s your beef noodle soup.|Bún bò của mình đây ạ.
      B|Excuse me, this isn’t what I ordered.|Xin lỗi, đây không phải món tôi gọi.
      A|Oh, I’m so sorry. What did you order?|Ôi, em xin lỗi. Mình gọi món gì ạ?
      B|I ordered the chicken rice.|Tôi gọi cơm gà.
      A|I’ll bring it right away. Sorry again.|Em mang ra ngay. Xin lỗi mình lần nữa.
      B|Don’t worry about it.|Đừng bận tâm.
      A|The drinks are free today.|Hôm nay nước uống miễn phí ạ.
      B|That’s awesome! Thank you.|Tuyệt quá! Cảm ơn nhé.`),
    q: { q: "Quán làm gì để xin lỗi?", options: ["Miễn phí món cơm gà", "Miễn phí đồ uống", "Tặng món tráng miệng"], answer: 1 },
  },
  9: {
    scene: "Mua áo ở cửa hàng", a: "Nhân viên", b: "Bạn", me: "B",
    lines: L(`A|Hi there. Can I help you?|Chào bạn. Mình giúp gì được không?
      B|How much is this?|Cái này bao nhiêu tiền?
      A|It’s forty dollars.|Bốn mươi đô ạ.
      B|Do you have this in a smaller size?|Có cỡ nhỏ hơn không?
      A|Yes, we have small and extra small.|Có, bên mình có cỡ S và XS.
      B|Can I try this on?|Tôi mặc thử được không?
      A|Sure. The fitting room is over there.|Được chứ. Phòng thử đồ ở đằng kia.`),
    q: { q: "Khách muốn đổi gì ở chiếc áo?", options: ["Màu khác", "Cỡ nhỏ hơn", "Giá rẻ hơn"], answer: 1 },
  },
  10: {
    scene: "Trả giá ở chợ đêm", a: "Người bán", b: "Bạn", me: "B",
    lines: L(`A|This bag is thirty dollars.|Cái túi này ba mươi đô.
      B|That’s a bit pricey. Can you give me a discount?|Hơi đắt. Bớt cho tôi được không?
      A|For you, twenty-five.|Bớt cho bạn còn hai mươi lăm.
      B|How about twenty?|Hai mươi thì sao?
      A|Twenty-two. That’s my best price.|Hai mươi hai. Giá chót đấy.
      B|Okay, I’ll take it. Do you take cash?|Được, tôi lấy cái này. Có nhận tiền mặt không?
      A|Yes, cash is fine.|Có, tiền mặt được.`),
    q: { q: "Cuối cùng giá cái túi là bao nhiêu?", options: ["20 đô", "22 đô", "25 đô"], answer: 1 },
  },
  11: {
    scene: "Hỏi đường tới chợ đêm", a: "Bạn", b: "Người đi đường", me: "A",
    lines: L(`A|Excuse me, do you know where the night market is?|Cho hỏi, bạn biết chợ đêm ở đâu không?
      B|Yeah. Go straight for two blocks and turn right.|Có. Đi thẳng hai dãy phố rồi rẽ phải.
      A|Sorry, could you say that again?|Xin lỗi, bạn nói lại được không?
      B|Straight for two blocks, then right. It’s next to a big hotel.|Thẳng hai dãy phố, rồi rẽ phải. Nó cạnh một khách sạn lớn.
      A|Is it far?|Có xa không?
      B|Not really. About ten minutes on foot.|Không xa lắm. Đi bộ khoảng mười phút.
      A|Great, thanks so much.|Tuyệt, cảm ơn bạn nhiều.
      B|No problem. Enjoy!|Không có gì. Đi chơi vui nhé!`),
    q: { q: "Chợ đêm nằm ở đâu?", options: ["Đối diện ngân hàng", "Cạnh một khách sạn lớn", "Sau nhà ga"], answer: 1 },
  },
  12: {
    scene: "Đi taxi về khách sạn", a: "Bạn", b: "Tài xế", me: "A",
    lines: L(`A|Can you take me to this address?|Chở tôi đến địa chỉ này nhé.
      B|Sure. Hop in.|Được. Lên xe đi.
      A|How long does it take to get there?|Đến đó mất bao lâu?
      B|About twenty minutes. The traffic is bad today.|Khoảng hai mươi phút. Hôm nay đường đông.
      A|Please slow down. I’m not in a hurry.|Làm ơn chậm lại. Tôi không vội.
      B|No problem. Is it the hotel on the left?|Không sao. Khách sạn bên trái đúng không?
      A|Yes. You can drop me off here.|Đúng rồi. Cho tôi xuống đây.`),
    q: { q: "Khách nhờ tài xế làm gì?", options: ["Chạy chậm lại", "Đi đường khác", "Chờ hai mươi phút"], answer: 0 },
  },
  13: {
    scene: "Làm thủ tục ở sân bay", a: "Nhân viên", b: "Bạn", me: "B",
    lines: L(`A|Good morning. May I see your passport?|Chào buổi sáng. Cho tôi xem hộ chiếu ạ.
      B|Here’s my passport.|Hộ chiếu của tôi đây.
      A|Thank you. Any bags to check?|Cảm ơn. Mình có ký gửi hành lý không?
      B|Just one. Can I have a window seat?|Một cái thôi. Cho tôi ghế cạnh cửa sổ.
      A|Yes, seat 14A. Boarding is at ten thirty.|Được, ghế 14A. Lên máy bay lúc mười giờ rưỡi.
      B|Is the flight on time?|Chuyến bay có đúng giờ không?
      A|It’s delayed by one hour. I’m sorry.|Bị hoãn một tiếng ạ. Xin lỗi mình.`),
    q: { q: "Chuyến bay bị hoãn bao lâu?", options: ["Ba mươi phút", "Một tiếng", "Mười tiếng"], answer: 1 },
  },
  14: {
    scene: "Máy lạnh khách sạn bị hỏng", a: "Lễ tân", b: "Bạn", me: "B",
    lines: L(`A|Front desk, how can I help?|Lễ tân xin nghe, tôi giúp gì được ạ?
      B|Hi, this is room 305. The air conditioner isn’t working.|Chào, đây là phòng 305. Máy lạnh bị hỏng.
      A|I’m sorry about that. I’ll send someone up.|Tôi xin lỗi. Tôi sẽ cho người lên.
      B|How long will it take?|Sẽ mất bao lâu?
      A|About fifteen minutes.|Khoảng mười lăm phút.
      B|Okay. If it can’t be fixed, could I change rooms?|Được. Nếu không sửa được, tôi đổi phòng được không?
      A|Of course. Let me check what’s available.|Tất nhiên. Để tôi kiểm tra phòng trống.
      B|Thank you. I appreciate it.|Cảm ơn. Tôi rất cảm kích.`),
    q: { q: "Khách muốn gì nếu không sửa được?", options: ["Hoàn tiền", "Đổi phòng", "Trả phòng"], answer: 1 },
  },
  15: {
    scene: "Quên ví trên đường đi", a: "Bạn", b: "Kate", me: "A",
    lines: L(`A|Hold on a second. I’m looking for my keys.|Chờ một chút. Tôi đang tìm chìa khóa.
      B|Are they in your bag?|Có trong túi bạn không?
      A|Yes, but I forgot to bring my wallet.|Có, nhưng tôi quên mang ví.
      B|Oh no. Do you have to go back?|Ôi. Bạn phải quay về à?
      A|I think so. Do you mind if I meet you there?|Chắc vậy. Tôi gặp bạn ở đó được chứ?
      B|No, not at all. Put on a jacket. It’s cold.|Được mà. Mặc áo khoác vào nhé. Trời lạnh đấy.`),
    q: { q: "Người này để quên gì?", options: ["Chìa khóa", "Ví", "Áo khoác"], answer: 1 },
  },
  16: {
    scene: "Rủ bạn đi ăn lẩu", a: "Ben", b: "Bạn", me: "B",
    lines: L(`A|Hey, are you free Saturday night?|Này, tối thứ Bảy bạn rảnh không?
      B|I think so. Why?|Chắc là rảnh. Sao thế?
      A|A few of us are getting hotpot. Wanna come?|Mấy đứa bọn mình đi ăn lẩu. Đi không?
      B|Sounds good. What time?|Nghe được đấy. Mấy giờ?
      A|Around seven.|Khoảng bảy giờ.
      B|Can we make it seven thirty? I have to finish some work.|Bảy rưỡi được không? Mình phải làm nốt việc.
      A|Sure, no worries. I’ll text you the address.|Được, không sao. Mình nhắn địa chỉ cho.
      B|Perfect. See you then.|Tuyệt. Hẹn gặp bạn lúc đó.`),
    q: { q: "Vì sao bạn xin lùi giờ?", options: ["Vì kẹt xe", "Vì phải làm nốt việc", "Vì quán chưa mở"], answer: 1 },
  },
  17: {
    scene: "Đổi giờ hẹn", a: "Sara", b: "Bạn", me: "B",
    lines: L(`A|What time works for you tomorrow?|Mai bạn tiện mấy giờ?
      B|Seven works for me.|Bảy giờ được đấy.
      A|Hmm, can we push it to eight?|Hmm, lùi sang tám giờ được không?
      B|Sure. Why don’t we take a taxi?|Được. Sao mình không đi taxi?
      A|Good idea. If it rains, let’s stay in.|Ý hay. Nếu mưa thì mình ở nhà nhé.
      B|Okay. If I have time, I’ll call you.|Được. Rảnh thì tôi gọi.`),
    q: { q: "Họ hẹn nhau mấy giờ?", options: ["Sáu giờ", "Bảy giờ", "Tám giờ"], answer: 2 },
  },
  18: {
    scene: "Cuộc gọi bị ngắt quãng", a: "Bạn", b: "Jenny", me: "A",
    lines: L(`A|Hi, it’s Hai. Is now a good time?|Chào, Hải đây. Giờ tiện nói chuyện không?
      B|Hi Hai! Yes, what’s up?|Chào Hải! Tiện, có gì thế?
      A|You’re breaking up. Can you hear me?|Tiếng bạn bị ngắt quãng. Nghe tôi rõ không?
      B|Not very well. I’m on the train.|Không rõ lắm. Mình đang trên tàu.
      A|Let me call you back.|Để tôi gọi lại.
      B|Okay. Give me ten minutes.|Được. Cho mình mười phút.`),
    q: { q: "Vì sao Jenny nghe không rõ?", options: ["Vì đang trên tàu", "Vì máy hết pin", "Vì đang họp"], answer: 0 },
  },
  19: {
    scene: "Điện thoại sắp hết pin", a: "Leo", b: "Bạn", me: "B",
    lines: L(`A|Hey, what are you up to?|Này, đang làm gì đấy?
      B|I’m on my way home. My battery’s about to die.|Đang trên đường về. Máy sắp hết pin.
      A|Okay, quick question. Dinner on Sunday?|Ừ, hỏi nhanh thôi. Chủ nhật ăn tối nhé?
      B|Let me think. Maybe Sunday is fine.|Để tôi nghĩ. Chắc Chủ nhật được.
      A|Great. I’ll book a table.|Tuyệt. Mình đặt bàn nhé.
      B|Keep me posted. Talk to you later.|Có gì báo tôi nhé. Nói chuyện sau.`),
    q: { q: "Leo sẽ làm gì tiếp theo?", options: ["Gọi lại sau", "Đặt bàn", "Mua sạc"], answer: 1 },
  },
  20: {
    scene: "Tán gẫu về cuối tuần", a: "Bạn", b: "Chris", me: "A",
    lines: L(`A|How was your weekend?|Cuối tuần của bạn thế nào?
      B|Pretty chill. I just stayed in and watched football. You?|Khá thảnh thơi. Mình ở nhà xem bóng đá thôi. Còn bạn?
      A|I went to the beach with my family.|Mình đi biển với gia đình.
      B|No way! How was it?|Thật á! Thế nào?
      A|Amazing, but super crowded.|Tuyệt lắm, nhưng đông kinh khủng.
      B|I bet. Did you swim?|Chắc rồi. Bạn có bơi không?
      A|Of course. You should come with us next time.|Có chứ. Lần sau bạn nên đi cùng bọn mình.
      B|I’d love to.|Mình rất muốn.`),
    q: { q: "Chris làm gì cuối tuần?", options: ["Đi biển", "Ở nhà xem bóng đá", "Đi bơi"], answer: 1 },
  },
  21: {
    scene: "Ở phòng khám", a: "Bác sĩ", b: "Bạn", me: "B",
    lines: L(`A|What seems to be the problem?|Bạn bị làm sao?
      B|I don’t feel well. I have a headache.|Tôi thấy không khỏe. Tôi đau đầu.
      A|Do you have a fever?|Bạn có sốt không?
      B|I’ve had a fever since last night.|Tôi sốt từ tối qua.
      A|Take this twice a day and drink a lot of water.|Uống thuốc này ngày hai lần và uống nhiều nước.
      B|Where’s the nearest pharmacy?|Hiệu thuốc gần nhất ở đâu?
      A|It’s across the street. Get well soon.|Bên kia đường. Mau khỏe nhé.`),
    q: { q: "Uống thuốc mấy lần một ngày?", options: ["Một lần", "Hai lần", "Ba lần"], answer: 1 },
  },
  22: {
    scene: "Hỏi thuê phòng", a: "Bạn", b: "Chủ nhà", me: "A",
    lines: L(`A|Hi, is the room still available?|Chào, phòng còn trống không?
      B|Yes, it is. Do you want to see it?|Còn. Bạn muốn xem không?
      A|Sure. How much is the rent?|Có. Giá thuê bao nhiêu?
      B|Five hundred a month.|Năm trăm một tháng.
      A|Can I move in next week?|Tuần sau tôi dọn vào được không?
      B|No problem.|Được.`),
    q: { q: "Tiền thuê mỗi tháng là bao nhiêu?", options: ["400", "500", "1.500"], answer: 1 },
  },
  23: {
    scene: "Mở tài khoản ngân hàng", a: "Nhân viên", b: "Bạn", me: "B",
    lines: L(`A|Good afternoon. How can I help you?|Chào buổi chiều. Tôi giúp gì được ạ?
      B|I’d like to open an account.|Tôi muốn mở tài khoản.
      A|Do you have your passport with you?|Mình có mang hộ chiếu không?
      B|Yes. The thing is, I don’t have a local address yet.|Có. Chuyện là tôi chưa có địa chỉ ở đây.
      A|That’s okay. A hotel address is fine.|Không sao. Địa chỉ khách sạn cũng được.
      B|Great. Where do I sign?|Tốt quá. Tôi ký ở đâu?
      A|Right here, please.|Ngay đây ạ.`),
    q: { q: "Khách gặp trở ngại gì?", options: ["Quên hộ chiếu", "Chưa có địa chỉ ở đây", "Không có tiền mặt"], answer: 1 },
  },
  24: {
    scene: "Gọi điện hỏi tiền công", a: "Bạn", b: "Tom", me: "A",
    lines: L(`A|Hi Tom, is now a good time?|Chào Tom, giờ tiện không?
      B|Sure, what’s up?|Được, có gì vậy?
      A|I have a question about the payment.|Tôi hỏi chút về khoản thanh toán.
      B|Go ahead.|Bạn nói đi.
      A|When will it arrive?|Khi nào tiền đến?
      B|By Friday. I’ll email you.|Trước thứ Sáu. Tôi sẽ gửi email.`),
    q: { q: "Tom sẽ báo lại bằng cách nào?", options: ["Gọi điện", "Gửi email", "Nhắn tin"], answer: 1 },
  },
  25: {
    scene: "Trao đổi với khách hàng mới", a: "Bạn", b: "Khách hàng", me: "A",
    lines: L(`A|Do you have a minute?|Bạn rảnh một phút không?
      B|Yes. Is it about the new project?|Có. Về dự án mới à?
      A|Yes. What’s the deadline?|Đúng rồi. Hạn chót khi nào?
      B|The end of this month.|Cuối tháng này.
      A|Could you send me the details?|Gửi tôi thông tin chi tiết nhé?
      B|Sure. You’ll have them tonight.|Được. Tối nay bạn sẽ có.
      A|Thanks. I look forward to working with you.|Cảm ơn. Mong được hợp tác với bạn.`),
    q: { q: "Khi nào khách gửi thông tin?", options: ["Tối nay", "Ngày mai", "Cuối tháng"], answer: 0 },
  },
  26: {
    scene: "Nói về thói quen", a: "Bạn", b: "Nina", me: "A",
    lines: L(`A|I woke up late again.|Tôi lại dậy muộn.
      B|You always do! Do you stay up late?|Lúc nào bạn cũng thế! Bạn hay thức khuya à?
      A|Yes. I’m really into football lately.|Ừ. Dạo này tôi mê bóng đá lắm.
      B|I used to watch it every weekend.|Trước mình cũng xem mỗi cuối tuần.
      A|Really? Let’s eat out and watch a game.|Thật à? Mình đi ăn ngoài rồi xem một trận đi.
      B|Sure. It’ll be fun.|Được. Sẽ vui đấy.`),
    q: { q: "Vì sao người này dậy muộn?", options: ["Vì thức khuya", "Vì hỏng đồng hồ", "Vì bị ốm"], answer: 0 },
  },
  27: {
    scene: "Kể chuyện bữa tiệc bị hủy", a: "Bạn", b: "Amy", me: "A",
    lines: L(`A|I just found out. They called off the party.|Tôi vừa mới biết. Họ hủy bữa tiệc rồi.
      B|What? When did you hear that?|Hả? Bạn nghe khi nào?
      A|I was walking home when Dan called me.|Đang đi bộ về thì Dan gọi tôi.
      B|Did he say why?|Anh ấy có nói lý do không?
      A|The singer never showed up.|Ca sĩ chẳng hề xuất hiện.
      B|That’s too bad. I was looking forward to it.|Tiếc quá. Mình đang mong lắm.`),
    q: { q: "Vì sao bữa tiệc bị hủy?", options: ["Vì trời mưa", "Vì ca sĩ không đến", "Vì Dan bị ốm"], answer: 1 },
  },
  28: {
    scene: "An ủi bạn trước kỳ thi", a: "Bạn", b: "Kevin", me: "A",
    lines: L(`A|Calm down. What happened?|Bình tĩnh nào. Có chuyện gì thế?
      B|I failed the test again.|Mình lại trượt bài thi rồi.
      A|I’m so sorry to hear that. Don’t give up.|Rất tiếc khi nghe vậy. Đừng bỏ cuộc.
      B|I can’t stand studying alone.|Mình không chịu nổi việc học một mình.
      A|Let’s study together. I can help you.|Mình học cùng nhau đi. Tôi giúp được bạn.
      B|Thanks. I can’t wait to start.|Cảm ơn. Mình mong bắt đầu quá.`),
    q: { q: "Kevin khó chịu nhất điều gì?", options: ["Học một mình", "Dậy sớm", "Đề thi khó"], answer: 0 },
  },
  29: {
    scene: "Nói chuyện thân mật, dùng dạng rút gọn", a: "Zoe", b: "Bạn", me: "B",
    lines: L(`A|Hey, whatcha doing?|Này, đang làm gì đấy?
      B|Nothing much. It’s kinda cold today.|Chẳng có gì. Hôm nay hơi lạnh.
      A|Didja eat yet?|Ăn chưa?
      B|Not yet. We’re outta milk and rice.|Chưa. Nhà hết sữa với gạo rồi.
      A|Do you wanna get some noodles?|Đi ăn mì không?
      B|Sure. Gimme a sec.|Được. Chờ tôi một giây.`),
    q: { q: "Họ định làm gì?", options: ["Đi mua sữa", "Đi ăn mì", "Ở nhà nấu cơm"], answer: 1 },
  },
  30: {
    scene: "Xin lời khuyên về công việc mới", a: "Ryan", b: "Bạn", me: "B",
    lines: L(`A|I got a job offer in Singapore.|Mình được mời làm việc ở Singapore.
      B|That’s awesome! Are you going to take it?|Tuyệt quá! Bạn có nhận không?
      A|I’m not sure. What would you do?|Mình chưa chắc. Bạn thì sao?
      B|If I were you, I’d take it.|Là bạn thì tôi nhận.
      A|But I’m not used to living alone.|Nhưng mình chưa quen sống một mình.
      B|Don’t worry. You’ll get used to it.|Đừng lo. Rồi bạn sẽ quen.
      A|You’re right. Let’s catch up before I go.|Bạn nói đúng. Gặp nhau trước khi mình đi nhé.`),
    q: { q: "Ryan lo điều gì?", options: ["Lương thấp", "Sống một mình", "Tiếng Anh kém"], answer: 1 },
  },
};

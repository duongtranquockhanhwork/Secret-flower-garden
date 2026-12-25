/* ================================================================
   CHỈ CẦN SỬA FILE NÀY
   - Sửa chữ nằm giữa hai dấu nháy, giữ nguyên dấu nháy và dấu phẩy.
   - {ten} tự đổi thành tên cô ấy, {ngay} tự đổi thành 8/3 hoặc 20/10.
   - Lưu lại rồi mở (hoặc tải lại) index.html để xem.
   ================================================================ */
const NOI_DUNG = {
  tenCoAy: "",            // ví dụ: "Linh". Để trống thì trang gọi là "cậu"
  tenBan: "Mình",         // tên bạn, ký ở cuối thư

  ngayLe: "tu-dong",      // "tu-dong", "8/3" hoặc "20/10"

  nhac: "nhac/nhac-nen.mp3",
  ghiAm: "",              // giọng nói của bạn, ví dụ "nhac/ghi-am.mp3". Để trống thì ẩn

  moDau: "Có một khu vườn nhỏ, trồng riêng cho {ten} nhân ngày {ngay}.",
  nutMoDau: "Vào vườn",
  goiY: "Chạm vào từng nụ hoa nhé",

  /* ĐÚNG 5 ĐIỀU, mỗi bông hoa một điều.
     >>> 5 câu dưới đây chỉ là CÂU MẪU. Hãy thay bằng điều có thật về cô ấy. <<<
     Càng cụ thể càng hay: một câu cô ấy từng nói, một lần cô ấy giúp ai đó...
     Khen tính cách, cách cư xử; tránh khen thân hình.
     anh: có thể thêm ảnh chụp chung, ví dụ "anh/di-bien.jpg". Để trống cũng đẹp. */
  dieuMinhNho: [
    { chu: "Cậu cười trước cả khi kể xong chuyện vui. Thế là mình cười theo, dù chưa hiểu gì.", anh: "" },
    { chu: "Cậu nhớ những điều rất nhỏ người khác từng nói. Ít ai làm được như vậy.", anh: "" },
    { chu: "Lúc cậu nói về thứ mình thích, mắt cậu sáng lên. Mình có thể nghe cả buổi.", anh: "" },
    { chu: "Hôm mình không vui, cậu chỉ hỏi một câu thôi, mà mình nhớ đến giờ.", anh: "" },
    { chu: "Có cậu ở đó, một ngày bình thường tự nhiên thành ngày đáng nhớ.", anh: "" },
  ],

  nutDocThu: "Đọc thư",

  // Mỗi dòng là một đoạn.
  thu: [
    "Gửi {ten},",
    "Ngày {ngay} người ta hay tặng hoa. Mình cũng muốn tặng, nhưng hoa thật thì vài hôm là tàn, nên mình trồng cho cậu mấy bông ở đây.",
    "Mỗi bông là một điều mình để ý ở cậu. Mình chưa kể với cậu bao giờ, vì cứ nghĩ để hôm khác rồi nói.",
    "Hôm nay là hôm khác đó. Mình quý cậu, nhiều hơn mức bạn bè một chút.",
    "Cậu không cần trả lời gì ngay đâu. Mình chỉ mong hôm nay cậu vui, và biết là có người thấy cậu đáng quý như thế.",
  ],

  nutSauThu: "Còn một câu hỏi",

  loiMoi: "Hôm nào rảnh, cậu đi chơi với mình một buổi nhé?",
  nutDongY: "Đi chứ",
  nutDeSau: "Để mình nghĩ đã",

  cauChonCho: "Cậu muốn đi đâu?",
  choDi: ["Uống cà phê", "Xem phim", "Đi ăn món ngon", "Dạo phố buổi tối"],

  // {cho} là chỗ cô ấy chọn. Cô ấy bấm nút để chép câu này rồi gửi cho bạn.
  tinNhanDongY: "Mình nhận lời rồi nhé: {cho}. Hôm nào mình đi?",
  ketDongY: "Hẹn cậu một buổi thật vui.",

  ketDeSau: "Không sao cả, cậu cứ thong thả. Vườn hoa này vẫn là của cậu, dù câu trả lời là gì.",

  // Link nhắn tin của bạn, ví dụ "https://m.me/ten.facebook". Để trống thì chỉ có nút chép.
  linkNhanTin: "",
};

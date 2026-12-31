// =========================================================================
// HÓA HỌC 11 HK1 — NGÂN HÀNG MỞ RỘNG, ĐỒNG PHÂN MẠCH HỞ & LÝ THUYẾT CUỐI KÌ 1
// Bám sát GDPT 2018 (Kết nối tri thức • Chân trời sáng tạo • Cánh diều)
// =========================================================================

// -------------------------------------------------------------------------
// 1. CÂU HỎI TRẮC NGHIỆM BỔ SUNG HÓA HỌC 11 — CUỐI KÌ 1 (150 CÂU — ĐÃ CỘNG THÊM 100 CÂU ÔN TẬP HK1)
//    Bao gồm: Chương 1, Chương 2, Chương 3 và Chuyên đề Đồng phân mạch hở
// -------------------------------------------------------------------------
const CHEM_HK1_EXTRA_BANK = [
  // ==================== CHƯƠNG 1: CÂN BẰNG HÓA HỌC (BỔ SUNG) ====================
  {
    id: 'chem-c1-11', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Phản ứng thuận nghịch được biểu diễn bằng loại mũi tên nào trong phương trình hóa học?',
    options: [
      'Hai nửa mũi tên ngược chiều nhau (⇌).',
      'Một mũi tên thẳng hướng từ trái sang phải (→).',
      'Hai mũi tên song song cùng chiều (⇉).',
      'Dấu bằng toán học (=).'
    ],
    answer: 0,
    keywords: ['Phản ứng thuận nghịch', 'Kí hiệu ⇌', 'Xảy ra đồng thời 2 chiều'],
    hint: 'Phản ứng diễn ra đồng thời theo cả chiều thuận và chiều nghịch trong cùng điều kiện.',
    memory: 'Phản ứng thuận nghịch (kí hiệu ⇌) xảy ra đồng thời theo 2 chiều ngược nhau trong cùng điều kiện, không bao giờ xảy ra hoàn toàn.'
  },
  {
    id: 'chem-c1-12', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Xét cân bằng: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔrH°298 = −197,8 kJ. Nếu TĂNG NHIỆT ĐỘ của hệ thì cân bằng chuyển dịch theo chiều nào và giá trị KC thay đổi ra sao?',
    options: [
      'Chuyển dịch theo chiều nghịch (thu nhiệt), giá trị KC giảm.',
      'Chuyển dịch theo chiều thuận (tỏa nhiệt), giá trị KC tăng.',
      'Chuyển dịch theo chiều thuận, giá trị KC không đổi.',
      'Không chuyển dịch vì áp suất chưa thay đổi.'
    ],
    answer: 0,
    keywords: ['Tăng t° → chiều thu nhiệt', 'ΔrH° < 0: thuận tỏa, nghịch thu', 'KC giảm'],
    hint: 'Tăng nhiệt độ luôn làm cân bằng chuyển dịch theo chiều THU nhiệt để chống lại sự tăng nhiệt độ.',
    memory: 'Nguyên lí Le Chatelier về nhiệt độ: Tăng t° → dịch chiều THU nhiệt; Hạ t° → dịch chiều TỎA nhiệt. Ở đây ΔrH° < 0 nên chiều thuận tỏa nhiệt → tăng t° dịch chiều nghịch, nồng độ sản phẩm giảm nên KC giảm.'
  },
  {
    id: 'chem-c1-13', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Xét cân bằng: H₂(g) + I₂(g) ⇌ 2HI(g). Khi thay đổi ÁP SUẤT của hệ (giữ nguyên nhiệt độ), cân bằng sẽ chuyển dịch như thế nào?',
    options: [
      'Không chuyển dịch vì tổng số mol khí hai vế bằng nhau (1 + 1 = 2).',
      'Chuyển dịch theo chiều thuận khi tăng áp suất.',
      'Chuyển dịch theo chiều nghịch khi tăng áp suất.',
      'Hằng số cân bằng KC tăng gấp đôi khi áp suất tăng gấp đôi.'
    ],
    answer: 0,
    keywords: ['Δn khí = 0', 'Áp suất không làm dịch chuyển', 'H₂ + I₂ ⇌ 2HI'],
    hint: 'Đếm tổng hệ số chất khí vế trái (1 + 1 = 2) và vế phải (2)!',
    memory: 'Nếu tổng số mol khí ở hai vế bằng nhau (Δn = 0, như H₂ + I₂ ⇌ 2HI hoặc N₂ + O₂ ⇌ 2NO) thì thay đổi áp suất KHÔNG làm chuyển dịch cân bằng.'
  },
  {
    id: 'chem-c1-14', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Dãy chất nào sau đây gồm toàn các CHẤT ĐIỆN LI MẠNH trong dung dịch nước?',
    options: [
      'HCl, HNO₃, NaOH, Na₂SO₄.',
      'CH₃COOH, HF, H₂S, NH₃.',
      'C₂H₅OH, C₆H₁₂O₆, C₁₂H₂₂O₁₁, H₂O.',
      'HCl, CH₃COOH, NaOH, NaCl.'
    ],
    answer: 0,
    keywords: ['Điện li mạnh: acid mạnh, base mạnh, đa số muối', 'Điện li hoàn toàn (→)'],
    hint: 'Chất điện li mạnh phân li hoàn toàn thành ion (mũi tên →): acid mạnh, base mạnh và hầu hết các muối tan.',
    memory: 'Chất điện li mạnh (→): Acid mạnh (HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄), Base mạnh (NaOH, KOH, Ba(OH)₂, Ca(OH)₂), hầu hết muối tan. Chất điện li yếu (⇌): CH₃COOH, HF, H₂CO₃, H₃PO₄, H₂S, NH₃.'
  },
  {
    id: 'chem-c1-15', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Chất nào sau đây là chất KHÔNG ĐIỆN LI khi hòa tan vào nước?',
    options: [
      'Saccharose (C₁₂H₂₂O₁₁) và ethanol (C₂H₅OH).',
      'Sodium chloride (NaCl) và potassium nitrate (KNO₃).',
      'Acetic acid (CH₃COOH) và ammonia (NH₃).',
      'Sulfuric acid (H₂SO₄) và barium hydroxide (Ba(OH)₂).'
    ],
    answer: 0,
    keywords: ['Chất không điện li', 'Không phân li ra ion', 'Đường, rượu, glucose'],
    hint: 'Dung dịch nước đường và rượu không dẫn điện vì các phân tử không tách thành ion.',
    memory: 'Các chất không điện li phổ biến trong đề thi: saccharose (C₁₂H₂₂O₁₁), glucose (C₆H₁₂O₆), ethanol (C₂H₅OH), glycerol, O₂, N₂...'
  },
  {
    id: 'chem-c1-16', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Theo thuyết Brønsted – Lowry, ion nào sau đây có tính LƯỠNG TÍNH (vừa có thể nhường H⁺ vừa có thể nhận H⁺)?',
    options: ['HCO₃⁻.', 'CO₃²⁻.', 'NH₄⁺.', 'Cl⁻.'],
    answer: 0,
    keywords: ['Ion lưỡng tính', 'HCO₃⁻ ⇌ H⁺ + CO₃²⁻', 'HCO₃⁻ + H⁺ → H₂CO₃'],
    hint: 'Ion gốc acid yếu còn H có thể vừa cho H⁺ vừa nhận thêm H⁺!',
    memory: 'Các ion/chất lưỡng tính kinh điển theo Brønsted – Lowry: HCO₃⁻, HSO₃⁻, HS⁻, H₂PO₄⁻, HPO₄²⁻, H₂O, Al(OH)₃, Zn(OH)₂.'
  },
  {
    id: 'chem-c1-17', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Trộn dung dịch HCl 0,01 M nguyên chất (bỏ qua sự điện li của nước). Giá trị pH của dung dịch HCl 0,01 M là:',
    options: ['pH = 2.', 'pH = 12.', 'pH = 1.', 'pH = 3.'],
    answer: 0,
    keywords: ['HCl → H⁺ + Cl⁻', '[H⁺] = 10⁻² M', 'pH = −lg(10⁻²) = 2'],
    hint: 'HCl là acid mạnh 1 nấc nên [H⁺] = 0,01 = 10⁻² M.',
    memory: 'Tính nhanh pH: Với acid mạnh [H⁺] = 10⁻ᵃ ⇒ pH = a. Với base mạnh [OH⁻] = 10⁻ᵇ ⇒ pOH = b ⇒ pH = 14 − b.'
  },
  {
    id: 'chem-c1-18', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Dung dịch Ba(OH)₂ có nồng độ 0,005 M (điện li hoàn toàn). Giá trị pH của dung dịch này ở 25°C là:',
    options: ['pH = 12.', 'pH = 2.', 'pH = 11,7.', 'pH = 13.'],
    answer: 0,
    keywords: ['Ba(OH)₂ → Ba²⁺ + 2OH⁻', '[OH⁻] = 2 × 0,005 = 0,01 M', 'pH = 14 − 2 = 12'],
    hint: 'Đừng quên nhân 2 nhóm OH⁻ trong Ba(OH)₂: [OH⁻] = 2 × 0,005 = 0,01 = 10⁻² M!',
    memory: 'Cẩn thận bẫy base 2 nấc Ba(OH)₂ / Ca(OH)₂: [OH⁻] = 2 · C = 0,01 = 10⁻² M ⇒ pOH = 2 ⇒ pH = 14 − 2 = 12.'
  },
  {
    id: 'chem-c1-19', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Vì sao dung dịch muối AlCl₃ hoặc FeCl₃ có môi trường acid (pH < 7) làm quỳ tím hóa đỏ?',
    options: [
      'Do cation Al³⁺, Fe³⁺ bị thủy phân trong nước tạo ra ion H⁺.',
      'Do anion Cl⁻ bị thủy phân mạnh trong nước tạo ra OH⁻.',
      'Do muối AlCl₃ không tan trong nước nên đẩy H⁺ ra ngoài.',
      'Do phân tử nước tự phân hủy hoàn toàn thành H₂ và O₂.'
    ],
    answer: 0,
    keywords: ['Thủy phân Al³⁺, Fe³⁺', 'Tạo H⁺ → pH < 7', 'Cl⁻ không thủy phân'],
    hint: 'Ion tạo bởi base yếu (Al³⁺, Fe³⁺, NH₄⁺) bị thủy phân sinh H⁺; còn Cl⁻ thuộc acid mạnh HCl nên không thủy phân.',
    memory: 'Ion Al³⁺, Fe³⁺, NH₄⁺ (từ base yếu) thủy phân trong nước sinh H⁺ (pH < 7). Ion CO₃²⁻, CH₃COO⁻, S²⁻ (từ acid yếu) thủy phân sinh OH⁻ (pH > 7).'
  },
  {
    id: 'chem-c1-20', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Trong thí nghiệm chuẩn độ dung dịch HCl (đựng trong bình tam giác) bằng dung dịch NaOH (trên burette) với chất chỉ thị phenolphthalein, điểm kết thúc chuẩn độ được nhận biết khi:',
    options: [
      'Dung dịch trong bình tam giác chuyển từ không màu sang màu hồng nhạt bền trong khoảng 10–30 giây.',
      'Dung dịch chuyển từ màu xanh đậm sang màu vàng chanh.',
      'Xuất hiện kết tủa trắng lắng xuống đáy bình tam giác.',
      'Có bọt khí không màu thoát ra mạnh mẽ trên miệng bình.'
    ],
    answer: 0,
    keywords: ['Chuẩn độ HCl bằng NaOH', 'Phenolphthalein', 'Hồng nhạt bền ~10–30s'],
    hint: 'Phenolphthalein không màu trong môi trường acid/trung tính và vừa chuyển sang hồng nhạt khi bắt đầu dư 1 giọt NaOH.',
    memory: 'Thao tác chuẩn độ HCl bằng NaOH: Bình tam giác chứa HCl + vài giọt phenolphthalein (không màu) → nhỏ từ từ NaOH từ burette, lắc đều → dừng khi dung dịch chuyển HỒNG NHẠT bền 10–30 giây.'
  },
  {
    id: 'chem-c1-21', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong cơ thể người, độ pH của máu luôn được duy trì ổn định trong khoảng hẹp nào sau đây?',
    options: ['7,35 – 7,45 (hơi kiềm nhẹ).', '1,50 – 2,50 (acid mạnh).', '5,00 – 5,50 (acid nhẹ).', '9,00 – 10,00 (kiềm mạnh).'],
    answer: 0,
    keywords: ['pH máu: 7,35 – 7,45', 'pH dịch vị dạ dày: 1,5 – 3,5'],
    hint: 'Máu người hơi kiềm nhẹ (nhỉnh hơn 7 một chút), còn dịch vị dạ dày mới có pH acid mạnh ~1,5–3,5.',
    memory: 'Giá trị pH thực tiễn hay hỏi: Máu người (7,35 – 7,45) · Dịch vị dạ dày (1,5 – 3,5) · Nước mưa sạch (~5,6) · Mưa acid (< 5,6).'
  },
  {
    id: 'chem-c1-22', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Khi pha loãng 10 lần một dung dịch HCl có pH = 2 bằng nước cất, giá trị pH của dung dịch thu được sau khi pha loãng là:',
    options: ['pH = 3.', 'pH = 1.', 'pH = 20.', 'pH = 4.'],
    answer: 0,
    keywords: ['Pha loãng acid 10 lần', '[H⁺] giảm 10 lần', 'pH tăng thêm 1 đơn vị'],
    hint: 'Pha loãng 10 lần thì nồng độ [H⁺] giảm 10 lần (10⁻² → 10⁻³ M), nên pH tăng thêm 1 đơn vị!',
    memory: 'Mẹo pha loãng dung dịch acid mạnh / base mạnh 10ⁿ lần: Dung dịch acid có pH tăng thêm n đơn vị (nhưng luôn < 7); dung dịch base có pH giảm đi n đơn vị (nhưng luôn > 7).'
  },

  // ==================== CHƯƠNG 2: NITROGEN – SULFUR (BỔ SUNG) ====================
  {
    id: 'chem-c2-11', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Trong tự nhiên, khí nitrogen (N₂) chiếm khoảng bao nhiêu phần trăm thể tích không khí khô?',
    options: ['Khoảng 78%.', 'Khoảng 21%.', 'Khoảng 1%.', 'Khoảng 50%.'],
    answer: 0,
    keywords: ['N₂ chiếm ~78% V không khí', 'O₂ ~21%'],
    hint: 'Khí chiếm tỉ lệ lớn nhất trong bầu khí quyển Trái Đất.',
    memory: 'Thành phần không khí khô: ~78% N₂, ~21% O₂, ~1% Ar, CO₂ và các khí khác. Nhờ tính trơ, N₂ được dùng làm khí quyển bảo quản thực phẩm, bơm lốp xe, phòng cháy.'
  },
  {
    id: 'chem-c2-12', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong hai phản ứng: (1) N₂ + 3H₂ ⇌ 2NH₃ và (2) N₂ + O₂ ⇌ 2NO (ở ~3000°C), vai trò của đơn chất N₂ lần lượt là:',
    options: [
      'Chất oxi hóa ở (1) và chất khử ở (2).',
      'Chất khử ở (1) và chất oxi hóa ở (2).',
      'Chất oxi hóa ở cả hai phản ứng.',
      'Chất khử ở cả hai phản ứng.'
    ],
    answer: 0,
    keywords: ['N⁰ → N⁻³ (oxi hóa)', 'N⁰ → N⁺² (khử)', 'N₂ vừa oxi hóa vừa khử'],
    hint: 'Trong NH₃ số oxi hóa của N là −3 (giảm → oxi hóa); trong NO số oxi hóa của N là +2 (tăng → khử).',
    memory: 'N₂ có số oxi hóa trung gian 0 (nằm giữa −3 và +5) nên vừa có tính oxi hóa (tác dụng H₂, kim loại: N⁰ → N⁻³), vừa có tính khử (tác dụng O₂ ở 3000°C/tia lửa điện: N⁰ → N⁺²).'
  },
  {
    id: 'chem-c2-13', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Phân tử ammonia (NH₃) có dạng hình học nào và vì sao NH₃ tan rất tốt trong nước?',
    options: [
      'Dạng chóp tam giác, phân tử phân cực và tạo được liên kết hydrogen với nước.',
      'Dạng đường thẳng không phân cực, phản ứng mãnh liệt với nước tạo kết tủa.',
      'Dạng tam giác phẳng không phân cực, khối lượng mol rất lớn.',
      'Dạng tứ diện đều giống phân tử CH₄.'
    ],
    answer: 0,
    keywords: ['NH₃: chóp tam giác', 'Phân tử phân cực', 'Liên kết hydrogen với H₂O'],
    hint: 'Nguyên tử N còn 1 cặp electron hóa trị riêng đẩy 3 liên kết N–H xuống tạo hình chóp tam giác.',
    memory: 'Phân tử NH₃ có cấu tạo CHÓP TAM GIÁC, phân cực mạnh và tạo được liên kết hydrogen với H₂O → tan cực tốt trong nước (~700–800 L khí NH₃ tan trong 1 L nước ở đk thường).'
  },
  {
    id: 'chem-c2-14', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong các phản ứng hóa học, ammonia (NH₃) thể hiện hai tính chất hóa học đặc trưng nào?',
    options: [
      'Tính base yếu và tính khử.',
      'Tính acid mạnh và tính oxi hóa mạnh.',
      'Tính lưỡng tính và tính trơ hóa học.',
      'Chỉ có tính oxi hóa mà không có tính khử.'
    ],
    answer: 0,
    keywords: ['NH₃: Base yếu (nhận H⁺)', 'N⁻³ thấp nhất → chỉ có tính khử'],
    hint: 'N còn cặp e chưa liên kết (nhận H⁺ → base) và có số oxi hóa thấp nhất −3 (chỉ có thể tăng → tính khử).',
    memory: 'NH₃ có 2 tính chất cốt lõi: (1) Tính BASE yếu (làm xanh quỳ tím ẩm, trung hòa acid: NH₃ + HCl → NH₄Cl khói trắng). (2) Tính KHỬ (vì N⁻³ thấp nhất: đốt trong O₂ ra N₂ hoặc có xúc tác Pt, 800°C ra NO).'
  },
  {
    id: 'chem-c2-15', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong công nghiệp sản xuất nitric acid (HNO₃), khi oxi hóa NH₃ bằng O₂ có xúc tác Pt ở 800–900°C, sản phẩm chứa nitrogen thu được trực tiếp là:',
    options: ['NO (4NH₃ + 5O₂ → 4NO + 6H₂O).', 'N₂ (4NH₃ + 3O₂ → 2N₂ + 6H₂O).', 'N₂O.', 'NH₄NO₃.'],
    answer: 0,
    keywords: ['Không xt: NH₃ + O₂ → N₂', 'Có xt Pt, 800°C: NH₃ + O₂ → NO'],
    hint: 'Phân biệt đốt NH₃ thường (ra N₂) với đốt có xúc tác Pt ở nhiệt độ cao (giai đoạn đầu quy trình Ostwald sản xuất HNO₃)!',
    memory: 'Bẫy cực hay ra đề: Đốt NH₃ trong O₂ KHÔNG xúc tác → N₂ + H₂O. Oxi hóa NH₃ CÓ xúc tác Pt, 800–900°C → NO + H₂O (sản xuất HNO₃).'
  },
  {
    id: 'chem-c2-16', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Khi nhiệt phân muối NH₄HCO₃ (bột nở thực phẩm), sản phẩm thu được gồm:',
    options: [
      'NH₃, CO₂ và H₂O.',
      'N₂, CO₂ và H₂O.',
      'N₂O và H₂O.',
      'NH₄OH và CO.'
    ],
    answer: 0,
    keywords: ['NH₄HCO₃ (t°) → NH₃↑ + CO₂↑ + H₂O↑', 'Bột nở bánh'],
    hint: 'Muối ammonium của gốc acid không có tính oxi hóa khi đun nóng phân hủy tạo NH₃.',
    memory: 'Nhiệt phân muối ammonium: NH₄Cl ⇌ NH₃ + HCl · NH₄HCO₃ → NH₃ + CO₂ + H₂O (dùng làm bột nở) · Riêng NH₄NO₃ (gốc oxi hóa) → N₂O + 2H₂O (nổ ở nhiệt độ cao)!'
  },
  {
    id: 'chem-c2-17', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Vì sao dung dịch HNO₃ đặc để lâu ngoài ánh sáng thường có màu vàng nâu?',
    options: [
      'Do một phần HNO₃ bị phân hủy tạo khí NO₂ (màu nâu đỏ) tan lại vào dung dịch.',
      'Do HNO₃ hấp thụ khí CO₂ từ không khí chuyển thành màu vàng.',
      'Do HNO₃ tự chuyển hóa thành lưu huỳnh kết tủa vàng.',
      'Do bình thủy tinh hòa tan vào dung dịch acid.'
    ],
    answer: 0,
    keywords: ['4HNO₃ (as/t°) → 4NO₂ + O₂ + 2H₂O', 'NO₂ màu nâu đỏ tan trong HNO₃'],
    hint: 'HNO₃ kém bền dưới ánh sáng nên phải bảo quản trong lọ thủy tinh tối màu!',
    memory: 'HNO₃ kém bền, bị phân hủy bởi ánh sáng/nhiệt: 4HNO₃ → 4NO₂ (nâu đỏ) + O₂ + 2H₂O. Khí NO₂ tan trong acid làm dung dịch có màu vàng nâu → luôn bảo quản HNO₃ trong lọ tối màu.'
  },
  {
    id: 'chem-c2-18', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Phản ứng nào sau đây mô tả đúng hiện tượng xảy ra khi cho đồng (Cu) tác dụng với dung dịch HNO₃ đặc?',
    options: [
      'Cu tan dần, dung dịch chuyển sang màu xanh lam, có khí màu nâu đỏ (NO₂) bay ra.',
      'Cu không phản ứng vì Cu đứng sau H trong dãy hoạt động kim loại.',
      'Cu tan tạo khí H₂ không màu bay lên nhanh chóng.',
      'Xuất hiện kết tủa màu đen CuO không tan trong acid.'
    ],
    answer: 0,
    keywords: ['Cu + 4HNO₃ đặc → Cu(NO₃)₂ (xanh) + 2NO₂↑ (nâu đỏ) + 2H₂O'],
    hint: 'HNO₃ đặc có tính oxi hóa rất mạnh, oxi hóa được cả Cu (đứng sau H) và sinh khí NO₂ nâu đỏ!',
    memory: 'HNO₃ tác dụng với Cu: HNO₃ đặc → khí NO₂ (nâu đỏ) · HNO₃ loãng → khí NO (không màu, hóa nâu ngoài không khí do 2NO + O₂ → 2NO₂). KHÔNG BAO GIỜ sinh khí H₂!'
  },
  {
    id: 'chem-c2-19', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Nhỏ vài giọt H₂SO₄ đặc vào cốc đựng đường mía (saccharose C₁₂H₂₂O₁₁), hiện tượng quan sát được là:',
    options: [
      'Đường hóa đen thành khối than xốp dâng trào lên và có khí mùi hắc (SO₂) thoát ra.',
      'Đường tan tạo dung dịch trong suốt không màu, không có khí thoát ra.',
      'Đường chuyển thành chất rắn màu trắng cứng không thay đổi thể tích.',
      'Xuất hiện kết tủa màu vàng tươi lắng xuống đáy cốc.'
    ],
    answer: 0,
    keywords: ['Tính háo nước H₂SO₄ đặc', 'Than hóa đường C₁₂H₂₂O₁₁ → 12C + 11H₂O', 'C + 2H₂SO₄ → CO₂ + 2SO₂ + 2H₂O'],
    hint: 'H₂SO₄ đặc hút nước cực mạnh biến đường thành carbon đen, sau đó oxi hóa 1 phần C sinh CO₂ và SO₂ đẩy cột than trào lên!',
    memory: 'Thí nghiệm kinh điển chứng minh TÍNH HÁO NƯỚC + TÍNH OXI HÓA MẠNH của H₂SO₄ đặc: C₁₂H₂₂O₁₁ → 12C (đen) + 11H₂O; tiếp theo C + 2H₂SO₄ đặc → CO₂↑ + 2SO₂↑ (hắc) + 2H₂O làm cột than phồng xốp.'
  },
  {
    id: 'chem-c2-20', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Thuốc thử đặc trưng để nhận biết ion sulfate (SO₄²⁻) trong dung dịch (như H₂SO₄, Na₂SO₄) là:',
    options: [
      'Dung dịch BaCl₂ hoặc Ba(NO₃)₂ → tạo kết tủa trắng BaSO₄ không tan trong acid mạnh.',
      'Dung dịch AgNO₃ → tạo kết tủa vàng đậm.',
      'Dung dịch NaOH → tạo khí mùi khai.',
      'Nước vôi trong Ca(OH)₂ → tạo khí màu nâu đỏ.'
    ],
    answer: 0,
    keywords: ['Ba²⁺ + SO₄²⁻ → BaSO₄↓ trắng', 'Không tan trong HCl/HNO₃'],
    hint: 'Kết tủa trắng rất bền, không tan trong cả acid mạnh như HCl, HNO₃!',
    memory: 'Nhận biết SO₄²⁻: Dùng dung dịch chứa Ba²⁺ (BaCl₂, Ba(NO₃)₂) → xuất hiện kết tủa trắng BaSO₄ không tan trong acid mạnh (khác với BaCO₃, BaSO₃ tan trong HCl).'
  },
  {
    id: 'chem-c2-21', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong phản ứng của Fe với H₂SO₄ loãng và với H₂SO₄ đặc nóng dư, muối sắt tạo thành lần lượt là:',
    options: [
      'FeSO₄ (sắt II) với acid loãng và Fe₂(SO₄)₃ (sắt III) với acid đặc nóng dư.',
      'Fe₂(SO₄)₃ với cả hai trường hợp.',
      'FeSO₄ với cả hai trường hợp.',
      'Fe không phản ứng với H₂SO₄ đặc nóng.'
    ],
    answer: 0,
    keywords: ['Fe + H₂SO₄ loãng → FeSO₄ + H₂', '2Fe + 6H₂SO₄ đặc nóng → Fe₂(SO₄)₃ + 3SO₂ + 6H₂O'],
    hint: 'H₂SO₄ loãng chỉ oxi hóa Fe bằng H⁺ lên +2; còn H₂SO₄ đặc nóng có S⁺⁶ oxi hóa Fe lên mức cao nhất +3!',
    memory: 'Phân biệt H₂SO₄ loãng vs đặc nóng: Loãng tác dụng Fe ra Fe²⁺ + H₂↑; Đặc nóng dư tác dụng Fe ra Fe³⁺ + SO₂↑ + H₂O (riêng đặc NGUỘI thì Fe bị thụ động!).'
  },
  {
    id: 'chem-c2-22', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Ứng dụng quan trọng của muối calcium sulfate (thạch cao, CaSO₄·2H₂O / CaSO₄·0,5H₂O) là:',
    options: [
      'Đúc tượng, bó bột cố định xương gãy, làm vật liệu xây dựng (tấm trần thạch cao).',
      'Làm phân đạm cung cấp nitrogen cho cây trồng.',
      'Làm chất tẩy trắng giấy và vải sợi.',
      'Làm nhiên liệu tên lửa.'
    ],
    answer: 0,
    keywords: ['CaSO₄ — thạch cao', 'Bó bột, đúc tượng, xây dựng', '(NH₄)₂SO₄ — phân đạm'],
    hint: 'Thạch cao nung gặp nước đông cứng nhanh nên rất quen thuộc trong y tế và xây dựng.',
    memory: 'Ứng dụng 4 muối sulfate quan trọng (SGK Hóa 11): CaSO₄ (thạch cao: bó bột, đúc tượng, xây dựng) · MgSO₄ (khoáng chất, y tế, sản xuất muối Epsom) · (NH₄)₂SO₄ (phân đạm) · BaSO₄ (chất cản quang chụp X-quang, sơn).'
  },

  // ==================== CHƯƠNG 3: ĐẠI CƯƠNG HỮU CƠ & PHỔ IR/MS (BỔ SUNG) ====================
  {
    id: 'chem-c3-11', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Đặc điểm chung nào sau đây là ĐÚNG về phần lớn các hợp chất hữu cơ?',
    options: [
      'Liên kết hóa học chủ yếu là liên kết cộng hóa trị; nhiệt độ nóng chảy, nhiệt độ sôi thấp; dễ cháy và thường kém bền với nhiệt.',
      'Chủ yếu là liên kết ion bền vững nên nhiệt độ nóng chảy luôn trên 1000°C.',
      'Phản ứng hữu cơ luôn xảy ra tức thời, hoàn toàn và chỉ tạo một sản phẩm duy nhất.',
      'Mọi hợp chất chứa nguyên tố carbon (kể cả CO₂, Na₂CO₃) đều là hợp chất hữu cơ.'
    ],
    answer: 0,
    keywords: ['Liên kết cộng hóa trị', 't° nc, t° sôi thấp', 'Dễ cháy', 'Trừ CO, CO₂, muối carbonate'],
    hint: 'Nhớ ngoại lệ: CO, CO₂, H₂CO₃, muối carbonate (CaCO₃, Na₂CO₃), carbide, cyanide là hợp chất VÔ CƠ dù có C!',
    memory: 'Hợp chất hữu cơ là hợp chất của C (trừ CO, CO₂, muối carbonate, carbide, cyanide...). Đặc điểm: liên kết cộng hóa trị, t° nóng chảy/sôi thấp, thường không tan trong nước (tan tốt trong dung môi hữu cơ), dễ cháy, phản ứng thường chậm & không hoàn toàn.'
  },
  {
    id: 'chem-c3-12', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Ngâm hoa quả với đường để lấy nước siro, ngâm củ nghệ trong rượu, hoặc tách lớp dầu ăn nổi trên mặt nước bằng phễu chiết là ứng dụng của phương pháp nào?',
    options: ['Phương pháp chiết (chiết lỏng–rắn và chiết lỏng–lỏng).', 'Phương pháp chưng cất phân đoạn.', 'Phương pháp sắc kí cột.', 'Phương pháp điện phân.'],
    answer: 0,
    keywords: ['Chiết lỏng–rắn (ngâm dược liệu/rượu thuốc)', 'Chiết lỏng–lỏng (phễu chiết)'],
    hint: 'Dùng dung môi hòa tan chọn lọc chất cần tách hoặc tách 2 chất lỏng không trộn lẫn bằng phễu chiết.',
    memory: 'Chiết gồm 2 kiểu: (1) Chiết lỏng–lỏng bằng phễu chiết cho 2 chất lỏng không trộn lẫn (vd: dầu thực vật & nước). (2) Chiết lỏng–rắn để tách chất hữu cơ khỏi mẫu rắn (vd: ngâm rượu thuốc, chiết tinh dầu/curcumin từ nghệ).'
  },
  {
    id: 'chem-c3-13', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Làm đường cát trắng tinh khiết từ nước mía (cô đặc rồi làm lạnh để đường kết tinh lại) là ứng dụng của phương pháp tinh chế nào?',
    options: ['Phương pháp kết tinh.', 'Phương pháp sắc kí cột.', 'Phương pháp chưng cất lôi cuốn hơi nước.', 'Phương pháp chiết lỏng–lỏng.'],
    answer: 0,
    keywords: ['Kết tinh', 'Chất rắn tan nhiều khi nóng, ít khi lạnh', 'Làm đường cát, muối ăn'],
    hint: 'Phương pháp tách chất rắn dựa vào sự thay đổi độ tan mạnh theo nhiệt độ.',
    memory: 'Kết tinh dùng để tách và tinh chế chất RẮN dựa vào sự khác nhau về độ tan của các chất trong dung môi và sự thay đổi độ tan theo nhiệt độ (vd: làm đường cát từ mật mía, tinh chế benzoic acid).'
  },
  {
    id: 'chem-c3-14', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Nhóm chức đặc trưng của hợp chất Aldehyde, Ketone, Carboxylic acid và Ester lần lượt là:',
    options: [
      '–CHO ; –CO– ; –COOH ; –COO–.',
      '–OH ; –O– ; –NH₂ ; –Cl.',
      '–COOH ; –CHO ; –COO– ; –CO–.',
      '–CO– ; –CHO ; –OH ; –COOH.'
    ],
    answer: 0,
    keywords: ['Aldehyde: –CHO', 'Ketone: –CO–', 'Acid: –COOH', 'Ester: –COO–'],
    hint: 'Chú ý thứ tự: Aldehyde đầu mạch (–CHO), Ketone giữa mạch (–CO–), Acid (–COOH), Ester (–COO–).',
    memory: 'Bảng nhóm chức bắt buộc thuộc HK1: Alcohol/Phenol (–OH) · Ether (–O–) · Aldehyde (–CHO) · Ketone (–CO–) · Carboxylic acid (–COOH) · Ester (–COO–) · Amine (–NH₂, –NH–, –N<).'
  },
  {
    id: 'chem-c3-15', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trên phổ hồng ngoại (IR), chất nào sau đây có ĐỒNG THỜI peak sắc nhọn mạnh của C=O (1740–1720 cm⁻¹) và cặp 2 peak đặc trưng của liên kết C–H ở vùng 2830–2695 cm⁻¹?',
    options: ['Aldehyde (R–CHO).', 'Ketone (R–CO–R′).', 'Ester (R–COO–R′).', 'Alcohol (R–OH).'],
    answer: 0,
    keywords: ['Aldehyde trên phổ IR', 'C=O (~1730 cm⁻¹)', 'C–H aldehyde: 2830–2695 cm⁻¹'],
    hint: 'Chỉ nhóm –CHO mới có nguyên tử H gắn trực tiếp vào C của nhóm C=O nên xuất hiện cặp peak C–H ở 2830–2695 cm⁻¹!',
    memory: 'Cách phân biệt nhanh Aldehyde và Ketone trên phổ IR: Cả hai đều có peak C=O sắc nhọn (~1715–1730 cm⁻¹), nhưng CHỈ ALDEHYDE có thêm cặp 2 peak C–H (của nhóm –CHO) ở 2830–2695 cm⁻¹!'
  },
  {
    id: 'chem-c3-16', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Một hợp chất X có CTPT C₃H₆O₂. Trên phổ IR của X có peak C=O sắc nhọn ở 1740 cm⁻¹ nhưng KHÔNG có dải hấp thụ rộng O–H (3300–2500 cm⁻¹). X thuộc loại hợp chất nào?',
    options: ['Ester (HCOOC₂H₅ hoặc CH₃COOCH₃).', 'Carboxylic acid (C₂H₅COOH).', 'Alcohol đa chức.', 'Ether no mạch hở.'],
    answer: 0,
    keywords: ['Có C=O (~1740), KHÔNG có O–H', 'Loại carboxylic acid → Ester'],
    hint: 'C₃H₆O₂ đơn chức có thể là acid hoặc ester; vì không có dải O–H rộng nên loại ngay acid!',
    memory: 'Mẹo đọc IR phân biệt Acid vs Ester (cùng CnH2nO2): Acid có CẢ C=O và dải O–H rất rộng (3300–2500 cm⁻¹); Ester chỉ có C=O (~1750–1735 cm⁻¹) và C–O (~1300–1000 cm⁻¹), KHÔNG có O–H!'
  },
  {
    id: 'chem-c3-17', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Công thức đơn giản nhất (CTĐGN) của glucose (C₆H₁₂O₆) và acetic acid (C₂H₄O₂) đều là:',
    options: ['CH₂O.', 'C₂H₄O₂.', 'CHO.', 'CH₄O.'],
    answer: 0,
    keywords: ['CTĐGN = tỉ lệ tối giản số nguyên tử', 'C₆H₁₂O₆ → CH₂O', 'C₂H₄O₂ → CH₂O'],
    hint: 'Rút gọn tỉ lệ 6:12:6 và 2:4:2 về phân số nguyên tối giản!',
    memory: 'Nhiều hợp chất khác nhau có thể có CÙNG công thức đơn giản nhất (vd: HCHO, CH₃COOH, C₆H₁₂O₆ đều có CTĐGN là CH₂O). Cần biết thêm M (từ phổ MS) để tìm CTPT.'
  },
  {
    id: 'chem-c3-18', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Hợp chất hữu cơ Y có công thức đơn giản nhất là CH₂O. Trên phổ khối lượng (MS), peak ion phân tử [M⁺] có giá trị m/z = 60. Công thức phân tử của Y là:',
    options: ['C₂H₄O₂.', 'CH₂O.', 'C₃H₆O₃.', 'C₄H₈O₄.'],
    answer: 0,
    keywords: ['(CH₂O)n = 30n = 60', 'n = 2 → C₂H₄O₂'],
    hint: 'Tính M(CH₂O) = 12 + 2 + 16 = 30, rồi lấy 60 / 30 để tìm hệ số n!',
    memory: 'Từ CTĐGN và phổ MS: M(CTĐGN) · n = M⁺ ⇒ 30n = 60 ⇒ n = 2 ⇒ CTPT là C₂H₄O₂.'
  },
  {
    id: 'chem-c3-19', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Theo thuyết cấu tạo hóa học của Butlerov, trong phân tử hợp chất hữu cơ, nguyên tử carbon luôn có hóa trị mấy?',
    options: ['Hóa trị IV (4 liên kết xung quanh mỗi nguyên tử C).', 'Hóa trị II.', 'Hóa trị III.', 'Hóa trị biến đổi từ I đến VI.'],
    answer: 0,
    keywords: ['Thuyết cấu tạo hóa học', 'Carbon luôn hóa trị IV', 'H = I, O = II'],
    hint: 'Khi viết công thức cấu tạo đồng phân, lỗi hay gặp nhất là đếm thiếu hoặc thừa số gạch liên kết quanh nguyên tử C!',
    memory: 'Quy tắc kiểm tra hóa trị khi viết đồng phân: Mỗi nguyên tử C luôn có đúng 4 gạch liên kết (hóa trị IV), O có 2 gạch (hóa trị II), H và halogen (Cl, Br) có 1 gạch (hóa trị I), N có 3 gạch (hóa trị III).'
  },
  {
    id: 'chem-c3-20', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong công thức khung phân tử (công thức xương cá) của một hợp chất hữu cơ, mỗi ĐỈNH gấp khúc và mỗi ĐẦU MÚT của đoạn thẳng (không ghi kí hiệu nguyên tố khác) biểu diễn:',
    options: [
      'Một nguyên tử carbon (cùng số nguyên tử H đủ để đảm bảo hóa trị IV cho C).',
      'Một nguyên tử hydrogen.',
      'Một nguyên tử oxygen.',
      'Một liên kết đôi C=C.'
    ],
    answer: 0,
    keywords: ['Công thức khung phân tử', 'Đỉnh/đầu mút = nguyên tử C', 'Ẩn nguyên tử H gắn vào C'],
    hint: 'Trong công thức khung phân tử, chỉ vẽ mạch liên kết giữa các C và ghi rõ dị tố (O, N, Cl...) cùng H gắn vào dị tố đó.',
    memory: 'Đọc nhanh công thức khung phân tử: Đếm số đỉnh + đầu mút (không ghi dị tố) = số C. Tại mỗi C, số H = 4 − (số gạch liên kết đi ra từ C đó).'
  },

  // ==================== CHUYÊN ĐỀ MỚI HK1: ĐỒNG PHÂN MẠCH HỞ ====================
  {
    id: 'chem-iso-1', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Nhận biết', source: 'Đồng phân mạch hở',
    q: 'Ba loại đồng phân CẤU TẠO thường gặp ở hợp chất hữu cơ mạch hở gồm:',
    options: [
      'Đồng phân mạch carbon, đồng phân vị trí (liên kết bội / nhóm chức) và đồng phân loại nhóm chức.',
      'Đồng phân nóng chảy, đồng phân bay hơi và đồng phân hòa tan.',
      'Đồng phân đồng đẳng, đồng phân khối lượng và đồng phân màu sắc.',
      'Đồng phân hình học, đồng phân quang học và đồng phân hạt nhân.'
    ],
    answer: 0,
    keywords: ['3 loại đồng phân cấu tạo', 'Mạch carbon', 'Vị trí', 'Loại nhóm chức'],
    hint: 'Thứ tự cấu trúc có thể khác nhau theo 3 cách: hình dạng mạch C, vị trí nhóm thế/liên kết bội, hoặc bản chất nhóm chức!',
    memory: '3 loại đồng phân cấu tạo mạch hở: (1) Mạch carbon (vd: butane & 2-methylpropane), (2) Vị trí liên kết bội/nhóm chức (vd: propan-1-ol & propan-2-ol), (3) Loại nhóm chức (vd: ethanol & dimethyl ether).'
  },
  {
    id: 'chem-iso-2', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Nhận biết', source: 'Đồng phân mạch hở',
    q: 'Số đồng phân cấu tạo mạch hở của C₄H₁₀ và C₅H₁₂ lần lượt là:',
    options: ['2 và 3.', '3 và 5.', '2 và 4.', '1 và 3.'],
    answer: 0,
    keywords: ['C₄H₁₀: 2 đồng phân', 'C₅H₁₂: 3 đồng phân', 'C₆H₁₄: 5 đồng phân'],
    hint: 'Với alkane no mạch hở: C₁–C₃ chỉ có 1 cấu tạo; bắt đầu từ C₄ mới có đồng phân mạch nhánh!',
    memory: 'Bảng số đồng phân alkane bắt buộc thuộc lòng: C₁(1) · C₂(1) · C₃(1) · C₄H₁₀ (2) · C₅H₁₂ (3) · C₆H₁₄ (5) · C₇H₁₆ (9).'
  },
  {
    id: 'chem-iso-3', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₆H₁₄ có bao nhiêu đồng phân cấu tạo mạch hở?',
    options: ['5 đồng phân.', '3 đồng phân.', '4 đồng phân.', '6 đồng phân.'],
    answer: 0,
    keywords: ['C₆H₁₄: 5 đồng phân', 'Mạch 6C (1)', 'Mạch 5C + 1 nhánh (2)', 'Mạch 4C + 2 nhánh (2)'],
    hint: 'Đếm theo chiều dài mạch chính: 6C (1 chất) + 5C có 1 nhánh CH₃ (2 vị trí: C2, C3) + 4C có 2 nhánh CH₃ (2 kiểu: 2,2- và 2,3-).',
    memory: '5 đồng phân C₆H₁₄: (1) hexane · (2) 2-methylpentane · (3) 3-methylpentane · (4) 2,2-dimethylbutane · (5) 2,3-dimethylbutane.'
  },
  {
    id: 'chem-iso-4', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Nhận biết', source: 'Đồng phân mạch hở',
    q: 'Cặp chất CH₃–CH₂–OH và CH₃–O–CH₃ (cùng CTPT C₂H₆O) thuộc loại đồng phân nào?',
    options: [
      'Đồng phân loại nhóm chức (alcohol và ether).',
      'Đồng phân mạch carbon.',
      'Đồng phân vị trí nhóm chức.',
      'Hai chất này là đồng đẳng của nhau.'
    ],
    answer: 0,
    keywords: ['C₂H₆O: 2 đồng phân', 'CH₃CH₂OH (alcohol) & CH₃OCH₃ (ether)', 'Đồng phân nhóm chức'],
    hint: 'Một chất có nhóm –OH (alcohol), chất kia có nhóm –O– (ether) → khác loại nhóm chức!',
    memory: 'Ethanol (CH₃–CH₂–OH) và dimethyl ether (CH₃–O–CH₃) có cùng CTPT C₂H₆O nhưng khác nhóm chức → là ĐỒNG PHÂN LOẠI NHÓM CHỨC (ethanol phản ứng với Na tạo H₂, ether thì không).'
  },
  {
    id: 'chem-iso-5', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Cặp chất CH₃–CH₂–CH₂–OH và CH₃–CH(OH)–CH₃ (cùng CTPT C₃H₈O) thuộc loại đồng phân nào?',
    options: [
      'Đồng phân vị trí nhóm chức.',
      'Đồng phân loại nhóm chức.',
      'Đồng phân mạch carbon.',
      'Cùng một chất vẽ theo hai chiều ngược nhau.'
    ],
    answer: 0,
    keywords: ['Propan-1-ol & Propan-2-ol', 'Cùng mạch 3C, cùng nhóm –OH', 'Khác vị trí gắn –OH'],
    hint: 'Cả hai đều có mạch thẳng 3C và cùng là alcohol, chỉ khác nhau vị trí nhóm –OH ở C số 1 hay C số 2.',
    memory: 'C₃H₈O có tổng cộng 3 đồng phân mạch hở: 2 alcohol (propan-1-ol và propan-2-ol — đồng phân vị trí nhóm chức) và 1 ether (CH₃–O–C₂H₅ — đồng phân nhóm chức).'
  },
  {
    id: 'chem-iso-6', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₃H₈O có bao nhiêu đồng phân cấu tạo mạch hở (tính cả alcohol và ether)?',
    options: ['3 đồng phân (2 alcohol, 1 ether).', '2 đồng phân (2 alcohol).', '4 đồng phân (3 alcohol, 1 ether).', '1 đồng phân duy nhất.'],
    answer: 0,
    keywords: ['C₃H₈O: k = 0', '2 alcohol + 1 ether = 3 đồng phân'],
    hint: 'Cẩn thận đề hỏi "đồng phân mạch hở" (gồm cả alcohol và ether) hay chỉ hỏi "đồng phân alcohol"!',
    memory: 'C₃H₈O (k = 0) có 3 đồng phân mạch hở: CH₃–CH₂–CH₂–OH, CH₃–CH(OH)–CH₃ (2 alcohol) và CH₃–O–CH₂–CH₃ (1 ether).'
  },
  {
    id: 'chem-iso-7', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₄H₁₀O có bao nhiêu đồng phân ALCOHOL mạch hở và bao nhiêu đồng phân ETHER mạch hở?',
    options: [
      '4 đồng phân alcohol và 3 đồng phân ether (tổng 7).',
      '3 đồng phân alcohol và 4 đồng phân ether (tổng 7).',
      '4 đồng phân alcohol và 2 đồng phân ether (tổng 6).',
      '2 đồng phân alcohol và 2 đồng phân ether (tổng 4).'
    ],
    answer: 0,
    keywords: ['C₄H₁₀O: 4 alcohol + 3 ether = 7', 'Mạch 4C (2 OH) + Mạch 3C nhánh (2 OH)', 'Ether: 1+3 (2) và 2+2 (1)'],
    hint: 'Gốc –C₄H₉ có 4 gốc (n-butyl, sec-butyl, isobutyl, tert-butyl) → 4 alcohol. Ether chia 4C = 1+3 (2 kiểu gốc C₃) và 2+2 (1 kiểu) → 3 ether!',
    memory: 'Công thức nhớ siêu nhanh gốc alkyl no: –C₃H₇ (2 gốc), –C₄H₉ (4 gốc), –C₅H₁₁ (8 gốc) ⇒ C₄H₁₀O có 4 alcohol + 3 ether = 7 đồng phân mạch hở.'
  },
  {
    id: 'chem-iso-8', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₄H₈, số đồng phân CẤU TẠO mạch hở (alkene) là bao nhiêu?',
    options: [
      '3 đồng phân cấu tạo (but-1-ene, but-2-ene, 2-methylpropene).',
      '2 đồng phân cấu tạo.',
      '4 đồng phân cấu tạo.',
      '5 đồng phân cấu tạo.'
    ],
    answer: 0,
    keywords: ['C₄H₈ mạch hở: 3 đồng phân cấu tạo', '4 nếu tính cả cis–trans'],
    hint: 'Phân biệt kỹ chữ "đồng phân cấu tạo" (3) với "tổng số đồng phân kể cả đồng phân hình học" (4)!',
    memory: 'C₄H₈ mạch hở (k = 1, 1 nối đôi C=C) có 3 ĐP cấu tạo: CH₂=CH–CH₂–CH₃, CH₃–CH=CH–CH₃ (có cis/trans), CH₂=C(CH₃)–CH₃. Nếu đề tính cả đồng phân hình học thì đáp án là 4.'
  },
  {
    id: 'chem-iso-9', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Cho 4 công thức viết dưới dạng thu gọn sau: (1) CH₃–CH₂–CH₂–CH₃; (2) CH₃–CH(CH₃)–CH₃; (3) CH₂(CH₃)–CH₂–CH₃; (4) CH₃–CH₂–CH(CH₃)–H. Những công thức nào biểu diễn CÙNG MỘT CHẤT butane?',
    options: ['(1), (3) và (4).', '(1) và (2).', '(2), (3) và (4).', 'Cả 4 công thức đều là các đồng phân khác nhau.'],
    answer: 0,
    keywords: ['Bẫy bẻ góc mạch C', 'CH₂(CH₃)– thực chất là CH₃–CH₂– đầu mạch', 'Chỉ (2) là isobutane'],
    hint: 'Gắn nhóm –CH₃ vào nguyên tử C đầu mạch (số 1) KHÔNG tạo nhánh mà chỉ kéo dài mạch thẳng thành 4C liên tiếp!',
    memory: 'Bẫy kinh điển khi viết đồng phân: KHÔNG BAO GIỜ gắn nhánh –CH₃ vào C đầu mạch (C số 1 hoặc C cuối), vì mạch chỉ bị bẻ cong chữ L chứ vẫn là mạch thẳng không nhánh!'
  },
  {
    id: 'chem-iso-10', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₂H₄O₂, hai đồng phân ĐƠN CHỨC mạch hở quen thuộc là:',
    options: [
      'CH₃–COOH (acetic acid) và H–COO–CH₃ (methyl formate).',
      'CH₃–CH₂–OH và CH₃–O–CH₃.',
      'CH₃–CHO và CH₂=CH–OH.',
      'HO–CH₂–CH₂–OH và CH₃–CO–CH₃.'
    ],
    answer: 0,
    keywords: ['C₂H₄O₂ (k = 1)', '1 carboxylic acid (CH₃COOH)', '1 ester (HCOOCH₃)'],
    hint: 'Tính độ bất bão hòa k = (2×2 + 2 − 4)/2 = 1 → có 1 nhóm C=O trong –COOH hoặc –COO–!',
    memory: 'C₂H₄O₂ (k = 1) có 2 đồng phân đơn chức mạch hở: CH₃–COOH (carboxylic acid, làm đỏ quỳ tím) và H–COO–CH₃ (ester, mùi thơm, không có dải O–H trên phổ IR).'
  },
  {
    id: 'chem-iso-11', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₃H₆O₂ có bao nhiêu đồng phân ĐƠN CHỨC mạch hở (gồm carboxylic acid và ester)?',
    options: [
      '3 đồng phân (1 acid: CH₃CH₂COOH; 2 ester: HCOOC₂H₅ và CH₃COOCH₃).',
      '2 đồng phân (1 acid và 1 ester).',
      '4 đồng phân (2 acid và 2 ester).',
      '1 đồng phân duy nhất.'
    ],
    answer: 0,
    keywords: ['C₃H₆O₂ đơn chức: 3 ĐP', 'CH₃CH₂COOH', 'HCOOCH₂CH₃', 'CH₃COOCH₃'],
    hint: 'Viết acid trước (nhóm –COOH chiếm 1C → còn 2C), sau đó viết ester R–COO–R′ bằng cách dịch chuyển số C giữa R (từ 0C là H–) và R′ (tối thiểu 1C)!',
    memory: 'Quy tắc viết nhanh đồng phân ester CnH2nO2 (mạch hở): Bắt đầu từ H–COO–R′ rồi chuyển dần từng C sang gốc acid: C₃H₆O₂ có 2 ester (HCOOC₂H₅, CH₃COOCH₃) + 1 acid (C₂H₅COOH) = 3 đồng phân đơn chức.'
  },
  {
    id: 'chem-iso-12', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₄H₉Cl có bao nhiêu đồng phân cấu tạo mạch hở?',
    options: ['4 đồng phân.', '2 đồng phân.', '3 đồng phân.', '5 đồng phân.'],
    answer: 0,
    keywords: ['C₄H₉Cl: 4 đồng phân', 'Bậc I (2), Bậc II (1), Bậc III (1)'],
    hint: 'Có 2 bộ khung mạch 4C: mạch thẳng (gắn Cl ở C1, C2 → 2 chất) và mạch nhánh isobutane (gắn Cl ở C đầu nhánh hoặc C giữa → 2 chất).',
    memory: '4 đồng phân C₄H₉Cl: CH₃CH₂CH₂CH₂Cl (bậc I), CH₃CH₂CHClCH₃ (bậc II), (CH₃)₂CHCH₂Cl (bậc I), (CH₃)₃CCl (bậc III) — tương ứng đúng 4 gốc butyl!'
  },
  {
    id: 'chem-iso-13', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₃H₆O (k = 1), hai đồng phân CARBONYL (bền, chứa nhóm C=O) mạch hở là:',
    options: [
      'CH₃–CH₂–CHO (aldehyde) và CH₃–CO–CH₃ (ketone).',
      'CH₃–CH₂–OH và CH₃–O–CH₃.',
      'CH₃–COOH và H–COO–CH₃.',
      'CH₂=CH–CH₃ và CH≡C–CH₃.'
    ],
    answer: 0,
    keywords: ['C₃H₆O carbonyl: 2 ĐP', 'Propanal (–CHO)', 'Propanone / Acetone (–CO–)'],
    hint: 'Nhóm C=O nằm ở đầu mạch tạo aldehyde (–CHO), nằm ở giữa mạch tạo ketone (–CO–).',
    memory: 'Hợp chất carbonyl mạch hở no đơn chức CnH2nO (k = 1): Aldehyde (–CHO đầu mạch, từ C₁) và Ketone (–CO– giữa mạch, tối thiểu từ C₃ là CH₃–CO–CH₃).'
  },
  {
    id: 'chem-iso-14', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₄H₆ có bao nhiêu đồng phân ALKYNE mạch hở (chứa 1 liên kết ba C≡C)?',
    options: [
      '2 đồng phân (CH≡C–CH₂–CH₃ và CH₃–C≡C–CH₃).',
      '3 đồng phân.',
      '4 đồng phân.',
      '1 đồng phân.'
    ],
    answer: 0,
    keywords: ['C₄H₆ alkyne: 2 ĐP', 'But-1-yne & But-2-yne', 'Mạch nhánh 4C không đặt được C≡C'],
    hint: 'Thử đặt liên kết ba C≡C vào mạch nhánh 3C+1 nhánh → nguyên tử C trung tâm sẽ có hóa trị 5 (vô lí)!',
    memory: 'C₄H₆ (k = 2) chỉ có 2 đồng phân ALKYNE (but-1-yne, but-2-yne) vì mạch nhánh không thể chứa C≡C mà vẫn giữ hóa trị IV cho C. (Nếu tính cả alkadiene mạch hở thì có thêm buta-1,3-diene và buta-1,2-diene → tổng 4).'
  },
  {
    id: 'chem-iso-15', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Hợp chất X có CTPT C₃H₈O. Phổ hồng ngoại (IR) của X KHÔNG xuất hiện peak tù rộng ở vùng 3500–3200 cm⁻¹. Công thức cấu tạo ĐÚNG của X là:',
    options: [
      'CH₃–O–CH₂–CH₃ (ethyl methyl ether).',
      'CH₃–CH₂–CH₂–OH (propan-1-ol).',
      'CH₃–CH(OH)–CH₃ (propan-2-ol).',
      'CH₃–CO–CH₃ (propanone).'
    ],
    answer: 0,
    keywords: ['Không có peak O–H (3500–3200)', 'Loại 2 alcohol → Ether', 'CH₃–O–CH₂–CH₃'],
    hint: 'Không có tín hiệu O–H (3500–3200 cm⁻¹) nghĩa là phân tử không phải alcohol → chỉ còn 1 đồng phân ether duy nhất!',
    memory: 'Dạng bài vận dụng chuẩn đề cuối kì 1 GDPT 2018: Kết hợp viết các đồng phân mạch hở của CTPT rồi dùng phổ IR để chốt ĐÚNG 1 công thức cấu tạo!'
  },
  {
    id: 'chem-iso-16', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Để kiểm tra nhanh công thức cấu tạo của một đồng phân mạch hở mới viết xem có bị TRÙNG LẶP với công thức trước đó không, cách chắc chắn nhất là:',
    options: [
      'Tìm mạch carbon chính dài nhất (có chứa nhóm chức/liên kết bội nếu có) và đánh số vị trí nhánh/nhóm chức (hoặc gọi tên IUPAC).',
      'Nhìn xem hai công thức được vẽ nằm ngang hay vẽ bẻ góc chữ L.',
      'Đếm tổng số nguyên tử C và H xem có giống nhau không.',
      'Xem nhóm –OH nằm bên trái hay bên phải tờ giấy.'
    ],
    answer: 0,
    keywords: ['Chống viết trùng đồng phân', 'Tìm mạch chính dài nhất', 'Đối xứng trục & đánh số'],
    hint: 'Hai công thức vẽ khác hướng nhưng cùng mạch chính và cùng bộ chỉ số vị trí (cùng tên IUPAC) thực chất chỉ là 1 chất!',
    memory: 'Bí kíp 3 bước viết đồng phân mạch hở không sót – không trùng: (1) Tính độ bất bão hòa k → xác định loại nhóm chức/liên kết bội. (2) Giảm dần mạch C chính từ dài đến ngắn, chỉ gắn nhánh ở C giữa (không gắn đầu mạch). (3) Xét trục đối xứng khi gắn liên kết bội/nhóm chức và kiểm tra lại hóa trị IV của mọi nguyên tử C!'
  },
  // ==================== BỔ SUNG +100 CÂU ÔN TẬP HÓA HỌC 11 HK1 (NĂM MỚI 2027) ====================
  {
    id: 'chem-c1-23', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Khi một phản ứng thuận nghịch đã đạt đến trạng thái cân bằng hóa học, phát biểu nào sau đây là SAI?',
    options: [
      'Phản ứng thuận và phản ứng nghịch đều dừng lại hoàn toàn.',
      'Tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch (vt = vn ≠ 0).',
      'Nồng độ của các chất tham gia và sản phẩm không thay đổi theo thời gian.',
      'Cân bằng hóa học là một cân bằng động.'
    ],
    answer: 0,
    keywords: ['Cân bằng động', 'vt = vn ≠ 0', 'Phản ứng không dừng lại'],
    hint: 'Ở trạng thái cân bằng động, hai chiều phản ứng vẫn tiếp tục xảy ra với tốc độ bằng nhau.',
    memory: 'Cân bằng hóa học là cân bằng ĐỘNG: phản ứng thuận và nghịch KHÔNG dừng lại mà diễn ra đồng thời với tốc độ bằng nhau (vt = vn), khiến nồng độ mọi chất giữ nguyên.'
  },
  {
    id: 'chem-c1-24', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Vai trò của CHẤT XÚC TÁC đối với một phản ứng thuận nghịch là gì?',
    options: [
      'Làm tăng đồng thời tốc độ phản ứng thuận và nghịch như nhau, giúp hệ nhanh đạt cân bằng nhưng không làm chuyển dịch cân bằng.',
      'Chỉ làm tăng tốc độ phản ứng thuận nên làm tăng hiệu suất sản phẩm.',
      'Làm tăng giá trị hằng số cân bằng KC của phản ứng.',
      'Làm chuyển dịch cân bằng theo chiều tỏa nhiệt.'
    ],
    answer: 0,
    keywords: ['Chất xúc tác', 'Không làm dịch chuyển cân bằng', 'Nhanh đạt trạng thái cân bằng'],
    hint: 'Xúc tác làm giảm năng lượng hoạt hóa cho cả hai chiều như nhau nên vị trí cân bằng giữ nguyên!',
    memory: 'Chất xúc tác KHÔNG làm chuyển dịch cân bằng và KHÔNG làm thay đổi KC; nó chỉ làm tăng tốc độ cả 2 chiều như nhau để hệ mau đạt trạng thái cân bằng.'
  },
  {
    id: 'chem-c1-25', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Cho phản ứng dị thể: C(s) + CO₂(g) ⇌ 2CO(g). Biểu thức hằng số cân bằng KC của phản ứng là:',
    options: [
      'KC = [CO]² / [CO₂].',
      'KC = [CO]² / ([C]·[CO₂]).',
      'KC = [CO] / [CO₂].',
      'KC = ([C]·[CO₂]) / [CO]².'
    ],
    answer: 0,
    keywords: ['Cân bằng dị thể', 'Bỏ chất rắn (s)', 'KC = [CO]² / [CO₂]'],
    hint: 'Nồng độ của chất rắn nguyên chất C(s) là hằng số nên không đưa vào biểu thức KC!',
    memory: 'Khi viết biểu thức KC: luôn lấy tích nồng độ sản phẩm (mũ hệ số) chia tích nồng độ chất tham gia (mũ hệ số), và BỎ QUA chất rắn (s) cũng như dung môi lỏng nguyên chất.'
  },
  {
    id: 'chem-c1-26', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Xét cân bằng trong bình kín: 2NO₂(g, màu nâu đỏ) ⇌ N₂O₄(g, không màu), ΔrH°298 = −58 kJ. Khi ngâm bình chứa hỗn hợp khí vào cốc NƯỚC ĐÁ (hạ nhiệt độ), màu nâu đỏ trong bình thay đổi ra sao?',
    options: [
      'Nhạt màu dần vì cân bằng chuyển dịch theo chiều thuận (tỏa nhiệt) tạo thêm N₂O₄ không màu.',
      'Đậm màu dần vì cân bằng chuyển dịch theo chiều nghịch tạo thêm NO₂.',
      'Không đổi màu vì áp suất không đổi.',
      'Chuyển sang màu xanh lam do tạo thành N₂O₃.'
    ],
    answer: 0,
    keywords: ['2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu)', 'Hạ t° → chiều tỏa nhiệt', 'Màu nhạt dần'],
    hint: 'ΔrH° < 0 nghĩa là chiều thuận tỏa nhiệt. Ngâm nước đá là hạ nhiệt độ → cân bằng dịch theo chiều tỏa nhiệt!',
    memory: 'Thí nghiệm kinh điển SGK Hóa 11: 2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu), ΔrH° < 0. Ngâm nước đá (lạnh) → dịch thuận → màu NHẠT dần. Ngâm nước nóng → dịch nghịch → màu ĐẬM dần.'
  },
  {
    id: 'chem-c1-27', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Cho cân bằng: PCl₅(g) ⇌ PCl₃(g) + Cl₂(g). Nếu TĂNG ÁP SUẤT chung của hệ (ở nhiệt độ không đổi), cân bằng sẽ chuyển dịch theo chiều nào?',
    options: [
      'Chiều nghịch (từ 2 mol khí sang 1 mol khí).',
      'Chiều thuận (từ 1 mol khí sang 2 mol khí).',
      'Không chuyển dịch vì đều là chất khí.',
      'Chiều thuận rồi sau đó dừng hẳn.'
    ],
    answer: 0,
    keywords: ['Tăng áp suất → giảm số mol khí', 'PCl₅ (1 mol) ⇌ PCl₃ + Cl₂ (2 mol)', 'Chiều nghịch'],
    hint: 'Tăng áp suất luôn làm cân bằng dịch chuyển theo chiều làm GIẢM số mol phân tử khí!',
    memory: 'Nguyên lí Le Chatelier về áp suất: Tăng P → dịch về phía ÍT mol khí hơn; Giảm P → dịch về phía NHIỀU mol khí hơn. Ở đây vế trái có 1 mol khí < vế phải 2 mol khí → tăng P dịch chiều nghịch.'
  },
  {
    id: 'chem-c1-28', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong phản ứng sản xuất vôi sống: CaCO₃(s) ⇌ CaO(s) + CO₂(g), ΔrH°298 = +179,2 kJ. Để thu được nhiều CaO hơn (cân bằng dịch theo chiều thuận), người ta cần thực hiện biện pháp nào?',
    options: [
      'Nung ở nhiệt độ cao và liên tục dẫn khí CO₂ thoát ra ngoài.',
      'Hạ nhiệt độ lò nung và nén thêm khí CO₂ vào lò.',
      'Tăng áp suất khí CO₂ và thêm thật nhiều chất xúc tác.',
      'Đậy kín hoàn toàn lò nung ở nhiệt độ phòng.'
    ],
    answer: 0,
    keywords: ['Nung vôi thu nhiệt (ΔrH° > 0)', 'Tăng t° → dịch thuận', 'Giảm [CO₂] → dịch thuận'],
    hint: 'Phản ứng thuận thu nhiệt (ΔrH° > 0) và sinh ra khí CO₂. Làm thế nào để đẩy cân bằng sang phải?',
    memory: 'CaCO₃ ⇌ CaO + CO₂ (ΔrH° > 0): tăng nhiệt độ (dịch chiều thu nhiệt = chiều thuận) và hút/thổi khí CO₂ ra ngoài (giảm nồng độ sản phẩm → dịch thuận) giúp nung vôi đạt hiệu suất cao.'
  },
  {
    id: 'chem-c1-29', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Cho cân bằng: CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g). Ở nhiệt độ T, nồng độ lúc cân bằng là [CO] = 0,2 M; [H₂O] = 0,5 M; [CO₂] = 0,4 M; [H₂] = 0,4 M. Giá trị KC ở nhiệt độ T là:',
    options: [
      '1,6.',
      '0,625.',
      '0,8.',
      '3,2.'
    ],
    answer: 0,
    keywords: ['KC = ([CO₂]·[H₂])/([CO]·[H₂O])', '(0,4 × 0,4)/(0,2 × 0,5)', 'KC = 1,6'],
    hint: 'Thay trực tiếp các nồng độ cân bằng vào biểu thức KC = ([CO₂]·[H₂]) / ([CO]·[H₂O]).',
    memory: 'KC = (0,4 × 0,4) / (0,2 × 0,5) = 0,16 / 0,10 = 1,6. Chú ý kiểm tra hệ số phương trình đều bằng 1.'
  },
  {
    id: 'chem-c1-30', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Xét phản ứng: H₂(g) + I₂(g) ⇌ 2HI(g). Ban đầu cho vào bình kín [H₂] = 1,0 M và [I₂] = 1,0 M. Khi đạt cân bằng, nồng độ [HI] = 1,6 M. Giá trị hằng số cân bằng KC của phản ứng ở nhiệt độ này là:',
    options: [
      '64.',
      '16.',
      '8.',
      '32.'
    ],
    answer: 0,
    keywords: ['Bảng Ban đầu – Phản ứng – Cân bằng', '[H₂]cb = [I₂]cb = 0,2 M', 'KC = 1,6² / (0,2 × 0,2) = 64'],
    hint: 'Tạo ra 1,6 M HI thì lượng H₂ và I₂ đã phản ứng mỗi chất là 1,6 / 2 = 0,8 M → còn lại 0,2 M!',
    memory: 'Lập bảng 3 dòng: Tạo 1,6 M HI ⇒ phản ứng 0,8 M H₂ và 0,8 M I₂ ⇒ lúc cân bằng [H₂] = [I₂] = 1,0 − 0,8 = 0,2 M. Vậy KC = (1,6)² / (0,2 × 0,2) = 2,56 / 0,04 = 64.'
  },
  {
    id: 'chem-c1-31', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Xét cân bằng: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g). Ở nhiệt độ T, nồng độ ban đầu [SO₂] = 0,8 M; [O₂] = 0,6 M. Khi cân bằng có 50% lượng SO₂ đã phản ứng. Nồng độ cân bằng của [SO₂], [O₂], [SO₃] lần lượt là:',
    options: [
      '0,4 M; 0,4 M; 0,4 M.',
      '0,4 M; 0,2 M; 0,4 M.',
      '0,4 M; 0,4 M; 0,8 M.',
      '0,4 M; 0,3 M; 0,4 M.'
    ],
    answer: 0,
    keywords: ['50% SO₂ phản ứng = 0,4 M', 'O₂ phản ứng = 0,2 M', 'Tỉ lệ 2 : 1 : 2'],
    hint: '50% của 0,8 M là 0,4 M SO₂ phản ứng. Theo hệ số 2 : 1 : 2 thì O₂ phản ứng 0,2 M và SO₃ sinh ra 0,4 M!',
    memory: 'Theo tỉ lệ mol 2SO₂ : 1O₂ : 2SO₃: Δ[SO₂] = 0,4 M ⇒ Δ[O₂] = 0,2 M, Δ[SO₃] = 0,4 M. Lúc cân bằng: [SO₂] = 0,8 − 0,4 = 0,4 M; [O₂] = 0,6 − 0,2 = 0,4 M; [SO₃] = 0,4 M.'
  },
  {
    id: 'chem-c1-32', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Phương trình điện li nào sau đây được viết ĐÚNG?',
    options: [
      'CH₃COOH ⇌ CH₃COO⁻ + H⁺.',
      'Na₂SO₄ ⇌ 2Na⁺ + SO₄²⁻.',
      'HCl ⇌ H⁺ + Cl⁻.',
      'HF → H⁺ + F⁻.'
    ],
    answer: 0,
    keywords: ['Điện li yếu dùng ⇌', 'Điện li mạnh dùng →', 'CH₃COOH là acid yếu'],
    hint: 'Nhớ quy tắc mũi tên: chất điện li mạnh dùng (→), chất điện li yếu dùng (⇌)!',
    memory: 'CH₃COOH và HF là acid yếu phải dùng mũi tên ⇌; còn Na₂SO₄ và HCl là chất điện li mạnh phải dùng mũi tên một chiều →.'
  },
  {
    id: 'chem-c1-33', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Hòa tan 0,1 mol Al₂(SO₄)₃ vào nước thu được 500 mL dung dịch (coi muối điện li hoàn toàn). Nồng độ mol của ion Al³⁺ và SO₄²⁻ trong dung dịch lần lượt là:',
    options: [
      '0,4 M và 0,6 M.',
      '0,2 M và 0,3 M.',
      '0,2 M và 0,6 M.',
      '0,4 M và 0,2 M.'
    ],
    answer: 0,
    keywords: ['CM = 0,1 / 0,5 = 0,2 M', 'Al₂(SO₄)₃ → 2Al³⁺ + 3SO₄²⁻', '[Al³⁺] = 0,4 M; [SO₄²⁻] = 0,6 M'],
    hint: 'Tính CM của Al₂(SO₄)₃ trước (0,1 / 0,5 = 0,2 M), sau đó nhân lần lượt với 2 và 3!',
    memory: 'CM(Al₂(SO₄)₃) = 0,1 / 0,5 = 0,2 M. Vì Al₂(SO₄)₃ → 2Al³⁺ + 3SO₄²⁻ nên [Al³⁺] = 2 × 0,2 = 0,4 M và [SO₄²⁻] = 3 × 0,2 = 0,6 M.'
  },
  {
    id: 'chem-c1-34', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Một dung dịch chứa 0,2 mol Na⁺; 0,1 mol Mg²⁺; 0,1 mol Cl⁻ và x mol SO₄²⁻. Theo định luật bảo toàn điện tích, giá trị của x là:',
    options: [
      '0,15 mol.',
      '0,30 mol.',
      '0,20 mol.',
      '0,10 mol.'
    ],
    answer: 0,
    keywords: ['Bảo toàn điện tích', 'Σn(+) = Σn(−)', '0,2×1 + 0,1×2 = 0,1×1 + 2x'],
    hint: 'Tổng số mol điện tích dương = tổng số mol điện tích âm: 0,2·1 + 0,1·2 = 0,1·1 + x·2.',
    memory: 'Bảo toàn điện tích: 0,2×1 + 0,1×2 = 0,1×1 + 2x ⇒ 0,4 = 0,1 + 2x ⇒ 2x = 0,3 ⇒ x = 0,15 mol.'
  },
  {
    id: 'chem-c1-35', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Theo thuyết Brønsted – Lowry, khái niệm nào sau đây ĐÚNG về acid và base?',
    options: [
      'Acid là chất cho proton (H⁺), base là chất nhận proton (H⁺).',
      'Acid là chất nhận proton (H⁺), base là chất cho proton (H⁺).',
      'Acid chỉ là chất phân li ra H⁺ trong nước, base chỉ là chất có sẵn nhóm OH.',
      'Acid là chất nhường electron, base là chất nhận electron.'
    ],
    answer: 0,
    keywords: ['Thuyết Brønsted – Lowry', 'Acid cho H⁺', 'Base nhận H⁺'],
    hint: 'Câu thần chú ngắn gọn: "Acid CHO H⁺ – Base NHẬN H⁺"!',
    memory: 'Thuyết Brønsted – Lowry tổng quát hơn thuyết Arrhenius: Acid là chất/ion NHƯỜNG proton (H⁺), Base là chất/ion NHẬN proton (H⁺). Giải thích được tính base của NH₃, CO₃²⁻...'
  },
  {
    id: 'chem-c1-36', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong phản ứng thuận nghịch: CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻. Theo thuyết Brønsted – Lowry, ở chiều thuận vai trò của CO₃²⁻ và H₂O lần lượt là:',
    options: [
      'Base và acid.',
      'Acid và base.',
      'Cả hai đều là acid.',
      'Chất oxi hóa và chất khử.'
    ],
    answer: 0,
    keywords: ['CO₃²⁻ nhận H⁺ → base', 'H₂O nhường H⁺ → acid', 'Thủy phân anion gốc acid yếu'],
    hint: 'Quan sát xem chất nào nhận thêm 1 H⁺ (CO₃²⁻ → HCO₃⁻) và chất nào mất đi 1 H⁺ (H₂O → OH⁻)!',
    memory: 'CO₃²⁻ nhận H⁺ để thành HCO₃⁻ nên CO₃²⁻ là BASE; H₂O nhường H⁺ để thành OH⁻ nên H₂O là ACID. Đó cũng là lí do dung dịch Na₂CO₃ có môi trường kiềm (pH > 7).'
  },
  {
    id: 'chem-c1-37', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong phản ứng: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺. Theo thuyết Brønsted – Lowry, cặp acid – base liên hợp trong phản ứng là:',
    options: [
      'NH₄⁺ / NH₃ và H₃O⁺ / H₂O.',
      'NH₄⁺ / H₂O và NH₃ / H₃O⁺.',
      'NH₄⁺ / H₃O⁺ và NH₃ / H₂O.',
      'Không có cặp acid – base liên hợp.'
    ],
    answer: 0,
    keywords: ['Cặp acid – base liên hợp', 'Hơn kém nhau 1 H⁺', 'NH₄⁺ / NH₃ và H₃O⁺ / H₂O'],
    hint: 'Một cặp acid – base liên hợp gồm hai tiểu phân hơn kém nhau đúng 1 proton H⁺!',
    memory: 'Acid liên hợp luôn có nhiều hơn base liên hợp đúng 1 ion H⁺: NH₄⁺ (acid) ↔ NH₃ (base) và H₃O⁺ (acid) ↔ H₂O (base).'
  },
  {
    id: 'chem-c1-38', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong nước tinh khiết ở 25°C, tích số ion của nước Kw = [H⁺]·[OH⁻] có giá trị bằng:',
    options: [
      '1,0 × 10⁻¹⁴.',
      '1,0 × 10⁻⁷.',
      '14.',
      '7.'
    ],
    answer: 0,
    keywords: ['Tích số ion của nước', 'Kw = [H⁺][OH⁻] = 10⁻¹⁴ ở 25°C', 'pH + pOH = 14'],
    hint: 'Trong nước nguyên chất ở 25°C, [H⁺] = [OH⁻] = 10⁻⁷ M, nhân lại ra bao nhiêu?',
    memory: 'Ở 25°C: Kw = [H⁺]·[OH⁻] = 10⁻⁷ × 10⁻⁷ = 10⁻¹⁴ ⇒ pH + pOH = 14 cho mọi dung dịch loãng ở 25°C.'
  },
  {
    id: 'chem-c1-39', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Dung dịch có môi trường trung tính ở 25°C thỏa mãn điều kiện nào sau đây?',
    options: [
      '[H⁺] = [OH⁻] = 10⁻⁷ M (pH = 7).',
      '[H⁺] > 10⁻⁷ M (pH < 7).',
      '[H⁺] < 10⁻⁷ M (pH > 7).',
      '[H⁺] = 0 M và [OH⁻] = 0 M.'
    ],
    answer: 0,
    keywords: ['Môi trường trung tính', 'pH = 7', '[H⁺] = [OH⁻] = 10⁻⁷ M'],
    hint: 'Trong môi trường trung tính ở 25°C, nồng độ H⁺ và OH⁻ bằng nhau và cùng bằng 10⁻⁷ M.',
    memory: 'Ở 25°C: pH < 7 là môi trường acid ([H⁺] > 10⁻⁷ M); pH = 7 là trung tính ([H⁺] = [OH⁻] = 10⁻⁷ M); pH > 7 là base ([H⁺] < 10⁻⁷ M).'
  },
  {
    id: 'chem-c1-40', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Dung dịch H₂SO₄ nồng độ 0,0005 M (coi điện li hoàn toàn cả 2 nấc) có giá trị pH bằng bao nhiêu?',
    options: [
      'pH = 3.',
      'pH = 3,3.',
      'pH = 4.',
      'pH = 11.'
    ],
    answer: 0,
    keywords: ['H₂SO₄ → 2H⁺ + SO₄²⁻', '[H⁺] = 2 × 0,0005 = 10⁻³ M', 'pH = 3'],
    hint: 'Nhớ nhân hệ số 2 cho H₂SO₄: [H⁺] = 2 × 0,0005 = 0,001 = 10⁻³ M!',
    memory: 'H₂SO₄ điện li 2 H⁺ ⇒ [H⁺] = 2 × 0,0005 = 0,001 = 10⁻³ M ⇒ pH = −lg(10⁻³) = 3.'
  },
  {
    id: 'chem-c1-41', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Khi pha loãng 100 lần một dung dịch NaOH có pH = 13 bằng nước cất, giá trị pH của dung dịch thu được là:',
    options: [
      'pH = 11.',
      'pH = 12.',
      'pH = 10.',
      'pH = 13.'
    ],
    answer: 0,
    keywords: ['Pha loãng base 100 = 10² lần', 'pH base giảm đi 2 đơn vị', '13 − 2 = 11'],
    hint: 'Pha loãng base mạnh 10ⁿ lần thì [OH⁻] giảm 10ⁿ lần → pOH tăng n → pH GIẢM n đơn vị!',
    memory: 'Mẹo pha loãng cực nhanh: Pha loãng 10ⁿ lần ⇒ Acid mạnh: pH TĂNG thêm n (nhưng < 7); Base mạnh: pH GIẢM đi n (nhưng > 7). Ở đây 100 = 10² ⇒ pH = 13 − 2 = 11.'
  },
  {
    id: 'chem-c1-42', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Trộn 100 mL dung dịch HCl 0,12 M với 100 mL dung dịch NaOH 0,10 M. Giá trị pH của dung dịch thu được sau khi trộn là:',
    options: [
      'pH = 2.',
      'pH = 1.',
      'pH = 12.',
      'pH = 7.'
    ],
    answer: 0,
    keywords: ['nH⁺ = 0,012; nOH⁻ = 0,010', 'nH⁺ dư = 0,002 mol', '[H⁺] = 0,002 / 0,2 = 0,01 M → pH = 2'],
    hint: 'Tính n(H⁺) dư = 0,012 − 0,010 = 0,002 mol, rồi chia cho TỔNG thể tích 0,2 L!',
    memory: 'n(H⁺) = 0,012 mol; n(OH⁻) = 0,010 mol ⇒ H⁺ dư 0,002 mol. Tổng V = 0,1 + 0,1 = 0,2 L ⇒ [H⁺] = 0,002 / 0,2 = 0,01 = 10⁻² M ⇒ pH = 2.'
  },
  {
    id: 'chem-c1-43', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Trộn 200 mL dung dịch NaOH 0,015 M với 300 mL dung dịch HCl 0,010 M. Giá trị pH của dung dịch sau phản ứng là:',
    options: [
      'pH = 7.',
      'pH = 2.',
      'pH = 12.',
      'pH = 11.'
    ],
    answer: 0,
    keywords: ['nOH⁻ = 0,2 × 0,015 = 0,003 mol', 'nH⁺ = 0,3 × 0,010 = 0,003 mol', 'Trung hòa vừa đủ → pH = 7'],
    hint: 'So sánh n(OH⁻) = 0,2 × 0,015 và n(H⁺) = 0,3 × 0,010!',
    memory: 'n(OH⁻) = 0,003 mol = n(H⁺) = 0,003 mol ⇒ phản ứng trung hòa vừa đủ tạo dung dịch NaCl trung tính có pH = 7.'
  },
  {
    id: 'chem-c1-44', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'So sánh giá trị pH của 2 dung dịch có cùng nồng độ 0,1 M là HCl (pH₁) và CH₃COOH (pH₂). Nhận xét nào sau đây ĐÚNG?',
    options: [
      'pH₁ = 1 < pH₂ < 7 (do CH₃COOH là acid yếu, chỉ điện li một phần).',
      'pH₁ = pH₂ = 1 (vì cùng có 1 nguyên tử H linh động).',
      'pH₁ > pH₂ > 7.',
      'pH₂ = 1 < pH₁.'
    ],
    answer: 0,
    keywords: ['Acid mạnh vs acid yếu cùng CM', '[H⁺](CH₃COOH) < 0,1 M', 'pH(HCl) < pH(CH₃COOH)'],
    hint: 'Acid yếu điện li không hoàn toàn nên [H⁺] nhỏ hơn nồng độ ban đầu 0,1 M → pH lớn hơn 1!',
    memory: 'Cùng nồng độ 0,1 M: HCl điện li hoàn toàn nên [H⁺] = 0,1 M ⇒ pH₁ = 1; còn CH₃COOH điện li một phần nên [H⁺] < 0,1 M ⇒ 1 < pH₂ < 7.'
  },
  {
    id: 'chem-c1-45', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Dãy dung dịch muối nào sau đây ĐỀU có môi trường trung tính (pH ≈ 7), không làm đổi màu quỳ tím?',
    options: [
      'NaCl, KNO₃, Na₂SO₄, BaCl₂.',
      'Na₂CO₃, CH₃COONa, K₂S, Na₃PO₄.',
      'NH₄Cl, FeCl₃, Al(NO₃)₃, CuSO₄.',
      'NaCl, Na₂CO₃, NH₄Cl, K₂SO₄.'
    ],
    answer: 0,
    keywords: ['Muối của acid mạnh + base mạnh', 'Không bị thủy phân', 'pH = 7'],
    hint: 'Muối tạo từ cation của base mạnh (Na⁺, K⁺, Ba²⁺, Ca²⁺) và anion của acid mạnh (Cl⁻, NO₃⁻, SO₄²⁻) không bị thủy phân!',
    memory: 'Quy tắc môi trường muối: Mạnh + Mạnh → pH = 7 (NaCl, KNO₃, Na₂SO₄); Base mạnh + Acid yếu → pH > 7 (Na₂CO₃, CH₃COONa); Base yếu + Acid mạnh → pH < 7 (NH₄Cl, AlCl₃, FeCl₃, CuSO₄).'
  },
  {
    id: 'chem-c1-46', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Để khử chua cho đất trồng trọt có độ pH thấp (pH khoảng 4,5–5,0), nông dân thường bón chất nào sau đây?',
    options: [
      'Vôi sống (CaO), vôi tôi (Ca(OH)₂) hoặc bột đá vôi (CaCO₃).',
      'Phân đạm ammonium sulfate (NH₄)₂SO₄.',
      'Dung dịch sulfuric acid loãng H₂SO₄.',
      'Muối ăn sodium chloride NaCl.'
    ],
    answer: 0,
    keywords: ['Khử chua đất (pH thấp)', 'Bón vôi CaO / Ca(OH)₂ / CaCO₃', 'Trung hòa H⁺'],
    hint: 'Đất chua chứa dư ion H⁺ (acid), cần bón chất có tính base để trung hòa!',
    memory: 'Vôi (CaO, Ca(OH)₂) hoặc bột đá vôi (CaCO₃) giúp trung hòa acid dư trong đất chua, nâng pH lên mức thích hợp (6,0–7,0) cho cây trồng.'
  },
  {
    id: 'chem-c1-47', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Dịch vị dạ dày của người chứa HCl giúp tiêu hóa thức ăn, có khoảng pH tự nhiên là bao nhiêu và thuốc kháng acid thường chứa thành phần nào?',
    options: [
      'pH ≈ 1,5 – 3,5; thuốc kháng acid thường chứa NaHCO₃, Mg(OH)₂ hoặc Al(OH)₃.',
      'pH ≈ 8,0 – 9,5; thuốc kháng acid chứa H₂SO₄ loãng.',
      'pH ≈ 7,35 – 7,45; thuốc kháng acid chứa NaOH đặc.',
      'pH ≈ 11,0 – 12,0; thuốc kháng acid chứa CH₃COOH.'
    ],
    answer: 0,
    keywords: ['Dịch vị dạ dày pH 1,5–3,5', 'Thuốc kháng acid: NaHCO₃, Mg(OH)₂, Al(OH)₃'],
    hint: 'Dạ dày có môi trường acid mạnh (pH thấp); thuốc giảm đau dạ dày dùng base yếu/muối an toàn để trung hòa bớt HCl dư.',
    memory: 'Mốc pH sinh học hay gặp trong đề: Dịch vị dạ dày pH ≈ 1,5–3,5; Máu người pH ≈ 7,35–7,45. Thuốc kháng acid dùng NaHCO₃, Mg(OH)₂, Al(OH)₃ (tuyệt đối không uống NaOH/KOH).'
  },
  {
    id: 'chem-c1-48', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Trong phương pháp chuẩn độ acid – base, dụng cụ thủy tinh hình ống dài có vạch chia chính xác và khóa vặn phía dưới dùng để nhỏ từng giọt dung dịch chuẩn là:',
    options: [
      'Burette.',
      'Bình tam giác (Erlenmeyer).',
      'Ống đong chia vạch thô.',
      'Phễu chiết.'
    ],
    answer: 0,
    keywords: ['Dụng cụ chuẩn độ', 'Burette (khóa nhỏ giọt)', 'Pipette hút thể tích chính xác'],
    hint: 'Dung dịch đã biết nồng độ (dung dịch chuẩn) được rót vào ống có khóa nhỏ giọt phía trên bình tam giác.',
    memory: 'Bộ 3 dụng cụ chuẩn độ kinh điển: Burette (chứa dung dịch chuẩn, nhỏ từng giọt), Pipette (hút chính xác thể tích dung dịch cần xác định), Bình tam giác (chứa dung dịch cần chuẩn độ + vài giọt chỉ thị).'
  },
  {
    id: 'chem-c1-49', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Chuẩn độ 20,0 mL dung dịch HCl chưa biết nồng độ bằng dung dịch NaOH 0,10 M. Thể tích dung dịch NaOH tiêu tốn trung bình sau 3 lần chuẩn độ là 15,0 mL. Nồng độ mol của dung dịch HCl là:',
    options: [
      '0,075 M.',
      '0,150 M.',
      '0,133 M.',
      '0,050 M.'
    ],
    answer: 0,
    keywords: ['Chuẩn độ 1:1', 'C(HCl)·V(HCl) = C(NaOH)·V(NaOH)', '0,10 × 15 / 20 = 0,075 M'],
    hint: 'Vì HCl + NaOH → NaCl + H₂O (tỉ lệ 1:1), ta có C₁·V₁ = C₂·V₂!',
    memory: 'C(HCl) = (C(NaOH) × V(NaOH)) / V(HCl) = (0,10 × 15,0) / 20,0 = 0,075 M.'
  },
  {
    id: 'chem-c1-50', subject: 'chem', semester: 'hk1', topic: 'chem_c1', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Nhỏ vài giọt chất chỉ thị phenolphthalein vào từng ống nghiệm chứa dung dịch: (1) NaOH; (2) NH₃; (3) HCl; (4) Na₂CO₃; (5) NaCl. Số dung dịch chuyển sang màu HỒNG là:',
    options: [
      '3 dung dịch (NaOH, NH₃, Na₂CO₃).',
      '2 dung dịch (NaOH, NH₃).',
      '1 dung dịch (NaOH).',
      '4 dung dịch (NaOH, NH₃, Na₂CO₃, NaCl).'
    ],
    answer: 0,
    keywords: ['Phenolphthalein hóa hồng ở pH > 8,2', 'NaOH, NH₃, Na₂CO₃ đều có môi trường base'],
    hint: 'Nhớ rằng muối Na₂CO₃ bị thủy phân tạo môi trường kiềm (pH > 7) nên cũng làm phenolphthalein hóa hồng!',
    memory: 'NaOH (base mạnh), NH₃ (base yếu) và Na₂CO₃ (muối thủy phân tạo OH⁻) đều có môi trường kiềm làm phenolphthalein hóa hồng; HCl và NaCl không làm đổi màu phenolphthalein.'
  },
  {
    id: 'chem-c2-23', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Cấu tạo phân tử khí nitrogen (N₂) gồm loại liên kết nào và có năng lượng liên kết (Eb) xấp xỉ bao nhiêu?',
    options: [
      'Một liên kết ba N≡N (gồm 1 liên kết σ và 2 liên kết π), Eb ≈ 945 kJ/mol.',
      'Một liên kết đôi N=N (gồm 1 liên kết σ và 1 liên kết π), Eb ≈ 498 kJ/mol.',
      'Một liên kết đơn N–N rất yếu, Eb ≈ 160 kJ/mol.',
      'Liên kết ion giữa N³⁺ và N³⁻.'
    ],
    answer: 0,
    keywords: ['Liên kết ba N≡N', '1σ + 2π', 'Eb = 945 kJ/mol'],
    hint: 'Nguyên tử N (nhóm VA) có 5e lớp ngoài cùng, cần góp chung 3 cặp electron để đạt bát tử!',
    memory: 'Phân tử N≡N có liên kết ba cực bền (1σ + 2π, Eb ≈ 945 kJ/mol) nên rất trơ ở nhiệt độ thường, chỉ phản ứng ở nhiệt độ cao hoặc có xúc tác/tia lửa điện.'
  },
  {
    id: 'chem-c2-24', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Ứng dụng nào sau đây của khí N₂ lỏng (nhiệt độ sôi −196°C) và khí N₂ dựa trên tính trơ hóa học & nhiệt độ sôi rất thấp?',
    options: [
      'Bảo quản mẫu sinh học (máu, tế bào, phôi), làm môi trường trơ đóng gói thực phẩm chống ôi thiu và bơm lốp xe.',
      'Dùng làm chất duy trì sự cháy trong tên lửa đẩy.',
      'Dùng để khử trùng nước uống sinh hoạt thay cho chlorine.',
      'Dùng để hòa tan đá vôi trong sản xuất xi măng.'
    ],
    answer: 0,
    keywords: ['N₂ lỏng (−196°C)', 'Bảo quản mẫu sinh học', 'Môi trường trơ đóng gói thực phẩm'],
    hint: 'Trong túi bim bim (snack) người ta bơm khí N₂ để chống giập và chống oxi hóa dầu mỡ!',
    memory: 'Ứng dụng thực tiễn của N₂: tổng hợp NH₃ (sản xuất phân đạm, HNO₃), tạo bầu khí quyển trơ bảo quản thực phẩm/luyện kim/chống cháy nổ, và N₂ lỏng (−196°C) bảo quản tế bào/mẫu sinh học.'
  },
  {
    id: 'chem-c2-25', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Các số oxi hóa phổ biến của nguyên tố nitrogen trong các hợp chất NH₃, N₂, NO, NO₂, HNO₃ lần lượt là:',
    options: [
      '−3; 0; +2; +4; +5.',
      '+3; 0; +2; +4; +5.',
      '−3; 0; +1; +3; +5.',
      '−3; +1; +2; +4; +6.'
    ],
    answer: 0,
    keywords: ['Số oxi hóa của N: −3 đến +5', 'NH₃ (−3), NO (+2), NO₂ (+4), HNO₃ (+5)'],
    hint: 'Tính nhẩm nhanh với H = +1 và O = −2: tổng số oxi hóa trong phân tử trung hòa bằng 0!',
    memory: 'Nitrogen (nhóm VA) có đầy đủ bậc oxi hóa từ −3 đến +5: NH₃ (−3), N₂ (0), N₂O (+1), NO (+2), HNO₂ (+3), NO₂ (+4), HNO₃ (+5). Vì N₂ ở mức 0 trung gian nên vừa có tính oxi hóa vừa có tính khử.'
  },
  {
    id: 'chem-c2-26', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong công nghiệp, quy trình Haber – Bosch tổng hợp ammonia (N₂ + 3H₂ ⇌ 2NH₃, ΔrH°298 = −91,8 kJ) thường được thực hiện ở điều kiện thực tế tối ưu nào?',
    options: [
      'Nhiệt độ 400–450°C, áp suất khoảng 200 bar, xúc tác bột sắt (Fe).',
      'Nhiệt độ phòng 25°C, áp suất 1 bar, không cần xúc tác.',
      'Nhiệt độ 3000°C, áp suất 0,1 bar, xúc tác V₂O₅.',
      'Nhiệt độ 100°C, áp suất 1 bar, xúc tác H₂SO₄ đặc.'
    ],
    answer: 0,
    keywords: ['Quy trình Haber – Bosch', '400–450°C, ~200 bar', 'Xúc tác Fe'],
    hint: 'Phản ứng tỏa nhiệt nên không chọn nhiệt độ quá cao, nhưng cần 400–450°C + xúc tác Fe để tốc độ đủ nhanh!',
    memory: 'Điều kiện Haber – Bosch chuẩn SGK GDPT 2018: t° = 400–450°C (cân bằng giữa tốc độ & hiệu suất), P ≈ 200 bar (tăng P dịch chiều thuận giảm số mol khí), xúc tác Fe.'
  },
  {
    id: 'chem-c2-27', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Thí nghiệm úp bình cầu chứa đầy khí NH₃ khô vào chậu nước có pha vài giọt phenolphthalein thấy nước phun mạnh vào bình như đài phun nước và chuyển sang màu HỒNG. Thí nghiệm này chứng minh điều gì?',
    options: [
      'Khí NH₃ tan rất nhiều trong nước (gây giảm áp suất trong bình) và dung dịch NH₃ có tính base.',
      'Khí NH₃ rất ít tan trong nước và có tính acid mạnh.',
      'Khí NH₃ nặng hơn không khí và có tính oxi hóa mạnh.',
      'Khí NH₃ phản ứng nổ với phenolphthalein.'
    ],
    answer: 0,
    keywords: ['Thí nghiệm phun nước NH₃', 'Tan rất nhiều trong nước', 'Tính base → màu hồng'],
    hint: 'Nước bị hút mạnh lên bình do khí tan nhanh tạo chân không; màu hồng của phenolphthalein chứng tỏ môi trường gì?',
    memory: 'Thí nghiệm đài phun nước màu hồng chứng minh đồng thời 2 tính chất của NH₃: (1) tan cực tốt trong nước (~700 L khí / 1 L nước) nhờ liên kết hydrogen và (2) dung dịch có tính base yếu (OH⁻ làm phenolphthalein hóa hồng).'
  },
  {
    id: 'chem-c2-28', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Khi đưa hai đũa thủy tinh, một đũa nhúng dung dịch NH₃ đặc và một đũa nhúng dung dịch HCl đặc lại gần nhau, hiện tượng quan sát được là:',
    options: [
      'Xuất hiện đám khói trắng dày đặc do tạo thành các tinh thể muối NH₄Cl rất nhỏ.',
      'Xuất hiện khí màu nâu đỏ bay ra mạnh.',
      'Có tiếng nổ lớn và ngọn lửa màu xanh.',
      'Không có hiện tượng gì xảy ra.'
    ],
    answer: 0,
    keywords: ['NH₃(g) + HCl(g) → NH₄Cl(s)', 'Khói trắng NH₄Cl', 'Tính base của NH₃'],
    hint: 'NH₃ và HCl đặc đều dễ bay hơi, gặp nhau tạo ngay muối ammonium chloride dạng hạt rắn mịn!',
    memory: 'NH₃(g) + HCl(g) → NH₄Cl(s, khói trắng). Phản ứng này minh họa tính base của NH₃ và cũng dùng để phát hiện rò rỉ khí NH₃/HCl.'
  },
  {
    id: 'chem-c2-29', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Nhỏ từ từ đến DƯ dung dịch NH₃ vào ống nghiệm chứa dung dịch CuSO₄, hiện tượng quan sát được theo đúng trình tự là:',
    options: [
      'Ban đầu xuất hiện kết tủa xanh lam Cu(OH)₂, sau đó kết tủa tan dần tạo dung dịch màu xanh thẫm [Cu(NH₃)₄](OH)₂.',
      'Chỉ xuất hiện kết tủa xanh lam Cu(OH)₂ và không tan khi thêm dư NH₃.',
      'Xuất hiện kết tủa trắng rồi chuyển thành kết tủa đen CuO.',
      'Dung dịch mất màu hoàn toàn và có bọt khí H₂ thoát ra.'
    ],
    answer: 0,
    keywords: ['Cu²⁺ + NH₃ → Cu(OH)₂↓ xanh lam', 'NH₃ dư hòa tan tạo phức xanh thẫm [Cu(NH₃)₄]²⁺'],
    hint: 'NH₃ dư có khả năng tạo phức tan màu xanh thẫm rất đặc trưng với Cu(OH)₂ (và Zn(OH)₂, AgCl)!',
    memory: 'Nhỏ NH₃ vào CuSO₄: lúc đầu tạo kết tủa xanh lam Cu(OH)₂; thêm NH₃ dư thì kết tủa tan tạo dung dịch phức chất [Cu(NH₃)₄]²⁺ màu xanh lam thẫm. (Chú ý: Al(OH)₃ và Fe(OH)₃ KHÔNG tan trong NH₃ dư!).'
  },
  {
    id: 'chem-c2-30', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Vì sao trong nông nghiệp, người ta KHUYÊN KHÔNG nên bón phân đạm ammonium (như NH₄NO₃, (NH₄)₂SO₄) cùng lúc với vôi sống (CaO) hoặc vôi tôi (Ca(OH)₂)?',
    options: [
      'Vì ion NH₄⁺ phản ứng với OH⁻ tạo khí NH₃ bay hơi, gây thất thoát đạm và làm giảm tác dụng khử chua của vôi.',
      'Vì chúng phản ứng tạo ra kết tủa đá vôi làm nghẽn rễ cây.',
      'Vì hỗn hợp này bốc cháy ngay ở nhiệt độ phòng.',
      'Vì tạo ra khí Cl₂ độc hại cho cây trồng.'
    ],
    answer: 0,
    keywords: ['NH₄⁺ + OH⁻ → NH₃↑ + H₂O', 'Mất đạm', 'Không bón đạm ammonium cùng vôi'],
    hint: 'Vôi gặp nước tạo môi trường kiềm OH⁻; muối ammonium gặp OH⁻ sẽ sinh ra khí gì?',
    memory: 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O. Bón chung phân đạm ammonium với vôi làm bay mất khí NH₃ (mất đạm) và tiêu hao vôi (giảm hiệu quả khử chua).'
  },
  {
    id: 'chem-c2-31', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Khi đun nóng tinh thể NH₄Cl trong ống nghiệm khô, thấy muối biến mất ở đáy ống và bám lại thành lớp tinh thể trắng ở phần miệng ống nghiệm lạnh hơn. Giải thích đúng là:',
    options: [
      'NH₄Cl bị nhiệt phân thành khí NH₃ và HCl, lên phần miệng ống lạnh hai khí kết hợp lại thành NH₄Cl rắn.',
      'NH₄Cl bay hơi vật lí thành hơi NH₄Cl rồi ngưng tụ mà không bị phân hủy.',
      'NH₄Cl phản ứng với O₂ không khí tạo ra N₂ và Cl₂.',
      'NH₄Cl biến thành muối ăn NaCl bám trên thành ống.'
    ],
    answer: 0,
    keywords: ['Nhiệt phân NH₄Cl', 'NH₄Cl(s) ⇌ NH₃(g) + HCl(g)', 'Tạo lại tinh thể ở chỗ lạnh'],
    hint: 'Các muối ammonium đều kém bền nhiệt và dễ bị nhiệt phân khi đun nóng!',
    memory: 'Ở đáy ống nóng: NH₄Cl(s) → NH₃(g) + HCl(g). Lên miệng ống lạnh: NH₃(g) + HCl(g) → NH₄Cl(s) (bám trắng lại thành ống).'
  },
  {
    id: 'chem-c2-32', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Câu ca dao "Lúa chiêm lấp ló đầu bờ / Hễ nghe tiếng sấm phất cờ mà lên" liên quan đến quá trình hóa học tự nhiên nào sau đây?',
    options: [
      'Tia lửa điện (sấm sét) giúp N₂ kết hợp O₂ tạo NO → NO₂ → HNO₃ theo nước mưa rơi xuống tạo muối nitrate (phân đạm tự nhiên).',
      'Sấm sét biến khí CO₂ trong không khí thành tinh bột cho cây lúa.',
      'Sấm sét chuyển khí H₂ thành khí NH₃ rơi xuống ruộng.',
      'Âm thanh sấm làm rễ cây lúa hấp thụ thêm muối ăn NaCl.'
    ],
    answer: 0,
    keywords: ['Sấm sét tạo đạm nitrate', 'N₂ + O₂ → 2NO → NO₂ → HNO₃', 'Phân đạm tự nhiên'],
    hint: 'Nhiệt độ rất cao (~3000°C) của tia sét đủ phá vỡ liên kết ba N≡N để phản ứng với O₂!',
    memory: 'Chuỗi phản ứng sấm sét: N₂ + O₂ ⇌ 2NO (~3000°C) → 2NO + O₂ → 2NO₂ → 4NO₂ + O₂ + 2H₂O → 4HNO₃ → tạo ion NO₃⁻ cung cấp đạm cho lúa.'
  },
  {
    id: 'chem-c2-33', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong phân tử nitric acid (HNO₃), số oxi hóa và cộng hóa trị (số liên kết cộng hóa trị tạo thành) của nguyên tử nitrogen lần lượt là:',
    options: [
      'Số oxi hóa +5 và cộng hóa trị 4.',
      'Số oxi hóa +5 và cộng hóa trị 5.',
      'Số oxi hóa +4 và cộng hóa trị 4.',
      'Số oxi hóa +3 và cộng hóa trị 3.'
    ],
    answer: 0,
    keywords: ['Cấu tạo HNO₃', 'Số oxi hóa +5', 'Cộng hóa trị 4 (không có phân lớp 2d)'],
    hint: 'Cẩn thận bẫy kinh điển! Nitrogen thuộc chu kì 2 chỉ có tối đa 4 orbital hóa trị (2s và 2p) nên cộng hóa trị tối đa là 4!',
    memory: 'Bẫy cực hay ra thi: Trong HNO₃ (H–O–N(=O)→O), N có số oxi hóa +5 nhưng CỘNG HÓA TRỊ = 4 (gồm 3 liên kết cộng hóa trị thường + 1 liên kết cho–nhận với O), KHÔNG bao giờ có hóa trị 5.'
  },
  {
    id: 'chem-c2-34', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Khí NO (nitric oxide) không màu khi tiếp xúc với không khí ở điều kiện thường sẽ lập tức chuyển sang màu gì?',
    options: [
      'Màu nâu đỏ do bị O₂ oxi hóa ngay thành khí NO₂.',
      'Màu vàng lục do tạo thành khí Cl₂.',
      'Màu tím do tạo hơi I₂.',
      'Không đổi màu vì NO trơ với O₂ ở nhiệt độ thường.'
    ],
    answer: 0,
    keywords: ['2NO + O₂ → 2NO₂', 'NO không màu → NO₂ nâu đỏ', 'Nhận biết khí NO'],
    hint: 'NO rất dễ kết hợp với O₂ ngay ở nhiệt độ thường tạo ra khí màu nâu đỏ!',
    memory: '2NO (không màu) + O₂ → 2NO₂ (màu nâu đỏ). Đây là hiện tượng nhận biết đặc trưng của khí NO thoát ra ngoài không khí.'
  },
  {
    id: 'chem-c2-35', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Cho các chất sau tác dụng với dung dịch HNO₃ đặc nóng dư: Fe, FeO, Fe(OH)₂, Fe₂O₃. Sản phẩm muối sắt thu được trong cả 4 phản ứng đều là:',
    options: [
      'Fe(NO₃)₃ (muối sắt(III) nitrate).',
      'Fe(NO₃)₂ (muối sắt(II) nitrate).',
      'Hỗn hợp Fe(NO₃)₂ và Fe(NO₃)₃.',
      'Không phản ứng với Fe₂O₃.'
    ],
    answer: 0,
    keywords: ['HNO₃ đặc nóng dư', 'Oxi hóa Fe, Fe(II) lên Fe(III)', 'Tạo Fe(NO₃)₃'],
    hint: 'HNO₃ đặc nóng dư có tính oxi hóa rất mạnh, luôn đưa sắt từ 0 hoặc +2 lên mức oxi hóa cao nhất +3!',
    memory: 'Với HNO₃ đặc nóng dư: Fe, FeO, Fe(OH)₂ bị oxi hóa lên Fe(NO₃)₃ (kèm khí NO₂); còn Fe₂O₃ đã là sắt(+3) nên chỉ xảy ra phản ứng trao đổi acid–base tạo Fe(NO₃)₃ + H₂O (không sinh khí).'
  },
  {
    id: 'chem-c2-36', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Hòa tan hoàn toàn 5,4 g Al (M = 27) trong dung dịch HNO₃ đặc nóng dư thu được V lít khí NO₂ (sản phẩm khử duy nhất, ở đkc 25°C, 1 bar). Giá trị của V là:',
    options: [
      '14,874 L.',
      '4,958 L.',
      '7,437 L.',
      '9,916 L.'
    ],
    answer: 0,
    keywords: ['nAl = 0,2 mol', 'Bảo toàn e: 3·nAl = 1·nNO₂ = 0,6 mol', 'V = 0,6 × 24,79 = 14,874 L'],
    hint: 'Bảo toàn electron: Al nhường 3e; N(+5) → N(+4) nhận 1e ⇒ n(NO₂) = 3 × n(Al)! Nhớ nhân 24,79 ở đkc!',
    memory: 'n(Al) = 5,4 / 27 = 0,2 mol. Bảo toàn e: 3 × n(Al) = 1 × n(NO₂) ⇒ n(NO₂) = 0,6 mol ⇒ V(đkc) = 0,6 × 24,79 = 14,874 lít.'
  },
  {
    id: 'chem-c2-37', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Hòa tan hoàn toàn 8,4 g Fe (M = 56) trong dung dịch HNO₃ loãng dư thu được khí NO là sản phẩm khử duy nhất (đkc). Thể tích khí NO thu được là:',
    options: [
      '3,7185 L.',
      '2,479 L.',
      '7,437 L.',
      '1,859 L.'
    ],
    answer: 0,
    keywords: ['nFe = 8,4/56 = 0,15 mol', '3·nFe = 3·nNO ⇒ nNO = 0,15 mol', 'V = 0,15 × 24,79 = 3,7185 L'],
    hint: 'Fe → Fe³⁺ + 3e và N⁺⁵ + 3e → NO ⇒ số mol NO bằng đúng số mol Fe!',
    memory: 'n(Fe) = 8,4 / 56 = 0,15 mol. Vì HNO₃ loãng dư nên Fe lên Fe³⁺ (nhường 3e), tạo NO (nhận 3e) ⇒ n(NO) = n(Fe) = 0,15 mol ⇒ V = 0,15 × 24,79 = 3,7185 lít.'
  },
  {
    id: 'chem-c2-38', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Hai nguyên tố dinh dưỡng chính khi dư thừa trong nước sông, ao hồ sẽ gây ra hiện tượng PHÚ DƯỠNG là:',
    options: [
      'Nitrogen (NO₃⁻, NH₄⁺) và Phosphorus (PO₄³⁻).',
      'Sodium (Na⁺) và Potassium (K⁺).',
      'Calcium (Ca²⁺) và Magnesium (Mg²⁺).',
      'Chlorine (Cl⁻) và Fluorine (F⁻).'
    ],
    answer: 0,
    keywords: ['Phú dưỡng (Eutrophication)', 'Dư thừa N và P', 'Tảo nở hoa, thiếu O₂ hòa tan'],
    hint: 'Đây là hai nguyên tố chính có trong phân bón hóa học, nước thải sinh hoạt và chất tẩy rửa!',
    memory: 'Phú dưỡng xảy ra khi nước chứa quá nhiều dinh dưỡng N (NO₃⁻, NH₄⁺) và P (PO₄³⁻) từ phân bón/nước thải chưa xử lí → tảo bùng phát mạnh, che ánh sáng và phân hủy làm cạn O₂ hòa tan, gây chết cá.'
  },
  {
    id: 'chem-c2-39', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Ở điều kiện thường, đơn chất lưu huỳnh (sulfur) tồn tại dưới dạng phân tử mạch vòng gồm bao nhiêu nguyên tử S và có màu sắc gì?',
    options: [
      'Phân tử vòng S₈, chất rắn màu vàng.',
      'Phân tử S₂, chất khí màu vàng lục.',
      'Phân tử S₄, chất lỏng màu nâu đỏ.',
      'Mạng tinh thể kim loại màu trắng bạc.'
    ],
    answer: 0,
    keywords: ['Phân tử vòng S₈', 'Chất rắn màu vàng', 'Không tan trong nước'],
    hint: 'Lưu huỳnh có dạng vòng 8 nguyên tử gấp khúc giống chiếc vương miện màu vàng!',
    memory: 'Đơn chất sulfur ở điều kiện thường là chất rắn màu vàng, cấu tạo vòng S₈, không tan trong nước nhưng tan nhiều trong dung môi không phân cực như CS₂.'
  },
  {
    id: 'chem-c2-40', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong hai phản ứng: (1) Fe + S → FeS (t°) và (2) S + O₂ → SO₂ (t°), vai trò của đơn chất lưu huỳnh (S) lần lượt là:',
    options: [
      'Chất oxi hóa (ở phản ứng 1) và chất khử (ở phản ứng 2).',
      'Chất khử (ở phản ứng 1) và chất oxi hóa (ở phản ứng 2).',
      'Cả hai phản ứng đều là chất oxi hóa.',
      'Cả hai phản ứng đều là chất khử.'
    ],
    answer: 0,
    keywords: ['S(0) → S(−2) trong FeS: oxi hóa', 'S(0) → S(+4) trong SO₂: khử'],
    hint: 'Nhớ quy tắc "Khử tăng – Oxi hóa giảm": số oxi hóa của S trong FeS là −2 (giảm), trong SO₂ là +4 (tăng)!',
    memory: 'S có số oxi hóa trung gian 0: khi tác dụng kim loại/H₂ tạo S(−2) → S thể hiện tính OXI HÓA; khi tác dụng O₂/F₂/HNO₃ đặc tạo S(+4/+6) → S thể hiện tính KHỬ.'
  },
  {
    id: 'chem-c2-41', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Khí sulfur dioxide (SO₂) KHÔNG có ứng dụng nào sau đây trong đời sống và công nghiệp?',
    options: [
      'Dùng làm khí thở cho bệnh nhân trong bệnh viện.',
      'Sản xuất sulfuric acid (H₂SO₄).',
      'Tẩy trắng bột giấy trong công nghiệp sản xuất giấy.',
      'Diệt nấm mốc, bảo quản một số loại hoa quả sấy khô với liều lượng cho phép.'
    ],
    answer: 0,
    keywords: ['SO₂ là khí độc, mùi hắc', 'Sản xuất H₂SO₄, tẩy trắng bột giấy, chống mốc'],
    hint: 'SO₂ là khí độc, mùi hắc gây viêm đường hô hấp và là tác nhân gây mưa acid!',
    memory: 'SO₂ là khí độc gây kích ứng đường hô hấp (không thể dùng làm khí thở); ứng dụng chính là sản xuất H₂SO₄, tẩy trắng bột giấy và diệt nấm mốc bảo quản thực phẩm khô đúng liều lượng.'
  },
  {
    id: 'chem-c2-42', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Để phân biệt khí SO₂ và khí CO₂ bằng một thuốc thử duy nhất, ta có thể dẫn lần lượt từng khí qua dung dịch nào sau đây?',
    options: [
      'Dung dịch nước bromine (Br₂, màu vàng nâu) hoặc dung dịch KMnO₄ (màu tím) — chỉ SO₂ làm mất màu.',
      'Dung dịch nước vôi trong Ca(OH)₂ dư — chỉ CO₂ tạo kết tủa trắng.',
      'Dung dịch NaCl — chỉ SO₂ tạo kết tủa trắng.',
      'Giấy quỳ tím khô — chỉ SO₂ hóa đỏ.'
    ],
    answer: 0,
    keywords: ['Phân biệt SO₂ và CO₂', 'SO₂ làm mất màu nước Br₂ / KMnO₄', 'CO₂ không có tính khử'],
    hint: 'Cả SO₂ và CO₂ đều làm đục nước vôi trong (CaSO₃↓ và CaCO₃↓), nên phải dùng tính KHỬ của SO₂ để phân biệt!',
    memory: 'Bẫy hay gặp: Cả SO₂ và CO₂ đều làm đục nước vôi trong! Để phân biệt (hoặc loại bỏ SO₂ khỏi CO₂), dùng nước Br₂ hoặc dung dịch KMnO₄: SO₂ có tính khử làm mất màu, còn CO₂ không phản ứng.'
  },
  {
    id: 'chem-c2-43', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong công nghiệp sản xuất H₂SO₄ theo phương pháp tiếp xúc, giai đoạn oxi hóa SO₂ thành SO₃ (2SO₂ + O₂ ⇌ 2SO₃) sử dụng chất xúc tác đặc trưng nào?',
    options: [
      'Vanadium(V) oxide (V₂O₅) ở nhiệt độ khoảng 450–500°C.',
      'Bột sắt (Fe) ở áp suất 200 bar.',
      'Lưới platinum (Pt) ở 850°C.',
      'Bột nickel (Ni) ở 150°C.'
    ],
    answer: 0,
    keywords: ['Phương pháp tiếp xúc', 'Xúc tác V₂O₅, 450–500°C', '2SO₂ + O₂ ⇌ 2SO₃'],
    hint: 'Nhớ 3 xúc tác công nghiệp kinh điển của Chương 2: Fe (tổng hợp NH₃), Pt (oxi hóa NH₃ tạo NO), còn V₂O₅ dùng cho phản ứng nào?',
    memory: 'Bộ 3 xúc tác Chương 2 bắt buộc thuộc lòng: (1) Tổng hợp NH₃: Fe; (2) Oxi hóa NH₃ → NO (sản xuất HNO₃): Pt; (3) Oxi hóa SO₂ → SO₃ (sản xuất H₂SO₄): V₂O₅ ở 450–500°C.'
  },
  {
    id: 'chem-c2-44', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Dung dịch H₂SO₄ đặc có tính háo nước mạnh nên thường dùng làm khô nhiều chất khí ẩm. Khí nào sau đây KHÔNG THỂ làm khô bằng H₂SO₄ đặc?',
    options: [
      'NH₃ và H₂S.',
      'CO₂ và SO₂.',
      'O₂ và N₂.',
      'HCl và Cl₂.'
    ],
    answer: 0,
    keywords: ['Làm khô khí bằng H₂SO₄ đặc', 'Không làm khô khí có tính base (NH₃) hoặc khử mạnh (H₂S, HI)'],
    hint: 'Chất làm khô chỉ được hút hơi nước mà KHÔNG ĐƯỢC phản ứng hóa học với khí cần làm khô!',
    memory: 'H₂SO₄ đặc phản ứng ngay với NH₃ (tính base → (NH₄)₂SO₄) và oxi hóa H₂S (tính khử → S↓ + SO₂) nên KHÔNG dùng làm khô NH₃, H₂S. Nó làm khô tốt CO₂, SO₂, O₂, N₂, Cl₂, HCl.'
  },
  {
    id: 'chem-c2-45', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Cho một lá đồng (Cu) vào dung dịch H₂SO₄ loãng và một lá đồng khác vào dung dịch H₂SO₄ đặc, đun nóng. Hiện tượng quan sát được ở hai ống nghiệm là:',
    options: [
      'Với H₂SO₄ loãng: không có hiện tượng; với H₂SO₄ đặc nóng: đồng tan tạo dung dịch xanh lam và có khí mùi hắc SO₂ thoát ra.',
      'Cả hai ống nghiệm đều có bọt khí H₂ không màu thoát ra mạnh.',
      'Với H₂SO₄ loãng đồng tan nhanh hơn với H₂SO₄ đặc nóng.',
      'Cả hai ống nghiệm đều không có hiện tượng gì vì Cu đứng sau H.'
    ],
    answer: 0,
    keywords: ['Cu không tác dụng H₂SO₄ loãng', 'Cu + 2H₂SO₄ đặc nóng → CuSO₄ + SO₂↑ + 2H₂O'],
    hint: 'Cu đứng sau H nên không đẩy được H₂ từ acid loãng, nhưng H₂SO₄ đặc nóng oxi hóa được cả Cu và Ag nhờ S(+6)!',
    memory: 'H₂SO₄ loãng chỉ có tính acid (không phản ứng Cu, Ag). H₂SO₄ đặc nóng có tính oxi hóa mạnh: Cu + 2H₂SO₄(đặc, t°) → CuSO₄ (xanh lam) + SO₂↑ (mùi hắc) + 2H₂O.'
  },
  {
    id: 'chem-c2-46', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Hòa tan hoàn toàn 6,4 g Cu (M = 64) trong dung dịch H₂SO₄ đặc nóng dư thu được V lít khí SO₂ duy nhất (ở đkc: 25°C, 1 bar). Giá trị của V là:',
    options: [
      '2,479 L.',
      '4,958 L.',
      '1,2395 L.',
      '3,7185 L.'
    ],
    answer: 0,
    keywords: ['nCu = 0,1 mol', 'Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O', 'nSO₂ = nCu = 0,1 mol → V = 2,479 L'],
    hint: 'Bảo toàn e: Cu nhường 2e; S(+6) → S(+4) nhận 2e ⇒ n(SO₂) = n(Cu) = 0,1 mol!',
    memory: 'n(Cu) = 6,4 / 64 = 0,1 mol. Vì 2·n(Cu) = 2·n(SO₂) ⇒ n(SO₂) = 0,1 mol ⇒ V(SO₂, đkc) = 0,1 × 24,79 = 2,479 lít.'
  },
  {
    id: 'chem-c2-47', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Hòa tan hoàn toàn 11,2 g Fe (M = 56) trong dung dịch H₂SO₄ đặc nóng dư thu được V lít khí SO₂ duy nhất (ở đkc). Giá trị của V là:',
    options: [
      '7,437 L.',
      '4,958 L.',
      '2,479 L.',
      '3,7185 L.'
    ],
    answer: 0,
    keywords: ['nFe = 0,2 mol', '3·nFe = 2·nSO₂ ⇒ nSO₂ = 0,3 mol', 'V = 0,3 × 24,79 = 7,437 L'],
    hint: 'H₂SO₄ đặc nóng dư oxi hóa Fe lên Fe³⁺ (nhường 3e), còn S(+6) → SO₂ (nhận 2e): 3·n(Fe) = 2·n(SO₂)!',
    memory: 'n(Fe) = 11,2 / 56 = 0,2 mol. Bảo toàn e: 3 × 0,2 = 2 × n(SO₂) ⇒ n(SO₂) = 0,3 mol ⇒ V = 0,3 × 24,79 = 7,437 lít.'
  },
  {
    id: 'chem-c2-48', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Muối sulfate nào sau đây không tan trong nước và acid, có khả năng cản tia X nên được dùng làm chất cản quang trong chụp X-quang đường tiêu hóa và phụ gia sơn trắng?',
    options: [
      'Barium sulfate (BaSO₄).',
      'Magnesium sulfate (MgSO₄).',
      'Copper(II) sulfate (CuSO₄).',
      'Ammonium sulfate ((NH₄)₂SO₄).'
    ],
    answer: 0,
    keywords: ['BaSO₄ kết tủa trắng', 'Không tan trong nước và acid', 'Chất cản quang X-quang, sơn trắng'],
    hint: 'Đây cũng chính là kết tủa trắng bền dùng để nhận biết ion SO₄²⁻!',
    memory: 'Ứng dụng 4 muối sulfate quan trọng SGK Hóa 11: BaSO₄ (cản quang X-quang, sơn, giấy); CaSO₄ (thạch cao bó bột, xây dựng); MgSO₄ (bổ sung Mg cho cây, thuốc nhuận tràng); (NH₄)₂SO₄ (phân đạm SA).'
  },
  {
    id: 'chem-c2-49', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Nếu chẳng may bị giọt H₂SO₄ đặc bắn vào da tay trong phòng thí nghiệm, bước sơ cứu ĐẦU TIÊN và ĐÚNG NHẤT cần làm ngay lập tức là:',
    options: [
      'Xả rửa ngay vùng da bị dính acid dưới vòi nước sạch chảy liên tục ít nhất 15–20 phút, sau đó mới trung hòa nhẹ bằng dung dịch NaHCO₃ loãng và đi y tế.',
      'Đổ ngay dung dịch NaOH đặc lên vết bỏng để trung hòa thật nhanh.',
      'Lấy khăn khô lau qua rồi băng kín lại mà không cần rửa nước.',
      'Bôi kem đánh răng hoặc dầu ăn trực tiếp lên vết bỏng acid.'
    ],
    answer: 0,
    keywords: ['Sơ cứu bỏng H₂SO₄ đặc', 'Xả nước lạnh chảy liên tục 15–20 phút', 'Không dùng NaOH đặc'],
    hint: 'Cần loại bỏ acid và tản nhiệt tức thì bằng dòng nước chảy mạnh, tuyệt đối không đổ kiềm mạnh lên da!',
    memory: 'An toàn phòng thí nghiệm: Bỏng H₂SO₄ đặc → xả ngay dưới vòi nước sạch chảy liên tục 15–20 phút (làm trôi acid và giảm nhiệt tỏa ra), sau đó có thể rửa nhẹ bằng NaHCO₃ loãng và đến cơ sở y tế.'
  },
  {
    id: 'chem-c2-50', subject: 'chem', semester: 'hk1', topic: 'chem_c2', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Một mẫu oleum có công thức H₂SO₄·3SO₃. Phần trăm khối lượng của nguyên tố lưu huỳnh (S = 32, O = 16, H = 1) trong mẫu oleum này gần nhất với:',
    options: [
      '37,87%.',
      '32,65%.',
      '40,00%.',
      '28,40%.'
    ],
    answer: 0,
    keywords: ['M(H₂SO₄·3SO₃) = 98 + 3×80 = 338', '4 nguyên tử S → 4×32 = 128', '%S = 128 / 338 ≈ 37,87%'],
    hint: 'Tính M = 98 + 3 × 80 = 338 g/mol, tổng khối lượng S là (1 + 3) × 32 = 128 g!',
    memory: 'Trong H₂SO₄·3SO₃ có 4 nguyên tử S (mS = 4 × 32 = 128) và M = 98 + 3 × 80 = 338 ⇒ %m(S) = (128 / 338) × 100% ≈ 37,87%.'
  },
  {
    id: 'chem-c3-21', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Dãy nào sau đây gồm TOÀN CÁC HỢP CHẤT HỮU CƠ?',
    options: [
      'CH₄, C₂H₅OH, CH₃COOH, CH₃NH₂.',
      'CO₂, CH₄, C₂H₆, Na₂CO₃.',
      'HCN, CaC₂, CH₃Cl, C₆H₆.',
      'CO, H₂CO₃, C₂H₄, C₆H₁₂O₆.'
    ],
    answer: 0,
    keywords: ['Hợp chất hữu cơ là hợp chất của C', 'Trừ CO, CO₂, H₂CO₃, muối carbonate, carbide, cyanide'],
    hint: 'Loại ngay những dãy có chứa CO, CO₂, H₂CO₃, Na₂CO₃, CaC₂, HCN (đây đều là chất vô cơ)!',
    memory: 'Hợp chất hữu cơ là hợp chất của carbon (TRỪ các oxide của carbon như CO, CO₂; muối carbonate; cyanide; carbide như CaC₂, Al₄C₃ là hợp chất vô cơ).'
  },
  {
    id: 'chem-c3-22', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Chất nào sau đây là HYDROCARBON (chỉ gồm hai nguyên tố C và H)?',
    options: [
      'C₆H₆ (benzene) và C₃H₆ (propene).',
      'C₂H₅OH (ethanol) và CH₃CHO (ethanal).',
      'CH₃Cl (chloromethane) và CH₃NH₂ (methylamine).',
      'CH₃COOH (acetic acid) và C₆H₁₂O₆ (glucose).'
    ],
    answer: 0,
    keywords: ['Hydrocarbon: chỉ gồm C và H', 'Dẫn xuất hydrocarbon: có thêm O, N, Cl, Br...'],
    hint: 'Hydrocarbon chỉ chứa đúng 2 nguyên tố Carbon (C) và Hydrogen (H), không có O, N hay halogen!',
    memory: 'Hợp chất hữu cơ chia 2 nhóm lớn: Hydrocarbon (chỉ gồm C và H: alkane, alkene, alkyne, arene) và Dẫn xuất hydrocarbon (có thêm nguyên tố khác như O, N, halogen X...).'
  },
  {
    id: 'chem-c3-23', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Để tách riêng ethanol (nhiệt độ sôi 78,3°C) ra khỏi hỗn hợp lỏng đồng nhất với nước (nhiệt độ sôi 100°C), phương pháp hiệu quả nhất là:',
    options: [
      'Chưng cất phân đoạn (rượu sôi và ngưng tụ trước ở ~78°C).',
      'Chiết bằng phễu chiết (vì ethanol không tan trong nước).',
      'Kết tinh phân đoạn ở nhiệt độ phòng.',
      'Lọc qua giấy lọc thông thường.'
    ],
    answer: 0,
    keywords: ['Chưng cất ethanol – nước', 'Khác nhau nhiệt độ sôi (78,3°C vs 100°C)', 'Hỗn hợp lỏng tan lẫn'],
    hint: 'Ethanol tan vô hạn trong nước tạo hỗn hợp đồng nhất (không tách lớp được), nhưng có nhiệt độ sôi thấp hơn nước rõ rệt!',
    memory: 'Hai chất lỏng TAN LẪN vào nhau có nhiệt độ sôi khác nhau (như nấu rượu thủ công tách ethanol 78,3°C khỏi nước 100°C) → dùng phương pháp CHƯNG CẤT.'
  },
  {
    id: 'chem-c3-24', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Để tách tinh dầu sả, tinh dầu vỏ bưởi hoặc tinh dầu hoa hồng ra khỏi nguyên liệu thực vật bằng dòng hơi nước nóng, người ta sử dụng phương pháp nào?',
    options: [
      'Chưng cất lôi cuốn hơi nước (sau đó chiết tách lớp tinh dầu nổi trên nước).',
      'Kết tinh lại từ dung dịch bão hòa.',
      'Nhiệt phân trực tiếp ở 1000°C.',
      'Điện phân dung dịch.'
    ],
    answer: 0,
    keywords: ['Chưng cất lôi cuốn hơi nước', 'Tách tinh dầu thực vật', 'Tinh dầu nhẹ hơn, không tan trong nước'],
    hint: 'Hơi nước nóng kéo theo tinh dầu bay hơi, ngưng tụ thành hỗn hợp 2 lớp rồi gạn tách tinh dầu!',
    memory: 'Tách tinh dầu thiên nhiên (sả, bưởi, quế, bạc hà): dùng Chưng cất lôi cuốn hơi nước, rồi dùng phễu chiết tách lớp tinh dầu không tan (thường nhẹ hơn nước, nổi lên trên).'
  },
  {
    id: 'chem-c3-25', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Khi tách hỗn hợp chất hữu cơ bằng phương pháp CHIẾT LỎNG – LỎNG bằng phễu chiết (ví dụ tách β-carotene từ nước ép cà rốt bằng dung môi hexane), điều kiện bắt buộc của hai dung môi là:',
    options: [
      'Hai dung môi không tan lẫn vào nhau (tách thành 2 lớp rõ rệt) và chất cần tách tan tốt hơn nhiều trong dung môi chiết.',
      'Hai dung môi phải tan hoàn toàn vào nhau thành một lớp đồng nhất.',
      'Hai dung môi phải có phản ứng hóa học mãnh liệt với nhau.',
      'Chất cần tách phải không tan trong cả hai dung môi.'
    ],
    answer: 0,
    keywords: ['Chiết lỏng – lỏng', 'Hai dung môi không trộn lẫn', 'Phễu chiết tách 2 lớp'],
    hint: 'Phễu chiết chỉ xả tách được từng lớp khi 2 chất lỏng không tan vào nhau (như nước và hexane/dầu ăn)!',
    memory: 'Nguyên tắc chiết lỏng–lỏng: dùng 2 dung môi KHÔNG tan lẫn (ví dụ nước và hexane), chất hữu cơ tan tốt trong dung môi chiết sẽ di chuyển sang lớp đó rồi mở khóa phễu chiết tách riêng.'
  },
  {
    id: 'chem-c3-26', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong phương pháp SẮC KÍ CỘT tách hỗn hợp hai sắc tố A và B trên cột nhồi bột silica gel (pha tĩnh), người ta thấy chất A di chuyển xuống dưới nhanh hơn và ra khỏi cột trước chất B. Kết luận nào ĐÚNG?',
    options: [
      'Chất A bị pha tĩnh hấp phụ YẾU hơn (hoặc hòa tan trong pha động tốt hơn) so với chất B.',
      'Chất A bị pha tĩnh hấp phụ MẠNH hơn rất nhiều so với chất B.',
      'Chất A có khối lượng mol luôn lớn gấp đôi chất B.',
      'Chất B không tan trong bất kì dung môi nào.'
    ],
    answer: 0,
    keywords: ['Sắc kí cột', 'Pha tĩnh (silica gel / Al₂O₃)', 'Hấp phụ yếu hơn → ra khỏi cột trước'],
    hint: 'Chất nào bám chặt vào cột (hấp phụ mạnh) sẽ bị giữ lại lâu hơn và đi chậm hơn!',
    memory: 'Quy luật sắc kí cột: Chất bị pha tĩnh hấp phụ YẾU hơn (và tan tốt trong pha động hơn) → trôi theo dung môi NHANH hơn → ra khỏi cột TRƯỚC.'
  },
  {
    id: 'chem-c3-27', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Để tinh chế chất rắn hữu cơ (ví dụ benzoic acid lẫn tạp chất) bằng phương pháp KẾT TINH LẠI, người ta chọn dung môi sao cho chất cần tinh chế có đặc điểm nào?',
    options: [
      'Tan nhiều trong dung môi nóng nhưng tan rất ít trong dung môi lạnh.',
      'Tan rất ít ở cả nhiệt độ nóng lẫn nhiệt độ lạnh.',
      'Tan vô hạn ở cả nhiệt độ nóng lẫn nhiệt độ lạnh.',
      'Phản ứng hóa học tạo thành chất khí với dung môi.'
    ],
    answer: 0,
    keywords: ['Phương pháp kết tinh', 'Độ tan thay đổi mạnh theo nhiệt độ', 'Nóng tan nhiều – Lạnh kết tinh'],
    hint: 'Hòa tan hết ở nhiệt độ cao rồi để nguội cho chất tinh khiết tách thành tinh thể rắn!',
    memory: 'Kết tinh dựa trên sự thay đổi độ tan theo nhiệt độ: hòa tan chất rắn trong dung môi nóng (tạo dung dịch bão hòa), lọc bỏ tạp chất không tan rồi làm lạnh để chất tinh khiết kết tinh lại.'
  },
  {
    id: 'chem-c3-28', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Nhóm chức là gì trong phân tử hợp chất hữu cơ?',
    options: [
      'Là nguyên tử hoặc nhóm nguyên tử gây ra những tính chất hóa học đặc trưng của hợp chất hữu cơ.',
      'Là tất cả các nguyên tử carbon nằm ở đầu mạch.',
      'Là số lượng nguyên tử hydrogen có trong phân tử.',
      'Là liên kết đơn C–C trong mạch carbon.'
    ],
    answer: 0,
    keywords: ['Nhóm chức', 'Gây ra tính chất hóa học đặc trưng', '–OH, –CHO, –COOH, –COO–, –NH₂'],
    hint: 'Ví dụ nhóm –OH quyết định tính chất alcohol, nhóm –COOH quyết định tính chất carboxylic acid!',
    memory: 'Nhóm chức là nguyên tử hoặc nhóm nguyên tử quyết định tính chất hóa học đặc trưng của phân tử hợp chất hữu cơ (như –OH, –CHO, –CO–, –COOH, –COO–, –NH₂).'
  },
  {
    id: 'chem-c3-29', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Cho các chất: CH₃–CH₂–OH, CH₃–CO–CH₃, CH₃–CHO, CH₃–COOH. Chất nào có phổ hồng ngoại (IR) xuất hiện peak sắc nhọn mạnh của C=O (~1715 cm⁻¹) nhưng KHÔNG có tín hiệu O–H (3500–2500 cm⁻¹) và KHÔNG có cặp peak C–H của aldehyde (2830–2695 cm⁻¹)?',
    options: [
      'CH₃–CO–CH₃ (ketone / acetone).',
      'CH₃–CH₂–OH (alcohol / ethanol).',
      'CH₃–CHO (aldehyde / ethanal).',
      'CH₃–COOH (carboxylic acid / acetic acid).'
    ],
    answer: 0,
    keywords: ['Phổ IR Ketone', 'Có C=O (~1715 cm⁻¹)', 'Không có O–H và không có C–H aldehyde'],
    hint: 'Loại alcohol (có O–H, không C=O), loại acid (có dải O–H rất rộng), loại aldehyde (có cặp peak C–H 2830–2695 cm⁻¹)!',
    memory: 'Mẹo đọc phổ IR phân biệt 4 nhóm chức chứa O: Alcohol (chỉ có O–H tù 3500–3200); Acid (C=O + O–H rất rộng 3300–2500); Aldehyde (C=O + cặp C–H 2830–2695); Ketone/Ester (có C=O, KHÔNG có O–H và KHÔNG có cặp C–H aldehyde).'
  },
  {
    id: 'chem-c3-30', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trên phổ hồng ngoại (IR) của một hợp chất hữu cơ chứa N (như ethylamine CH₃CH₂NH₂), dải hấp thụ đặc trưng của liên kết N–H thường nằm ở vùng số sóng nào?',
    options: [
      '3500 – 3300 cm⁻¹.',
      '1750 – 1660 cm⁻¹.',
      '1300 – 1000 cm⁻¹.',
      '700 – 500 cm⁻¹.'
    ],
    answer: 0,
    keywords: ['Phổ IR liên kết N–H (amine)', 'Vùng 3500 – 3300 cm⁻¹'],
    hint: 'Liên kết N–H nằm gần vùng của O–H alcohol (3500–3300 cm⁻¹) nhưng thường nhọn hơn (amine bậc I có 2 mũi nhỏ)!',
    memory: 'Số sóng đặc trưng trên phổ IR cần nhớ: O–H alcohol (3500–3200, tù rộng), N–H amine (3500–3300), O–H acid (3300–2500, rất rộng), C–H aldehyde (2830–2695), C=O (1750–1660, sắc nhọn mạnh).'
  },
  {
    id: 'chem-c3-31', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Bằng phổ hồng ngoại (IR), làm thế nào phân biệt nhanh hai đồng phân C₂H₄O₂ là acetic acid (CH₃COOH) và methyl formate (HCOOCH₃)?',
    options: [
      'CH₃COOH có dải hấp thụ O–H rất rộng ở 3300–2500 cm⁻¹, còn HCOOCH₃ thì không có.',
      'HCOOCH₃ không có peak C=O ở vùng 1750–1700 cm⁻¹.',
      'CH₃COOH không có peak C=O ở vùng 1750–1700 cm⁻¹.',
      'Phổ IR của hai chất hoàn toàn giống hệt nhau.'
    ],
    answer: 0,
    keywords: ['Phân biệt Acid và Ester bằng IR', 'Cả hai đều có C=O', 'Chỉ Acid có dải O–H 3300–2500 cm⁻¹'],
    hint: 'Cả acid và ester đều có nhóm C=O (~1710–1740 cm⁻¹), sự khác biệt nằm ở nhóm –OH!',
    memory: 'Phân biệt Carboxylic acid và Ester bằng phổ IR: Cả hai đều có peak C=O mạnh (~1710–1750 cm⁻¹), nhưng CHỈ carboxylic acid có thêm dải O–H cực rộng vùng 3300–2500 cm⁻¹.'
  },
  {
    id: 'chem-c3-32', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Hợp chất hữu cơ X có công thức đơn giản nhất là C₂H₅O. Biết trên phổ khối lượng (MS) của X có peak ion phân tử [M⁺] lớn nhất tại m/z = 90. Công thức phân tử của X là:',
    options: [
      'C₄H₁₀O₂.',
      'C₂H₅O.',
      'C₆H₁₅O₃.',
      'C₃H₆O₃.'
    ],
    answer: 0,
    keywords: ['CTĐGN C₂H₅O (M = 45)', 'M(X) = 90 ⇒ n = 90/45 = 2', 'CTPT: C₄H₁₀O₂'],
    hint: 'Tính khối lượng mol của đơn vị C₂H₅O = 24 + 5 + 16 = 45, rồi lấy 90 chia 45!',
    memory: '(C₂H₅O)n có M = 45n = 90 ⇒ n = 2 ⇒ Công thức phân tử là C₄H₁₀O₂.'
  },
  {
    id: 'chem-c3-33', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Phân tích nguyên tố một hợp chất hữu cơ Y (chứa C, H, O) thu được: %C = 54,55%; %H = 9,09%; %O = 36,36%. Phổ MS của Y có peak ion phân tử [M⁺] ở m/z = 88. Công thức phân tử của Y là:',
    options: [
      'C₄H₈O₂.',
      'C₂H₄O.',
      'C₃H₆O₃.',
      'C₅H₁₂O.'
    ],
    answer: 0,
    keywords: ['x:y:z = 4,546 : 9,09 : 2,272 = 2:4:1', 'CTĐGN: C₂H₄O (M=44)', 'M=88 ⇒ C₄H₈O₂'],
    hint: 'Chia phần trăm cho 12, 1, 16 để tìm tỉ lệ tối giản, hoặc tính thẳng C = (54,55 × 88)/(12 × 100) ≈ 4!',
    memory: 'Cách bấm siêu nhanh khi đã biết M = 88: số C = (54,55×88)/1200 ≈ 4; số H = (9,09×88)/100 ≈ 8; số O = (36,36×88)/1600 ≈ 2 ⇒ CTPT: C₄H₈O₂.'
  },
  {
    id: 'chem-c3-34', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Phân tích một hydrocarbon X có 85,71% C và 14,29% H về khối lượng. Phổ MS của X cho giá trị [M⁺] = 56. Công thức phân tử của X là:',
    options: [
      'C₄H₈.',
      'C₄H₁₀.',
      'C₃H₆.',
      'C₅H₁₀.'
    ],
    answer: 0,
    keywords: ['%C = 85,71%, %H = 14,29% → CH₂', 'M = 56 ⇒ 14n = 56 ⇒ n = 4', 'CTPT: C₄H₈'],
    hint: 'Tỉ lệ C : H = (85,71/12) : (14,29/1) = 7,14 : 14,29 = 1 : 2 → CTĐGN là CH₂ (M = 14)!',
    memory: 'CTĐGN của X là CH₂ ⇒ CTPT (CH₂)n với 14n = 56 ⇒ n = 4 ⇒ X là C₄H₈.'
  },
  {
    id: 'chem-c3-35', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Vận dụng', source: 'Ôn cuối kì 1',
    q: 'Đốt cháy hoàn toàn 0,1 mol một hợp chất hữu cơ X (chỉ chứa C, H, O) thu được 7,437 lít khí CO₂ (đkc: 25°C, 1 bar) và 7,2 g H₂O. Biết tỉ khối hơi của X so với H₂ bằng 30. Công thức phân tử của X là:',
    options: [
      'C₃H₈O.',
      'C₃H₆O.',
      'C₂H₄O₂.',
      'C₃H₆O₂.'
    ],
    answer: 0,
    keywords: ['nCO₂ = 7,437/24,79 = 0,3 mol → 3C', 'nH₂O = 7,2/18 = 0,4 mol → 8H', 'M = 60 ⇒ 1O → C₃H₈O'],
    hint: 'Tính số C = nCO₂ / nX = 0,3 / 0,1 = 3; số H = 2·nH₂O / nX = 0,8 / 0,1 = 8; rồi dùng M = 30 × 2 = 60 tìm số O!',
    memory: 'nCO₂ = 7,437 / 24,79 = 0,3 mol ⇒ C = 3; nH₂O = 7,2 / 18 = 0,4 mol ⇒ H = 8. M(X) = 30 × 2 = 60 ⇒ số O = (60 − 3×12 − 8×1) / 16 = 1 ⇒ CTPT là C₃H₈O.'
  },
  {
    id: 'chem-c3-36', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Độ bất bão hòa k của các phân tử C₃H₈, C₄H₆, C₅H₁₀O₂ lần lượt là:',
    options: [
      '0; 2; 1.',
      '0; 1; 2.',
      '1; 2; 1.',
      '0; 2; 2.'
    ],
    answer: 0,
    keywords: ['k = (2C + 2 − H) / 2', 'C₃H₈: k=0', 'C₄H₆: k=2; C₅H₁₀O₂: k=1'],
    hint: 'Áp dụng k = (2C + 2 − H) / 2 (nguyên tử O không ảnh hưởng đến k)!',
    memory: 'Tính nhanh k: C₃H₈ có k = (6+2−8)/2 = 0; C₄H₆ có k = (8+2−6)/2 = 2; C₅H₁₀O₂ có k = (10+2−10)/2 = 1.'
  },
  {
    id: 'chem-c3-37', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong phân tử C₂H₄ (ethylene, CH₂=CH₂) có tổng cộng bao nhiêu liên kết σ (xích-ma) và bao nhiêu liên kết π (pi)?',
    options: [
      '5 liên kết σ và 1 liên kết π.',
      '4 liên kết σ và 2 liên kết π.',
      '6 liên kết σ và 0 liên kết π.',
      '1 liên kết σ và 5 liên kết π.'
    ],
    answer: 0,
    keywords: ['Liên kết đơn = 1σ', 'Liên kết đôi = 1σ + 1π', '4 C–H (4σ) + 1 C=C (1σ+1π) = 5σ, 1π'],
    hint: 'Mỗi liên kết đơn là 1σ; liên kết đôi C=C gồm 1σ và 1π. Đếm tổng các liên kết C–H và C=C!',
    memory: 'Trong CH₂=CH₂ có 4 liên kết đơn C–H (4σ) và 1 liên kết đôi C=C (1σ + 1π) ⇒ tổng 5 liên kết σ và 1 liên kết π.'
  },
  {
    id: 'chem-c3-38', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong phân tử C₂H₂ (acetylene, H–C≡C–H) có bao nhiêu liên kết σ và bao nhiêu liên kết π?',
    options: [
      '3 liên kết σ và 2 liên kết π.',
      '2 liên kết σ và 3 liên kết π.',
      '4 liên kết σ và 1 liên kết π.',
      '5 liên kết σ và 0 liên kết π.'
    ],
    answer: 0,
    keywords: ['Liên kết ba C≡C = 1σ + 2π', '2 C–H (2σ) + C≡C (1σ+2π)', '3σ và 2π'],
    hint: 'Mỗi liên kết ba gồm 1 liên kết σ và 2 liên kết π, cộng thêm 2 liên kết đơn C–H!',
    memory: 'H–C≡C–H có 2 liên kết đơn C–H (2σ) và 1 liên kết ba C≡C (1σ + 2π) ⇒ tổng 3 liên kết σ và 2 liên kết π.'
  },
  {
    id: 'chem-c3-39', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Hai chất được gọi là ĐỒNG ĐẲNG của nhau khi thỏa mãn điều kiện nào sau đây?',
    options: [
      'Có thành phần phân tử hơn kém nhau một hay nhiều nhóm –CH₂– và có tính chất hóa học tương tự nhau (cấu tạo tương tự).',
      'Có cùng công thức phân tử nhưng khác công thức cấu tạo.',
      'Chỉ cần hơn kém nhau nhóm –CH₂–, không cần cùng loại nhóm chức.',
      'Có cùng khối lượng mol phân tử và cùng nhiệt độ sôi.'
    ],
    answer: 0,
    keywords: ['Đồng đẳng', 'Hơn kém k nhóm –CH₂–', 'Cấu tạo & tính chất hóa học tương tự'],
    hint: 'Phải đủ CẢ HAI vế: hơn kém nhau 1 hay nhiều nhóm –CH₂– VÀ cấu tạo/tính chất hóa học tương tự nhau!',
    memory: 'Bẫy hay gặp: CH₃–CH₂–OH và CH₃–O–CH₂–CH₃ hơn kém nhau 1 nhóm CH₂ nhưng KHÔNG phải đồng đẳng (một chất là alcohol, một chất là ether). Đồng đẳng phải cùng dãy/nhóm chức!'
  },
  {
    id: 'chem-c3-40', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Cặp chất nào sau đây KHÔNG phải là đồng đẳng của nhau?',
    options: [
      'CH₃–OH (methanol) và CH₃–O–CH₃ (dimethyl ether).',
      'CH₃–OH (methanol) và CH₃–CH₂–OH (ethanol).',
      'HCOOH (formic acid) và CH₃COOH (acetic acid).',
      'CH₄ (methane) và CH₃–CH₂–CH₃ (propane).'
    ],
    answer: 0,
    keywords: ['Alcohol vs Ether', 'Khác nhóm chức → không phải đồng đẳng', 'Hơn kém 1 CH₂ là bẫy'],
    hint: 'Kiểm tra loại nhóm chức của cả hai chất trong mỗi cặp!',
    memory: 'CH₃–OH là alcohol (chứa nhóm –OH), còn CH₃–O–CH₃ là ether (chứa cầu –O–). Dù công thức hơn kém 1 nhóm CH₂ (CH₄O vs C₂H₆O) nhưng khác loại cấu tạo nên KHÔNG phải đồng đẳng.'
  },
  {
    id: 'chem-c3-41', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Cặp chất nào sau đây là ĐỒNG PHÂN của nhau?',
    options: [
      'CH₃–CH₂–CHO (propanal) và CH₃–CO–CH₃ (propanone).',
      'CH₃–OH và CH₃–CH₂–OH.',
      'CH₂=CH₂ và CH≡CH.',
      'C₂H₆ và C₃H₈.'
    ],
    answer: 0,
    keywords: ['Đồng phân: cùng CTPT, khác CTCT', 'Cùng C₃H₆O', 'Aldehyde và Ketone'],
    hint: 'Đếm tổng số C, H, O của hai chất trong từng cặp: đồng phân phải có CÙNG công thức phân tử!',
    memory: 'CH₃–CH₂–CHO và CH₃–CO–CH₃ đều có CTPT C₃H₆O nhưng khác nhóm chức (aldehyde vs ketone) nên là đồng phân nhóm chức của nhau.'
  },
  {
    id: 'chem-c3-42', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Công thức khung phân tử có dạng đường gấp khúc gồm 4 đoạn thẳng nối tiếp không nhánh (có 5 đỉnh/đầu mút, toàn liên kết đơn) biểu diễn chất nào sau đây?',
    options: [
      'Pentane (CH₃–CH₂–CH₂–CH₂–CH₃, CTPT C₅H₁₂).',
      'Butane (CH₃–CH₂–CH₂–CH₃, CTPT C₄H₁₀).',
      'Hexane (C₆H₁₄).',
      'Cyclopentane (C₅H₁₀).'
    ],
    answer: 0,
    keywords: ['Công thức khung phân tử', '5 đỉnh/đầu mút = 5 nguyên tử C', '4 đoạn đơn = pentane C₅H₁₂'],
    hint: 'Mỗi đầu mút và mỗi đỉnh gấp khúc là 1 nguyên tử C: 4 đoạn thẳng nối tiếp tạo thành 5 điểm C!',
    memory: 'Đọc công thức khung phân tử: số C = tổng số đầu mút + đỉnh gấp khúc (không ghi nguyên tố khác). 4 đoạn thẳng nối tiếp = 5 nguyên tử C → pentane (C₅H₁₂). Nhớ không đếm nhầm số đoạn thành số C!'
  },
  {
    id: 'chem-c3-43', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Nhận biết', source: 'Ôn cuối kì 1',
    q: 'Theo thuyết cấu tạo hóa học của Butlerov, nguyên nhân khiến ethanol (C₂H₆O, lỏng, phản ứng Na) và dimethyl ether (C₂H₆O, khí, không phản ứng Na) có tính chất rất khác nhau là:',
    options: [
      'Do thứ tự liên kết giữa các nguyên tử trong phân tử (cấu tạo hóa học) khác nhau.',
      'Do khối lượng phân tử của hai chất khác nhau.',
      'Do hóa trị của nguyên tử carbon trong hai chất khác nhau.',
      'Do thành phần phần trăm khối lượng các nguyên tố khác nhau.'
    ],
    answer: 0,
    keywords: ['Thuyết cấu tạo hóa học Butlerov', 'Tính chất phụ thuộc cấu tạo hóa học', 'Ethanol vs Dimethyl ether'],
    hint: 'Hai chất có cùng CTPT C₂H₆O (cùng M, cùng % nguyên tố) nhưng trật tự liên kết khác nhau!',
    memory: 'Nội dung cốt lõi thuyết Butlerov: Tính chất của các chất phụ thuộc vào thành phần phân tử và CẤU TẠO HÓA HỌC (thứ tự liên kết các nguyên tử).'
  },
  {
    id: 'chem-c3-44', subject: 'chem', semester: 'hk1', topic: 'chem_c3', level: 'Thông hiểu', source: 'Ôn cuối kì 1',
    q: 'Trong công thức cấu tạo của một hợp chất hữu cơ, các liên kết hóa học giữa nguyên tử carbon với các nguyên tử khác chủ yếu thuộc loại liên kết nào?',
    options: [
      'Liên kết cộng hóa trị (đơn, đôi hoặc ba).',
      'Liên kết ion thuần túy.',
      'Liên kết kim loại.',
      'Chỉ có liên kết cho – nhận.'
    ],
    answer: 0,
    keywords: ['Liên kết cộng hóa trị', 'Hóa trị IV của C', 'Độ âm điện trung bình'],
    hint: 'Carbon có 4 electron lớp ngoài cùng và độ âm điện trung bình (2,55) nên khó nhường hoặc nhận hẳn 4 electron!',
    memory: 'Liên kết chủ yếu trong hợp chất hữu cơ là liên kết cộng hóa trị (ít phân cực hoặc không phân cực), vì vậy đa số hợp chất hữu cơ có nhiệt độ nóng chảy/sôi thấp, ít tan trong nước và dễ cháy.'
  },
  {
    id: 'chem-iso-17', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Nhận biết', source: 'Đồng phân mạch hở',
    q: 'Bắt đầu từ phân tử alkane có ít nhất bao nhiêu nguyên tử carbon mới xuất hiện đồng phân mạch carbon (mạch không nhánh và mạch nhánh)?',
    options: [
      'Từ 4 nguyên tử carbon (C₄H₁₀: butane và isobutane).',
      'Từ 2 nguyên tử carbon (C₂H₆).',
      'Từ 3 nguyên tử carbon (C₃H₈).',
      'Từ 5 nguyên tử carbon (C₅H₁₂).'
    ],
    answer: 0,
    keywords: ['Alkane từ C₄ mới có đồng phân', 'CH₄, C₂H₆, C₃H₈ chỉ có 1 CTCT', 'C₄H₁₀ có 2 đồng phân'],
    hint: 'Với 3 nguyên tử C, dù vẽ thẳng hay bẻ góc chữ L thì vẫn chỉ có 1 mạch liên tiếp 3C duy nhất!',
    memory: 'CH₄ (1), C₂H₆ (1), C₃H₈ (1) KHÔNG có đồng phân. Từ C₄H₁₀ (2) trở đi mới có đồng phân mạch carbon: C₅H₁₂ (3), C₆H₁₄ (5).'
  },
  {
    id: 'chem-iso-18', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Trong 3 đồng phân cấu tạo của pentane (C₅H₁₂), công thức cấu tạo nào có 1 nguyên tử carbon bậc IV (liên kết trực tiếp với 4 nguyên tử carbon khác)?',
    options: [
      'C(CH₃)₄ (2,2-dimethylpropane / neopentane).',
      'CH₃–CH₂–CH₂–CH₂–CH₃ (pentane).',
      'CH₃–CH(CH₃)–CH₂–CH₃ (2-methylbutane / isopentane).',
      'Không có đồng phân nào của C₅H₁₂ có carbon bậc IV.'
    ],
    answer: 0,
    keywords: ['Neopentane C(CH₃)₄', 'Carbon bậc IV ở trung tâm', '3 đồng phân C₅H₁₂'],
    hint: 'Mạch chính ngắn nhất của C₅H₁₂ là mạch 3C với 2 nhánh –CH₃ cùng gắn vào C ở giữa (hình chữ thập)!',
    memory: '3 đồng phân của C₅H₁₂: (1) mạch 5C không nhánh (pentane); (2) mạch 4C + 1 nhánh (2-methylbutane, có C bậc III); (3) mạch 3C + 2 nhánh trên cùng C giữa (2,2-dimethylpropane, có 1 C bậc IV).'
  },
  {
    id: 'chem-iso-19', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Cặp chất CH₂=CH–CH₂–CH₃ (but-1-ene) và CH₃–CH=CH–CH₃ (but-2-ene) thuộc loại đồng phân cấu tạo nào?',
    options: [
      'Đồng phân vị trí liên kết bội (cùng mạch 4C không nhánh, khác vị trí nối đôi C=C).',
      'Đồng phân mạch carbon.',
      'Đồng phân nhóm chức.',
      'Không phải đồng phân mà là đồng đẳng.'
    ],
    answer: 0,
    keywords: ['But-1-ene vs But-2-ene', 'Đồng phân vị trí liên kết đôi', 'Cùng mạch 4C không nhánh'],
    hint: 'Cả hai đều có mạch 4C không nhánh, chỉ khác vị trí nối đôi ở C1 hay C2!',
    memory: '3 đồng phân cấu tạo alkene của C₄H₈ gồm: but-1-ene và but-2-ene (đồng phân vị trí liên kết đôi với nhau), và 2-methylpropene (đồng phân mạch carbon với hai chất kia).'
  },
  {
    id: 'chem-iso-20', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₅H₁₀, có bao nhiêu đồng phân CẤU TẠO mạch hở (alkene, không tính đồng phân hình học)?',
    options: [
      '5 đồng phân.',
      '3 đồng phân.',
      '4 đồng phân.',
      '6 đồng phân.'
    ],
    answer: 0,
    keywords: ['C₅H₁₀ alkene mạch hở = 5 đồng phân cấu tạo', 'Mạch 5C: 2; Mạch 4C+1 nhánh: 3'],
    hint: 'Liệt kê từng khung mạch: khung 5C thẳng gắn nối đôi được 2 vị trí; khung 4C có 1 nhánh gắn nối đôi được 3 vị trí; khung chữ thập C(CH₃)₄ không gắn được nối đôi!',
    memory: '5 đồng phân cấu tạo alkene của C₅H₁₀: (1) pent-1-ene, (2) pent-2-ene, (3) 2-methylbut-1-ene, (4) 3-methylbut-1-ene, (5) 2-methylbut-2-ene. (Khung neopentane không thể gắn nối đôi vì C giữa đã đủ hóa trị IV!).'
  },
  {
    id: 'chem-iso-21', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₅H₈, có bao nhiêu đồng phân ALKYNE mạch hở (chứa 1 liên kết ba C≡C)?',
    options: [
      '3 đồng phân.',
      '2 đồng phân.',
      '4 đồng phân.',
      '5 đồng phân.'
    ],
    answer: 0,
    keywords: ['C₅H₈ alkyne = 3 đồng phân', 'Pent-1-yne, Pent-2-yne, 3-methylbut-1-yne'],
    hint: 'Thử gắn nối ba C≡C vào mạch 5C (2 vị trí) và mạch 4C có 1 nhánh (chú ý hóa trị IV của C nhánh, chỉ gắn được 1 vị trí)!',
    memory: '3 đồng phân alkyne của C₅H₈: (1) CH≡C–CH₂–CH₂–CH₃ (pent-1-yne); (2) CH₃–C≡C–CH₂–CH₃ (pent-2-yne); (3) CH≡C–CH(CH₃)–CH₃ (3-methylbut-1-yne).'
  },
  {
    id: 'chem-iso-22', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₄H₁₀O, TỔNG số đồng phân cấu tạo mạch hở (gồm cả alcohol và ether) là bao nhiêu?',
    options: [
      '7 đồng phân (4 alcohol + 3 ether).',
      '5 đồng phân (3 alcohol + 2 ether).',
      '6 đồng phân (4 alcohol + 2 ether).',
      '4 đồng phân (2 alcohol + 2 ether).'
    ],
    answer: 0,
    keywords: ['C₄H₁₀O tổng 7 đồng phân', '4 alcohol (butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol)', '3 ether'],
    hint: 'Gốc –C₄H₉ có 4 kiểu cấu tạo → 4 alcohol. Với ether R–O–R′ chia 4C thành (1C–O–3C có 2 kiểu nhánh/thẳng) và (2C–O–2C có 1 kiểu) → 3 ether!',
    memory: 'Con số vàng cần nhớ với C₄H₁₀O: 4 alcohol + 3 ether = 7 đồng phân cấu tạo. (Ether: CH₃–O–CH₂CH₂CH₃, CH₃–O–CH(CH₃)₂ và CH₃CH₂–O–CH₂CH₃).'
  },
  {
    id: 'chem-iso-23', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Trong 4 đồng phân alcohol mạch hở của C₄H₁₀O, có bao nhiêu alcohol bậc I, bậc II và bậc III lần lượt?',
    options: [
      '2 alcohol bậc I; 1 alcohol bậc II; 1 alcohol bậc III.',
      '1 alcohol bậc I; 2 alcohol bậc II; 1 alcohol bậc III.',
      '3 alcohol bậc I; 1 alcohol bậc II; 0 alcohol bậc III.',
      '2 alcohol bậc I; 2 alcohol bậc II; 0 alcohol bậc III.'
    ],
    answer: 0,
    keywords: ['Bậc alcohol = bậc của C gắn –OH', 'C₄H₁₀O: 2 bậc I, 1 bậc II, 1 bậc III'],
    hint: 'Xét bậc của nguyên tử C trực tiếp mang nhóm –OH trong 4 chất: CH₃CH₂CH₂CH₂OH, CH₃CH(OH)CH₂CH₃, (CH₃)₂CHCH₂OH, (CH₃)₃COH!',
    memory: '4 alcohol C₄H₁₀O: 2 bậc I (butan-1-ol, 2-methylpropan-1-ol), 1 bậc II (butan-2-ol), 1 bậc III (2-methylpropan-2-ol / tert-butyl alcohol).'
  },
  {
    id: 'chem-iso-24', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₃H₇Cl có bao nhiêu đồng phân cấu tạo mạch hở?',
    options: [
      '2 đồng phân (1-chloropropane và 2-chloropropane).',
      '1 đồng phân.',
      '3 đồng phân.',
      '4 đồng phân.'
    ],
    answer: 0,
    keywords: ['Gốc –C₃H₇ có 2 đồng phân (propyl, isopropyl)', 'C₃H₇Cl có 2 đồng phân'],
    hint: 'Mạch 3C đối xứng nên chỉ có 2 vị trí khác nhau để gắn nguyên tử Cl: đầu mạch (C1) hoặc giữa mạch (C2)!',
    memory: 'Số đồng phân gốc alkyl no (–CnH2n+1) siêu hữu ích: –CH₃ (1), –C₂H₅ (1), –C₃H₇ (2), –C₄H₉ (4), –C₅H₁₁ (8). Áp dụng ngay cho R–Cl, R–Br, R–OH, R–NH₂!'
  },
  {
    id: 'chem-iso-25', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₂H₄Cl₂ có bao nhiêu đồng phân cấu tạo mạch hở?',
    options: [
      '2 đồng phân (CHCl₂–CH₃ và CH₂Cl–CH₂Cl).',
      '1 đồng phân.',
      '3 đồng phân.',
      '4 đồng phân.'
    ],
    answer: 0,
    keywords: ['C₂H₄Cl₂ có 2 đồng phân', '1,1-dichloroethane và 1,2-dichloroethane'],
    hint: 'Hai nguyên tử Cl có thể cùng gắn trên 1 nguyên tử C (vị trí 1,1) hoặc gắn trên 2 nguyên tử C khác nhau (vị trí 1,2)!',
    memory: 'Dẫn xuất 2 nguyên tử halogen C₂H₄Cl₂ có 2 đồng phân vị trí: CH₃–CHCl₂ (1,1-dichloroethane) và ClCH₂–CH₂Cl (1,2-dichloroethane).'
  },
  {
    id: 'chem-iso-26', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₃H₆Cl₂ có bao nhiêu đồng phân cấu tạo mạch hở?',
    options: [
      '4 đồng phân.',
      '2 đồng phân.',
      '3 đồng phân.',
      '5 đồng phân.'
    ],
    answer: 0,
    keywords: ['C₃H₆Cl₂ = 4 đồng phân', '1,1-; 2,2-; 1,2-; 1,3-dichloropropane'],
    hint: 'Đặt 2 nguyên tử Cl lên mạch 3C (1–2–3): cùng 1 C có (1,1) và (2,2); khác C có (1,2) và (1,3)!',
    memory: '4 đồng phân của C₃H₆Cl₂: (1) CHCl₂–CH₂–CH₃ (1,1); (2) CH₃–CCl₂–CH₃ (2,2); (3) CH₂Cl–CHCl–CH₃ (1,2); (4) CH₂Cl–CH₂–CH₂Cl (1,3). (Lưu ý 3,3 trùng 1,1 và 2,3 trùng 1,2!).'
  },
  {
    id: 'chem-iso-27', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₄H₈O (k = 1), có bao nhiêu đồng phân CARBONYL mạch hở (gồm aldehyde và ketone)?',
    options: [
      '3 đồng phân (2 aldehyde và 1 ketone).',
      '2 đồng phân (1 aldehyde và 1 ketone).',
      '4 đồng phân (2 aldehyde và 2 ketone).',
      '3 đồng phân (1 aldehyde và 2 ketone).'
    ],
    answer: 0,
    keywords: ['C₄H₈O carbonyl = 3', '2 aldehyde: C₃H₇–CHO (2 gốc C₃H₇)', '1 ketone: CH₃–CO–C₂H₅'],
    hint: 'Aldehyde có dạng C₃H₇–CHO (mà gốc C₃H₇ có 2 kiểu); Ketone có dạng R–CO–R′ với tổng 3C hai bên nên chỉ có 1C và 2C!',
    memory: 'C₄H₈O có 3 đồng phân carbonyl bền: 2 aldehyde (CH₃CH₂CH₂CHO và (CH₃)₂CHCHO) + 1 ketone (CH₃–CO–CH₂CH₃, butanone).'
  },
  {
    id: 'chem-iso-28', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₄H₈O₂, có bao nhiêu đồng phân ĐƠN CHỨC mạch hở (tính cả carboxylic acid và ester)?',
    options: [
      '6 đồng phân (2 carboxylic acid và 4 ester).',
      '4 đồng phân (2 carboxylic acid và 2 ester).',
      '5 đồng phân (2 carboxylic acid và 3 ester).',
      '6 đồng phân (3 carboxylic acid và 3 ester).'
    ],
    answer: 0,
    keywords: ['C₄H₈O₂ đơn chức = 6', '2 acid: C₃H₇COOH', '4 ester: HCOOC₃H₇ (2), CH₃COOC₂H₅ (1), C₂H₅COOCH₃ (1)'],
    hint: 'Acid dạng C₃H₇–COOH có 2 chất; Ester R–COO–R′ có 3 cặp (0C+3C: 2 chất; 1C+2C: 1 chất; 2C+1C: 1 chất)!',
    memory: 'Con số vàng C₄H₈O₂: 2 carboxylic acid (butanoic acid, 2-methylpropanoic acid) + 4 ester (propyl formate, isopropyl formate, ethyl acetate, methyl propanoate) = 6 đồng phân đơn chức.'
  },
  {
    id: 'chem-iso-29', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Ứng với công thức phân tử C₃H₉N (k = 0), có bao nhiêu đồng phân AMINE mạch hở?',
    options: [
      '4 đồng phân (2 amine bậc I, 1 amine bậc II, 1 amine bậc III).',
      '3 đồng phân (2 amine bậc I, 1 amine bậc II).',
      '2 đồng phân (1 amine bậc I, 1 amine bậc II).',
      '5 đồng phân.'
    ],
    answer: 0,
    keywords: ['C₃H₉N = 4 amine', 'Bậc I: C₃H₇NH₂ (2)', 'Bậc II: CH₃–NH–C₂H₅ (1); Bậc III: (CH₃)₃N (1)'],
    hint: 'Đừng quên amine bậc III trimethylamine N(CH₃)₃ nhé!',
    memory: '4 amine của C₃H₉N: bậc I gồm CH₃CH₂CH₂NH₂ và (CH₃)₂CHNH₂; bậc II là CH₃–NH–CH₂CH₃; bậc III là (CH₃)₃N. (Mẹo: công thức đếm nhanh amine no đơn chức là 2ⁿ⁻¹ với n ≤ 4 → 2² = 4!).'
  },
  {
    id: 'chem-iso-30', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Công thức cấu tạo nào sau đây viết SAI HÓA TRỊ của nguyên tử carbon?',
    options: [
      'CH₃–CH(CH₃)=CH–CH₃.',
      'CH₂=C(CH₃)–CH₃.',
      'CH≡C–CH(CH₃)–CH₃.',
      'CH₃–C(CH₃)₂–CH₃.'
    ],
    answer: 0,
    keywords: ['Kiểm tra hóa trị IV của C', '–CH(CH₃)= có 5 liên kết → SAI'],
    hint: 'Đếm tổng số liên kết quanh từng nguyên tử C: 1 nối đơn = 1, 1 nối đôi = 2, 1 nối ba = 3, mỗi nguyên tử H = 1!',
    memory: 'Trong CH₃–CH(CH₃)=CH–CH₃, nguyên tử C thứ 2 liên kết với: 1 nhóm CH₃ bên trái (1) + 1 nguyên tử H (1) + 1 nhánh CH₃ (1) + 1 nối đôi bên phải (2) = hóa trị 5 → SAI! Phải bỏ H thành CH₃–C(CH₃)=CH–CH₃.'
  },
  {
    id: 'chem-iso-31', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Xét 3 công thức thu gọn: (1) CH₃–CH₂–CH(CH₃)–CH₃; (2) CH₃–CH(CH₃)–CH₂–CH₃; (3) (CH₃)₂CH–CH₂–CH₃. Nhận xét nào sau đây ĐÚNG?',
    options: [
      'Cả 3 công thức đều biểu diễn CÙNG MỘT CHẤT duy nhất (2-methylbutane).',
      'Đây là 3 đồng phân cấu tạo khác nhau của C₅H₁₂.',
      '(1) và (2) là 2 đồng phân vị trí nhánh khác nhau.',
      'Chỉ có (1) và (3) trùng nhau, còn (2) là chất khác.'
    ],
    answer: 0,
    keywords: ['Bẫy lật ngược công thức', 'Đều là 2-methylbutane', 'CÙNG 1 chất'],
    hint: 'Lật ngược công thức (1) từ phải sang trái sẽ ra ngay công thức (2); gộp 2 nhóm CH₃ ở đầu sẽ ra (3)!',
    memory: 'Mẹo tránh viết trùng: đánh số mạch chính 4C từ đầu GẦN nhánh hơn → cả (1), (2), (3) đều có nhánh –CH₃ ở vị trí C số 2 nên tất cả chỉ là MỘT chất 2-methylbutane.'
  },
  {
    id: 'chem-iso-32', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Hợp chất hữu cơ X có công thức phân tử C₄H₈O₂. Trên phổ hồng ngoại (IR) của X xuất hiện đồng thời peak sắc nhọn mạnh ở 1712 cm⁻¹ và dải hấp thụ rất rộng ở 3300 – 2500 cm⁻¹. Số công thức cấu tạo phù hợp với X là:',
    options: [
      '2 công thức cấu tạo (CH₃CH₂CH₂COOH và (CH₃)₂CHCOOH).',
      '4 công thức cấu tạo (4 ester).',
      '6 công thức cấu tạo (2 acid và 4 ester).',
      '1 công thức cấu tạo duy nhất.'
    ],
    answer: 0,
    keywords: ['IR có C=O + dải O–H 3300–2500 → Carboxylic acid', 'C₄H₈O₂ dạng C₃H₇COOH', '2 đồng phân acid'],
    hint: 'Dải rộng 3300–2500 cm⁻¹ kèm peak C=O 1712 cm⁻¹ khẳng định X là carboxylic acid C₃H₇–COOH!',
    memory: 'Phổ IR loại bỏ 4 ester, chỉ giữ lại carboxylic acid C₃H₇–COOH → vì gốc C₃H₇ có 2 cấu tạo (mạch thẳng và mạch nhánh) nên X có đúng 2 công thức cấu tạo.'
  },
  {
    id: 'chem-iso-33', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Hợp chất hữu cơ Y có CTPT C₄H₈O. Phổ IR của Y có peak sắc nhọn mạnh ở 1725 cm⁻¹ và cặp 2 peak đặc trưng ở 2820 cm⁻¹ và 2720 cm⁻¹. Y có thể là những chất nào?',
    options: [
      'CH₃–CH₂–CH₂–CHO (butanal) hoặc (CH₃)₂CH–CHO (2-methylpropanal).',
      'CH₃–CO–CH₂–CH₃ (butanone).',
      'CH₂=CH–CH₂–CH₂–OH.',
      'CH₃–O–CH=CH–CH₃.'
    ],
    answer: 0,
    keywords: ['IR có C=O (1725) + cặp C–H (2820, 2720) → Aldehyde', '2 đồng phân aldehyde C₄H₈O'],
    hint: 'Cặp 2 peak ở vùng 2830–2695 cm⁻¹ là "dấu vân tay" của nhóm –CHO (aldehyde)!',
    memory: 'Có peak C=O và cặp peak C–H (2830–2695 cm⁻¹) ⇒ Y chắc chắn là aldehyde (C₃H₇–CHO) ⇒ có 2 đồng phân mạch carbon là butanal và 2-methylpropanal.'
  },
  {
    id: 'chem-iso-34', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Cho CTPT C₄H₆ (độ bất bão hòa k = 2). Ngoài 2 đồng phân alkyne (có 1 liên kết ba), C₄H₆ còn có bao nhiêu đồng phân ALKADIENE mạch hở (có 2 liên kết đôi C=C)?',
    options: [
      '2 đồng phân (CH₂=CH–CH=CH₂ và CH₂=C=CH–CH₃).',
      '1 đồng phân duy nhất.',
      '3 đồng phân.',
      '4 đồng phân.'
    ],
    answer: 0,
    keywords: ['k = 2 mạch hở: 1 nối ba hoặc 2 nối đôi', 'Buta-1,3-diene và Buta-1,2-diene'],
    hint: 'Với mạch 4C đặt 2 nối đôi có 2 cách: (1,3) là liên hợp và (1,2) là liền kề; còn mạch 3C+1 nhánh không đặt được 2 nối đôi!',
    memory: 'Hợp chất mạch hở k = 2 (như C₄H₆) có 2 dạng chính: 1 liên kết ba (but-1-yne, but-2-yne) HOẶC 2 liên kết đôi (buta-1,3-diene, buta-1,2-diene) ⇒ tổng 4 đồng phân cấu tạo mạch hở.'
  },
  {
    id: 'chem-iso-35', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Thông hiểu', source: 'Đồng phân mạch hở',
    q: 'Cho hai đồng phân C₄H₁₀O là CH₃–CH₂–CH₂–CH₂–OH và CH₃–CH(CH₃)–CH₂–OH. Chúng thuộc loại đồng phân nào với nhau?',
    options: [
      'Đồng phân mạch carbon (cùng nhóm chức –OH ở đầu mạch C1, khác mạch không nhánh và mạch nhánh).',
      'Đồng phân nhóm chức.',
      'Đồng phân vị trí nhóm chức (cùng mạch không nhánh).',
      'Đồng phân hình học cis – trans.'
    ],
    answer: 0,
    keywords: ['Butan-1-ol vs 2-methylpropan-1-ol', 'Đồng phân mạch carbon', 'Khác khung C'],
    hint: 'Một chất có khung 4C không nhánh, chất kia có khung 3C + 1 nhánh –CH₃!',
    memory: 'Cả hai đều có nhóm –OH gắn ở C số 1 nhưng bộ khung carbon khác nhau (4C thẳng vs 3C + 1 nhánh) → đồng phân mạch carbon.'
  },
  {
    id: 'chem-iso-36', subject: 'chem', semester: 'hk1', topic: 'chem_iso', level: 'Vận dụng', source: 'Đồng phân mạch hở',
    q: 'Một alkane X có công thức phân tử C₆H₁₄. Khi thay thế 1 nguyên tử H trong X bằng 1 nguyên tử Cl chỉ thu được ĐÚNG 2 dẫn xuất monochloro đồng phân (C₆H₁₃Cl). Công thức cấu tạo của X là:',
    options: [
      '(CH₃)₂CH–CH(CH₃)₂ (2,3-dimethylbutane).',
      'CH₃–CH₂–CH₂–CH₂–CH₂–CH₃ (hexane).',
      'CH₃–CH(CH₃)–CH₂–CH₂–CH₃ (2-methylpentane).',
      '(CH₃)₃C–CH₂–CH₃ (2,2-dimethylbutane).'
    ],
    answer: 0,
    keywords: ['Tính đối xứng trục phân tử', '2,3-dimethylbutane có 2 vị trí H khác nhau', 'Thế Cl tạo đúng 2 sản phẩm'],
    hint: 'Xét trục đối xứng của từng đồng phân C₆H₁₄: chất nào chỉ có đúng 2 loại nguyên tử H tương đương nhau (4 nhóm –CH₃ như nhau và 2 nhóm –CH– như nhau)?',
    memory: '2,3-dimethylbutane (CH₃)₂CH–CH(CH₃)₂ đối xứng cực cao: 4 nhóm –CH₃ tương đương (vị trí 1) và 2 nhóm –CH– tương đương (vị trí 2) → thế 1 Cl chỉ cho đúng 2 sản phẩm! (Hexane cho 3; 2,2-dimethylbutane cho 3; 2-methylpentane cho 5).'
  }
];

// -------------------------------------------------------------------------
// 2. SẮP XẾP HÌNH ĐỒNG PHÂN — CHẾ ĐỘ A: GHÉP MẢNH TẠO CÔNG THỨC CẤU TẠO (14 BÀI)
//    Layout types:
//    linear3         : [0] — [1] — [2]
//    linear4         : [0] — [1] — [2] — [3]
//    linear4_dbl_end : [0] = [1] — [2] — [3]
//    linear4_dbl_mid : [0] — [1] = [2] — [3]
//    linear4_trp_end : [0] ≡ [1] — [2] — [3]
//    linear4_trp_mid : [0] — [1] ≡ [2] — [3]
//    branch3_top     : [0] — [1]([3]↑) — [2]
//    branch3_dbl_top : [0] = [1]([3]↑) — [2]
//    branch4_top2    : [0] — [1]([4]↑) — [2] — [3]
//    cross5          : [0] — [1]([3]↑, [4]↓) — [2]
// -------------------------------------------------------------------------
const ISOMER_BUILD_PUZZLES = [
  {
    id: 'iso-b1',
    formula: 'C₄H₁₀',
    k: 0,
    badge: 'Đồng phân mạch carbon',
    badgeBg: '#bae6fd',
    level: 'Cơ bản',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân MẠCH CÓ NHÁNH của C₄H₁₀ (2-methylpropane / isobutane).',
    layout: 'branch3_top',
    pieces: [
      { id: 'p1', label: 'CH₃', kind: 'alkyl' },
      { id: 'p2', label: 'CH₃', kind: 'alkyl' },
      { id: 'p3', label: 'CH₃', kind: 'alkyl' },
      { id: 'p4', label: 'CH', kind: 'core' },
      { id: 'p5', label: 'CH₂', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'CH', 'CH₃', 'CH₃']
    ],
    name: '2-methylpropane (isobutane)',
    condensed: 'CH₃–CH(CH₃)–CH₃',
    hint: 'Nguyên tử C ở giữa đã nối với 3 nhóm –CH₃ nên chỉ còn lại 1 nguyên tử H (mảnh CH). Mảnh CH₂ là mảnh gây nhiễu!',
    memory: 'C₄H₁₀ có 2 đồng phân mạch hở: mạch thẳng CH₃–CH₂–CH₂–CH₃ (butane) và mạch nhánh CH₃–CH(CH₃)–CH₃ (2-methylpropane). Nhánh –CH₃ luôn gắn ở C giữa (C số 2).'
  },
  {
    id: 'iso-b2',
    formula: 'C₂H₆O',
    k: 0,
    badge: 'Đồng phân loại nhóm chức',
    badgeBg: '#fbcfe8',
    level: 'Cơ bản',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân ALCOHOL của C₂H₆O (tác dụng được với Na, có peak O–H 3500–3200 cm⁻¹ trên phổ IR).',
    layout: 'linear3',
    pieces: [
      { id: 'p1', label: 'CH₃', kind: 'alkyl' },
      { id: 'p2', label: 'CH₂', kind: 'core' },
      { id: 'p3', label: 'OH', kind: 'func' },
      { id: 'p4', label: 'O', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'CH₂', 'OH'],
      ['OH', 'CH₂', 'CH₃']
    ],
    name: 'Ethanol (rượu ethylic)',
    condensed: 'CH₃–CH₂–OH',
    hint: 'Alcohol có nhóm chức –OH nằm ở đầu mạch (hoặc cuối mạch); 2 nguyên tử C nối trực tiếp với nhau.',
    memory: 'C₂H₆O (k = 0) có 2 đồng phân loại nhóm chức: Ethanol (CH₃–CH₂–OH, có liên kết O–H, tác dụng Na) và Dimethyl ether (CH₃–O–CH₃, không tác dụng Na).'
  },
  {
    id: 'iso-b3',
    formula: 'C₂H₆O',
    k: 0,
    badge: 'Đồng phân loại nhóm chức',
    badgeBg: '#fbcfe8',
    level: 'Cơ bản',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân ETHER của C₂H₆O (không tác dụng với Na, không có peak O–H trên phổ IR).',
    layout: 'linear3',
    pieces: [
      { id: 'p1', label: 'CH₃', kind: 'alkyl' },
      { id: 'p2', label: 'O', kind: 'func' },
      { id: 'p3', label: 'CH₃', kind: 'alkyl' },
      { id: 'p4', label: 'OH', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'O', 'CH₃']
    ],
    name: 'Dimethyl ether (methoxymethane)',
    condensed: 'CH₃–O–CH₃',
    hint: 'Trong phân tử ether, nguyên tử oxygen hóa trị II nằm làm cầu nối ở GIỮA hai gốc hydrocarbon –CH₃!',
    memory: 'Ether có công thức tổng quát R–O–R′ với nguyên tử O ở giữa 2 nguyên tử C nên không có liên kết O–H phân cực.'
  },
  {
    id: 'iso-b4',
    formula: 'C₃H₈O',
    k: 0,
    badge: 'Đồng phân vị trí nhóm chức',
    badgeBg: '#fde047',
    level: 'Cơ bản',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân ALCOHOL BẬC II của C₃H₈O (propan-2-ol).',
    layout: 'branch3_top',
    pieces: [
      { id: 'p1', label: 'CH₃', kind: 'alkyl' },
      { id: 'p2', label: 'CH', kind: 'core' },
      { id: 'p3', label: 'CH₃', kind: 'alkyl' },
      { id: 'p4', label: 'OH', kind: 'func' },
      { id: 'p5', label: 'CH₂', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'CH', 'CH₃', 'OH']
    ],
    name: 'Propan-2-ol (isopropyl alcohol)',
    condensed: 'CH₃–CH(OH)–CH₃',
    hint: 'Nhóm –OH gắn vào nguyên tử C ở GIỮA (C bậc II), xung quanh là 2 nhóm –CH₃!',
    memory: 'Bậc của alcohol = bậc của nguyên tử C liên kết trực tiếp với nhóm –OH. Trong propan-2-ol, C gắn –OH nối với 2 nguyên tử C khác nên là alcohol bậc II.'
  },
  {
    id: 'iso-b5',
    formula: 'C₃H₈O',
    k: 0,
    badge: 'Đồng phân loại nhóm chức',
    badgeBg: '#fbcfe8',
    level: 'Cơ bản',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân ETHER DUY NHẤT của C₃H₈O.',
    layout: 'linear4',
    pieces: [
      { id: 'p1', label: 'CH₃', kind: 'alkyl' },
      { id: 'p2', label: 'O', kind: 'func' },
      { id: 'p3', label: 'CH₂', kind: 'core' },
      { id: 'p4', label: 'CH₃', kind: 'alkyl' },
      { id: 'p5', label: 'OH', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'O', 'CH₂', 'CH₃'],
      ['CH₃', 'CH₂', 'O', 'CH₃']
    ],
    name: 'Ethyl methyl ether (methoxyethane)',
    condensed: 'CH₃–O–CH₂–CH₃',
    hint: 'Chia 3 nguyên tử C sang 2 bên cầu nối –O– theo tỉ lệ 1C (CH₃–) và 2C (–CH₂–CH₃). Viết trái sang phải hay ngược lại đều đúng!',
    memory: 'C₃H₈O có 3 đồng phân mạch hở: propan-1-ol, propan-2-ol (2 alcohol) và ethyl methyl ether (1 ether).'
  },
  {
    id: 'iso-b6',
    formula: 'C₅H₁₂',
    k: 0,
    badge: 'Đồng phân mạch carbon',
    badgeBg: '#bae6fd',
    level: 'Thông hiểu',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân MẠCH 1 NHÁNH của C₅H₁₂ (2-methylbutane / isopentane).',
    layout: 'branch4_top2',
    pieces: [
      { id: 'p1', label: 'CH₃', kind: 'alkyl' },
      { id: 'p2', label: 'CH', kind: 'core' },
      { id: 'p3', label: 'CH₂', kind: 'core' },
      { id: 'p4', label: 'CH₃', kind: 'alkyl' },
      { id: 'p5', label: 'CH₃', kind: 'alkyl' },
      { id: 'p6', label: 'C', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'CH', 'CH₂', 'CH₃', 'CH₃']
    ],
    name: '2-methylbutane (isopentane)',
    condensed: 'CH₃–CH(CH₃)–CH₂–CH₃',
    hint: 'Mạch chính 4C có nhánh –CH₃ gắn ở vị trí C số 2 (mảnh CH ở vị trí số 2, mảnh CH₂ ở vị trí số 3, 3 đầu mút là CH₃).',
    memory: 'Với C₅H₁₂: mạch chính 5C cho pentane (1 chất); giảm còn 4C + 1 nhánh CH₃ ở C2 cho 2-methylbutane (1 chất); giảm còn 3C + 2 nhánh CH₃ ở C2 cho 2,2-dimethylpropane (1 chất).'
  },
  {
    id: 'iso-b7',
    formula: 'C₅H₁₂',
    k: 0,
    badge: 'Đồng phân mạch carbon',
    badgeBg: '#bae6fd',
    level: 'Thông hiểu',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân đối xứng hoàn hảo (có C bậc IV) của C₅H₁₂: 2,2-dimethylpropane (neopentane).',
    layout: 'cross5',
    pieces: [
      { id: 'p1', label: 'C', kind: 'core' },
      { id: 'p2', label: 'CH₃', kind: 'alkyl' },
      { id: 'p3', label: 'CH₃', kind: 'alkyl' },
      { id: 'p4', label: 'CH₃', kind: 'alkyl' },
      { id: 'p5', label: 'CH₃', kind: 'alkyl' },
      { id: 'p6', label: 'CH', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'C', 'CH₃', 'CH₃', 'CH₃']
    ],
    name: '2,2-dimethylpropane (neopentane)',
    condensed: 'C(CH₃)₄',
    hint: 'Nguyên tử C trung tâm nối với 4 nhóm –CH₃ xung quanh nên không còn H nào (chỉ là mảnh C)!',
    memory: 'Neopentane C(CH₃)₄ có tính đối xứng cao nhất trong 3 đồng phân C₅H₁₂ (tất cả 12 nguyên tử H đều tương đương, thế Cl₂ tỉ lệ 1:1 chỉ tạo 1 sản phẩm monochloro duy nhất!).'
  },
  {
    id: 'iso-b8',
    formula: 'C₄H₈',
    k: 1,
    badge: 'Đồng phân vị trí nối đôi',
    badgeBg: '#a7f3d0',
    level: 'Thông hiểu',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân ALKENE của C₄H₈ có đồng phân hình học cis – trans (but-2-ene).',
    layout: 'linear4_dbl_mid',
    pieces: [
      { id: 'p1', label: 'CH₃', kind: 'alkyl' },
      { id: 'p2', label: 'CH', kind: 'bond' },
      { id: 'p3', label: 'CH', kind: 'bond' },
      { id: 'p4', label: 'CH₃', kind: 'alkyl' },
      { id: 'p5', label: 'CH₂', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'CH', 'CH', 'CH₃']
    ],
    name: 'But-2-ene (có cis-but-2-ene & trans-but-2-ene)',
    condensed: 'CH₃–CH=CH–CH₃',
    hint: 'Liên kết đôi nằm ở giữa mạch (giữa C2 và C3). Mỗi nguyên tử C mang nối đôi còn 1 liên kết đơn với –CH₃ nên chỉ còn 1 H (mảnh CH).',
    memory: 'Trong 3 đồng phân cấu tạo alkene C₄H₈ (but-1-ene, but-2-ene, 2-methylpropene), CHỈ but-2-ene có đồng phân hình học cis–trans vì mỗi C nối đôi gắn 2 nhóm khác nhau (–H ≠ –CH₃).'
  },
  {
    id: 'iso-b9',
    formula: 'C₄H₈',
    k: 1,
    badge: 'Đồng phân mạch C & nối đôi',
    badgeBg: '#a7f3d0',
    level: 'Thông hiểu',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân ALKENE MẠCH NHÁNH của C₄H₈ (2-methylpropene).',
    layout: 'branch3_dbl_top',
    pieces: [
      { id: 'p1', label: 'CH₂', kind: 'bond' },
      { id: 'p2', label: 'C', kind: 'bond' },
      { id: 'p3', label: 'CH₃', kind: 'alkyl' },
      { id: 'p4', label: 'CH₃', kind: 'alkyl' },
      { id: 'p5', label: 'CH', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₂', 'C', 'CH₃', 'CH₃']
    ],
    name: '2-methylpropene (isobutylene)',
    condensed: 'CH₂=C(CH₃)–CH₃',
    hint: 'C đầu nối đôi đã dùng 2 hóa trị cho liên kết đôi nên còn 2 H (CH₂). C ở giữa có 1 liên kết đôi + 2 liên kết đơn với 2 nhóm CH₃ nên đã đủ hóa trị IV (chỉ là C)!',
    memory: 'Kiểm tra hóa trị ở 2-methylpropene: CH₂= (2+2=4) · =C< (2+1+1=4) · –CH₃ (1+3=4). Không có đồng phân hình học vì đầu =CH₂ có 2 nguyên tử H giống nhau.'
  },
  {
    id: 'iso-b10',
    formula: 'C₄H₆',
    k: 2,
    badge: 'Đồng phân alkyne',
    badgeBg: '#ddd6fe',
    level: 'Thông hiểu',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân ALKYNE ĐẦU MẠCH của C₄H₆ (but-1-yne).',
    layout: 'linear4_trp_end',
    pieces: [
      { id: 'p1', label: 'CH', kind: 'bond' },
      { id: 'p2', label: 'C', kind: 'bond' },
      { id: 'p3', label: 'CH₂', kind: 'core' },
      { id: 'p4', label: 'CH₃', kind: 'alkyl' },
      { id: 'p5', label: 'CH₂', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH', 'C', 'CH₂', 'CH₃']
    ],
    name: 'But-1-yne',
    condensed: 'CH≡C–CH₂–CH₃',
    hint: 'Nguyên tử C1 có liên kết ba (≡) nên chỉ còn 1 H (CH). Nguyên tử C2 có liên kết ba + 1 liên kết đơn → đủ hóa trị IV (chỉ là C)!',
    memory: 'Alkyne đầu mạch (alk-1-yne: R–C≡CH) có nguyên tử H linh động gắn ở C nối ba. C₄H₆ có 2 đồng phân alkyne: but-1-yne (CH≡C–CH₂–CH₃) và but-2-yne (CH₃–C≡C–CH₃).'
  },
  {
    id: 'iso-b11',
    formula: 'C₄H₁₀O',
    k: 0,
    badge: 'Đồng phân alcohol bậc III',
    badgeBg: '#fecdd3',
    level: 'Vận dụng',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân ALCOHOL BẬC III DUY NHẤT của C₄H₁₀O (2-methylpropan-2-ol).',
    layout: 'cross5',
    pieces: [
      { id: 'p1', label: 'C', kind: 'core' },
      { id: 'p2', label: 'OH', kind: 'func' },
      { id: 'p3', label: 'CH₃', kind: 'alkyl' },
      { id: 'p4', label: 'CH₃', kind: 'alkyl' },
      { id: 'p5', label: 'CH₃', kind: 'alkyl' },
      { id: 'p6', label: 'CH', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'C', 'CH₃', 'OH', 'CH₃'],
      ['CH₃', 'C', 'CH₃', 'CH₃', 'OH'],
      ['OH', 'C', 'CH₃', 'CH₃', 'CH₃'],
      ['CH₃', 'C', 'OH', 'CH₃', 'CH₃']
    ],
    name: '2-methylpropan-2-ol (tert-butyl alcohol)',
    condensed: '(CH₃)₃C–OH',
    hint: 'Đặt nguyên tử C vào tâm; 4 vị trí xung quanh gồm 3 nhóm –CH₃ và 1 nhóm –OH (đặt –OH ở bất kỳ nhánh ngoài nào cũng đúng vì phân tử đối xứng!).',
    memory: 'Trong 4 đồng phân alcohol C₄H₁₀O: có 2 alcohol bậc I (butan-1-ol, 2-methylpropan-1-ol), 1 alcohol bậc II (butan-2-ol) và 1 alcohol bậc III duy nhất là (CH₃)₃C–OH.'
  },
  {
    id: 'iso-b12',
    formula: 'C₃H₆O',
    k: 1,
    badge: 'Đồng phân carbonyl',
    badgeBg: '#fed7aa',
    level: 'Thông hiểu',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân KETONE của C₃H₆O (chỉ có peak C=O ~1715 cm⁻¹, KHÔNG có cặp peak C–H aldehyde 2830–2695 cm⁻¹).',
    layout: 'linear3',
    pieces: [
      { id: 'p1', label: 'CH₃', kind: 'alkyl' },
      { id: 'p2', label: 'CO', kind: 'func' },
      { id: 'p3', label: 'CH₃', kind: 'alkyl' },
      { id: 'p4', label: 'CHO', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'CO', 'CH₃']
    ],
    name: 'Propanone (acetone)',
    condensed: 'CH₃–CO–CH₃',
    hint: 'Nhóm chức ketone (–CO–) luôn nằm ở GIỮA hai gốc hydrocarbon –CH₃!',
    memory: 'C₃H₆O có 2 đồng phân carbonyl mạch hở: Propanal (CH₃–CH₂–CHO, aldehyde) và Propanone/Acetone (CH₃–CO–CH₃, ketone).'
  },
  {
    id: 'iso-b13',
    formula: 'C₂H₄O₂',
    k: 1,
    badge: 'Đồng phân acid – ester',
    badgeBg: '#fde047',
    level: 'Thông hiểu',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân ESTER của C₂H₄O₂ (có peak C=O ~1740 cm⁻¹, KHÔNG có dải O–H rộng trên phổ IR).',
    layout: 'linear3',
    pieces: [
      { id: 'p1', label: 'H', kind: 'alkyl' },
      { id: 'p2', label: 'COO', kind: 'func' },
      { id: 'p3', label: 'CH₃', kind: 'alkyl' },
      { id: 'p4', label: 'COOH', kind: 'distractor' }
    ],
    validSolutions: [
      ['H', 'COO', 'CH₃']
    ],
    name: 'Methyl formate (methyl methanoate)',
    condensed: 'H–COO–CH₃',
    hint: 'Công thức ester là R–COO–R′ với R′ phải là gốc hydrocarbon (–CH₃), còn phía đầu C của nhóm –COO– gắn H!',
    memory: 'Chú ý chiều nhóm ester: H–COO–CH₃ là methyl formate (khác hoàn toàn CH₃–COOH là acetic acid — nếu gắn H vào phía –O– thì thành carboxylic acid!).'
  },
  {
    id: 'iso-b14',
    formula: 'C₃H₆O₂',
    k: 1,
    badge: 'Đồng phân acid – ester',
    badgeBg: '#fde047',
    level: 'Vận dụng',
    prompt: 'Sắp xếp các mảnh để tạo đồng phân CARBOXYLIC ACID của C₃H₆O₂ (có cả peak C=O ~1710 cm⁻¹ và dải rộng O–H 3300–2500 cm⁻¹).',
    layout: 'linear3',
    pieces: [
      { id: 'p1', label: 'CH₃', kind: 'alkyl' },
      { id: 'p2', label: 'CH₂', kind: 'core' },
      { id: 'p3', label: 'COOH', kind: 'func' },
      { id: 'p4', label: 'COO', kind: 'distractor' }
    ],
    validSolutions: [
      ['CH₃', 'CH₂', 'COOH'],
      ['COOH', 'CH₂', 'CH₃']
    ],
    name: 'Propanoic acid',
    condensed: 'CH₃–CH₂–COOH',
    hint: 'Nhóm chức –COOH đã chiếm 1 nguyên tử C, nên còn lại gốc ethyl (CH₃–CH₂–) gắn vào nhóm –COOH.',
    memory: 'C₃H₆O₂ đơn chức mạch hở có 3 đồng phân: 1 acid (CH₃–CH₂–COOH) và 2 ester (H–COO–CH₂–CH₃ và CH₃–COO–CH₃).'
  }
];

// -------------------------------------------------------------------------
// 3. SẮP XẾP HÌNH ĐỒNG PHÂN — CHẾ ĐỘ B: PHÂN LOẠI & SẮP XẾP THẺ HÌNH VẼ SVG (5 VÒNG)
// -------------------------------------------------------------------------
const ISOMER_SORT_ROUNDS = [
  {
    id: 'sort-1',
    type: 'classify',
    title: 'Vòng 1: Phân loại 3 kiểu đồng phân cấu tạo',
    subtitle: 'Chọn từng thẻ hình cặp chất rồi thả vào đúng loại đồng phân cấu tạo của nó!',
    buckets: [
      { id: 'mach', label: '🌿 Đồng phân mạch C', color: '#bae6fd' },
      { id: 'vitri', label: '📍 Đồng phân vị trí', color: '#fde047' },
      { id: 'chuc', label: '⚗️ Đồng phân nhóm chức', color: '#fbcfe8' }
    ],
    cards: [
      { id: 'c1', target: 'mach', svgKey: 'pair_c4h10', caption: 'C₄H₁₀: Butane vs Isobutane', explain: 'Cả hai đều là alkane no mạch hở, chỉ khác dạng mạch thẳng và mạch nhánh.' },
      { id: 'c2', target: 'chuc', svgKey: 'pair_c2h6o', caption: 'C₂H₆O: Ethanol vs Dimethyl ether', explain: 'Một chất mang nhóm –OH (alcohol), chất kia mang –O– (ether).' },
      { id: 'c3', target: 'vitri', svgKey: 'pair_c3h8o_alc', caption: 'C₃H₈O: Propan-1-ol vs Propan-2-ol', explain: 'Cùng mạch 3C, cùng nhóm –OH nhưng khác vị trí (C1 và C2).' },
      { id: 'c4', target: 'vitri', svgKey: 'pair_c4h8_pos', caption: 'C₄H₈: But-1-ene vs But-2-ene', explain: 'Cùng mạch thẳng 4C, khác vị trí liên kết đôi C=C (vị trí 1 và 2).' },
      { id: 'c5', target: 'chuc', svgKey: 'pair_c2h4o2', caption: 'C₂H₄O₂: Acetic acid vs Methyl formate', explain: 'Khác loại nhóm chức: –COOH (acid) và –COO– (ester).' },
      { id: 'c6', target: 'mach', svgKey: 'pair_c5h12', caption: 'C₅H₁₂: Pentane vs Neopentane', explain: 'Đều là alkane C₅H₁₂, khác kiểu phân nhánh mạch carbon.' }
    ]
  },
  {
    id: 'sort-2',
    type: 'classify',
    title: 'Vòng 2: Săn bẫy "Bẻ góc chữ L" của C₅H₁₂!',
    subtitle: '6 hình vẽ dưới đây có những hình thực chất là CÙNG 1 CHẤT do bẻ cong mạch hoặc xoay ngược. Hãy gom chúng về đúng tên chất!',
    buckets: [
      { id: 'pentane', label: '📏 Pentane (mạch 5C thẳng)', color: '#bbf7d0' },
      { id: 'iso', label: '🌿 2-methylbutane (4C + 1 nhánh)', color: '#fde047' },
      { id: 'neo', label: '✨ 2,2-dimethylpropane (3C + 2 nhánh)', color: '#ddd6fe' }
    ],
    cards: [
      { id: 's2-1', target: 'pentane', svgKey: 'c5_straight', caption: 'Hình A (mạch ngang 5C)', explain: '5 nguyên tử C nối liên tiếp nhau → pentane.' },
      { id: 's2-2', target: 'pentane', svgKey: 'c5_bent_L', caption: 'Hình B (mạch bẻ góc chữ L)', explain: 'Cẩn thận bẫy! Bẻ vuông góc ở C4 vẫn chỉ là 5C nối liên tiếp không nhánh → vẫn là pentane!' },
      { id: 's2-3', target: 'iso', svgKey: 'c5_iso_left', caption: 'Hình C (nhánh ở C2 từ trái)', explain: 'Mạch chính 4C có 1 nhánh –CH₃ ở C số 2 → 2-methylbutane.' },
      { id: 's2-4', target: 'iso', svgKey: 'c5_iso_right', caption: 'Hình D (nhánh ở C2 từ phải)', explain: 'Xoay 180° từ Hình C! Đánh số từ đầu gần nhánh nhất vẫn là 2-methylbutane!' },
      { id: 's2-5', target: 'pentane', svgKey: 'c5_bent_Z', caption: 'Hình E (mạch gấp khúc chữ Z)', explain: 'Gấp khúc chữ Z vẫn là 1 mạch duy nhất dài 5C không hề có C bậc III → vẫn là pentane!' },
      { id: 's2-6', target: 'neo', svgKey: 'c5_neo', caption: 'Hình F (chữ thập đối xứng)', explain: 'Có 1 nguyên tử C bậc IV nối với 4 nhóm –CH₃ → 2,2-dimethylpropane.' }
    ]
  },
  {
    id: 'sort-3',
    type: 'classify',
    title: 'Vòng 3: Phân loại trọn bộ 7 đồng phân mạch hở C₄H₁₀O',
    subtitle: 'Xếp đủ cả 7 hình công thức cấu tạo của C₄H₁₀O vào đúng 3 nhóm: Alcohol bậc I, Alcohol bậc II–III và Ether!',
    buckets: [
      { id: 'alc1', label: '🧴 Alcohol bậc I (2 chất)', color: '#bae6fd' },
      { id: 'alc23', label: '🧪 Alcohol bậc II & III (2 chất)', color: '#fecdd3' },
      { id: 'ether', label: '☁️ Ether R–O–R′ (3 chất)', color: '#fed7aa' }
    ],
    cards: [
      { id: 's3-1', target: 'alc1', svgKey: 'c4o_but1ol', caption: 'Butan-1-ol', explain: '–OH gắn vào –CH₂– (C bậc I).' },
      { id: 's3-2', target: 'alc23', svgKey: 'c4o_but2ol', caption: 'Butan-2-ol', explain: '–OH gắn vào –CH– (C bậc II).' },
      { id: 's3-3', target: 'alc1', svgKey: 'c4o_isobut', caption: '2-methylpropan-1-ol', explain: 'Dù mạch có nhánh nhưng –OH gắn ở –CH₂– đầu mạch → vẫn là alcohol bậc I!' },
      { id: 's3-4', target: 'alc23', svgKey: 'c4o_tertbut', caption: '2-methylpropan-2-ol', explain: '–OH gắn vào C trung tâm nối 3 nhóm CH₃ → alcohol bậc III.' },
      { id: 's3-5', target: 'ether', svgKey: 'c4o_eth_mp', caption: 'Methyl propyl ether', explain: 'Cầu nối –O– giữa 1C và 3C mạch thẳng.' },
      { id: 's3-6', target: 'ether', svgKey: 'c4o_eth_mip', caption: 'Isopropyl methyl ether', explain: 'Cầu nối –O– giữa 1C và gốc isopropyl 3C nhánh.' },
      { id: 's3-7', target: 'ether', svgKey: 'c4o_eth_de', caption: 'Diethyl ether', explain: 'Cầu nối –O– đối xứng giữa 2 gốc ethyl (2C + 2C).' }
    ]
  },
  {
    id: 'sort-4',
    type: 'order',
    title: 'Vòng 4: Sắp xếp TĂNG DẦN số đồng phân mạch hở (Alkane)',
    subtitle: 'Bấm chọn các thẻ theo đúng thứ tự từ ÍT đồng phân nhất (số 1) → NHIỀU đồng phân nhất (số 4)!',
    items: [
      { id: 'o1', rank: 1, formula: 'C₃H₈', sub: 'Propane', countText: '1 cấu tạo', svgKey: 'mini_c3h8', color: '#e0f2fe' },
      { id: 'o2', rank: 2, formula: 'C₄H₁₀', sub: 'Butane / Isobutane', countText: '2 đồng phân', svgKey: 'mini_c4h10', color: '#bbf7d0' },
      { id: 'o3', rank: 3, formula: 'C₅H₁₂', sub: 'Pentane / Iso / Neo', countText: '3 đồng phân', svgKey: 'mini_c5h12', color: '#fde047' },
      { id: 'o4', rank: 4, formula: 'C₆H₁₄', sub: 'Dãy Hexane', countText: '5 đồng phân', svgKey: 'mini_c6h14', color: '#fecdd3' }
    ],
    memory: 'Thứ tự tăng dần số đồng phân cấu tạo mạch hở của alkane: C₃H₈ (1) < C₄H₁₀ (2) < C₅H₁₂ (3) < C₆H₁₄ (5)!'
  },
  {
    id: 'sort-5',
    type: 'order',
    title: 'Vòng 5: Sắp xếp TĂNG DẦN số đồng phân mạch hở (Chứa O)',
    subtitle: 'Bấm chọn theo thứ tự TĂNG DẦN tổng số đồng phân cấu tạo mạch hở (tính đủ các nhóm chức đơn chức bền)!',
    items: [
      { id: 'o2-1', rank: 1, formula: 'CH₄O', sub: 'Chỉ có CH₃OH', countText: '1 cấu tạo', svgKey: 'mini_ch4o', color: '#e0f2fe' },
      { id: 'o2-2', rank: 2, formula: 'C₂H₆O', sub: '1 alcohol + 1 ether', countText: '2 đồng phân', svgKey: 'mini_c2h6o', color: '#bbf7d0' },
      { id: 'o2-3', rank: 3, formula: 'C₃H₈O', sub: '2 alcohol + 1 ether', countText: '3 đồng phân', svgKey: 'mini_c3h8o', color: '#fde047' },
      { id: 'o2-4', rank: 4, formula: 'C₄H₁₀O', sub: '4 alcohol + 3 ether', countText: '7 đồng phân', svgKey: 'mini_c4h10o', color: '#fecdd3' }
    ],
    memory: 'Với CnH2n+2O (k = 0, mạch hở): CH₄O (1) < C₂H₆O (2) < C₃H₈O (3) < C₄H₁₀O (7 = 4 alcohol + 3 ether)!'
  }
];

// -------------------------------------------------------------------------
// 4. TỰ LUẬN ĐỒNG PHÂN MẠCH HỞ (10 BÀI TRỌNG TÂM ĐỀ CUỐI KÌ 1 HÓA 11)
// -------------------------------------------------------------------------
const ISOMER_ESSAYS = [
  {
    id: 'es-1',
    num: 'Bài 1',
    tag: 'Đồng phân mạch C',
    tagBg: '#bae6fd',
    level: 'Cơ bản • 1,0 điểm',
    title: 'Viết tất cả các đồng phân cấu tạo mạch hở của C₄H₁₀ và C₅H₁₂. Gọi tên theo danh pháp thay thế.',
    question: 'a) Tính độ bất bão hòa k của C₄H₁₀ và C₅H₁₂ để nhận xét loại liên kết trong phân tử.\nb) Viết đầy đủ công thức cấu tạo thu gọn các đồng phân mạch hở của từng chất và gọi tên.',
    hints: [
      'Gợi ý 1: Tính k = (2C + 2 − H)/2 = 0 ⇒ cả hai chỉ chứa liên kết đơn (alkane no, mạch hở).',
      'Gợi ý 2: C₄H₁₀ có 2 đồng phân (mạch 4C và mạch 3C + 1 nhánh); C₅H₁₂ có 3 đồng phân (mạch 5C; mạch 4C + 1 nhánh; mạch 3C + 2 nhánh).'
    ],
    checkKeywords: ['CH3-CH2-CH2-CH3', 'CH3-CH(CH3)-CH3', 'butane', 'pentane', '2-methyl', '2,2-dimethyl'],
    rubric: [
      { pts: '0,25đ', text: 'Tính đúng k = 0 cho cả C₄H₁₀ và C₅H₁₂ (chỉ có liên kết đơn, no mạch hở).' },
      { pts: '0,25đ', text: 'Viết đúng 2 đồng phân của C₄H₁₀: CH₃–CH₂–CH₂–CH₃ (butane) và CH₃–CH(CH₃)–CH₃ (2-methylpropane).' },
      { pts: '0,50đ', text: 'Viết đúng 3 đồng phân của C₅H₁₂: pentane, 2-methylbutane và 2,2-dimethylpropane.' }
    ],
    solutionHtml: `
      <div class="space-y-2">
        <div><strong>a) Tính độ bất bão hòa k:</strong></div>
        <ul class="list-disc pl-5 space-y-1">
          <li><code>C₄H₁₀</code>: k = (2·4 + 2 − 10)/2 = <strong>0</strong> → hợp chất no, mạch hở, chỉ có liên kết đơn.</li>
          <li><code>C₅H₁₂</code>: k = (2·5 + 2 − 12)/2 = <strong>0</strong> → hợp chất no, mạch hở, chỉ có liên kết đơn.</li>
        </ul>
        <div><strong>b) Công thức cấu tạo các đồng phân mạch hở:</strong></div>
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div class="font-black text-[#0369a1]">• C₄H₁₀ (2 đồng phân):</div>
          <div>1) <code>CH₃–CH₂–CH₂–CH₃</code> — <em>butane</em> (mạch không nhánh)</div>
          <div>2) <code>CH₃–CH(CH₃)–CH₃</code> — <em>2-methylpropane</em> (isobutane)</div>
        </div>
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div class="font-black text-[#15803d]">• C₅H₁₂ (3 đồng phân):</div>
          <div>1) <code>CH₃–CH₂–CH₂–CH₂–CH₃</code> — <em>pentane</em></div>
          <div>2) <code>CH₃–CH(CH₃)–CH₂–CH₃</code> — <em>2-methylbutane</em> (isopentane)</div>
          <div>3) <code>CH₃–C(CH₃)₂–CH₃</code> — <em>2,2-dimethylpropane</em> (neopentane)</div>
        </div>
      </div>
    `,
    svgDiagram: 'essay_c4_c5'
  },
  {
    id: 'es-2',
    num: 'Bài 2',
    tag: 'Đồng phân mạch C nâng cao',
    tagBg: '#bae6fd',
    level: 'Thông hiểu • 1,5 điểm',
    title: 'Viết đủ 5 đồng phân cấu tạo mạch hở của C₆H₁₄ (không sót, không trùng).',
    question: 'Hãy trình bày theo phương pháp giảm dần chiều dài mạch carbon chính (6C → 5C → 4C) để viết đủ 5 đồng phân cấu tạo mạch hở của C₆H₁₄ và gọi tên thay thế tương ứng.',
    hints: [
      'Gợi ý 1: Mạch 6C có 1 chất. Mạch 5C + 1 nhánh –CH₃ có thể đặt nhánh tại C2 hoặc C3 (đặt ở C4 trùng với C2!).',
      'Gợi ý 2: Mạch 4C + 2 nhánh –CH₃ có 2 kiểu: gắn cùng vào C2 (2,2-dimethylbutane) hoặc gắn vào C2 và C3 (2,3-dimethylbutane). Không đặt nhánh –C₂H₅ vào C2 của mạch 4C vì sẽ tạo lại mạch dài 5C!'
    ],
    checkKeywords: ['hexane', '2-methylpentane', '3-methylpentane', '2,2-dimethylbutane', '2,3-dimethylbutane'],
    rubric: [
      { pts: '0,25đ', text: 'Viết đúng mạch 6C: CH₃–(CH₂)₄–CH₃ (hexane).' },
      { pts: '0,50đ', text: 'Viết đúng 2 đồng phân mạch 5C + 1 nhánh: 2-methylpentane và 3-methylpentane.' },
      { pts: '0,50đ', text: 'Viết đúng 2 đồng phân mạch 4C + 2 nhánh: 2,2-dimethylbutane và 2,3-dimethylbutane.' },
      { pts: '0,25đ', text: 'Đảm bảo đủ hóa trị IV cho mọi nguyên tử C, không viết trùng lặp.' }
    ],
    solutionHtml: `
      <div class="space-y-1.5">
        <div class="font-black text-[#0369a1]">C₆H₁₄ (k = 0) có đúng 5 đồng phân cấu tạo mạch hở:</div>
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div><strong>• Mạch chính 6C (1 chất):</strong></div>
          <div>1) <code>CH₃–CH₂–CH₂–CH₂–CH₂–CH₃</code> (hexane)</div>
          <div><strong>• Mạch chính 5C + 1 nhánh –CH₃ (2 chất):</strong></div>
          <div>2) <code>CH₃–CH(CH₃)–CH₂–CH₂–CH₃</code> (2-methylpentane)</div>
          <div>3) <code>CH₃–CH₂–CH(CH₃)–CH₂–CH₃</code> (3-methylpentane)</div>
          <div><strong>• Mạch chính 4C + 2 nhánh –CH₃ (2 chất):</strong></div>
          <div>4) <code>CH₃–C(CH₃)₂–CH₂–CH₃</code> (2,2-dimethylbutane)</div>
          <div>5) <code>CH₃–CH(CH₃)–CH(CH₃)–CH₃</code> (2,3-dimethylbutane)</div>
        </div>
        <div class="text-xs text-[#92400e]">⚠️ <strong>Mẹo tránh bẫy:</strong> Mạch 3C không thể tạo đồng phân mới của C₆H₁₄ vì muốn gắn thêm 3C vào C số 2 thì tối đa chỉ gắn được 2 nhánh nữa (C2 đã nối C1, C3).</div>
      </div>
    `,
    svgDiagram: 'essay_c6h14'
  },
  {
    id: 'es-3',
    num: 'Bài 3',
    tag: 'Alcohol & Ether',
    tagBg: '#fbcfe8',
    level: 'Cơ bản • 1,5 điểm',
    title: 'Viết đồng phân mạch hở của C₂H₆O và C₃H₈O — phân loại & nhận diện bằng phổ IR.',
    question: 'a) Viết tất cả các đồng phân cấu tạo mạch hở của C₂H₆O và C₃H₈O, chỉ rõ loại nhóm chức (alcohol / ether).\nb) Chỉ ra cặp đồng phân vị trí và cặp đồng phân loại nhóm chức trong các chất vừa viết.\nc) Làm thế nào phân biệt alcohol và ether bằng phổ hồng ngoại (IR)?',
    hints: [
      'Gợi ý 1: k = 0 ⇒ hợp chất no, chỉ có nhóm –OH (alcohol) hoặc –O– (ether).',
      'Gợi ý 2: Trên phổ IR, chỉ alcohol mới có tín hiệu hấp thụ tù, rộng, mạnh của liên kết O–H ở vùng 3500–3200 cm⁻¹!'
    ],
    checkKeywords: ['CH3-CH2-OH', 'CH3-O-CH3', 'propan-1-ol', 'propan-2-ol', '3500', '3200', 'O-H'],
    rubric: [
      { pts: '0,50đ', text: 'Viết đúng 2 đồng phân của C₂H₆O: CH₃–CH₂–OH (alcohol) và CH₃–O–CH₃ (ether).' },
      { pts: '0,50đ', text: 'Viết đúng 3 đồng phân của C₃H₈O: CH₃–CH₂–CH₂–OH, CH₃–CH(OH)–CH₃ (alcohol) và CH₃–O–CH₂–CH₃ (ether).' },
      { pts: '0,25đ', text: 'Nêu đúng cặp đồng phân vị trí (propan-1-ol & propan-2-ol) và đồng phân nhóm chức (alcohol & ether).' },
      { pts: '0,25đ', text: 'Phân biệt bằng phổ IR: Alcohol có peak tù, rộng O–H ở 3500–3200 cm⁻¹; Ether không có.' }
    ],
    solutionHtml: `
      <div class="space-y-2">
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div class="font-black text-[#be185d]">• C₂H₆O (k = 0 → 2 đồng phân mạch hở):</div>
          <div>1) <code>CH₃–CH₂–OH</code> (ethanol — alcohol)</div>
          <div>2) <code>CH₃–O–CH₃</code> (dimethyl ether — ether)</div>
          <div class="font-black text-[#be185d] pt-1">• C₃H₈O (k = 0 → 3 đồng phân mạch hở):</div>
          <div>1) <code>CH₃–CH₂–CH₂–OH</code> (propan-1-ol — alcohol bậc I)</div>
          <div>2) <code>CH₃–CH(OH)–CH₃</code> (propan-2-ol — alcohol bậc II)</div>
          <div>3) <code>CH₃–O–CH₂–CH₃</code> (ethyl methyl ether — ether)</div>
        </div>
        <div><strong>b) Phân loại:</strong> Propan-1-ol &amp; propan-2-ol là <em>đồng phân vị trí nhóm chức</em>. Alcohol &amp; ether cùng CTPT là <em>đồng phân loại nhóm chức</em>.</div>
        <div><strong>c) Nhận diện phổ IR:</strong> Alcohol có peak hấp thụ tù, rộng, mạnh đặc trưng của liên kết <strong>O–H ở 3500 – 3200 cm⁻¹</strong>; còn ether hoàn toàn <strong>không có</strong> tín hiệu này.</div>
      </div>
    `,
    svgDiagram: 'essay_c3h8o'
  },
  {
    id: 'es-4',
    num: 'Bài 4',
    tag: 'Trọn bộ C₄H₁₀O',
    tagBg: '#fecdd3',
    level: 'Vận dụng • 2,0 điểm',
    title: 'Viết đủ 7 đồng phân cấu tạo mạch hở của C₄H₁₀O và xác định bậc của các alcohol.',
    question: 'Hợp chất hữu cơ X có CTPT C₄H₁₀O.\na) Viết tất cả 4 đồng phân alcohol mạch hở của X và ghi rõ bậc alcohol (I, II, III).\nb) Viết tất cả 3 đồng phân ether mạch hở của X.',
    hints: [
      'Gợi ý 1: Với alcohol, vẽ 2 bộ khung mạch 4C trước (mạch thẳng C–C–C–C và mạch nhánh C–C(C)–C), sau đó tìm trục đối xứng để gắn nhóm –OH.',
      'Gợi ý 2: Với ether R–O–R′, phân chia tổng 4C thành (1C + 3C) có 2 kiểu gốc C₃ (propyl thẳng & isopropyl nhánh), và (2C + 2C) có 1 kiểu (diethyl ether).'
    ],
    checkKeywords: ['butan-1-ol', 'butan-2-ol', '2-methylpropan-1-ol', '2-methylpropan-2-ol', 'CH3-CH2-O-CH2-CH3', 'bậc III'],
    rubric: [
      { pts: '1,00đ', text: 'Viết đúng 4 đồng phân alcohol (0,25đ/chất) và xác định đúng bậc: 2 bậc I, 1 bậc II, 1 bậc III.' },
      { pts: '0,75đ', text: 'Viết đúng 3 đồng phân ether (0,25đ/chất).' },
      { pts: '0,25đ', text: 'Trình bày sạch đẹp, đủ hóa trị, không trùng lặp.' }
    ],
    solutionHtml: `
      <div class="space-y-2">
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div class="font-black text-[#0369a1]">a) 4 đồng phân Alcohol (C₄H₉–OH):</div>
          <div>1) <code>CH₃–CH₂–CH₂–CH₂–OH</code> — butan-1-ol (<strong>bậc I</strong>)</div>
          <div>2) <code>CH₃–CH₂–CH(OH)–CH₃</code> — butan-2-ol (<strong>bậc II</strong>)</div>
          <div>3) <code>CH₃–CH(CH₃)–CH₂–OH</code> — 2-methylpropan-1-ol (<strong>bậc I</strong>)</div>
          <div>4) <code>(CH₃)₃C–OH</code> — 2-methylpropan-2-ol (<strong>bậc III</strong>)</div>
        </div>
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div class="font-black text-[#c2410c]">b) 3 đồng phân Ether (R–O–R′):</div>
          <div>5) <code>CH₃–O–CH₂–CH₂–CH₃</code> — methyl propyl ether</div>
          <div>6) <code>CH₃–O–CH(CH₃)–CH₃</code> — isopropyl methyl ether</div>
          <div>7) <code>CH₃–CH₂–O–CH₂–CH₃</code> — diethyl ether</div>
        </div>
      </div>
    `,
    svgDiagram: 'essay_c4h10o'
  },
  {
    id: 'es-5',
    num: 'Bài 5',
    tag: 'Alkene & cis–trans',
    tagBg: '#a7f3d0',
    level: 'Thông hiểu • 1,5 điểm',
    title: 'Viết đồng phân mạch hở của C₄H₈ và vẽ đồng phân hình học cis – trans.',
    question: 'a) Tính độ bất bão hòa k và viết tất cả các đồng phân cấu tạo mạch hở (alkene) của C₄H₈.\nb) Chỉ ra đồng phân nào có đồng phân hình học cis – trans và giải thích điều kiện.\nc) Nếu đề hỏi "viết đồng phân của C₄H₈ (không nói mạch hở)" thì còn có thêm loại đồng phân nào?',
    hints: [
      'Gợi ý 1: k = 1 ⇒ mạch hở có đúng 1 liên kết đôi C=C. Viết 2 khung mạch C (thẳng 4C và nhánh 3C+1C) rồi di chuyển nối đôi C=C.',
      'Gợi ý 2: Điều kiện có cis–trans ở abC=Ccd là a ≠ b và c ≠ d. Mọi alk-1-ene đều có đầu =CH₂ nên không có cis–trans!'
    ],
    checkKeywords: ['CH2=CH-CH2-CH3', 'CH3-CH=CH-CH3', 'CH2=C(CH3)-CH3', 'but-2-ene', 'cis', 'trans'],
    rubric: [
      { pts: '0,75đ', text: 'Viết đúng 3 đồng phân cấu tạo mạch hở: but-1-ene, but-2-ene, 2-methylpropene.' },
      { pts: '0,50đ', text: 'Chỉ đúng but-2-ene có đồng phân hình học cis–trans và giải thích đúng điều kiện a ≠ b, c ≠ d.' },
      { pts: '0,25đ', text: 'Nêu thêm được đồng phân mạch vòng cycloalkane (cyclobutane, methylcyclopropane) nếu không giới hạn mạch hở.' }
    ],
    solutionHtml: `
      <div class="space-y-2">
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div class="font-black text-[#15803d]">a) 3 đồng phân cấu tạo mạch hở của C₄H₈ (k = 1):</div>
          <div>1) <code>CH₂=CH–CH₂–CH₃</code> — but-1-ene</div>
          <div>2) <code>CH₃–CH=CH–CH₃</code> — but-2-ene</div>
          <div>3) <code>CH₂=C(CH₃)–CH₃</code> — 2-methylpropene</div>
        </div>
        <div><strong>b) Đồng phân hình học:</strong> Chỉ <strong>but-2-ene</strong> có đồng phân hình học (<em>cis-but-2-ene</em>: 2 nhóm –CH₃ cùng phía; <em>trans-but-2-ene</em>: 2 nhóm –CH₃ khác phía) vì ở mỗi nguyên tử C nối đôi đều gắn 2 nhóm khác nhau (–H ≠ –CH₃).</div>
        <div><strong>c) Mở rộng:</strong> Nếu không giới hạn "mạch hở", k = 1 còn có 2 đồng phân <strong>mạch vòng</strong> no: cyclobutane (vòng 4 cạnh) và methylcyclopropane (vòng 3 cạnh + 1 nhánh –CH₃).</div>
      </div>
    `,
    svgDiagram: 'essay_c4h8'
  },
  {
    id: 'es-6',
    num: 'Bài 6',
    tag: 'Alkyne & Alkadiene',
    tagBg: '#ddd6fe',
    level: 'Thông hiểu • 1,5 điểm',
    title: 'Viết đồng phân mạch hở của C₄H₆ (phân biệt alkyne và alkadiene).',
    question: 'Hợp chất hydrocarbon mạch hở có CTPT C₄H₆.\na) Tính độ bất bão hòa k và nêu các dạng liên kết bội mạch hở có thể có.\nb) Viết tất cả các đồng phân alkyne (chứa 1 C≡C) và alkadiene (chứa 2 C=C) mạch hở của C₄H₆.',
    hints: [
      'Gợi ý 1: k = (2·4 + 2 − 6)/2 = 2 ⇒ mạch hở có thể chứa 1 liên kết ba (C≡C) hoặc 2 liên kết đôi (C=C).',
      'Gợi ý 2: Mạch nhánh 4C không thể đặt C≡C cũng như không thể đặt 2 C=C mà vẫn đảm bảo hóa trị IV cho nguyên tử C trung tâm!'
    ],
    checkKeywords: ['k = 2', 'but-1-yne', 'but-2-yne', 'CH≡C-CH2-CH3', 'CH3-C≡C-CH3', 'buta-1,3-diene'],
    rubric: [
      { pts: '0,25đ', text: 'Tính đúng k = 2 ⇒ 1 liên kết ba (alkyne) hoặc 2 liên kết đôi (alkadiene).' },
      { pts: '0,50đ', text: 'Viết đúng 2 đồng phân alkyne: CH≡C–CH₂–CH₃ (but-1-yne) và CH₃–C≡C–CH₃ (but-2-yne).' },
      { pts: '0,50đ', text: 'Viết đúng 2 đồng phân alkadiene: CH₂=CH–CH=CH₂ (buta-1,3-diene) và CH₂=C=CH–CH₃ (buta-1,2-diene).' },
      { pts: '0,25đ', text: 'Giải thích không có đồng phân mạch nhánh vì sẽ vi phạm hóa trị IV của C.' }
    ],
    solutionHtml: `
      <div class="space-y-2">
        <div><strong>a) k = (8 + 2 − 6)/2 = 2:</strong> Mạch hở có 1 liên kết ba (alkyne) hoặc 2 liên kết đôi (alkadiene).</div>
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div class="font-black text-[#6d28d9]">• 2 đồng phân Alkyne:</div>
          <div>1) <code>CH≡C–CH₂–CH₃</code> — but-1-yne (alk-1-yne đầu mạch)</div>
          <div>2) <code>CH₃–C≡C–CH₃</code> — but-2-yne</div>
          <div class="font-black text-[#6d28d9] pt-1">• 2 đồng phân Alkadiene:</div>
          <div>3) <code>CH₂=CH–CH=CH₂</code> — buta-1,3-diene (diene liên hợp)</div>
          <div>4) <code>CH₂=C=CH–CH₃</code> — buta-1,2-diene</div>
        </div>
      </div>
    `,
    svgDiagram: 'essay_c4h6'
  },
  {
    id: 'es-7',
    num: 'Bài 7',
    tag: 'Dẫn xuất Halogen',
    tagBg: '#86efac',
    level: 'Cơ bản • 1,5 điểm',
    title: 'Viết đồng phân mạch hở của dẫn xuất halogen C₃H₇Cl và C₄H₉Cl.',
    question: 'a) Viết các đồng phân cấu tạo mạch hở của C₃H₇Cl và C₄H₉Cl.\nb) Gọi tên thay thế và phân loại bậc (I, II, III) của từng đồng phân C₄H₉Cl.',
    hints: [
      'Gợi ý 1: Nguyên tử halogen Cl hóa trị I (giống hệt vị trí gắn nhóm –OH trong alcohol đơn chức no!).',
      'Gợi ý 2: C₃H₇Cl có 2 đồng phân; C₄H₉Cl có 4 đồng phân (2 bậc I, 1 bậc II, 1 bậc III).'
    ],
    checkKeywords: ['1-chloropropane', '2-chloropropane', '1-chlorobutane', '2-chlorobutane', '2-chloro-2-methylpropane'],
    rubric: [
      { pts: '0,50đ', text: 'Viết đúng 2 đồng phân C₃H₇Cl: CH₃CH₂CH₂Cl (1-chloropropane) và CH₃CHClCH₃ (2-chloropropane).' },
      { pts: '0,75đ', text: 'Viết đúng 4 đồng phân C₄H₉Cl và gọi tên thay thế đúng.' },
      { pts: '0,25đ', text: 'Xác định đúng bậc của cả 4 đồng phân C₄H₉Cl.' }
    ],
    solutionHtml: `
      <div class="space-y-2">
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div class="font-black text-[#15803d]">• C₃H₇Cl (k = 0 → 2 đồng phân):</div>
          <div>1) <code>CH₃–CH₂–CH₂–Cl</code> — 1-chloropropane (bậc I)</div>
          <div>2) <code>CH₃–CH(Cl)–CH₃</code> — 2-chloropropane (bậc II)</div>
          <div class="font-black text-[#15803d] pt-1">• C₄H₉Cl (k = 0 → 4 đồng phân):</div>
          <div>1) <code>CH₃–CH₂–CH₂–CH₂–Cl</code> — 1-chlorobutane (<strong>bậc I</strong>)</div>
          <div>2) <code>CH₃–CH₂–CH(Cl)–CH₃</code> — 2-chlorobutane (<strong>bậc II</strong>)</div>
          <div>3) <code>CH₃–CH(CH₃)–CH₂–Cl</code> — 1-chloro-2-methylpropane (<strong>bậc I</strong>)</div>
          <div>4) <code>(CH₃)₃C–Cl</code> — 2-chloro-2-methylpropane (<strong>bậc III</strong>)</div>
        </div>
      </div>
    `,
    svgDiagram: 'essay_c4h9cl'
  },
  {
    id: 'es-8',
    num: 'Bài 8',
    tag: 'Acid & Ester (k = 1)',
    tagBg: '#fde047',
    level: 'Thông hiểu • 1,5 điểm',
    title: 'Viết đồng phân đơn chức mạch hở của C₂H₄O₂ và C₃H₆O₂ — phân biệt bằng phổ IR.',
    question: 'a) Tính độ bất bão hòa k và viết tất cả các đồng phân đơn chức mạch hở (carboxylic acid và ester) của C₂H₄O₂ và C₃H₆O₂.\nb) Một mẫu chất X (C₃H₆O₂) có phổ IR xuất hiện peak sắc nhọn tại 1742 cm⁻¹ và KHÔNG có dải hấp thụ rộng ở 3300–2500 cm⁻¹. X có thể là những công thức cấu tạo nào?',
    hints: [
      'Gợi ý 1: k = 1 và có 2 nguyên tử O → nhóm –COOH (acid) hoặc –COO– (ester).',
      'Gợi ý 2: Không có dải O–H rộng (3300–2500 cm⁻¹) ⇒ loại carboxylic acid, chỉ còn các đồng phân ester!'
    ],
    checkKeywords: ['CH3-COOH', 'HCOOCH3', 'CH3-CH2-COOH', 'HCOOC2H5', 'CH3COOCH3', 'ester'],
    rubric: [
      { pts: '0,50đ', text: 'Viết đúng 2 đồng phân đơn chức C₂H₄O₂: CH₃–COOH và H–COO–CH₃.' },
      { pts: '0,75đ', text: 'Viết đúng 3 đồng phân đơn chức C₃H₆O₂: CH₃–CH₂–COOH, H–COO–CH₂–CH₃ và CH₃–COO–CH₃.' },
      { pts: '0,25đ', text: 'Kết luận đúng từ phổ IR: X là ester (H–COO–CH₂–CH₃ hoặc CH₃–COO–CH₃).' }
    ],
    solutionHtml: `
      <div class="space-y-2">
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2.5 space-y-1">
          <div class="font-black text-[#b45309]">• C₂H₄O₂ (k = 1 → 2 ĐP đơn chức):</div>
          <div>1) <code>CH₃–COOH</code> (acetic acid)</div>
          <div>2) <code>H–COO–CH₃</code> (methyl formate)</div>
          <div class="font-black text-[#b45309] pt-1">• C₃H₆O₂ (k = 1 → 3 ĐP đơn chức):</div>
          <div>1) <code>CH₃–CH₂–COOH</code> (propanoic acid)</div>
          <div>2) <code>H–COO–CH₂–CH₃</code> (ethyl formate)</div>
          <div>3) <code>CH₃–COO–CH₃</code> (methyl acetate)</div>
        </div>
        <div><strong>b) Kết luận phổ IR:</strong> Peak 1742 cm⁻¹ là liên kết <code>C=O</code>, không có dải <code>O–H</code> (3300–2500 cm⁻¹) nên X là <strong>ester</strong>: <code>H–COO–CH₂–CH₃</code> hoặc <code>CH₃–COO–CH₃</code>.</div>
      </div>
    `,
    svgDiagram: 'essay_c3h6o2'
  },
  {
    id: 'es-9',
    num: 'Bài 9',
    tag: 'Tự luận Tổng Hợp MS + IR',
    tagBg: '#fb923c',
    level: 'Vận dụng cao • 2,5 điểm',
    title: 'Bài tập chuẩn đề cuối kì 1: Phân tích nguyên tố + Phổ MS + Phổ IR → Chốt đồng phân mạch hở!',
    question: 'Hợp chất hữu cơ mạch hở E chứa C, H, O có thành phần phần trăm khối lượng: %C = 62,07%; %H = 10,34%; còn lại là O.\na) Lập công thức đơn giản nhất của E.\nb) Trên phổ khối lượng (MS) của E thấy peak ion phân tử [M⁺] có giá trị m/z = 58. Tìm CTPT của E.\nc) Viết các đồng phân carbonyl (chứa C=O) mạch hở của E.\nd) Trên phổ hồng ngoại (IR) của E thấy peak sắc nhọn mạnh ở 1715 cm⁻¹ và KHÔNG thấy cặp 2 peak ở 2830–2695 cm⁻¹. Xác định chính xác công thức cấu tạo của E!',
    hints: [
      'Gợi ý 1: %O = 100 − 62,07 − 10,34 = 27,59%. Chia %/M lần lượt cho 12, 1, 16 để tìm tỉ lệ tối giản x : y : z.',
      'Gợi ý 2: Không có cặp peak C–H của nhóm –CHO (2830–2695 cm⁻¹) nhưng có C=O (1715 cm⁻¹) ⇒ E là KETONE!'
    ],
    checkKeywords: ['C3H6O', '58', 'CH3-CH2-CHO', 'CH3-CO-CH3', 'ketone', 'propanone', 'acetone'],
    rubric: [
      { pts: '0,75đ', text: 'Tính đúng %O = 27,59% và lập tỉ lệ x:y:z = 5,17:10,34:1,72 = 3:6:1 ⇒ CTĐGN: C₃H₆O.' },
      { pts: '0,50đ', text: 'Từ M⁺ = 58 ⇒ (3·12 + 6 + 16)·n = 58 ⇒ n = 1 ⇒ CTPT là C₃H₆O.' },
      { pts: '0,75đ', text: 'Viết đúng 2 đồng phân carbonyl mạch hở: CH₃–CH₂–CHO (propanal) và CH₃–CO–CH₃ (propanone).' },
      { pts: '0,50đ', text: 'Biện luận phổ IR (có C=O ~1715, không có C–H aldehyde 2830–2695) ⇒ chốt E là CH₃–CO–CH₃ (propanone/acetone).' }
    ],
    solutionHtml: `
      <div class="space-y-1.5">
        <div><strong>a) Tìm CTĐGN:</strong> %O = 100% − 62,07% − 10,34% = 27,59%.</div>
        <div>Đặt công thức CₓHᵧO𝓏: <code>x : y : z = 62,07/12 : 10,34/1 : 27,59/16 = 5,1725 : 10,34 : 1,724 ≈ 3 : 6 : 1</code> ⇒ CTĐGN là <strong>C₃H₆O</strong>.</div>
        <div><strong>b) Tìm CTPT từ phổ MS:</strong> M(E) = 58 ⇒ 58·n = 58 ⇒ n = 1 ⇒ CTPT của E là <strong>C₃H₆O</strong> (k = 1).</div>
        <div><strong>c) Đồng phân carbonyl mạch hở của C₃H₆O:</strong></div>
        <div class="bg-white border-2 border-[#1e293b] rounded-xl p-2 space-y-1">
          <div>1) <code>CH₃–CH₂–CHO</code> (propanal — aldehyde)</div>
          <div>2) <code>CH₃–CO–CH₃</code> (propanone / acetone — ketone)</div>
        </div>
        <div><strong>d) Chốt CTCT từ phổ IR:</strong> Có peak C=O (1715 cm⁻¹) nhưng KHÔNG có cặp peak C–H đặc trưng của aldehyde (2830–2695 cm⁻¹) ⇒ <strong>E là ketone: <code>CH₃–CO–CH₃</code> (acetone)</strong>!</div>
      </div>
    `,
    svgDiagram: 'essay_c3h6o'
  },
  {
    id: 'es-10',
    num: 'Bài 10',
    tag: 'Sửa lỗi sai kinh điển',
    tagBg: '#fda4af',
    level: 'Thông hiểu • 1,5 điểm',
    title: 'Soi lỗi sai hóa trị & lỗi viết trùng trong bài làm đồng phân của một bạn học sinh!',
    question: 'Khi đề yêu cầu viết các đồng phân mạch hở của C₄H₈, một bạn học sinh viết 4 công thức sau:\n(1) CH₂=CH–CH₂–CH₃\n(2) CH₃–CH₂–CH=CH₂\n(3) CH₃–CH₂=CH–CH₃\n(4) CH₂=CH(CH₃)–CH₃\nHãy chỉ rõ công thức nào ĐÚNG, công thức nào TRÙNG LẶP và công thức nào SAI HÓA TRỊ rồi sửa lại cho đủ 3 đồng phân cấu tạo đúng!',
    hints: [
      'Gợi ý 1: So sánh (1) và (2) theo chiều đọc từ trái sang phải vs phải sang trái!',
      'Gợi ý 2: Đếm tổng số gạch liên kết (cả C–H và C–C) quanh nguyên tử C thứ 2 trong (3) và (4)!'
    ],
    checkKeywords: ['trùng', 'hóa trị', 'CH3-CH=CH-CH3', 'CH2=C(CH3)-CH3', 'but-2-ene'],
    rubric: [
      { pts: '0,25đ', text: 'Chỉ đúng (1) là đồng phân đúng (but-1-ene).' },
      { pts: '0,50đ', text: 'Phát hiện (2) TRÙNG với (1) do chỉ đảo ngược chiều viết từ phải sang trái.' },
      { pts: '0,50đ', text: 'Phát hiện (3) và (4) đều SAI HÓA TRỊ carbon (C số 2 có hóa trị V = 5 liên kết!).' },
      { pts: '0,25đ', text: 'Sửa lại đúng: (3) → CH₃–CH=CH–CH₃ và (4) → CH₂=C(CH₃)–CH₃.' }
    ],
    solutionHtml: `
      <div class="space-y-1.5">
        <div>• <strong>(1) <code>CH₂=CH–CH₂–CH₃</code>:</strong> ✅ <strong>ĐÚNG</strong> (but-1-ene).</div>
        <div>• <strong>(2) <code>CH₃–CH₂–CH=CH₂</code>:</strong> ⚠️ <strong>TRÙNG với (1)</strong> — chỉ lật ngược từ phải sang trái, vẫn là but-1-ene!</div>
        <div>• <strong>(3) <code>CH₃–CH₂=CH–CH₃</code>:</strong> ❌ <strong>SAI HÓA TRỊ</strong> — C số 2 có 1 đơn + 1 đôi + 2 H = hóa trị 5! Sửa đúng: <code>CH₃–CH=CH–CH₃</code> (but-2-ene).</div>
        <div>• <strong>(4) <code>CH₂=CH(CH₃)–CH₃</code>:</strong> ❌ <strong>SAI HÓA TRỊ</strong> — C số 2 có 1 đôi + 2 đơn với C + 1 H = hóa trị 5! Sửa đúng: <code>CH₂=C(CH₃)–CH₃</code> (2-methylpropene).</div>
      </div>
    `,
    svgDiagram: 'essay_c4h8'
  }
];

// -------------------------------------------------------------------------
// 5. ÔN TẬP LÝ THUYẾT HÓA CUỐI KÌ 1 LỚP 11 (TÓM TẮT + BẢNG + BẪY + FLASHCARD)
// -------------------------------------------------------------------------
const CHEM_HK1_THEORY_CHAPTERS = [
  {
    id: 'th-c1',
    icon: '⚖️',
    color: '#bae6fd',
    badge: 'Chương 1 • ~35% đề thi',
    title: 'Chương 1: Cân Bằng Hóa Học',
    subtitle: 'Cân bằng động, KC, Le Chatelier, Brønsted–Lowry, pH, Thủy phân muối & Chuẩn độ',
    sections: [
      {
        heading: '1. Phản ứng thuận nghịch & Hằng số cân bằng KC',
        points: [
          '<strong>Cân bằng động:</strong> Tại trạng thái cân bằng, phản ứng thuận và nghịch vẫn xảy ra đồng thời với tốc độ bằng nhau (<code>vt = vn</code>), nồng độ các chất không đổi.',
          '<strong>Biểu thức KC:</strong> Với <code>aA + bB ⇌ cC + dD</code> thì <code>KC = ([C]ᶜ · [D]ᵈ) / ([A]ᵃ · [B]ᵇ)</code>.',
          '<strong>Nguyên tắc vàng:</strong> <u>BỎ CHẤT RẮN (s)</u> ra khỏi biểu thức KC (vd: <code>CaCO₃(s) ⇌ CaO(s) + CO₂(g)</code> ⇒ <code>KC = [CO₂]</code>).',
          '<strong>Yếu tố đổi KC:</strong> <u>CHỈ NHIỆT ĐỘ</u> làm thay đổi giá trị KC. Nồng độ, áp suất chỉ làm chuyển dịch cân bằng; <u>Chất xúc tác KHÔNG làm chuyển dịch cân bằng</u>!'
        ]
      },
      {
        heading: '2. Nguyên lí chuyển dịch cân bằng Le Chatelier',
        table: {
          headers: ['Tác động bên ngoài', 'Chiều chuyển dịch cân bằng', 'Ghi chú hay bẫy'],
          rows: [
            ['Tăng nồng độ chất A', 'Chiều làm GIẢM nồng độ chất A', 'Thêm chất rắn (s) không làm dịch chuyển!'],
            ['Tăng áp suất (giảm V)', 'Chiều GIẢM số mol khí', 'Nếu Δn khí = 0 (vd H₂ + I₂ ⇌ 2HI) → KHÔNG dịch!'],
            ['Tăng nhiệt độ', 'Chiều THU nhiệt (ΔrH° > 0)', 'Hạ t° → dịch chiều TỎA nhiệt (ΔrH° < 0).'],
            ['Thêm chất xúc tác', 'KHÔNG chuyển dịch cân bằng', 'Chỉ rút ngắn thời gian đạt tới cân bằng.']
          ]
        }
      },
      {
        heading: '3. Thuyết điện li, Acid–Base Brønsted–Lowry, pH & Chuẩn độ',
        points: [
          '<strong>Điện li mạnh (→):</strong> Acid mạnh (HCl, HNO₃, H₂SO₄, HBr, HI, HClO₄), Base mạnh (NaOH, KOH, Ba(OH)₂, Ca(OH)₂), hầu hết muối tan. <strong>Điện li yếu (⇌):</strong> CH₃COOH, HF, H₂S, H₂CO₃, H₃PO₄, NH₃. <strong>Không điện li:</strong> C₂H₅OH, glucose, saccharose.',
          '<strong>Brønsted–Lowry:</strong> Acid = chất <u>NHƯỜNG H⁺</u>; Base = chất <u>NHẬN H⁺</u>. Ion/chất lưỡng tính: <code>HCO₃⁻, HSO₃⁻, H₂PO₄⁻, H₂O, Al(OH)₃, Zn(OH)₂</code>.',
          '<strong>Công thức pH (ở 25°C):</strong> <code>[H⁺]·[OH⁻] = 10⁻¹⁴</code> · <code>pH = −lg[H⁺]</code> · <code>pH + pOH = 14</code>. Quỳ tím: Acid đỏ / Base xanh. Phenolphthalein: pH &lt; 8,3 không màu | pH &gt; 8,3 màu HỒNG.',
          '<strong>Dự đoán pH dung dịch muối (Thủy phân):</strong> Acid mạnh + Base mạnh (NaCl, KNO₃) → pH = 7 · Acid mạnh + Base yếu (NH₄Cl, FeCl₃, AlCl₃) → pH &lt; 7 · Acid yếu + Base mạnh (Na₂CO₃, CH₃COONa) → pH &gt; 7.',
          '<strong>Chuẩn độ acid–base:</strong> Tại điểm tương đương <code>nH⁺ = nOH⁻ ⇒ a·CA·VA = b·CB·VB</code> (chú ý H₂SO₄ có a = 2, Ba(OH)₂ có b = 2). Dừng khi phenolphthalein chuyển hồng nhạt bền 10–30s.'
        ]
      }
    ]
  },
  {
    id: 'th-c2',
    icon: '⚗️',
    color: '#c7d2fe',
    badge: 'Chương 2 • ~35% đề thi',
    title: 'Chương 2: Nitrogen – Sulfur',
    subtitle: 'N₂, NH₃, NH₄⁺, NOx, HNO₃, Phú dưỡng, S, SO₂, H₂SO₄ loãng/đặc & Mưa acid',
    sections: [
      {
        heading: '1. Nitrogen (N₂), Ammonia (NH₃) & Muối Ammonium (NH₄⁺)',
        points: [
          '<strong>N₂ (~78% không khí):</strong> Có liên kết ba <code>N≡N</code> cực bền (<code>Eb = 945 kJ/mol</code>) → trơ ở nhiệt độ thường. Vừa oxi hóa (<code>N₂ + 3H₂ ⇌ 2NH₃</code>) vừa khử (<code>N₂ + O₂ ⇌ 2NO</code> ở ~3000°C / tia lửa điện).',
          '<strong>NH₃:</strong> Cấu tạo <u>chóp tam giác</u>, phân cực, tạo liên kết hydrogen → tan rất tốt trong nước. Có 2 tính chất: <strong>Base yếu</strong> (xanh quỳ ẩm, <code>NH₃ + HCl → NH₄Cl</code> khói trắng) và <strong>Tính khử</strong> (đốt thường ra <code>N₂</code>; đốt có xúc tác Pt 800°C ra <code>NO</code>).',
          '<strong>Muối NH₄⁺:</strong> Đều tan tốt, dễ bị nhiệt phân (<code>NH₄HCO₃ → NH₃ + CO₂ + H₂O</code> làm bột nở). <strong>Nhận biết NH₄⁺:</strong> + dd kiềm đun nóng → khí NH₃ mùi khai, làm xanh quỳ tím ẩm.'
        ]
      },
      {
        heading: '2. Nitric acid (HNO₃), Phú dưỡng & Mưa acid',
        points: [
          '<strong>HNO₃:</strong> Acid mạnh + chất oxi hóa cực mạnh (tác dụng hầu hết kim loại trừ Au, Pt; KHÔNG sinh H₂; <code>Cu + HNO₃ đặc → NO₂↑ nâu đỏ</code>; loãng → <code>NO↑</code> hóa nâu ngoài không khí). Kém bền dưới ánh sáng → lọ tối màu.',
          '<strong>Thụ động hóa (cực hay thi!):</strong> <u>Al, Fe, Cr</u> bị THỤ ĐỘNG trong <code>HNO₃ đặc nguội</code> và <code>H₂SO₄ đặc nguội</code>.',
          '<strong>Phú dưỡng (Eutrophication):</strong> Dư thừa chất dinh dưỡng chứa <strong>N, P</strong> (<code>NO₃⁻, PO₄³⁻</code>) trong ao hồ → tảo nở hoa, thiếu O₂ làm chết cá.',
          '<strong>Mưa acid (pH &lt; 5,6):</strong> Chủ yếu do khí thải <strong>SO₂ và NOx</strong> tạo thành H₂SO₄ và HNO₃ trong khí quyển.'
        ]
      },
      {
        heading: '3. Sulfur (S), SO₂, H₂SO₄ & Muối Sulfate',
        table: {
          headers: ['Chất', 'Tính chất đặc trưng & Phản ứng trọng tâm', 'Nhận biết / Ứng dụng'],
          rows: [
            ['Sulfur (S)', 'Số oxi hóa 0 → vừa oxi hóa (Hg + S → HgS ngay đk thường; Fe + S → FeS) vừa khử (S + O₂ → SO₂).', 'Rắc bột S thu gom thủy ngân rơi vãi khi vỡ nhiệt kế.'],
            ['SO₂ (S⁺⁴)', 'Vừa khử (làm mất màu Br₂, KMnO₄: S⁺⁴ → S⁺⁶), vừa oxi hóa (SO₂ + 2H₂S → 3S↓ vàng + 2H₂O).', 'Khí mùi hắc, độc, gây mưa acid; tẩy trắng bột giấy.'],
            ['H₂SO₄ loãng', 'Acid mạnh: Fe + H₂SO₄ loãng → FeSO₄ (sắt II) + H₂↑. Không tác dụng Cu, Ag.', 'Quỳ tím hóa đỏ.'],
            ['H₂SO₄ đặc', 'Oxi hóa mạnh (tạo Fe³⁺, Cu²⁺ + SO₂↑), HÁO NƯỚC (than hóa đường mía), thụ động Al/Fe/Cr khi nguội.', 'Pha loãng: LUÔN rót từ từ ACID vào NƯỚC! SX tiếp xúc qua Oleum (H₂SO₄·nSO₃).'],
            ['Ion SO₄²⁻', 'Tác dụng ion Ba²⁺ (BaCl₂, Ba(NO₃)₂) → BaSO₄↓ trắng KHÔNG tan trong acid mạnh.', 'CaSO₄ (thạch cao bó bột), (NH₄)₂SO₄ (phân đạm), BaSO₄ (cản quang X-quang).']
          ]
        }
      }
    ]
  },
  {
    id: 'th-c3',
    icon: '📈',
    color: '#fde68a',
    badge: 'Chương 3 • ~30% đề thi',
    title: 'Chương 3: Đại Cương Hữu Cơ, Phổ IR/MS & Đồng Phân',
    subtitle: 'Tách chất, Phổ IR, Phổ MS, Độ bất bão hòa k, Công thức phân tử, Đồng đẳng & Đồng phân mạch hở',
    sections: [
      {
        heading: '1. Bốn phương pháp tách biệt & tinh chế hợp chất hữu cơ',
        table: {
          headers: ['Phương pháp', 'Nguyên tắc dựa trên', 'Ví dụ thực tế SGK'],
          rows: [
            ['Chưng cất', 'Sự khác nhau về NHIỆT ĐỘ SÔI', 'Chưng cất rượu ethanol, chưng cất tinh dầu sả (lôi cuốn hơi nước), lọc dầu mỏ.'],
            ['Chiết', 'Sự khác nhau về ĐỘ TAN trong 2 dung môi không trộn lẫn / lỏng–rắn', 'Tách dầu ăn & nước (phễu chiết), ngâm rượu thuốc, chiết curcumin từ củ nghệ.'],
            ['Kết tinh', 'Độ tan của CHẤT RẮN thay đổi mạnh theo nhiệt độ', 'Làm đường cát từ nước mía, tinh chế benzoic acid / muối ăn.'],
            ['Sắc kí cột', 'Khả năng HẤP PHỤ khác nhau trên pha tĩnh & hòa tan pha động', 'Tách các sắc tố trong lá cây (diệp lục, caroten), tinh chế dược phẩm.']
          ]
        }
      },
      {
        heading: '2. Bảng vàng tra cứu Phổ Hồng Ngoại (IR) & Phổ Khối Lượng (MS)',
        table: {
          headers: ['Nhóm chức / Liên kết', 'Số sóng IR đặc trưng (cm⁻¹)', 'Hình dạng peak nhận diện nhanh'],
          rows: [
            ['O–H (Alcohol, Phenol)', '3500 – 3200', 'Tù, to, rộng, mạnh'],
            ['O–H (Carboxylic acid)', '3300 – 2500', 'RẤT RỘNG, trùm cả vùng C–H'],
            ['C=O (Aldehyde, Ketone, Acid, Ester)', '1750 – 1666', 'Sắc nhọn, rất sâu và mạnh (dễ thấy nhất!)'],
            ['C–H của Aldehyde (–CHO)', '2830 – 2695', 'Cặp 2 peak nhỏ (giúp phân biệt Aldehyde vs Ketone!)'],
            ['N–H (Amine)', '3500 – 3300', 'Peak trung bình (nhọn hơn O–H)']
          ]
        },
        points: [
          '<strong>Phổ khối lượng (MS):</strong> Peak ion phân tử <code>[M⁺]</code> (thường có giá trị <code>m/z</code> lớn nhất) cho trực tiếp khối lượng mol phân tử <strong>M</strong>.',
          '<strong>Lập CTPT:</strong> <code>x : y : z = %C/12 : %H/1 : %O/16</code> → rút gọn ra CTĐGN → dùng <code>M</code> từ phổ MS tìm hệ số <code>n</code>.'
        ]
      },
      {
        heading: '3. Thuyết cấu tạo, Độ bất bão hòa k, Đồng đẳng & Đồng phân mạch hở',
        points: [
          '<strong>Hóa trị bắt buộc:</strong> <code>C = IV</code> (4 gạch) · <code>N = III</code> · <code>O = II</code> · <code>H, Cl, Br = I</code>.',
          '<strong>Độ bất bão hòa k:</strong> <code>k = π + v = (2C + 2 − H + N − X) / 2</code>. <u>Nguyên tố O KHÔNG xuất hiện trong công thức tính k!</u>',
          '<strong>Đồng đẳng vs Đồng phân:</strong> <em>Đồng đẳng</em> = cấu tạo & tính chất tương tự, hơn kém nhau nhóm <code>–CH₂–</code> (vd: CH₃OH, C₂H₅OH). <em>Đồng phân</em> = CÙNG CTPT, khác cấu tạo (vd: C₂H₅OH & CH₃OCH₃).',
          '<strong>Bảng số đồng phân mạch hở hay thi nhất:</strong> <code>C₄H₁₀ (2)</code> · <code>C₅H₁₂ (3)</code> · <code>C₆H₁₄ (5)</code> · <code>C₄H₈ alkene (3 CT / 4 cả cis–trans)</code> · <code>C₄H₆ alkyne (2)</code> · <code>C₂H₆O (2)</code> · <code>C₃H₈O (3: 2 alc + 1 eth)</code> · <code>C₄H₁₀O (7: 4 alc + 3 eth)</code> · <code>C₃H₇Cl (2)</code> · <code>C₄H₉Cl (4)</code> · <code>C₂H₄O₂ đơn chức (2)</code> · <code>C₃H₆O₂ đơn chức (3)</code>.'
        ]
      }
    ]
  },
  {
    id: 'th-traps',
    icon: '🚨',
    color: '#fecdd3',
    badge: 'Cảnh báo mất điểm oan',
    title: '10 Bẫy Kinh Điển Đề Thi Cuối Kì 1 Hóa 11',
    subtitle: 'Đọc thuộc bảng này trước khi vào phòng thi để không mất điểm đáng tiếc!',
    sections: [
      {
        heading: 'Checklist 10 bẫy hay gặp nhất',
        points: [
          '<strong>Bẫy 1 (đkc):</strong> GDPT 2018 dùng <code>24,79 L/mol</code> (25°C, 1 bar) — TUYỆT ĐỐI không nhầm sang 22,4 L/mol cũ!',
          '<strong>Bẫy 2 (Viết KC):</strong> Không đưa chất rắn <code>(s)</code> vào biểu thức KC.',
          '<strong>Bẫy 3 (Xúc tác & KC):</strong> Chất xúc tác KHÔNG dịch chuyển cân bằng; CHỈ NHIỆT ĐỘ mới làm đổi KC.',
          '<strong>Bẫy 4 (Base/Acid 2 nấc):</strong> Khi tính pH hoặc chuẩn độ <code>H₂SO₄</code> (a = 2), <code>Ba(OH)₂</code> (b = 2) nhớ nhân 2!',
          '<strong>Bẫy 5 (Thụ động hóa):</strong> <code>Al, Fe, Cr</code> thụ động trong <code>HNO₃ đặc nguội</code> và <code>H₂SO₄ đặc nguội</code>.',
          '<strong>Bẫy 6 (Pha loãng H₂SO₄ đặc):</strong> LUÔN rót từ từ <u>acid vào nước</u>, không làm ngược lại.',
          '<strong>Bẫy 7 (Đốt NH₃):</strong> Không xúc tác → <code>N₂</code>; có xúc tác Pt (800°C) → <code>NO</code>.',
          '<strong>Bẫy 8 (Tính k):</strong> Nguyên tử <code>O</code> KHÔNG tham gia công thức tính độ bất bão hòa k.',
          '<strong>Bẫy 9 (Viết trùng đồng phân):</strong> Không gắn nhánh <code>–CH₃</code> vào C đầu mạch (số 1) vì đó chỉ là bẻ góc mạch thẳng!',
          '<strong>Bẫy 10 (Đếm đồng phân C₄H₈ / C₃H₈O):</strong> Đọc kỹ đề hỏi "đồng phân <em>cấu tạo</em>" hay tính cả <em>hình học</em>; hỏi "đồng phân <em>alcohol</em>" hay "tất cả đồng phân <em>mạch hở</em>" (gồm cả ether)!'
        ]
      }
    ]
  }
];

const CHEM_HK1_FLASHCARDS = [
  { id: 'fc-1', ch: 'C1', front: 'Thể tích 1 mol khí ở điều kiện chuẩn (25°C, 1 bar) theo GDPT 2018 là bao nhiêu?', back: '24,79 L/mol → n = V(L) / 24,79 (không dùng 22,4!).' },
  { id: 'fc-2', ch: 'C1', front: 'Yếu tố duy nhất làm thay đổi giá trị hằng số cân bằng KC? Chất xúc tác có làm dịch chuyển cân bằng không?', back: 'CHỈ NHIỆT ĐỘ làm đổi KC. Chất xúc tác KHÔNG làm chuyển dịch cân bằng, chỉ giúp nhanh đạt cân bằng.' },
  { id: 'fc-3', ch: 'C1', front: 'Tăng áp suất làm cân bằng khí chuyển dịch theo chiều nào? Khi nào áp suất không ảnh hưởng?', back: 'Tăng áp suất → chiều GIẢM số mol khí. Khi tổng số mol khí 2 vế bằng nhau (Δn = 0) thì áp suất không làm dịch chuyển.' },
  { id: 'fc-4', ch: 'C1', front: 'Định nghĩa Acid và Base theo thuyết Brønsted – Lowry? Kể 3 ion lưỡng tính quen thuộc.', back: 'Acid nhường proton (H⁺), Base nhận proton (H⁺). Ion lưỡng tính: HCO₃⁻, HSO₃⁻, H₂PO₄⁻.' },
  { id: 'fc-5', ch: 'C1', front: 'Mốc đổi màu của Phenolphthalein và dự đoán pH của 3 muối: NaCl, NH₄Cl, Na₂CO₃?', back: 'Phenolphthalein: pH < 8,3 không màu | pH > 8,3 HỒNG. NaCl (pH = 7), NH₄Cl (pH < 7), Na₂CO₃ (pH > 7).' },
  { id: 'fc-6', ch: 'C2', front: 'Vì sao N₂ rất trơ ở nhiệt độ thường? Dạng hình học của phân tử NH₃ là gì?', back: 'N₂ có liên kết ba N≡N rất bền (Eb = 945 kJ/mol). NH₃ có dạng CHÓP TAM GIÁC, phân cực, tan rất tốt nhờ liên kết hydrogen.' },
  { id: 'fc-7', ch: 'C2', front: 'Cách nhận biết ion NH₄⁺ và ion SO₄²⁻ trong dung dịch?', back: 'NH₄⁺ + dd kiềm (t°) → khí NH₃ mùi khai, xanh quỳ tím ẩm. SO₄²⁻ + dd BaCl₂ → kết tủa trắng BaSO₄ không tan trong acid mạnh.' },
  { id: 'fc-8', ch: 'C2', front: '3 kim loại nào bị thụ động trong HNO₃ đặc nguội & H₂SO₄ đặc nguội? Quy tắc pha loãng H₂SO₄ đặc?', back: 'Thụ động: Al, Fe, Cr. Pha loãng: LUÔN rót từ từ acid đặc vào nước và khuấy nhẹ!' },
  { id: 'fc-9', ch: 'C2', front: 'Nguyên nhân gây hiện tượng Phú dưỡng và Mưa acid (pH < 5,6)?', back: 'Phú dưỡng: dư thừa hợp chất N, P (NO₃⁻, PO₄³⁻) trong ao hồ. Mưa acid: khí thải SO₂ và NOx tạo H₂SO₄, HNO₃.' },
  { id: 'fc-10', ch: 'C2', front: 'Phản ứng thu gom thủy ngân rơi vãi? Sản phẩm trung gian khi hấp thụ SO₃ vào H₂SO₄ đặc?', back: 'Hg + S → HgS (ngay ở điều kiện thường). Hấp thụ SO₃ vào H₂SO₄ đặc tạo Oleum (H₂SO₄·nSO₃).' },
  { id: 'fc-11', ch: 'C3', front: 'Nêu nguyên tắc 4 phương pháp tách chất hữu cơ: Chưng cất, Chiết, Kết tinh, Sắc kí cột.', back: 'Chưng cất (khác t° sôi) · Chiết (khác độ tan 2 dung môi) · Kết tinh (độ tan chất rắn đổi theo t°) · Sắc kí cột (hấp phụ pha tĩnh & hòa tan pha động).' },
  { id: 'fc-12', ch: 'C3', front: '4 mốc số sóng vàng trên phổ hồng ngoại (IR) cần thuộc lòng?', back: 'O–H alcohol (3500–3200, tù rộng) · O–H acid (3300–2500, rất rộng) · C=O (1750–1666, sắc nhọn sâu) · C–H aldehyde (2830–2695, cặp 2 peak).' },
  { id: 'fc-13', ch: 'C3', front: 'Công thức tính độ bất bão hòa k? Nguyên tố nào KHÔNG xuất hiện trong công thức k?', back: 'k = (2C + 2 − H + N − X)/2. Nguyên tố O (oxygen) hóa trị II KHÔNG ảnh hưởng đến giá trị k!' },
  { id: 'fc-14', ch: 'ĐP', front: 'Số đồng phân cấu tạo mạch hở của C₄H₁₀, C₅H₁₂, C₆H₁₄ và C₄H₈ (alkene)?', back: 'C₄H₁₀: 2 · C₅H₁₂: 3 · C₆H₁₄: 5 · C₄H₈ alkene: 3 ĐP cấu tạo (4 nếu tính cả cis–trans của but-2-ene).' },
  { id: 'fc-15', ch: 'ĐP', front: 'Số đồng phân mạch hở của C₂H₆O, C₃H₈O, C₄H₁₀O và C₃H₆O₂ (đơn chức)?', back: 'C₂H₆O: 2 (1 alc + 1 eth) · C₃H₈O: 3 (2 alc + 1 eth) · C₄H₁₀O: 7 (4 alc + 3 eth) · C₃H₆O₂: 3 (1 acid + 2 ester).' },
  { id: 'fc-16', ch: 'ĐP', front: '3 quy tắc vàng để viết đồng phân mạch hở KHÔNG SÓT, KHÔNG TRÙNG?', back: '(1) Tính k trước. (2) Giảm dần mạch chính từ dài → ngắn, KHÔNG gắn nhánh –CH₃ vào C đầu mạch. (3) Xét trục đối xứng & kiểm tra lại đủ hóa trị IV cho mọi C!' }
];

// -------------------------------------------------------------------------
// 6. SVG STRUCTURE RENDERER FOR SORTING CARDS & ESSAY SOLUTIONS
// -------------------------------------------------------------------------
function renderChemStructureSVG(key) {
  const s = (content, w = 220, h = 76) =>
    `<svg viewBox="0 0 ${w} ${h}" class="w-full h-auto max-h-[88px] block mx-auto" xmlns="http://www.w3.org/2000/svg">
      <style>
        .at { font-family: 'Nunito', system-ui, sans-serif; font-weight: 900; font-size: 13px; fill: #0f172a; text-anchor: middle; dominant-baseline: central; }
        .fn { font-family: 'Nunito', system-ui, sans-serif; font-weight: 900; font-size: 13px; fill: #be123c; text-anchor: middle; dominant-baseline: central; }
        .lb { font-family: 'Nunito', system-ui, sans-serif; font-weight: 800; font-size: 10px; fill: #475569; text-anchor: middle; }
        .bd { stroke: #1e293b; stroke-width: 2.5; stroke-linecap: round; }
        .db { stroke: #7c3aed; stroke-width: 2.3; stroke-linecap: round; }
      </style>
      ${content}
    </svg>`;

  const map = {
    pair_c4h10: s(`
      <text x="70" y="38" class="at" style="font-size:11px;">CH₃–CH₂–CH₂–CH₃</text>
      <text x="135" y="38" class="lb">vs</text>
      <text x="196" y="54" class="at" style="font-size:11.5px;">CH₃–CH–CH₃</text>
      <line x1="196" y1="43" x2="196" y2="27" class="bd"/>
      <text x="196" y="17" class="fn" style="font-size:11.5px;">CH₃</text>
    `, 256, 72),
    pair_c2h6o: s(`
      <text x="64" y="34" class="at" style="font-size:12px;">CH₃–CH₂–<tspan fill="#be123c">OH</tspan></text>
      <text x="128" y="34" class="lb">vs</text>
      <text x="188" y="34" class="at" style="font-size:12px;">CH₃–<tspan fill="#c2410c">O</tspan>–CH₃</text>
    `, 248, 62),
    pair_c3h8o_alc: s(`
      <text x="72" y="38" class="at" style="font-size:11px;">CH₃–CH₂–CH₂–<tspan fill="#be123c">OH</tspan></text>
      <text x="140" y="38" class="lb">vs</text>
      <text x="198" y="54" class="at" style="font-size:11.5px;">CH₃–CH–CH₃</text>
      <line x1="198" y1="43" x2="198" y2="27" class="bd"/>
      <text x="198" y="17" class="fn" style="font-size:11.5px;">OH</text>
    `, 256, 72),
    pair_c4h8_pos: s(`
      <text x="120" y="20" class="at">CH₂<tspan fill="#7c3aed">=</tspan>CH–CH₂–CH₃</text>
      <text x="120" y="48" class="at">CH₃–CH<tspan fill="#7c3aed">=</tspan>CH–CH₃</text>
    `, 240, 66),
    pair_c2h4o2: s(`
      <text x="64" y="34" class="at" style="font-size:12px;">CH₃–<tspan fill="#be123c">COOH</tspan></text>
      <text x="126" y="34" class="lb">vs</text>
      <text x="188" y="34" class="at" style="font-size:12px;">H–<tspan fill="#c2410c">COO</tspan>–CH₃</text>
    `, 248, 62),
    pair_c5h12: s(`
      <text x="66" y="37" class="at" style="font-size:11px;">CH₃–(CH₂)₃–CH₃</text>
      <text x="130" y="37" class="lb">vs</text>
      <text x="192" y="37" class="at">C</text>
      <line x1="192" y1="27" x2="192" y2="15" class="bd"/><text x="192" y="9" class="fn" style="font-size:10.5px;">CH₃</text>
      <line x1="192" y1="47" x2="192" y2="59" class="bd"/><text x="192" y="66" class="fn" style="font-size:10.5px;">CH₃</text>
      <line x1="181" y1="37" x2="168" y2="37" class="bd"/><text x="155" y="37" class="at" style="font-size:10.5px;">CH₃</text>
      <line x1="203" y1="37" x2="216" y2="37" class="bd"/><text x="230" y="37" class="at" style="font-size:10.5px;">CH₃</text>
    `, 254, 76),

    // Sort 2: C5H12 bent trap diagrams
    c5_straight: s(`
      <text x="24" y="38" class="at">CH₃</text><line x1="42" y1="38" x2="54" y2="38" class="bd"/>
      <text x="70" y="38" class="at">CH₂</text><line x1="88" y1="38" x2="100" y2="38" class="bd"/>
      <text x="115" y="38" class="at">CH₂</text><line x1="133" y1="38" x2="145" y2="38" class="bd"/>
      <text x="161" y="38" class="at">CH₂</text><line x1="179" y1="38" x2="191" y2="38" class="bd"/>
      <text x="207" y="38" class="at">CH₃</text>
    `, 232, 74),
    c5_bent_L: s(`
      <text x="32" y="24" class="at">CH₃</text><line x1="50" y1="24" x2="66" y2="24" class="bd"/>
      <text x="82" y="24" class="at">CH₂</text><line x1="100" y1="24" x2="116" y2="24" class="bd"/>
      <text x="132" y="24" class="at">CH₂</text><line x1="150" y1="24" x2="166" y2="24" class="bd"/>
      <text x="182" y="24" class="at">CH₂</text>
      <line x1="182" y1="34" x2="182" y2="48" class="bd"/>
      <text x="182" y="59" class="fn">CH₃</text>
    `, 220, 74),
    c5_bent_Z: s(`
      <text x="42" y="20" class="at">CH₃</text><line x1="60" y1="20" x2="76" y2="20" class="bd"/>
      <text x="92" y="20" class="at">CH₂</text>
      <line x1="92" y1="30" x2="92" y2="44" class="bd"/>
      <text x="92" y="56" class="at">CH₂</text><line x1="110" y1="56" x2="126" y2="56" class="bd"/>
      <text x="142" y="56" class="at">CH₂</text><line x1="160" y1="56" x2="176" y2="56" class="bd"/>
      <text x="192" y="56" class="at">CH₃</text>
    `, 225, 74),
    c5_iso_left: s(`
      <text x="88" y="16" class="fn">CH₃</text>
      <line x1="88" y1="26" x2="88" y2="41" class="bd"/>
      <text x="34" y="53" class="at">CH₃</text><line x1="52" y1="53" x2="71" y2="53" class="bd"/>
      <text x="88" y="53" class="at">CH</text><line x1="103" y1="53" x2="120" y2="53" class="bd"/>
      <text x="137" y="53" class="at">CH₂</text><line x1="155" y1="53" x2="172" y2="53" class="bd"/>
      <text x="190" y="53" class="at">CH₃</text>
    `, 224, 74),
    c5_iso_right: s(`
      <text x="138" y="60" class="fn">CH₃</text>
      <line x1="138" y1="49" x2="138" y2="34" class="bd"/>
      <text x="34" y="23" class="at">CH₃</text><line x1="52" y1="23" x2="69" y2="23" class="bd"/>
      <text x="86" y="23" class="at">CH₂</text><line x1="104" y1="23" x2="121" y2="23" class="bd"/>
      <text x="138" y="23" class="at">CH</text><line x1="153" y1="23" x2="171" y2="23" class="bd"/>
      <text x="189" y="23" class="at">CH₃</text>
    `, 224, 74),
    c5_neo: s(`
      <text x="110" y="13" class="fn">CH₃</text>
      <line x1="110" y1="23" x2="110" y2="31" class="bd"/>
      <text x="58" y="40" class="at">CH₃</text><line x1="76" y1="40" x2="99" y2="40" class="bd"/>
      <text x="110" y="40" class="at">C</text><line x1="121" y1="40" x2="144" y2="40" class="bd"/>
      <text x="162" y="40" class="at">CH₃</text>
      <line x1="110" y1="49" x2="110" y2="57" class="bd"/>
      <text x="110" y="66" class="fn">CH₃</text>
    `, 220, 76),

    // Sort 3: C4H10O 7 isomers
    c4o_but1ol: s(`<text x="110" y="36" class="at">CH₃–CH₂–CH₂–CH₂–<tspan fill="#be123c">OH</tspan></text>`, 220, 64),
    c4o_but2ol: s(`
      <text x="130" y="16" class="fn">OH</text>
      <line x1="130" y1="26" x2="130" y2="40" class="bd"/>
      <text x="110" y="52" class="at">CH₃–CH₂–CH–CH₃</text>
    `, 220, 70),
    c4o_isobut: s(`
      <text x="84" y="16" class="at">CH₃</text>
      <line x1="84" y1="26" x2="84" y2="40" class="bd"/>
      <text x="110" y="52" class="at">CH₃–CH–CH₂–<tspan fill="#be123c">OH</tspan></text>
    `, 220, 70),
    c4o_tertbut: s(`
      <text x="110" y="13" class="fn">OH</text>
      <line x1="110" y1="23" x2="110" y2="31" class="bd"/>
      <text x="60" y="40" class="at">CH₃</text><line x1="78" y1="40" x2="99" y2="40" class="bd"/>
      <text x="110" y="40" class="at">C</text><line x1="121" y1="40" x2="142" y2="40" class="bd"/>
      <text x="160" y="40" class="at">CH₃</text>
      <line x1="110" y1="49" x2="110" y2="57" class="bd"/>
      <text x="110" y="66" class="at">CH₃</text>
    `, 220, 76),
    c4o_eth_mp: s(`<text x="110" y="36" class="at">CH₃–<tspan fill="#c2410c">O</tspan>–CH₂–CH₂–CH₃</text>`, 220, 64),
    c4o_eth_mip: s(`
      <text x="140" y="16" class="at">CH₃</text>
      <line x1="140" y1="26" x2="140" y2="40" class="bd"/>
      <text x="114" y="52" class="at">CH₃–<tspan fill="#c2410c">O</tspan>–CH–CH₃</text>
    `, 220, 70),
    c4o_eth_de: s(`<text x="110" y="36" class="at">CH₃–CH₂–<tspan fill="#c2410c">O</tspan>–CH₂–CH₃</text>`, 220, 64),

    // Mini icons for Order rounds
    mini_c3h8: s(`<polyline points="55,44 110,20 165,44" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, 220, 60),
    mini_c4h10: s(`<polyline points="40,42 86,20 134,42 180,20" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, 220, 60),
    mini_c5h12: s(`<polyline points="30,42 70,20 110,42 150,20 190,42" fill="none" stroke="#ca8a04" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, 220, 60),
    mini_c6h14: s(`<polyline points="22,42 57,20 92,42 127,20 162,42 197,20" fill="none" stroke="#e11d48" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, 220, 60),
    mini_ch4o: s(`<text x="110" y="32" class="at" style="font-size:17px;">CH₃–<tspan fill="#be123c">OH</tspan></text>`, 220, 60),
    mini_c2h6o: s(`<text x="110" y="32" class="at" style="font-size:15px;">C₂H₅<tspan fill="#be123c">OH</tspan>  |  CH₃<tspan fill="#c2410c">O</tspan>CH₃</text>`, 220, 60),
    mini_c3h8o: s(`<text x="110" y="32" class="at" style="font-size:15px;">C₃H₇–<tspan fill="#be123c">OH</tspan>  |  R–<tspan fill="#c2410c">O</tspan>–R′</text>`, 220, 60),
    mini_c4h10o: s(`<text x="110" y="32" class="at" style="font-size:15px;">C₄H₉–<tspan fill="#be123c">OH</tspan>  |  R–<tspan fill="#c2410c">O</tspan>–R′</text>`, 220, 60),

    // Essay summary skeletal diagrams
    essay_c4_c5: s(`
      <text x="58" y="14" class="lb">C₄H₁₀ (2 ĐP)</text>
      <polyline points="22,40 44,26 66,40 88,26" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>
      <polyline points="26,64 56,52 86,64" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="56" y1="52" x2="56" y2="38" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="112" y1="8" x2="112" y2="70" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="180" y="14" class="lb">C₅H₁₂ (3 ĐP)</text>
      <polyline points="126,34 146,22 166,34 186,22 206,34" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
      <polyline points="126,62 146,50 166,62 186,50" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
      <line x1="146" y1="50" x2="146" y2="38" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
      <line x1="216" y1="54" x2="240" y2="54" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
      <line x1="228" y1="42" x2="228" y2="66" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
    `, 256, 76),
    essay_c6h14: s(`
      <text x="128" y="13" class="lb">Khung phân tử 5 đồng phân C₆H₁₄</text>
      <polyline points="12,38 26,26 40,38 54,26 68,38 82,26" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/>
      <polyline points="96,38 110,26 124,38 138,26 152,38" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/><line x1="110" y1="26" x2="110" y2="16" stroke="#e11d48" stroke-width="2.8"/>
      <polyline points="168,38 182,26 196,38 210,26 224,38" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/><line x1="196" y1="38" x2="196" y2="50" stroke="#e11d48" stroke-width="2.8"/>
      <polyline points="42,66 60,56 78,66 96,56" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linecap="round"/><line x1="60" y1="56" x2="54" y2="45" stroke="#e11d48" stroke-width="2.5"/><line x1="60" y1="56" x2="66" y2="45" stroke="#e11d48" stroke-width="2.5"/>
      <polyline points="136,66 156,56 176,66 196,56" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linecap="round"/><line x1="156" y1="56" x2="156" y2="45" stroke="#e11d48" stroke-width="2.5"/><line x1="176" y1="66" x2="176" y2="75" stroke="#e11d48" stroke-width="2.5"/>
    `, 246, 78),
    essay_c3h8o: s(`
      <text x="120" y="16" class="lb">C₃H₈O: 2 Alcohol (có –OH) + 1 Ether (–O–)</text>
      <text x="58" y="38" class="at" style="font-size:11.5px;">CH₃–CH₂–CH₂–<tspan fill="#be123c">OH</tspan></text>
      <text x="186" y="38" class="at" style="font-size:11.5px;">CH₃–<tspan fill="#c2410c">O</tspan>–C₂H₅</text>
      <text x="120" y="62" class="at" style="font-size:11.5px;">CH₃–CH(<tspan fill="#be123c">OH</tspan>)–CH₃</text>
    `, 240, 74),
    essay_c4h10o: s(`
      <text x="125" y="14" class="lb">C₄H₁₀O: 4 Alcohol (bậc I, II, I, III) + 3 Ether</text>
      <text x="64" y="35" class="at" style="font-size:10.5px;">C–C–C–C–<tspan fill="#be123c">OH</tspan> (I)</text>
      <text x="184" y="35" class="at" style="font-size:10.5px;">C–<tspan fill="#c2410c">O</tspan>–C–C–C</text>
      <text x="64" y="52" class="at" style="font-size:10.5px;">C–C–C(<tspan fill="#be123c">OH</tspan>)–C (II)</text>
      <text x="184" y="52" class="at" style="font-size:10.5px;">C–<tspan fill="#c2410c">O</tspan>–C(C)–C</text>
      <text x="64" y="68" class="at" style="font-size:10.5px;">C(C)₂–<tspan fill="#be123c">OH</tspan> (III) &amp; iso (I)</text>
      <text x="184" y="68" class="at" style="font-size:10.5px;">C–C–<tspan fill="#c2410c">O</tspan>–C–C</text>
    `, 250, 76),
    essay_c4h8: s(`
      <text x="124" y="14" class="lb">C₄H₈ mạch hở: 3 ĐP cấu tạo (But-2-ene có cis / trans)</text>
      <text x="64" y="38" class="at" style="font-size:11px;">CH₂<tspan fill="#7c3aed">=</tspan>CH–CH₂–CH₃</text>
      <text x="188" y="38" class="at" style="font-size:11px;">CH₂<tspan fill="#7c3aed">=</tspan>C(CH₃)–CH₃</text>
      <text x="124" y="62" class="at" style="font-size:11px;">CH₃–CH<tspan fill="#7c3aed">=</tspan>CH–CH₃  <tspan fill="#15803d">(cis &amp; trans)</tspan></text>
    `, 248, 74),
    essay_c4h6: s(`
      <text x="124" y="15" class="lb">C₄H₆ mạch hở (k = 2): 2 Alkyne + 2 Alkadiene</text>
      <text x="66" y="40" class="at" style="font-size:11px;">CH<tspan fill="#7c3aed">≡</tspan>C–CH₂–CH₃</text>
      <text x="184" y="40" class="at" style="font-size:11px;">CH₃–C<tspan fill="#7c3aed">≡</tspan>C–CH₃</text>
      <text x="66" y="62" class="at" style="font-size:11px;">CH₂<tspan fill="#0284c7">=</tspan>CH–CH<tspan fill="#0284c7">=</tspan>CH₂</text>
      <text x="184" y="62" class="at" style="font-size:11px;">CH₂<tspan fill="#0284c7">=</tspan>C<tspan fill="#0284c7">=</tspan>CH–CH₃</text>
    `, 248, 74),
    essay_c4h9cl: s(`
      <text x="124" y="15" class="lb">C₄H₉Cl: 4 đồng phân (2 bậc I • 1 bậc II • 1 bậc III)</text>
      <text x="64" y="39" class="at" style="font-size:10.8px;">CH₃CH₂CH₂CH₂<tspan fill="#15803d">Cl</tspan> (I)</text>
      <text x="184" y="39" class="at" style="font-size:10.8px;">CH₃CH₂CH(<tspan fill="#15803d">Cl</tspan>)CH₃ (II)</text>
      <text x="64" y="61" class="at" style="font-size:10.8px;">(CH₃)₂CHCH₂<tspan fill="#15803d">Cl</tspan> (I)</text>
      <text x="184" y="61" class="at" style="font-size:10.8px;">(CH₃)₃C–<tspan fill="#15803d">Cl</tspan> (III)</text>
    `, 248, 74),
    essay_c3h6o2: s(`
      <text x="124" y="15" class="lb">C₃H₆O₂ đơn chức (k = 1): 1 Acid + 2 Ester</text>
      <text x="124" y="38" class="at" style="font-size:11.5px;">CH₃–CH₂–<tspan fill="#be123c">COOH</tspan>  (có dải O–H rộng trên IR)</text>
      <text x="66" y="62" class="at" style="font-size:11.5px;">H–<tspan fill="#c2410c">COO</tspan>–CH₂CH₃</text>
      <text x="182" y="62" class="at" style="font-size:11.5px;">CH₃–<tspan fill="#c2410c">COO</tspan>–CH₃</text>
    `, 248, 74),
    essay_c3h6o: s(`
      <text x="124" y="15" class="lb">C₃H₆O carbonyl (k = 1): Phân biệt bằng phổ IR</text>
      <text x="68" y="44" class="at" style="font-size:11.5px;">CH₃–CH₂–<tspan fill="#0284c7">CHO</tspan></text>
      <text x="68" y="62" class="lb">Có C–H: 2830–2695</text>
      <text x="182" y="44" class="at" style="font-size:11.5px;">CH₃–<tspan fill="#be123c">CO</tspan>–CH₃</text>
      <text x="182" y="62" class="lb">Chỉ có C=O (~1715)</text>
    `, 248, 74)
  };
  return map[key] || '';
}

// =========================================================================
// HÓA HỌC 11 HK1 — NGÂN HÀNG MỞ RỘNG, ĐỒNG PHÂN MẠCH HỞ & LÝ THUYẾT CUỐI KÌ 1
// Bám sát GDPT 2018 (Kết nối tri thức • Chân trời sáng tạo • Cánh diều)
// =========================================================================

// -------------------------------------------------------------------------
// 1. CÂU HỎI TRẮC NGHIỆM BỔ SUNG HÓA HỌC 11 — CUỐI KÌ 1 (65 CÂU MỚI)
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

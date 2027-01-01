// =============================================================================
// BẢNG TUẦN HOÀN 118 NGUYÊN TỐ HÓA HỌC (GDPT 2018) & SỔ TAY LÝ THUYẾT HÓA 11
// Offline 100% — Tích hợp cho App Ôn Tập Lớp 11 (Tết Nguyên Đán Edition)
// =============================================================================

const PT_CATEGORIES = {
  nonmetal:     { label: 'Phi kim hoạt động', bg: '#bbf7d0', border: '#15803d', text: '#14532d' },
  noble:        { label: 'Khí hiếm',          bg: '#ddd6fe', border: '#6d28d9', text: '#3b0764' },
  alkali:       { label: 'Kim loại kiềm',     bg: '#fecaca', border: '#b91c1c', text: '#7f1d1d' },
  alkaline:     { label: 'Kim loại kiềm thổ', bg: '#fed7aa', border: '#c2410c', text: '#7c2d12' },
  metalloid:    { label: 'Á kim',             bg: '#99f6e4', border: '#0f766e', text: '#134e4a' },
  halogen:      { label: 'Halogen (VIIA)',    bg: '#fef08a', border: '#a16207', text: '#713f12' },
  post:         { label: 'KL sau chuyển tiếp',bg: '#bae6fd', border: '#0369a1', text: '#0c4a6e' },
  transition:   { label: 'KL chuyển tiếp',    bg: '#fde68a', border: '#b45309', text: '#78350f' },
  lanthanide:   { label: 'Họ Lanthanide',     bg: '#fbcfe8', border: '#be185d', text: '#831843' },
  actinide:     { label: 'Họ Actinide',       bg: '#f5d0fe', border: '#a21caf', text: '#701a75' }
};

// Danh sách 20 nguyên tố hay gặp nhất trong đề thi Hóa Học 11
const PT_COMMON_Z = new Set([1, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 19, 20, 24, 25, 26, 29, 30, 35, 47, 53, 56, 79, 80, 82]);

// [z, sym, name, viName, mass, row, col, groupLabel, cat, en, state, config, ox, note]
const PERIODIC_ELEMENTS_RAW = [
  [1,'H','Hydrogen','Hiđro',1.008,1,1,'IA (1)','nonmetal',2.20,'Khí','1s¹','-1, +1','Nguyên tố nhẹ nhất; đốt cháy tỏa nhiệt lớn; 1 mol H₂ ở đkc = 24,79 L.'],
  [2,'He','Helium','Heli',4.003,1,18,'VIIIA (18)','noble',null,'Khí','1s²','0','Khí hiếm nhẹ thứ 2, không cháy, bơm khinh khí cầu & bóng bay an toàn.'],
  [3,'Li','Lithium','Liti',6.94,2,1,'IA (1)','alkali',0.98,'Rắn','[He] 2s¹','+1','Kim loại nhẹ nhất, dùng chế tạo pin Lithium-ion cho điện thoại & xe điện.'],
  [4,'Be','Beryllium','Beri',9.012,2,2,'IIA (2)','alkaline',1.57,'Rắn','[He] 2s²','+2','Không tác dụng với nước ở mọi nhiệt độ; Be(OH)₂ có tính lưỡng tính.'],
  [5,'B','Boron','Bo',10.81,2,13,'IIIA (13)','metalloid',2.04,'Rắn','[He] 2s² 2p¹','+3','Á kim cứng, dùng sản xuất thủy tinh chịu nhiệt borosilicate (Pyrex).'],
  [6,'C','Carbon','Cacbon',12.011,2,14,'IVA (14)','nonmetal',2.55,'Rắn','[He] 2s² 2p²','-4, +2, +4','Trọng tâm Hóa Hữu cơ 11! Luôn có hóa trị IV (4 liên kết) trong hợp chất hữu cơ.'],
  [7,'N','Nitrogen','Nitơ',14.007,2,15,'VA (15)','nonmetal',3.04,'Khí','[He] 2s² 2p³','-3..+5','Chiếm ~78% không khí; liên kết ba N≡N (Eb = 945 kJ/mol) rất bền. Trọng tâm Chương 2!'],
  [8,'O','Oxygen','Oxi',15.999,2,16,'VIA (16)','nonmetal',3.44,'Khí','[He] 2s² 2p⁴','-2 (-1)','Độ âm điện lớn thứ 2 (sau F); hóa trị II, không xuất hiện trong công thức tính k.'],
  [9,'F','Fluorine','Flo',18.998,2,17,'VIIA (17)','halogen',3.98,'Khí','[He] 2s² 2p⁵','-1','Phi kim mạnh nhất, độ âm điện lớn nhất bảng tuần hoàn (3,98); chỉ có số oxi hóa -1.'],
  [10,'Ne','Neon','Neon',20.180,2,18,'VIIIA (18)','noble',null,'Khí','[He] 2s² 2p⁶','0','Khí hiếm phát ánh sáng đỏ cam rực rỡ trong đèn quảng cáo neon.'],
  [11,'Na','Sodium','Natri',22.990,3,1,'IA (1)','alkali',0.93,'Rắn','[Ne] 3s¹','+1','Kim loại kiềm mềm, phản ứng mãnh liệt với H₂O, alcohol (tạo H₂↑); M = 23.'],
  [12,'Mg','Magnesium','Magie',24.305,3,2,'IIA (2)','alkaline',1.31,'Rắn','[Ne] 3s²','+2','Cháy sáng chói trong O₂ và CO₂; có trong phân tử diệp lục thực vật; M = 24.'],
  [13,'Al','Aluminium','Nhôm',26.982,3,13,'IIIA (13)','post',1.61,'Rắn','[Ne] 3s² 3p¹','+3','Bị thụ động trong HNO₃ & H₂SO₄ đặc nguội! Al₂O₃ & Al(OH)₃ lưỡng tính; M = 27.'],
  [14,'Si','Silicon','Silic',28.085,3,14,'IVA (14)','metalloid',1.90,'Rắn','[Ne] 3s² 3p²','-4, +4','Chất bán dẫn cốt lõi của chip máy tính & pin năng lượng mặt trời; SiO₂ là cát thạch anh.'],
  [15,'P','Phosphorus','Photpho',30.974,3,15,'VA (15)','nonmetal',2.19,'Rắn','[Ne] 3s² 3p³','-3, +3, +5','Thành phần phân lân & diêm; dư thừa N, P gây hiện tượng phú dưỡng ao hồ; M = 31.'],
  [16,'S','Sulfur','Lưu huỳnh',32.06,3,16,'VIA (16)','nonmetal',2.58,'Rắn','[Ne] 3s² 3p⁴','-2, 0, +4, +6','Trọng tâm Chương 2! Thu gom Hg (Hg + S → HgS), SO₂ gây mưa acid, H₂SO₄ đặc háo nước; M = 32.'],
  [17,'Cl','Chlorine','Clo',35.45,3,17,'VIIA (17)','halogen',3.16,'Khí','[Ne] 3s² 3p⁵','-1..+7','Khí màu vàng lục, độc, khử trùng nước; AgCl↓ trắng; hay dùng M = 35,5.'],
  [18,'Ar','Argon','Agon',39.948,3,18,'VIIIA (18)','noble',null,'Khí','[Ne] 3s² 3p⁶','0','Khí hiếm phổ biến nhất trong khí quyển (~0,93%), dùng làm khí trơ hàn kim loại.'],
  [19,'K','Potassium','Kali',39.098,4,1,'IA (1)','alkali',0.82,'Rắn','[Ar] 4s¹','+1','Kim loại kiềm mạnh hơn Na, tạo KOH là base mạnh; thành phần phân kali; M = 39.'],
  [20,'Ca','Calcium','Canxi',40.078,4,2,'IIA (2)','alkaline',1.00,'Rắn','[Ar] 4s²','+2','Ca(OH)₂ nước vôi trong nhận biết CO₂; CaSO₄ thạch cao bó bột; M = 40.'],
  [21,'Sc','Scandium','Scandi',44.956,4,3,'IIIB (3)','transition',1.36,'Rắn','[Ar] 3d¹ 4s²','+3','Kim loại chuyển tiếp nhẹ, dùng trong hợp kim nhôm hàng không vũ trụ.'],
  [22,'Ti','Titanium','Titan',47.867,4,4,'IVB (4)','transition',1.54,'Rắn','[Ar] 3d² 4s²','+2, +3, +4','Rất bền, nhẹ, chống ăn mòn; dùng chế tạo khớp nhân tạo & vỏ máy bay.'],
  [23,'V','Vanadium','Vanadi',50.942,4,5,'VB (5)','transition',1.63,'Rắn','[Ar] 3d³ 4s²','+2..+5','V₂O₅ là chất xúc tác kinh điển oxi hóa SO₂ → SO₃ trong sản xuất H₂SO₄!'],
  [24,'Cr','Chromium','Crom',51.996,4,6,'VIB (6)','transition',1.66,'Rắn','[Ar] 3d⁵ 4s¹','+2, +3, +6','Kim loại cứng nhất; thụ động trong HNO₃ & H₂SO₄ đặc nguội (cùng Al, Fe)! M = 52.'],
  [25,'Mn','Manganese','Mangan',54.938,4,7,'VIIB (7)','transition',1.55,'Rắn','[Ar] 3d⁵ 4s²','+2, +4, +7','KMnO₄ (thuốc tím) oxi hóa alkene, alkyne, styrene (t° thường) và toluene (đun nóng); M = 55.'],
  [26,'Fe','Iron','Sắt',55.845,4,8,'VIIIB (8)','transition',1.83,'Rắn','[Ar] 3d⁶ 4s²','+2, +3','Thụ động trong HNO₃/H₂SO₄ đặc nguội; + HCl/H₂SO₄ loãng → Fe²⁺; + HNO₃/H₂SO₄ đặc nóng → Fe³⁺; M = 56.'],
  [27,'Co','Cobalt','Coban',58.933,4,9,'VIIIB (9)','transition',1.88,'Rắn','[Ar] 3d⁷ 4s²','+2, +3','Có trong vitamin B12, dùng chế tạo nam châm vĩnh cửu & pin sạc.'],
  [28,'Ni','Nickel','Niken',58.693,4,10,'VIIIB (10)','transition',1.91,'Rắn','[Ar] 3d⁸ 4s²','+2','Xúc tác kinh điển cho phản ứng cộng H₂ (hydrogen hóa alkene, alkyne, aldehyde, ketone)!'],
  [29,'Cu','Copper','Đồng',63.546,4,11,'IB (11)','transition',1.90,'Rắn','[Ar] 3d¹⁰ 4s¹','+1, +2','Không tác dụng HCl/H₂SO₄ loãng; tan trong HNO₃, H₂SO₄ đặc nóng; Cu(OH)₂ xanh lam; M = 64.'],
  [30,'Zn','Zinc','Kẽm',65.38,4,12,'IIB (12)','transition',1.65,'Rắn','[Ar] 3d¹⁰ 4s²','+2','Mạ bảo vệ sắt thép khỏi gỉ; Zn(OH)₂ có tính lưỡng tính; M = 65.'],
  [31,'Ga','Gallium','Gali',69.723,4,13,'IIIA (13)','post',1.81,'Rắn','[Ar] 3d¹⁰ 4s² 4p¹','+3','Nhiệt độ nóng chảy rất thấp (~29,8°C), tan chảy ngay trên lòng bàn tay!'],
  [32,'Ge','Germanium','Gecmani',72.630,4,14,'IVA (14)','metalloid',2.01,'Rắn','[Ar] 3d¹⁰ 4s² 4p²','+2, +4','Á kim bán dẫn quan trọng trong sợi quang và linh kiện điện tử hồng ngoại.'],
  [33,'As','Arsenic','Asen',74.922,4,15,'VA (15)','metalloid',2.18,'Rắn','[Ar] 3d¹⁰ 4s² 4p³','-3, +3, +5','Á kim độc (thạch tín), dùng lượng vi lượng trong bán dẫn GaAs.'],
  [34,'Se','Selenium','Selen',78.971,4,16,'VIA (16)','nonmetal',2.55,'Rắn','[Ar] 3d¹⁰ 4s² 4p⁴','-2, +4, +6','Phi kim nhạy sáng, dùng trong tế bào quang điện và máy photocopy.'],
  [35,'Br','Bromine','Brom',79.904,4,17,'VIIA (17)','halogen',2.96,'Lỏng','[Ar] 3d¹⁰ 4s² 4p⁵','-1..+5','Phi kim duy nhất ở thể LỎNG đkc! Nước Br₂ nhận biết alkene/alkyne/phenol/SO₂; M = 80.'],
  [36,'Kr','Krypton','Kripton',83.798,4,18,'VIIIA (18)','noble',3.00,'Khí','[Ar] 3d¹⁰ 4s² 4p⁶','0','Khí hiếm dùng trong đèn flash nhiếp ảnh tốc độ cao và đèn huỳnh quang.'],
  [37,'Rb','Rubidium','Rubiđi',85.468,5,1,'IA (1)','alkali',0.82,'Rắn','[Kr] 5s¹','+1','Kim loại kiềm rất hoạt động, dùng chế tạo đồng hồ nguyên tử chính xác cao.'],
  [38,'Sr','Strontium','Stronti',87.62,5,2,'IIA (2)','alkaline',0.95,'Rắn','[Kr] 5s²','+2','Tạo ngọn lửa màu ĐỎ THẮM rực rỡ trong pháo hoa Tết!'],
  [39,'Y','Yttrium','Ytri',88.906,5,3,'IIIB (3)','transition',1.22,'Rắn','[Kr] 4d¹ 5s²','+3','Dùng chế tạo đèn LED trắng, laser YAG và vật liệu siêu dẫn.'],
  [40,'Zr','Zirconium','Zirconi',91.224,5,4,'IVB (4)','transition',1.33,'Rắn','[Kr] 4d² 5s²','+4','Chịu nhiệt, chống ăn mòn cao, dùng làm răng sứ zirconia và lò phản ứng.'],
  [41,'Nb','Niobium','Niobi',92.906,5,5,'VB (5)','transition',1.60,'Rắn','[Kr] 4d⁴ 5s¹','+5','Hợp kim siêu dẫn dùng trong nam châm máy chụp cộng hưởng từ MRI.'],
  [42,'Mo','Molybdenum','Molipđen',95.95,5,6,'VIB (6)','transition',2.16,'Rắn','[Kr] 4d⁵ 5s¹','+4, +6','Nhiệt độ nóng chảy rất cao, tăng độ bền thép không gỉ.'],
  [43,'Tc','Technetium','Tecnexi',98,5,7,'VIIB (7)','transition',1.90,'Rắn','[Kr] 4d⁵ 5s²','+4, +7','Nguyên tố phóng xạ nhân tạo đầu tiên, ứng dụng trong chẩn đoán hình ảnh y khoa.'],
  [44,'Ru','Ruthenium','Ruteni',101.07,5,8,'VIIIB (8)','transition',2.20,'Rắn','[Kr] 4d⁷ 5s¹','+3, +4','Kim loại quý họ bạch kim, xúc tác tổng hợp hữu cơ hiện đại.'],
  [45,'Rh','Rhodium','Rođi',102.91,5,9,'VIIIB (9)','transition',2.28,'Rắn','[Kr] 4d⁸ 5s¹','+3','Kim loại quý hiếm đắt giá, dùng trong bộ xúc tác khí thải ô tô.'],
  [46,'Pd','Palladium','Palađi',106.42,5,10,'VIIIB (10)','transition',2.20,'Rắn','[Kr] 4d¹⁰','+2, +4','Xúc tác Lindlar (Pd/PbCO₃, t°) cộng H₂ vào alkyne dừng lại ở alkene!'],
  [47,'Ag','Silver','Bạc',107.87,5,11,'IB (11)','transition',1.93,'Rắn','[Kr] 4d¹⁰ 5s¹','+1','Dẫn điện tốt nhất; AgNO₃/NH₃ tráng bạc (HCHO→4Ag) & kết tủa vàng alk-1-yne; M = 108.'],
  [48,'Cd','Cadmium','Cađimi',112.41,5,12,'IIB (12)','transition',1.69,'Rắn','[Kr] 4d¹⁰ 5s²','+2','Kim loại mềm, độc, từng dùng trong pin Ni-Cd và thanh điều khiển hạt nhân.'],
  [49,'In','Indium','Inđi',114.82,5,13,'IIIA (13)','post',1.78,'Rắn','[Kr] 4d¹⁰ 5s² 5p¹','+3','Thành phần lớp dẫn điện trong suốt (ITO) trên màn hình cảm ứng smartphone.'],
  [50,'Sn','Tin','Thiếc',118.71,5,14,'IVA (14)','post',1.96,'Rắn','[Kr] 4d¹⁰ 5s² 5p²','+2, +4','Hợp kim hàn mạch điện tử và tráng hộp đựng thực phẩm; M = 119.'],
  [51,'Sb','Antimony','Antimon',121.76,5,15,'VA (15)','metalloid',2.05,'Rắn','[Kr] 4d¹⁰ 5s² 5p³','-3, +3, +5','Á kim dùng trong chất chống cháy và hợp kim ắc quy chì.'],
  [52,'Te','Tellurium','Telu',127.60,5,16,'VIA (16)','metalloid',2.10,'Rắn','[Kr] 4d¹⁰ 5s² 5p⁴','-2, +4, +6','Á kim dùng trong pin mặt trời màng mỏng CdTe và đĩa quang.'],
  [53,'I','Iodine','Iot',126.90,5,17,'VIIA (17)','halogen',2.66,'Rắn','[Kr] 4d¹⁰ 5s² 5p⁵','-1..+7','Chất rắn tím đen, thăng hoa; I₂/NaOH tạo CHI₃↓ vàng (phản ứng Iodoform); M = 127.'],
  [54,'Xe','Xenon','Xenon',131.29,5,18,'VIIIA (18)','noble',2.60,'Khí','[Kr] 4d¹⁰ 5s² 5p⁶','0 (+2..+6)','Khí hiếm nặng, dùng trong đèn pha xenon và động cơ đẩy ion tàu vũ trụ.'],
  [55,'Cs','Caesium','Xesi',132.91,6,1,'IA (1)','alkali',0.79,'Rắn','[Xe] 6s¹','+1','Kim loại hoạt động mạnh nhất (độ âm điện nhỏ nhất 0,79); chuẩn định nghĩa 1 giây!'],
  [56,'Ba','Barium','Bari',137.33,6,2,'IIA (2)','alkaline',0.89,'Rắn','[Xe] 6s²','+2','Ion Ba²⁺ nhận biết SO₄²⁻ tạo BaSO₄↓ trắng không tan acid; Ba(OH)₂ base mạnh 2 nấc; M = 137.'],
  [57,'La','Lanthanum','Lantan',138.91,9,3,'Họ La','lanthanide',1.10,'Rắn','[Xe] 5d¹ 6s²','+3','Nguyên tố đầu tiên họ Lanthanide; dùng trong thấu kính máy ảnh cao cấp.'],
  [58,'Ce','Cerium','Xeri',140.12,9,4,'Họ La','lanthanide',1.12,'Rắn','[Xe] 4f¹ 5d¹ 6s²','+3, +4','Đất hiếm phổ biến nhất, dùng làm đá đánh lửa bật lửa và đánh bóng kính.'],
  [59,'Pr','Praseodymium','Prazeođim',140.91,9,5,'Họ La','lanthanide',1.13,'Rắn','[Xe] 4f³ 6s²','+3','Tạo kính bảo hộ thợ hàn lọc tia vàng chói và nam châm mạnh.'],
  [60,'Nd','Neodymium','Neođim',144.24,9,6,'Họ La','lanthanide',1.14,'Rắn','[Xe] 4f⁴ 6s²','+3','Chế tạo nam châm vĩnh cửu NdFeB mạnh nhất thế giới (loa, tai nghe, motor).'],
  [61,'Pm','Promethium','Prometi',145,9,7,'Họ La','lanthanide',1.13,'Rắn','[Xe] 4f⁵ 6s²','+3','Nguyên tố đất hiếm phóng xạ, dùng trong pin hạt nhân siêu nhỏ.'],
  [62,'Sm','Samarium','Samari',150.36,9,8,'Họ La','lanthanide',1.17,'Rắn','[Xe] 4f⁶ 6s²','+2, +3','Chế tạo nam châm SmCo chịu nhiệt độ cao.'],
  [63,'Eu','Europium','Europi',151.96,9,9,'Họ La','lanthanide',1.20,'Rắn','[Xe] 4f⁷ 6s²','+2, +3','Tạo chất phát quang đỏ/xanh chống làm giả tiền giấy và trong màn hình LED.'],
  [64,'Gd','Gadolinium','Gađolini',157.25,9,10,'Họ La','lanthanide',1.20,'Rắn','[Xe] 4f⁷ 5d¹ 6s²','+3','Dùng làm thuốc tương phản từ trong chụp MRI y khoa.'],
  [65,'Tb','Terbium','Tecbi',158.93,9,11,'Họ La','lanthanide',1.20,'Rắn','[Xe] 4f⁹ 6s²','+3','Tạo ánh sáng xanh lục tinh khiết trong đèn huỳnh quang và màn hình.'],
  [66,'Dy','Dysprosium','Điprozi',162.50,9,12,'Họ La','lanthanide',1.22,'Rắn','[Xe] 4f¹⁰ 6s²','+3','Bổ sung vào nam châm xe điện giúp bền từ tính ở nhiệt độ cao.'],
  [67,'Ho','Holmium','Honmi',164.93,9,13,'Họ La','lanthanide',1.23,'Rắn','[Xe] 4f¹¹ 6s²','+3','Có mô-men từ mạnh nhất trong mọi nguyên tố tự nhiên; dùng trong laser phẫu thuật.'],
  [68,'Er','Erbium','Ecbi',167.26,9,14,'Họ La','lanthanide',1.24,'Rắn','[Xe] 4f¹² 6s²','+3','Khuếch đại tín hiệu internet đường dài trong cáp quang biển (EDFA).'],
  [69,'Tm','Thulium','Tuli',168.93,9,15,'Họ La','lanthanide',1.25,'Rắn','[Xe] 4f¹³ 6s²','+3','Dùng trong máy X-quang di động và laser y tế.'],
  [70,'Yb','Ytterbium','Ytecbi',173.05,9,16,'Họ La','lanthanide',1.10,'Rắn','[Xe] 4f¹⁴ 6s²','+2, +3','Dùng trong đồng hồ mạng quang học siêu chính xác và laser sợi quang.'],
  [71,'Lu','Lutetium','Lutexi',174.97,9,17,'Họ La','lanthanide',1.27,'Rắn','[Xe] 4f¹⁴ 5d¹ 6s²','+3','Nguyên tố cuối họ Lanthanide, dùng trong máy chụp PET y học hạt nhân.'],
  [72,'Hf','Hafnium','Hafini',178.49,6,4,'IVB (4)','transition',1.30,'Rắn','[Xe] 4f¹⁴ 5d² 6s²','+4','Lớp cách điện cực mỏng (HfO₂) trong chip xử lý vi tính hiện đại.'],
  [73,'Ta','Tantalum','Tantan',180.95,6,5,'VB (5)','transition',1.50,'Rắn','[Xe] 4f¹⁴ 5d³ 6s²','+5','Chống ăn mòn cực tốt, chế tạo tụ điện siêu nhỏ cho điện thoại.'],
  [74,'W','Tungsten','Vonfram',183.84,6,6,'VIB (6)','transition',2.36,'Rắn','[Xe] 4f¹⁴ 5d⁴ 6s²','+4, +6','Kim loại có nhiệt độ nóng chảy CAO NHẤT (~3422°C), làm dây tóc bóng đèn!'],
  [75,'Re','Rhenium','Reni',186.21,6,7,'VIIB (7)','transition',1.90,'Rắn','[Xe] 4f¹⁴ 5d⁵ 6s²','+4, +7','Siêu hợp kim chịu nhiệt trong cánh tua-bin động cơ phản lực.'],
  [76,'Os','Osmium','Osimi',190.23,6,8,'VIIIB (8)','transition',2.20,'Rắn','[Xe] 4f¹⁴ 5d⁶ 6s²','+4, +8','Kim loại có khối lượng riêng LỚN NHẤT tự nhiên (~22,6 g/cm³)!'],
  [77,'Ir','Iridium','Iriđi',192.22,6,9,'VIIIB (9)','transition',2.20,'Rắn','[Xe] 4f¹⁴ 5d⁷ 6s²','+3, +4','Cực kỳ bền với ăn mòn, rất giàu trong thiên thạch kỷ Phấn Trắng.'],
  [78,'Pt','Platinum','Bạch kim',195.08,6,10,'VIIIB (10)','transition',2.28,'Rắn','[Xe] 4f¹⁴ 5d⁹ 6s¹','+2, +4','Không tan trong HNO₃; xúc tác oxi hóa NH₃ → NO (800°C) để sản xuất HNO₃!'],
  [79,'Au','Gold','Vàng',196.97,6,11,'IB (11)','transition',2.54,'Rắn','[Xe] 4f¹⁴ 5d¹⁰ 6s¹','+1, +3','Dẻo nhất, bền hóa học cao nhất, chỉ tan trong nước cường toan (HCl : HNO₃ = 3:1); M = 197.'],
  [80,'Hg','Mercury','Thủy ngân',200.59,6,12,'IIB (12)','transition',2.00,'Lỏng','[Xe] 4f¹⁴ 5d¹⁰ 6s²','+1, +2','Kim loại DUY NHẤT ở thể LỎNG đkc! Độc; xử lý rơi vãi bằng bột lưu huỳnh (Hg + S → HgS).'],
  [81,'Tl','Thallium','Tali',204.38,6,13,'IIIA (13)','post',1.62,'Rắn','[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹','+1, +3','Kim loại mềm, độc, ứng dụng trong kính quang học hồng ngoại đặc biệt.'],
  [82,'Pb','Lead','Chì',207.2,6,14,'IVA (14)','post',2.33,'Rắn','[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²','+2, +4','Tấm chắn tia X, ắc quy chì; PbS↓ màu đen; M = 207.'],
  [83,'Bi','Bismuth','Bitmut',208.98,6,15,'VA (15)','post',2.02,'Rắn','[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³','+3, +5','Tạo tinh thể bậc thang ánh cầu vồng tuyệt đẹp; dùng trong thuốc dạ dày.'],
  [84,'Po','Polonium','Poloni',209,6,16,'VIA (16)','metalloid',2.00,'Rắn','[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴','+2, +4','Nguyên tố phóng xạ mạnh do Marie Curie phát hiện năm 1898.'],
  [85,'At','Astatine','Atatin',210,6,17,'VIIA (17)','halogen',2.20,'Rắn','[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵','-1, +1','Halogen phóng xạ cực kỳ hiếm trên vỏ Trái Đất.'],
  [86,'Rn','Radon','Rađon',222,6,18,'VIIIA (18)','noble',null,'Khí','[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶','0','Khí hiếm phóng xạ sinh ra từ sự phân rã tự nhiên của Radium trong đá.'],
  [87,'Fr','Francium','Franxi',223,7,1,'IA (1)','alkali',0.70,'Rắn','[Rn] 7s¹','+1','Kim loại kiềm phóng xạ có chu kì bán rã rất ngắn (~22 phút).'],
  [88,'Ra','Radium','Rađi',226,7,2,'IIA (2)','alkaline',0.90,'Rắn','[Rn] 7s²','+2','Kim loại kiềm thổ phóng xạ phát quang do vợ chồng Curie phát hiện.'],
  [89,'Ac','Actinium','Actini',227,10,3,'Họ Ac','actinide',1.10,'Rắn','[Rn] 6d¹ 7s²','+3','Nguyên tố mở đầu họ Actinide, phát sáng xanh nhạt trong bóng tối.'],
  [90,'Th','Thorium','Thori',232.04,10,4,'Họ Ac','actinide',1.30,'Rắn','[Rn] 6d² 7s²','+4','Nhiên liệu tiềm năng cho lò phản ứng hạt nhân thế hệ mới.'],
  [91,'Pa','Protactinium','Protactini',231.04,10,5,'Họ Ac','actinide',1.50,'Rắn','[Rn] 5f² 6d¹ 7s²','+5','Kim loại phóng xạ nặng, rất hiếm trong tự nhiên.'],
  [92,'U','Uranium','Urani',238.03,10,6,'Họ Ac','actinide',1.38,'Rắn','[Rn] 5f³ 6d¹ 7s²','+4, +6','Nhiên liệu hạt nhân chính (đồng vị U-235 phân hạch) trong nhà máy điện hạt nhân.'],
  [93,'Np','Neptunium','Neptuni',237,10,7,'Họ Ac','actinide',1.36,'Rắn','[Rn] 5f⁴ 6d¹ 7s²','+3..+6','Nguyên tố siêu urani nhân tạo đầu tiên (đặt theo Sao Hải Vương).'],
  [94,'Pu','Plutonium','Plutoni',244,10,8,'Họ Ac','actinide',1.28,'Rắn','[Rn] 5f⁶ 7s²','+3..+6','Nguồn năng lượng RTG cho tàu thăm dò không gian Voyager & xe tự hành Sao Hỏa.'],
  [95,'Am','Americium','Amerixi',243,10,9,'Họ Ac','actinide',1.30,'Rắn','[Rn] 5f⁷ 7s²','+3','Dùng một lượng cực nhỏ (Am-241) trong đầu báo khói gia đình!'],
  [96,'Cm','Curium','Curi',247,10,10,'Họ Ac','actinide',1.30,'Rắn','[Rn] 5f⁷ 6d¹ 7s²','+3','Đặt tên vinh danh Pierre & Marie Curie; dùng trong máy phân tích đá Sao Hỏa.'],
  [97,'Bk','Berkelium','Beckeli',247,10,11,'Họ Ac','actinide',1.30,'Rắn','[Rn] 5f⁹ 7s²','+3, +4','Nguyên tố phóng xạ tổng hợp tại phòng thí nghiệm Berkeley.'],
  [98,'Cf','Californium','Califoni',251,10,12,'Họ Ac','actinide',1.30,'Rắn','[Rn] 5f¹⁰ 7s²','+3','Nguồn phát neutron cực mạnh, dùng khởi động lò phản ứng và dò khoáng sản.'],
  [99,'Es','Einsteinium','Ensteni',252,10,13,'Họ Ac','actinide',1.30,'Rắn','[Rn] 5f¹¹ 7s²','+3','Đặt theo tên nhà vật lí Albert Einstein.'],
  [100,'Fm','Fermium','Fecmi',257,10,14,'Họ Ac','actinide',1.30,'Rắn','[Rn] 5f¹² 7s²','+3','Đặt theo tên nhà vật lí Enrico Fermi.'],
  [101,'Md','Mendelevium','Menđelevi',258,10,15,'Họ Ac','actinide',1.30,'Rắn','[Rn] 5f¹³ 7s²','+2, +3','Vinh danh Dmitri Mendeleev — cha đẻ của Bảng Tuần Hoàn Hóa Học!'],
  [102,'No','Nobelium','Nobeli',259,10,16,'Họ Ac','actinide',1.30,'Rắn','[Rn] 5f¹⁴ 7s²','+2, +3','Vinh danh Alfred Nobel — người sáng lập giải thưởng Nobel.'],
  [103,'Lr','Lawrencium','Lorenxi',266,10,17,'Họ Ac','actinide',1.30,'Rắn','[Rn] 5f¹⁴ 7s² 7p¹','+3','Nguyên tố cuối cùng thuộc họ Actinide.'],
  [104,'Rf','Rutherfordium','Rơdơfođi',267,7,4,'IVB (4)','transition',null,'Rắn','[Rn] 5f¹⁴ 6d² 7s²','+4','Nguyên tố siêu nặng tổng hợp, vinh danh Ernest Rutherford.'],
  [105,'Db','Dubnium','Đupni',268,7,5,'VB (5)','transition',null,'Rắn','[Rn] 5f¹⁴ 6d³ 7s²','+5','Nguyên tố siêu nặng tổng hợp nhân tạo.'],
  [106,'Sg','Seaborgium','Siboogi',269,7,6,'VIB (6)','transition',null,'Rắn','[Rn] 5f¹⁴ 6d⁴ 7s²','+6','Vinh danh Glenn Seaborg (người sắp xếp dãy Actinide).'],
  [107,'Bh','Bohrium','Bori',270,7,7,'VIIB (7)','transition',null,'Rắn','[Rn] 5f¹⁴ 6d⁵ 7s²','+7','Vinh danh Niels Bohr — tác giả mô hình nguyên tử Bohr.'],
  [108,'Hs','Hassium','Hasi',277,7,8,'VIIIB (8)','transition',null,'Rắn','[Rn] 5f¹⁴ 6d⁶ 7s²','+8','Nguyên tố siêu nặng nhóm VIIIB.'],
  [109,'Mt','Meitnerium','Meitneri',278,7,9,'VIIIB (9)','transition',null,'Rắn','[Rn] 5f¹⁴ 6d⁷ 7s²','+3','Vinh danh nhà vật lí hạt nhân Lise Meitner.'],
  [110,'Ds','Darmstadtium','Đamstati',281,7,10,'VIIIB (10)','transition',null,'Rắn','[Rn] 5f¹⁴ 6d⁸ 7s²','+2','Nguyên tố siêu nặng tổng hợp tại Darmstadt (Đức).'],
  [111,'Rg','Roentgenium','Rơngheni',282,7,11,'IB (11)','transition',null,'Rắn','[Rn] 5f¹⁴ 6d⁹ 7s²','+3','Vinh danh Wilhelm Röntgen — người phát hiện tia X.'],
  [112,'Cn','Copernicium','Copecni',285,7,12,'IIB (12)','transition',null,'Khí','[Rn] 5f¹⁴ 6d¹⁰ 7s²','+2','Vinh danh nhà thiên văn học Nicolaus Copernicus.'],
  [113,'Nh','Nihonium','Nihoni',286,7,13,'IIIA (13)','post',null,'Rắn','[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹','+1','Nguyên tố đầu tiên do các nhà khoa học châu Á (Nhật Bản) tổng hợp.'],
  [114,'Fl','Flerovium','Flerovi',289,7,14,'IVA (14)','post',null,'Rắn','[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²','+2','Nguyên tố siêu nặng nhóm IVA.'],
  [115,'Mc','Moscovium','Moscovi',290,7,15,'VA (15)','post',null,'Rắn','[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³','+1, +3','Nguyên tố siêu nặng nhóm VA.'],
  [116,'Lv','Livermorium','Livemori',293,7,16,'VIA (16)','post',null,'Rắn','[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴','+2','Nguyên tố siêu nặng nhóm VIA.'],
  [117,'Ts','Tennessine','Tennessin',294,7,17,'VIIA (17)','halogen',null,'Rắn','[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵','-1, +1','Nguyên tố siêu nặng nhóm Halogen (VIIA).'],
  [118,'Og','Oganesson','Oganeson',294,7,18,'VIIIA (18)','noble',null,'Rắn','[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶','0','Nguyên tố nặng nhất hiện nay (Z = 118), kết thúc chu kì 7!']
];

const PERIODIC_ELEMENTS = PERIODIC_ELEMENTS_RAW.map(r => ({
  z: r[0], sym: r[1], name: r[2], viName: r[3], mass: r[4],
  row: r[5], col: r[6], group: r[7], cat: r[8], en: r[9],
  state: r[10], config: r[11], ox: r[12], note: r[13],
  period: r[5] <= 7 ? r[5] : (r[5] === 9 ? 6 : 7)
}));

const PT_BY_SYM = Object.fromEntries(PERIODIC_ELEMENTS.map(e => [e.sym, e]));

// =============================================================================
// BỔ SUNG SỔ TAY LÝ THUYẾT HÓA 11 CẢ NĂM (HK2: C4–C6 + CÔNG THỨC + TRA CỨU)
// =============================================================================
const CHEM_HANDBOOK_EXTRA_CHAPTERS = [
  {
    id: 'th-c4',
    icon: '🔥',
    color: '#bbf7d0',
    badge: 'Chương 4 • Học kì 2',
    title: 'Chương 4: Hydrocarbon (Alkane • Alkene • Alkyne • Arene)',
    subtitle: 'Quy tắc Markovnikov, Đồng phân cis–trans, AgNO₃/NH₃, Benzene – Toluene – Styrene',
    sections: [
      {
        heading: '1. So sánh nhanh 4 dãy đồng đẳng Hydrocarbon trọng tâm',
        table: {
          headers: ['Dãy đồng đẳng', 'CTPT chung', 'Phản ứng đặc trưng nhất', 'Mẹo nhận biết / Hay thi'],
          rows: [
            ['Alkane', 'CₙH₂ₙ₊₂ (n ≥ 1)', 'Thế halogen (Cl₂, Br₂, ánh sáng), Cracking, Reforming', 'KHÔNG làm mất màu Br₂, KMnO₄. Thế ưu tiên H ở C bậc cao hơn!'],
            ['Alkene', 'CₙH₂ₙ (n ≥ 2)', 'Cộng (H₂, Br₂, HX, H₂O), Trùng hợp, Oxi hóa KMnO₄', 'Làm mất màu dd Br₂ & KMnO₄ ngay đk thường. Điều kiện cis–trans: a ≠ b & c ≠ d.'],
            ['Alkyne', 'CₙH₂ₙ₋₂ (n ≥ 2)', 'Cộng tỉ lệ 1:2 (dừng ở alkene với xúc tác Pd/PbCO₃), Thế ion Ag⁺', 'Alk-1-yne (có –C≡CH) tạo KẾT TỦA VÀNG NHẠT với AgNO₃/NH₃!'],
            ['Arene (Alkylbenzene)', 'CₙH₂ₙ₋₆ (n ≥ 6)', 'Thế vòng (Br₂/FeBr₃, HNO₃/H₂SO₄ đặc), Cộng H₂ (Ni, t°)', 'Benzene & Toluene KHÔNG mất màu dd Br₂. Toluene mất màu KMnO₄ khi ĐUN NÓNG; Styrene mất màu ở t° THƯỜNG!']
          ]
        }
      },
      {
        heading: '2. Quy tắc cộng Markovnikov & Định hướng thế trên vòng Benzene',
        points: [
          '<strong>Quy tắc Markovnikov (cộng HX, H₂O vào alkene bất đối xứng):</strong> Phần mang điện tích dương (<strong>H</strong>) ưu tiên cộng vào nguyên tử <u>C nối đôi có NHIỀU H hơn</u>; phần âm (<strong>X, OH</strong>) cộng vào C có <u>ÍT H hơn</u> → sản phẩm chính.',
          '<strong>Trùng hợp & Điều chế:</strong> <code>nCH₂=CH₂ → (–CH₂–CH₂–)ₙ</code> (PE) · <code>nCH₂=CH–C₆H₅ → PS</code> · Đốt cháy: Alkane có <code>nH₂O &gt; nCO₂</code> (<code>nAlkane = nH₂O − nCO₂</code>); Alkene có <code>nH₂O = nCO₂</code>; Alkyne có <code>nCO₂ &gt; nH₂O</code> (<code>nAlkyne = nCO₂ − nH₂O</code>).',
          '<strong>Nhóm thế trên vòng Benzene:</strong> Nhóm đẩy e (<code>–CH₃, –OH, –NH₂</code>) định hướng thế vào vị trí <u>ortho (2) &amp; para (4)</u> (vd Toluene + HNO₃ đặc/H₂SO₄ đặc → TNT: 2,4,6-trinitrotoluene).'
        ]
      }
    ]
  },
  {
    id: 'th-c5',
    icon: '🧴',
    color: '#fecdd3',
    badge: 'Chương 5 • Học kì 2',
    title: 'Chương 5: Dẫn Xuất Halogen – Alcohol – Phenol',
    subtitle: 'Quy tắc Zaitsev, Tách nước 140°C / 170°C, Cu(OH)₂ xanh lam & Tính acid yếu của Phenol',
    sections: [
      {
        heading: '1. Dẫn xuất Halogen & Quy tắc tách Zaitsev',
        points: [
          '<strong>Thủy phân trong kiềm (NaOH/H₂O, t°):</strong> <code>R–X + NaOH → R–OH + NaX</code> (tạo alcohol).',
          '<strong>Phản ứng tách HX (NaOH/C₂H₅OH, t°):</strong> Tạo alkene. <strong>Quy tắc Zaitsev:</strong> Nguyên tử <code>X</code> ưu tiên tách cùng <code>H</code> ở nguyên tử C bên cạnh <u>bậc CAO hơn (ít H hơn)</u> → tạo alkene nhiều nhóm thế hơn (sản phẩm chính).'
        ]
      },
      {
        heading: '2. Alcohol (R–OH) — Các phản ứng kinh điển hay ra đề',
        table: {
          headers: ['Phản ứng', 'Điều kiện / Tác nhân', 'Sản phẩm & Lưu ý quan trọng'],
          rows: [
            ['Tác dụng kim loại kiềm', 'Na, K', 'Tạo R–ONa + ½ H₂↑ (số nhóm –OH = 2·nH₂ / nAlcohol).'],
            ['Tách nước tạo Ether', 'H₂SO₄ đặc, 140°C', '2R–OH → R–O–R + H₂O (nH₂O = ½ nAlcohol).'],
            ['Tách nước tạo Alkene', 'H₂SO₄ đặc, 170°C', 'CₙH₂ₙ₊₁OH → CₙH₂ₙ + H₂O (tuân theo quy tắc Zaitsev!).'],
            ['Oxi hóa không hoàn toàn', 'CuO, t°', 'Alcohol bậc I → Aldehyde · Bậc II → Ketone · Bậc III KHÔNG bị oxi hóa!'],
            ['Phản ứng riêng Polyalcohol', 'Cu(OH)₂ ở t° thường', 'Có ít nhất 2 nhóm –OH KỀ NHAU (ethylene glycol, glycerol) → dung dịch XANH LAM THẪM!']
          ]
        }
      },
      {
        heading: '3. Phenol (C₆H₅–OH) — So sánh ngay với Alcohol!',
        points: [
          '<strong>Tính acid yếu (yếu hơn H₂CO₃):</strong> Phenol <u>KHÔNG làm đổi màu quỳ tím</u>, tác dụng được với <strong>Na và NaOH</strong> (tạo C₆H₅ONa tan), nhưng <u>KHÔNG tác dụng NaHCO₃</u>. Sục CO₂ vào C₆H₅ONa làm vẩn đục trở lại phenol.',
          '<strong>Thế vào vòng thơm (nhận biết phenol!):</strong> <code>C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ (TRẮNG) + 3HBr</code> (2,4,6-tribromophenol kết tủa trắng ngay ở nhiệt độ thường!).',
          '<strong>Độ mạnh tính acid tăng dần:</strong> <code>C₂H₅OH &lt; H₂O &lt; C₆H₅OH &lt; H₂CO₃ &lt; CH₃COOH</code>.'
        ]
      }
    ]
  },
  {
    id: 'th-c6',
    icon: '🍋',
    color: '#e9d5ff',
    badge: 'Chương 6 • Học kì 2',
    title: 'Chương 6: Hợp Chất Carbonyl (Aldehyde – Ketone) & Carboxylic Acid',
    subtitle: 'Tráng bạc Tollens (HCHO → 4Ag), Iodoform CHI₃↓ vàng, Ester hóa & Lực acid',
    sections: [
      {
        heading: '1. Aldehyde (R–CHO) vs Ketone (R–CO–R′)',
        table: {
          headers: ['Phản ứng', 'Aldehyde (R–CHO)', 'Ketone (R–CO–R′)'],
          rows: [
            ['Khử bằng NaBH₄ / LiAlH₄ / H₂(Ni)', 'Tạo Alcohol bậc I (R–CH₂OH)', 'Tạo Alcohol bậc II (R–CH(OH)–R′)'],
            ['Tráng bạc Tollens (AgNO₃/NH₃, t°)', 'CÓ tráng bạc Ag↓! Chú ý: HCHO → 4Ag (các RCHO đơn chức khác → 2Ag)', 'KHÔNG tráng bạc!'],
            ['Cu(OH)₂ / NaOH đun nóng', 'Tạo kết tủa ĐỎ GẠCH Cu₂O↓', 'KHÔNG phản ứng!'],
            ['Phản ứng Iodoform (I₂ / NaOH)', 'CH₃CHO tạo kết tủa VÀNG CHI₃↓', 'Methyl ketone (CH₃–CO–R) tạo kết tủa VÀNG CHI₃↓!']
          ]
        }
      },
      {
        heading: '2. Carboxylic Acid (R–COOH)',
        points: [
          '<strong>Tính acid đầy đủ:</strong> Làm đỏ quỳ tím, tác dụng kim loại trước H, oxide base, base, muối carbonate (<code>2RCOOH + Na₂CO₃ → 2RCOONa + CO₂↑ + H₂O</code> — dùng để nhận biết acid vs phenol/alcohol!).',
          '<strong>Phản ứng Ester hóa (thuận nghịch!):</strong> <code>RCOOH + R′OH ⇌ RCOOR′ + H₂O</code> (xúc tác H₂SO₄ đặc, đun nóng). Chú ý <strong>HCOOH</strong> (formic acid) có nhóm –CHO nên <u>VỪA có tính acid, VỪA tráng bạc (→ 2Ag)</u>!',
          '<strong>Nhiệt độ sôi tăng dần (cùng M tương đương):</strong> <code>Hydrocarbon &lt; Ether &lt; Aldehyde/Ketone &lt; Alcohol &lt; Carboxylic acid</code> (do liên kết hydrogen bền vững).'
        ]
      }
    ]
  },
  {
    id: 'th-formulas',
    icon: '🧮',
    color: '#fef08a',
    badge: 'Sổ tay tính nhanh',
    title: 'Bảng Công Thức Tính Nhanh & Bảo Toàn (GDPT 2018)',
    subtitle: 'Trọn bộ công thức mol đkc 24,79 L/mol, nồng độ, pH, chuẩn độ, bảo toàn e & đốt cháy hữu cơ',
    sections: [
      {
        heading: '1. Mol (đkc 25°C, 1 bar), Nồng độ & Tỉ khối',
        table: {
          headers: ['Đại lượng', 'Công thức chuẩn', 'Ghi chú / Đơn vị'],
          rows: [
            ['Số mol theo khối lượng', 'n = m / M', 'm (g), M (g/mol)'],
            ['Số mol khí ở đkc (GDPT 2018)', 'n = V / 24,79', 'V (lít) ở 25°C, 1 bar (KHÔNG dùng 22,4!)'],
            ['Nồng độ mol (CM)', 'CM = n / Vdd', 'Vdd tính bằng LÍT (mol/L hay M)'],
            ['Nồng độ phần trăm (C%)', 'C% = (mct / mdd) · 100%', 'Liên hệ: CM = (10 · D · C%) / M'],
            ['Tỉ khối khí A so với B', 'dA/B = MA / MB', 'So với không khí: MA = 29 · dA/kk']
          ]
        }
      },
      {
        heading: '2. Công thức pH, Chuẩn độ & Định luật Bảo toàn',
        points: [
          '<strong>Thang pH (25°C):</strong> <code>pH = −lg[H⁺]</code> · <code>pOH = −lg[OH⁻]</code> · <code>pH + pOH = 14</code> · <code>[H⁺] = 10⁻ᵖᴴ</code>.',
          '<strong>Chuẩn độ acid–base:</strong> <code>a · CA · VA = b · CB · VB</code> (với a, b là số nấc H⁺, OH⁻).',
          '<strong>Bảo toàn Electron (BTe):</strong> <code>Σ(n chất khử × số e nhường) = Σ(n chất oxi hóa × số e nhận)</code>. Ví dụ với HNO₃: <code>n(e nhận) = 1·nNO₂ + 3·nNO + 8·nN₂O + 10·nN₂ + 8·nNH₄NO₃</code>.',
          '<strong>Bảo toàn Khối lượng (BTKL):</strong> <code>Σm(chất tham gia) = Σm(sản phẩm)</code> · <code>m(muối sulfate) = m(KL) + 96 · nSO₄²⁻</code> · <code>m(muối nitrate) = m(KL) + 62 · nNO₃⁻</code>.',
          '<strong>Độ bất bão hòa k & Đốt cháy hữu cơ:</strong> <code>k = (2C + 2 − H + N − X)/2</code> · Với hợp chất CₓHᵧO_z: <code>(k − 1) · n(hợp chất) = nCO₂ − nH₂O</code>!'
        ]
      }
    ]
  },
  {
    id: 'th-lookup',
    icon: '🧪',
    color: '#fed7aa',
    badge: 'Tra cứu phòng thi',
    title: 'Bảng Tính Tan, Màu Kết Tủa, Thuốc Thử & Dãy Điện Hóa',
    subtitle: 'Tra nhanh kết tủa đặc trưng, quy tắc tính tan muối/base và dãy hoạt động hóa học kim loại',
    sections: [
      {
        heading: '1. Quy tắc nhanh về Tính Tan của Muối & Base trong nước',
        points: [
          '<strong>LUÔN TAN:</strong> Tất cả muối của <code>Na⁺, K⁺, NH₄⁺</code> và tất cả muối <code>NO₃⁻</code> (nitrate), <code>CH₃COO⁻</code> (acetate).',
          '<strong>Muối Chloride (Cl⁻):</strong> Hầu hết tan, TRỪ <code>AgCl↓ (trắng)</code>, <code>PbCl₂↓ (ít tan)</code>.',
          '<strong>Muối Sulfate (SO₄²⁻):</strong> Hầu hết tan, TRỪ <code>BaSO₄↓ (trắng)</code>, <code>PbSO₄↓</code>, <code>CaSO₄</code> (ít tan).',
          '<strong>Muối Carbonate (CO₃²⁻), Phosphate (PO₄³⁻), Sulfite (SO₃²⁻):</strong> Hầu hết KHÔNG TAN, trừ muối của <code>Na⁺, K⁺, NH₄⁺</code>.',
          '<strong>Base (Hydroxide):</strong> Chỉ có 4 base tan mạnh hay gặp: <code>KOH, NaOH, Ba(OH)₂, Ca(OH)₂</code> (Khi Nào Bạn Cần). Còn lại hầu hết kết tủa!'
        ]
      },
      {
        heading: '2. Bảng Màu Kết Tủa & Thuốc Thử Nhận Biết Kinh Điển',
        table: {
          headers: ['Kết tủa / Hiện tượng', 'Màu sắc đặc trưng', 'Nhận biết chất / ion nào?'],
          rows: [
            ['BaSO₄↓ (không tan acid)', 'Trắng', 'Ion SO₄²⁻ (bằng dd BaCl₂ / Ba(NO₃)₂)'],
            ['AgCl↓ / AgBr↓ / AgI↓', 'Trắng / Vàng nhạt / Vàng đậm', 'Các ion halide Cl⁻, Br⁻, I⁻ (bằng AgNO₃)'],
            ['Fe(OH)₂↓ → Fe(OH)₃↓', 'Trắng xanh → Nâu đỏ (ngoài KK)', 'Ion Fe²⁺ và ion Fe³⁺ (bằng dd kiềm)'],
            ['Cu(OH)₂↓ → phức tan', 'Xanh lam → Xanh lam thẫm', 'Ion Cu²⁺; hòa tan tạo xanh lam thẫm với polyalcohol kề (glycerol)'],
            ['Cu₂O↓ (đun nóng)', 'Đỏ gạch', 'Aldehyde (R–CHO) với Cu(OH)₂/NaOH, t°'],
            ['CHI₃↓ (Iodoform)', 'Vàng tươi', 'CH₃CHO, methyl ketone (CH₃CO–), alcohol CH₃CH(OH)– với I₂/NaOH'],
            ['2,4,6-tribromophenol↓', 'Trắng', 'Phenol (C₆H₅OH) với nước Br₂ ở t° thường'],
            ['R–C≡CAg↓', 'Vàng nhạt', 'Alk-1-yne (có nối ba đầu mạch) với AgNO₃/NH₃']
          ]
        }
      },
      {
        heading: '3. Dãy Hoạt Động Hóa Học Kim Loại (Mẹo thuộc nhanh)',
        points: [
          '<strong>Thứ tự chuẩn:</strong> <code>K – Na – Ba – Ca – Mg – Al – Zn – Fe – Ni – Sn – Pb – (H) – Cu – Hg – Ag – Pt – Au</code>.',
          '<strong>Câu thần chú:</strong> <em>"Khi Nào Bạn Cần May Áo Záp Sắt Nhớ Sang Phố (Hỏi) Cửa Hàng Á Phi Âu"</em>.',
          '<strong>Ý nghĩa cực nhanh:</strong> Kim loại trước <code>(H)</code> tác dụng được HCl, H₂SO₄ loãng giải phóng <code>H₂↑</code>; kim loại sau <code>(H)</code> (Cu, Ag, Hg, Pt, Au) KHÔNG đẩy được H₂ ra khỏi HCl/H₂SO₄ loãng. Au, Pt không tan cả trong HNO₃!'
        ]
      }
    ]
  }
];

const CHEM_HANDBOOK_EXTRA_FLASHCARDS = [
  { id: 'fc-17', ch: 'C4', front: 'Phát biểu quy tắc cộng Markovnikov vào alkene bất đối xứng?', back: 'H ưu tiên cộng vào C nối đôi nhiều H hơn; phần âm (X, OH) cộng vào C ít H hơn → sản phẩm chính.' },
  { id: 'fc-18', ch: 'C4', front: 'Thuốc thử đặc trưng nhận biết Alk-1-yne (như acetylene, propyne, but-1-yne)?', back: 'Dung dịch AgNO₃/NH₃ → tạo kết tủa VÀNG NHẠT (vd Ag–C≡C–Ag↓).' },
  { id: 'fc-19', ch: 'C4', front: 'Phân biệt nhanh Benzene, Toluene và Styrene bằng dung dịch KMnO₄?', back: 'Styrene: mất màu KMnO₄ ở t° THƯỜNG · Toluene: mất màu KMnO₄ khi ĐUN NÓNG · Benzene: KHÔNG làm mất màu.' },
  { id: 'fc-20', ch: 'C5', front: 'Tách nước ethanol (C₂H₅OH) với H₂SO₄ đặc ở 140°C và 170°C thu được gì?', back: '140°C → Diethyl ether (C₂H₅OC₂H₅) · 170°C → Ethylene (CH₂=CH₂).' },
  { id: 'fc-21', ch: 'C5', front: 'Thuốc thử nhận biết polyalcohol có nhóm –OH kề nhau (ethylene glycol, glycerol)?', back: 'Cu(OH)₂ ở nhiệt độ thường → hòa tan tạo dung dịch phức màu XANH LAM THẪM.' },
  { id: 'fc-22', ch: 'C5', front: 'So sánh tính acid của Phenol (C₆H₅OH) với H₂CO₃ và cách nhận biết Phenol?', back: 'Phenol có tính acid yếu hơn H₂CO₃ (không đổi màu quỳ, tan trong NaOH, không tác dụng NaHCO₃). Nhận biết: + nước Br₂ → kết tủa TRẮNG 2,4,6-tribromophenol.' },
  { id: 'fc-23', ch: 'C6', front: 'Tỉ lệ Ag sinh ra khi tráng bạc HCHO (methanal) so với các aldehyde đơn chức khác?', back: 'HCHO → 4Ag↓ (nhớ kỹ hay bẫy!). Các R–CHO đơn chức khác (và HCOOH) → 2Ag↓.' },
  { id: 'fc-24', ch: 'C6', front: 'Điều kiện cấu tạo để chất hữu cơ cho phản ứng Iodoform (I₂/NaOH → CHI₃↓ vàng)?', back: 'Có nhóm CH₃–CO– (acetaldehyde CH₃CHO, methyl ketone) hoặc nhóm CH₃–CH(OH)– (ethanol, propan-2-ol...).' },
  { id: 'fc-25', ch: 'C6', front: 'Sắp xếp thứ tự tăng dần nhiệt độ sôi: Hydrocarbon, Aldehyde/Ketone, Alcohol, Carboxylic acid (cùng M)?', back: 'Hydrocarbon < Ether < Aldehyde/Ketone < Alcohol < Carboxylic acid (nhờ liên kết hydrogen bền vững).' },
  { id: 'fc-26', ch: 'CT', front: 'Công thức liên hệ nhanh giữa số mol CO₂, H₂O và độ bất bão hòa k khi đốt cháy CₓHᵧO_z?', back: '(k − 1) · n(hợp chất) = nCO₂ − nH₂O. (Alkane k=0 ⇒ n = nH₂O − nCO₂; Alkyne k=2 ⇒ n = nCO₂ − nH₂O).' },
  { id: 'fc-27', ch: 'CT', front: 'Công thức bảo toàn electron khi kim loại tác dụng với HNO₃ tạo các sản phẩm khử?', back: 'n(e nhường) = 1·nNO₂ + 3·nNO + 8·nN₂O + 10·nN₂ + 8·nNH₄NO₃.' },
  { id: 'fc-28', ch: 'CT', front: '4 muối/base nào LUÔN TAN trong nước và 4 kết tủa halogen/sulfate kinh điển?', back: 'Luôn tan: Na⁺, K⁺, NH₄⁺, NO₃⁻. Kết tủa: BaSO₄ (trắng, không tan acid), AgCl (trắng), AgBr (vàng nhạt), AgI (vàng đậm).' }
];

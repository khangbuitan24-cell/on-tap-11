// =========================================================================
// TIẾNG ANH 11 — TỰ LUẬN: 5 DẠNG CHUYỂN ĐỔI QKĐ ↔ HTHT & GERUND (DANH ĐỘNG TỪ)
// =========================================================================

const ENG_GRAMMAR_THEORY = {
  transform5: [
    {
      id: 'd1',
      badge: 'Dạng 1',
      color: '#bae6fd',
      title: 'Quá khứ đơn (time + ago / past time) ↔ Hiện tại hoàn thành (for / since)',
      formulas: [
        { label: 'Quá khứ đơn', text: 'S + V2/ed + time + ago / past time' },
        { label: 'Hiện tại hoàn thành', text: 'S + have/has + V3/ed + for/since + thời gian' }
      ],
      examples: [
        {
          from: 'I received his letter a week ago. (Tôi nhận được thư của anh ấy cách đây một tuần.)',
          to: 'I have received his letter for a week. (Tôi đã nhận được thư của anh ấy được một tuần rồi.)'
        }
      ],
      notes: [
        'Dùng FOR + khoảng thời gian (for a week, for 3 years, for two months).',
        'Dùng SINCE + mốc thời gian / mệnh đề QKĐ (since 2023, since yesterday, since we were in grade 10).',
        'Đổi động từ diễn tả hành động tức thời sang trạng thái tương ứng khi cần: bought → have had, moved to → have lived in, met → have known, got married → have been married, became → have been.'
      ]
    },
    {
      id: 'd2',
      badge: 'Dạng 2',
      color: '#fde68a',
      title: 'Lần cuối làm gì (It\'s ... since / S + last + V2 / The last time) ↔ HTHT Phủ định',
      formulas: [
        { label: 'Quá khứ đơn (Mẫu 1)', text: "It's / It has been + thời gian + since + S + (last) + V2/ed" },
        { label: 'Quá khứ đơn (Mẫu 2)', text: 'S + last + V2/ed + time + ago / past time' },
        { label: 'Quá khứ đơn (Mẫu 3)', text: 'The last time + S + V2/ed + was + time + ago / past time' },
        { label: 'Hiện tại hoàn thành', text: "S + haven't/hasn't + V3/ed + for/since + thời gian" }
      ],
      examples: [
        {
          from: 'The last time I saw Mai was three years ago. (Lần cuối cùng tôi gặp Mai là cách đây 3 năm.)',
          to: "I haven't seen Mai for three years. (Tôi đã không gặp Mai ba năm rồi.)"
        }
      ],
      notes: [
        'Cả 3 cấu trúc QKĐ mang nghĩa "lần cuối" đều chuyển thành HTHT ở thể PHỦ ĐỊNH (haven\'t/hasn\'t + V3/ed).',
        'Khi viết ngược từ HTHT phủ định về "The last time..." / "S + last + V2" / "It\'s ... since...", nhớ BỎ not và đổi thời gian: for + time → time + ago; since + mốc → in/on/last...'
      ]
    },
    {
      id: 'd3',
      badge: 'Dạng 3',
      color: '#fbcfe8',
      title: 'Câu hỏi thời gian: When did ...? / When was the last time ...? ↔ How long ...?',
      formulas: [
        { label: 'Quá khứ đơn (Khẳng định)', text: 'When did + S + V(bare)...?' },
        { label: '→ Hiện tại hoàn thành', text: 'How long + have/has + S + V3/ed...?' },
        { label: 'Quá khứ đơn (Lần cuối)', text: 'When was the last time + S + V2/ed...?' },
        { label: '→ Hiện tại hoàn thành', text: "How long + haven't/hasn't + S + V3/ed...?" }
      ],
      examples: [
        {
          from: 'When did he buy that car? (Anh ấy mua chiếc xe đó khi nào?)',
          to: 'How long has he had that car? (Anh ấy đã sở hữu chiếc xe đó bao lâu rồi?)'
        }
      ],
      notes: [
        'Chú ý động từ đặc biệt: When did he buy → How long has he had (sở hữu); When did they move into → How long have they lived in; When did you start learning → How long have you learned / been learning.',
        'Với "When was the last time...?" có thể dùng "How long haven\'t/hasn\'t + S + V3?" hoặc "How long is it / has it been since + S + last + V2?"'
      ]
    },
    {
      id: 'd4',
      badge: 'Dạng 4',
      color: '#ddd6fe',
      title: 'Lần đầu tiên (This is the first time) ↔ Chưa bao giờ trước đây (never ... before)',
      formulas: [
        { label: 'Mẫu 1', text: 'This is the first time + S + have/has + (ever) + V3/ed' },
        { label: 'Mẫu 2', text: 'S + have/has + never / not + V3/ed + ... + before' }
      ],
      examples: [
        {
          from: 'This is the first time I have seen him. (Đây là lần đầu tôi thấy anh ta.)',
          to: 'I have never seen him before. (Tôi chưa bao giờ thấy anh ta trước đây.)'
        }
      ],
      notes: [
        'Ghi nhớ nhóm từ phủ định / bán phủ định tương đương: Never = not = hardly = rarely = scarcely.',
        'Khi chuyển sang "This is the first time...", động từ phía sau luôn chia ở Hiện tại hoàn thành (khẳng định) và BỎ never/not/before.'
      ]
    },
    {
      id: 'd5',
      badge: 'Dạng 5',
      color: '#bbf7d0',
      title: 'Bắt đầu làm gì (started / began) ↔ Hiện tại hoàn thành (for / since)',
      formulas: [
        { label: 'Quá khứ đơn', text: 'S + started / began + V-ing / to-V + time + ago / past time' },
        { label: 'Hiện tại hoàn thành', text: 'S + have/has + V3/ed (hoặc been V-ing) + for/since + thời gian' }
      ],
      examples: [
        {
          from: 'I started / began studying English 3 years ago.',
          to: 'I have studied English for 3 years.'
        },
        {
          from: 'I started / began studying English yesterday.',
          to: 'I have studied English since yesterday.'
        }
      ],
      notes: [
        'Bỏ "started / began", lấy động từ chính theo sau đưa về cột 3 (V3/ed) hoặc dạng tiếp diễn (have/has been V-ing).',
        'Khi đổi ngược từ HTHT về "started / began": for + time → time + ago; since + giờ/năm → at + giờ / in + năm.'
      ]
    }
  ],
  gerund: [
    {
      id: 'g1',
      badge: 'Mục 1',
      color: '#bae6fd',
      title: 'Gerund (V-ing) làm Chủ ngữ & Tân ngữ',
      points: [
        'Làm Chủ ngữ (động từ chính luôn chia SỐ ÍT): V-ing + V(số ít)... → VD: Reading books before bedtime IS very relaxing. / Learning foreign languages IS useful.',
        'Viết lại câu: It is + adj + to-V  ⇔  V-ing + is + adj.',
        'Dạng phủ định của Gerund: đặt NOT ngay trước V-ing → not + V-ing (VD: Would you mind not making noise?).'
      ]
    },
    {
      id: 'g2',
      badge: 'Mục 2',
      color: '#fde68a',
      title: 'Sau Giới từ & Cụm động từ kết thúc bằng "to" là giới từ',
      points: [
        'Sau mọi giới từ (in, on, at, of, for, about, without, before, after, by, instead of, from...): luôn dùng V-ing.',
        'Cụm tính từ + giới từ + V-ing: be interested in, be fond of, be keen on, be good/bad at, be excited about, be tired of, be famous for.',
        'Cụm động từ + giới từ + V-ing: apologize (to sb) for, thank sb for, accuse sb of, insist on, succeed in, dream of, prevent/stop sb from, congratulate sb on.',
        'BẪY HAY GẶP — "to" là GIỚI TỪ nên + V-ing: look forward to, be/get used to, be accustomed to, object to, be opposed to, be addicted to, devote/dedicate ... to.'
      ]
    },
    {
      id: 'g3',
      badge: 'Mục 3',
      color: '#bbf7d0',
      title: 'Sau Động từ & Cấu trúc cố định bắt buộc + V-ing',
      points: [
        'Động từ + V-ing: enjoy, mind, avoid, suggest, finish, practice, keep, consider, admit, deny, imagine, postpone, delay, risk, miss, dislike, detest, fancy, quit, recommend, spend/waste (time/money).',
        'Cấu trúc đặc biệt + V-ing: It\'s no use / It\'s no good + V-ing; There\'s no point (in) + V-ing; can\'t help / can\'t stand / can\'t bear + V-ing; be worth + V-ing; be busy + V-ing; feel like + V-ing; have difficulty/trouble (in) + V-ing.'
      ]
    },
    {
      id: 'g4',
      badge: 'Mục 4',
      color: '#fbcfe8',
      title: 'Phân biệt V-ing vs to-V (Đổi nghĩa) & Perfect Gerund (having + V3)',
      points: [
        'remember / forget + V-ing (nhớ/quên việc ĐÃ làm) ≠ + to-V (nhớ/quên PHẢI làm).',
        'stop + V-ing (dừng hẳn thói quen/việc đang làm) ≠ + to-V (dừng lại ĐỂ làm việc khác).',
        'try + V-ing (thử làm xem kết quả) ≠ + to-V (cố gắng làm).',
        'regret + V-ing (hối tiếc đã làm trong quá khứ) ≠ + to-V (lấy làm tiếc phải thông báo).',
        'need + V-ing (nghĩa bị động = need to be V3) ≠ + to-V (nghĩa chủ động).',
        'Perfect Gerund (having + V3/ed / not having + V3/ed): nhấn mạnh hành động đã xảy ra TRƯỚC động từ chính (thường sau deny, admit, regret, remember, apologize for, thank ... for, accuse ... of).'
      ]
    }
  ]
};

const ENG_EXERCISES = [
  // =========================================================================
  // PHẦN 1: 5 DẠNG CHUYỂN ĐỔI QUÁ KHỨ ĐƠN ↔ HIỆN TẠI HOÀN THÀNH (30 CÂU)
  // =========================================================================

  // --- DẠNG 1 (6 câu) ---
  {
    id: 'eng-t1-01',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'I received his letter a week ago.',
    starter: 'I have ...',
    answer: 'I have received his letter for a week.',
    acceptedAnswers: [
      'I have received his letter for a week',
      'I have received his letter for one week'
    ],
    formula: 'S + V2 + time + ago  →  S + have/has + V3 + for + time',
    hint: 'Đổi "received" sang "have received" và đổi "a week ago" thành "for a week".',
    explanation: 'Áp dụng đúng công thức Dạng 1: bỏ "ago", thêm "for" trước khoảng thời gian "a week", chia động từ sang Hiện tại hoàn thành "have received".'
  },
  {
    id: 'eng-t1-02',
    section: 'transform',
    category: 'dang1',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành dùng động từ gợi ý.',
    original: 'They moved to Da Nang five years ago.',
    starter: 'They have lived ...',
    answer: 'They have lived in Da Nang for five years.',
    acceptedAnswers: [
      'They have lived in Da Nang for five years',
      'They have lived in Da Nang for 5 years',
      'They have been living in Da Nang for five years',
      'They have been living in Da Nang for 5 years'
    ],
    formula: 'S + moved to + place + time + ago  →  S + have/has lived in + place + for + time',
    hint: 'Chú ý giới từ đi với "live" là "in Da Nang", và "five years ago" → "for five years".',
    explanation: 'Động từ "moved to" (chuyển đến — hành động tức thời) chuyển sang "have lived in" (đã sống ở — trạng thái kéo dài) kết hợp "for five years".'
  },
  {
    id: 'eng-t1-03',
    section: 'transform',
    category: 'dang1',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'She bought this laptop in 2023.',
    starter: 'She has had ...',
    answer: 'She has had this laptop since 2023.',
    acceptedAnswers: [
      'She has had this laptop since 2023'
    ],
    formula: 'S + bought + O + in + mốc năm  →  S + have/has had + O + since + mốc năm',
    hint: 'Với mốc thời gian "in 2023", ta thay "in" bằng "since".',
    explanation: '"bought" (mua) → "has had" (đã sở hữu). Vì "2023" là mốc thời gian cụ thể nên dùng "since 2023" (bỏ "in").'
  },
  {
    id: 'eng-t1-04',
    section: 'transform',
    category: 'dang1',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'We met each other when we were in grade 10.',
    starter: 'We have known ...',
    answer: 'We have known each other since we were in grade 10.',
    acceptedAnswers: [
      'We have known each other since we were in grade 10',
      'We have known each other since grade 10'
    ],
    formula: 'S + met + when + mệnh đề QKĐ  →  S + have/has known + since + mệnh đề QKĐ',
    hint: 'Thay liên từ "when" bằng "since" và giữ nguyên mệnh đề Quá khứ đơn phía sau.',
    explanation: '"met" (gặp lần đầu) chuyển sang "have known" (đã quen biết). "when we were in grade 10" là mốc thời gian nên thay "when" bằng "since".'
  },
  {
    id: 'eng-t1-05',
    section: 'transform',
    category: 'dang1',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chuyển ngược từ Hiện tại hoàn thành sang Quá khứ đơn.',
    original: 'My parents have been married for twenty years.',
    starter: 'My parents got married ...',
    answer: 'My parents got married twenty years ago.',
    acceptedAnswers: [
      'My parents got married twenty years ago',
      'My parents got married 20 years ago'
    ],
    formula: 'S + have/has been married + for + time  →  S + got married + time + ago',
    hint: 'Bỏ "for" và thêm "ago" vào cuối khoảng thời gian.',
    explanation: 'Viết ngược Dạng 1: "have been married" (trạng thái đã kết hôn) → "got married" (hành động kết hôn ở QKĐ), "for twenty years" → "twenty years ago".'
  },
  {
    id: 'eng-t1-06',
    section: 'transform',
    category: 'dang1',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'Tom became a software engineer three years ago.',
    starter: 'Tom has been ...',
    answer: 'Tom has been a software engineer for three years.',
    acceptedAnswers: [
      'Tom has been a software engineer for three years',
      'Tom has been a software engineer for 3 years'
    ],
    formula: 'S + became + N + time + ago  →  S + have/has been + N + for + time',
    hint: '"became" đổi thành "has been", "three years ago" đổi thành "for three years".',
    explanation: 'Hành động trở thành ("became") cách đây 3 năm tương đương với trạng thái đã là kỹ sư phần mềm được 3 năm ("has been ... for three years").'
  },

  // --- DẠNG 2 (6 câu) ---
  {
    id: 'eng-t2-01',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành phủ định.',
    original: 'The last time I saw Mai was three years ago.',
    starter: "I haven't ...",
    answer: "I haven't seen Mai for three years.",
    acceptedAnswers: [
      "I haven't seen Mai for three years",
      "I haven't seen Mai for 3 years"
    ],
    formula: "The last time + S + V2 + was + time + ago  →  S + haven't/hasn't + V3 + for + time",
    hint: 'V3 của "saw" là "seen", và "three years ago" đổi thành "for three years".',
    explanation: 'Áp dụng trực tiếp Dạng 2: câu nói về lần cuối cùng gặp Mai cách đây 3 năm → Tôi đã KHÔNG gặp Mai được 3 năm rồi ("haven\'t seen ... for three years").'
  },
  {
    id: 'eng-t2-02',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành phủ định.',
    original: 'She last visited her grandparents two months ago.',
    starter: "She hasn't ...",
    answer: "She hasn't visited her grandparents for two months.",
    acceptedAnswers: [
      "She hasn't visited her grandparents for two months",
      "She hasn't visited her grandparents for 2 months"
    ],
    formula: "S + last + V2 + time + ago  →  S + haven't/hasn't + V3 + for + time",
    hint: 'Bỏ "last", chia "hasn\'t visited" và đổi "two months ago" → "for two months".',
    explanation: 'Mẫu 2 của Dạng 2: "S + last + V2 + time + ago" chuyển thành "S + hasn\'t + V3 + for + time".'
  },
  {
    id: 'eng-t2-03',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành phủ định.',
    original: "It's six months since we last went to the cinema.",
    starter: "We haven't ...",
    answer: "We haven't been to the cinema for six months.",
    acceptedAnswers: [
      "We haven't been to the cinema for six months",
      "We haven't gone to the cinema for six months",
      "We haven't been to the cinema for 6 months",
      "We haven't gone to the cinema for 6 months"
    ],
    formula: "It's + time + since + S + last + V2  →  S + haven't/hasn't + V3 + for + time",
    hint: 'Chuyển "went to" thành "haven\'t been to" (hoặc "haven\'t gone to") + "for six months".',
    explanation: 'Mẫu 1 của Dạng 2: đã 6 tháng kể từ lần cuối chúng tôi đi xem phim = chúng tôi đã không đi xem phim được 6 tháng rồi.'
  },
  {
    id: 'eng-t2-04',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng cấu trúc "The last time".',
    original: "I haven't eaten Pho since last Sunday.",
    starter: 'The last time ...',
    answer: 'The last time I ate Pho was last Sunday.',
    acceptedAnswers: [
      'The last time I ate Pho was last Sunday'
    ],
    formula: "S + haven't/hasn't + V3 + since + past time  →  The last time + S + V2 + was + past time",
    hint: 'Đưa "eaten" về V2 ("ate"), bỏ "not" và "since", nối với mốc thời gian bằng "was".',
    explanation: 'Viết ngược Dạng 2 sang mẫu "The last time + S + V2 + was + mốc quá khứ". V2 của eat là ate.'
  },
  {
    id: 'eng-t2-05',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng cấu trúc "It\'s ... since ...".',
    original: "He hasn't played football for four years.",
    starter: "It's ...",
    answer: "It's four years since he last played football.",
    acceptedAnswers: [
      "It's four years since he last played football",
      "It's four years since he played football",
      "It's 4 years since he last played football",
      "It's 4 years since he played football",
      "It has been four years since he last played football",
      "It has been four years since he played football",
      "It has been 4 years since he last played football",
      "It has been 4 years since he played football"
    ],
    formula: "S + haven't/hasn't + V3 + for + time  →  It's + time + since + S + (last) + V2",
    hint: 'Đưa "four years" lên sau "It\'s", nối bằng "since" rồi chia mệnh đề sau ở QKĐ khẳng định.',
    explanation: 'Lưu ý: sau "since" dùng Quá khứ đơn khẳng định ("he last played" hoặc "he played"), tuyệt đối không giữ "not".'
  },
  {
    id: 'eng-t2-06',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "S + last + V2".',
    original: "They haven't written to each other since 2021.",
    starter: 'They last ...',
    answer: 'They last wrote to each other in 2021.',
    acceptedAnswers: [
      'They last wrote to each other in 2021'
    ],
    formula: "S + haven't/hasn't + V3 + since + năm  →  S + last + V2 + in + năm",
    hint: 'V2 của "written" là "wrote", và đổi "since 2021" thành "in 2021".',
    explanation: 'Với mốc năm cụ thể trong quá khứ (2021), khi chuyển từ HTHT ("since 2021") về QKĐ phải dùng giới từ "in 2021".'
  },

  // --- DẠNG 3 (6 câu) ---
  {
    id: 'eng-t3-01',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Cơ bản',
    instruction: 'Viết lại câu hỏi dùng "How long".',
    original: 'When did he buy that car?',
    starter: 'How long ...',
    answer: 'How long has he had that car?',
    acceptedAnswers: [
      'How long has he had that car',
      'How long has he owned that car'
    ],
    formula: 'When did + S + buy + O?  →  How long + have/has + S + had + O?',
    hint: 'Nhớ đổi động từ "buy" thành "had" (hoặc "owned") khi hỏi về thời gian sở hữu!',
    explanation: 'Áp dụng đúng ví dụ trọng tâm Dạng 3: "buy" chỉ hành động mua tại một thời điểm, còn hỏi "bao lâu rồi" phải dùng "has he had" (đã sở hữu).'
  },
  {
    id: 'eng-t3-02',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Cơ bản',
    instruction: 'Viết lại câu hỏi dùng "How long".',
    original: 'When did you start learning English?',
    starter: 'How long ...',
    answer: 'How long have you learned English?',
    acceptedAnswers: [
      'How long have you learned English',
      'How long have you learnt English',
      'How long have you been learning English'
    ],
    formula: 'When did + S + start + V-ing?  →  How long + have/has + S + V3 / been V-ing?',
    hint: 'Bỏ "start", đưa động từ "learn" về HTHT (hoặc HTHT tiếp diễn).',
    explanation: 'Hỏi "bắt đầu học khi nào" tương đương với "đã học được bao lâu rồi" → "How long have you learned / learnt / been learning English?".'
  },
  {
    id: 'eng-t3-03',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu hỏi dùng "How long".',
    original: 'When did they move into this apartment?',
    starter: 'How long ...',
    answer: 'How long have they lived in this apartment?',
    acceptedAnswers: [
      'How long have they lived in this apartment',
      'How long have they been living in this apartment'
    ],
    formula: 'When did + S + move into ...?  →  How long + have/has + S + lived in ...?',
    hint: 'Đổi "move into" thành "lived in" (hoặc "been living in").',
    explanation: 'Hỏi thời điểm chuyển vào căn hộ ("move into") chuyển sang câu hỏi khoảng thời gian sinh sống ("have they lived in").'
  },
  {
    id: 'eng-t3-04',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu hỏi dùng "How long" (mẫu lần cuối).',
    original: 'When was the last time you saw Minh?',
    starter: 'How long ...',
    answer: "How long haven't you seen Minh?",
    acceptedAnswers: [
      "How long haven't you seen Minh",
      'How long is it since you last saw Minh',
      'How long has it been since you last saw Minh'
    ],
    formula: "When was the last time + S + V2?  →  How long + haven't/hasn't + S + V3?",
    hint: 'Dùng trợ động từ phủ định "haven\'t" + chủ ngữ + V3 ("seen").',
    explanation: 'Mẫu 2 của Dạng 3: "When was the last time + S + V2?" → "How long + haven\'t/hasn\'t + S + V3?" (Bạn đã không gặp Minh bao lâu rồi?).'
  },
  {
    id: 'eng-t3-05',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Vận dụng',
    instruction: 'Viết lại câu hỏi dùng "How long" (mẫu lần cuối).',
    original: 'When was the last time it rained in this region?',
    starter: 'How long ...',
    answer: "How long hasn't it rained in this region?",
    acceptedAnswers: [
      "How long hasn't it rained in this region",
      'How long is it since it last rained in this region',
      'How long has it been since it last rained in this region'
    ],
    formula: "When was the last time + S + V2?  →  How long + haven't/hasn't + S + V3?",
    hint: 'Chủ ngữ là "it" nên dùng "hasn\'t it rained".',
    explanation: 'Áp dụng mẫu 2 của Dạng 3 với chủ ngữ ngôi thứ 3 số ít "it" → "How long hasn\'t it rained in this region?".'
  },
  {
    id: 'eng-t3-06',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Vận dụng',
    instruction: 'Viết ngược lại câu hỏi dùng "When did ...?".',
    original: 'How long have your parents known each other?',
    starter: 'When did ...',
    answer: 'When did your parents first meet each other?',
    acceptedAnswers: [
      'When did your parents first meet each other',
      'When did your parents meet each other',
      'When did your parents first meet',
      'When did your parents meet'
    ],
    formula: 'How long + have/has + S + known ...?  →  When did + S + (first) meet ...?',
    hint: 'Trạng thái "known" chuyển về hành động bắt đầu quen ở QKĐ là "(first) meet".',
    explanation: 'Ngược lại với cặp met → have known, khi đổi từ "How long have ... known" sang "When did ..." ta dùng động từ nguyên mẫu "(first) meet".'
  },

  // --- DẠNG 4 (6 câu) ---
  {
    id: 'eng-t4-01',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Cơ bản',
    instruction: 'Viết lại câu dùng "never ... before".',
    original: 'This is the first time I have seen him.',
    starter: 'I have never ...',
    answer: 'I have never seen him before.',
    acceptedAnswers: [
      'I have never seen him before'
    ],
    formula: 'This is the first time + S + have/has + V3  →  S + have/has + never + V3 + ... + before',
    hint: 'Thêm "never" sau "have" và thêm "before" ở cuối câu.',
    explanation: 'Áp dụng đúng công thức Dạng 4: Đây là lần đầu tôi thấy anh ta = Tôi chưa bao giờ thấy anh ta trước đây ("have never seen him before").'
  },
  {
    id: 'eng-t4-02',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Cơ bản',
    instruction: 'Viết lại câu dùng "never ... before".',
    original: 'This is the first time Lan has visited Ha Long Bay.',
    starter: 'Lan has never ...',
    answer: 'Lan has never visited Ha Long Bay before.',
    acceptedAnswers: [
      'Lan has never visited Ha Long Bay before'
    ],
    formula: 'This is the first time + S + has + V3  →  S + has + never + V3 + ... + before',
    hint: 'Giữ nguyên "has" + "never visited Ha Long Bay" + "before".',
    explanation: 'Chuyển từ cấu trúc khẳng định "This is the first time..." sang phủ định với "never ... before".'
  },
  {
    id: 'eng-t4-03',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "This is the first time".',
    original: 'My brother has never driven a car before.',
    starter: 'This is the first time ...',
    answer: 'This is the first time my brother has driven a car.',
    acceptedAnswers: [
      'This is the first time my brother has driven a car',
      'This is the first time my brother has ever driven a car'
    ],
    formula: 'S + have/has + never + V3 + before  →  This is the first time + S + have/has + (ever) + V3',
    hint: 'Bỏ "never" và "before", giữ nguyên thì HTHT khẳng định "has driven".',
    explanation: 'Khi đổi sang "This is the first time...", phải bỏ hoàn toàn yếu tố phủ định ("never") và từ "before" ở cuối câu.'
  },
  {
    id: 'eng-t4-04',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "This is the first time".',
    original: "We haven't tried Japanese ramen before.",
    starter: 'This is the first time ...',
    answer: 'This is the first time we have tried Japanese ramen.',
    acceptedAnswers: [
      'This is the first time we have tried Japanese ramen',
      'This is the first time we have ever tried Japanese ramen'
    ],
    formula: "S + haven't/hasn't + V3 + before  →  This is the first time + S + have/has + V3",
    hint: 'Đổi "haven\'t tried" thành "have tried" và bỏ "before".',
    explanation: 'Vì "not" tương đương "never" trong Dạng 4, ta bỏ "not" và "before" khi viết lại với "This is the first time...".'
  },
  {
    id: 'eng-t4-05',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "This is the first time".',
    original: 'I have never read such an interesting novel before.',
    starter: 'This is the first time ...',
    answer: 'This is the first time I have read such an interesting novel.',
    acceptedAnswers: [
      'This is the first time I have read such an interesting novel',
      'This is the first time I have ever read such an interesting novel'
    ],
    formula: 'S + have/has + never + V3 + such a/an + adj + N + before  →  This is the first time + S + have/has + V3 + such a/an + adj + N',
    hint: 'Giữ nguyên cụm "such an interesting novel", bỏ "never" và "before".',
    explanation: 'Biến thể nâng cao rất hay gặp trong đề thi 11: giữ nguyên cụm danh từ "such an interesting novel", đưa về thể khẳng định "I have read".'
  },
  {
    id: 'eng-t4-06',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng phủ định "haven\'t ... before".',
    original: 'This is the first time they have attended an international conference.',
    starter: "They haven't ...",
    answer: "They haven't attended an international conference before.",
    acceptedAnswers: [
      "They haven't attended an international conference before",
      "They haven't ever attended an international conference before"
    ],
    formula: "This is the first time + S + have/has + V3  →  S + haven't/hasn't + V3 + ... + before",
    hint: 'Dùng "haven\'t attended" và đừng quên thêm "before" ở cuối câu!',
    explanation: 'Theo ghi chú Dạng 4 (Never = not = hardly = rarely = scarcely), ta dùng "haven\'t attended ... before" tương đương "have never attended ... before".'
  },

  // --- DẠNG 5 (6 câu) ---
  {
    id: 'eng-t5-01',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành.',
    original: 'I started studying English 3 years ago.',
    starter: 'I have ...',
    answer: 'I have studied English for 3 years.',
    acceptedAnswers: [
      'I have studied English for 3 years',
      'I have studied English for three years',
      'I have been studying English for 3 years',
      'I have been studying English for three years'
    ],
    formula: 'S + started/began + V-ing + time + ago  →  S + have/has + V3 / been V-ing + for + time',
    hint: 'Bỏ "started", đổi "studying" → "studied" (hoặc "been studying") và "3 years ago" → "for 3 years".',
    explanation: 'Áp dụng đúng ví dụ 1 Dạng 5 trong ảnh: bỏ "started", đưa động từ chính "study" sang HTHT "have studied" + "for 3 years".'
  },
  {
    id: 'eng-t5-02',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành.',
    original: 'I began studying English yesterday.',
    starter: 'I have ...',
    answer: 'I have studied English since yesterday.',
    acceptedAnswers: [
      'I have studied English since yesterday',
      'I have been studying English since yesterday'
    ],
    formula: 'S + started/began + V-ing + past time  →  S + have/has + V3 / been V-ing + since + past time',
    hint: 'Vì "yesterday" là mốc thời gian nên dùng "since yesterday".',
    explanation: 'Áp dụng đúng ví dụ 2 Dạng 5 trong ảnh: bỏ "began", chuyển "studying" → "have studied" và thêm "since" trước mốc thời gian "yesterday".'
  },
  {
    id: 'eng-t5-03',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành.',
    original: 'Nam began to play the guitar in 2022.',
    starter: 'Nam has ...',
    answer: 'Nam has played the guitar since 2022.',
    acceptedAnswers: [
      'Nam has played the guitar since 2022',
      'Nam has been playing the guitar since 2022'
    ],
    formula: 'S + began + to-V + in + năm  →  S + have/has + V3 / been V-ing + since + năm',
    hint: 'Bỏ "began to", chia "has played" (hoặc "has been playing") và đổi "in 2022" → "since 2022".',
    explanation: 'Dù sau started/began là V-ing hay to-V, khi chuyển sang HTHT đều bỏ started/began và chia động từ chính với "since 2022".'
  },
  {
    id: 'eng-t5-04',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành.',
    original: 'She started collecting vintage stamps when she was twelve.',
    starter: 'She has ...',
    answer: 'She has collected vintage stamps since she was twelve.',
    acceptedAnswers: [
      'She has collected vintage stamps since she was twelve',
      'She has collected vintage stamps since she was 12',
      'She has been collecting vintage stamps since she was twelve',
      'She has been collecting vintage stamps since she was 12'
    ],
    formula: 'S + started + V-ing + when + mệnh đề QKĐ  →  S + have/has + V3 + since + mệnh đề QKĐ',
    hint: 'Đổi "started collecting" → "has collected" và thay "when" bằng "since".',
    explanation: 'Mệnh đề "when she was twelve" chỉ mốc thời gian bắt đầu → thay "when" bằng "since" và giữ nguyên thì QKĐ trong mệnh đề sau "since".'
  },
  {
    id: 'eng-t5-05',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Vận dụng',
    instruction: 'Chuyển ngược từ Hiện tại hoàn thành về "started".',
    original: 'They have worked at that hospital for eight years.',
    starter: 'They started ...',
    answer: 'They started working at that hospital eight years ago.',
    acceptedAnswers: [
      'They started working at that hospital eight years ago',
      'They started to work at that hospital eight years ago',
      'They started working at that hospital 8 years ago',
      'They started to work at that hospital 8 years ago'
    ],
    formula: 'S + have/has + V3 + for + time  →  S + started + V-ing / to-V + time + ago',
    hint: 'Sau "started" dùng V-ing ("working") hoặc to-V ("to work"), đổi "for eight years" → "eight years ago".',
    explanation: 'Viết ngược Dạng 5: "have worked" → "started working / to work", bỏ "for" và thêm "ago" vào cuối câu.'
  },
  {
    id: 'eng-t5-06',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Vận dụng',
    instruction: 'Chuyển ngược từ Hiện tại hoàn thành về "began".',
    original: "It has rained heavily since 7 o'clock this morning.",
    starter: 'It began ...',
    answer: "It began raining heavily at 7 o'clock this morning.",
    acceptedAnswers: [
      "It began raining heavily at 7 o'clock this morning",
      "It began to rain heavily at 7 o'clock this morning",
      "It began raining heavily at seven o'clock this morning",
      "It began to rain heavily at seven o'clock this morning"
    ],
    formula: 'S + have/has + V3 + since + giờ  →  S + began + V-ing / to-V + at + giờ',
    hint: 'Chú ý: mốc giờ "since 7 o\'clock" khi về QKĐ phải đổi "since" thành giới từ "at"!',
    explanation: 'Điểm dễ mất điểm: với giờ cụ thể, HTHT dùng "since 7 o\'clock", còn QKĐ dùng "at 7 o\'clock". Sau "began" dùng "raining" hoặc "to rain" đều đúng.'
  },

  // =========================================================================
  // PHẦN 2: GERUND — DANH ĐỘNG TỪ (30 CÂU TỰ LUẬN)
  // =========================================================================

  // --- DẠNG A: CHIA DẠNG ĐÚNG CỦA ĐỘNG TỪ (12 câu) ---
  {
    id: 'eng-g1-01',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (chỉ cần gõ phần động từ đã chia).',
    original: 'My younger sister enjoys (listen) ________ to acoustic music in her free time.',
    starter: '',
    answer: 'listening',
    acceptedAnswers: ['listening'],
    formula: 'enjoy + V-ing (thích làm gì)',
    hint: 'Động từ "enjoy" luôn theo sau bởi danh động từ (V-ing).',
    explanation: '"enjoy" thuộc nhóm động từ bắt buộc theo sau là V-ing → "listening".'
  },
  {
    id: 'eng-g1-02',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: '(Do) ________ morning exercise every day is very good for your health.',
    starter: '',
    answer: 'Doing',
    acceptedAnswers: ['Doing', 'doing'],
    formula: 'V-ing (làm Chủ ngữ) + V(số ít)...',
    hint: 'Động từ đứng đầu câu làm chủ ngữ (có động từ chính "is" phía sau) phải ở dạng V-ing.',
    explanation: 'Gerund ("Doing morning exercise every day") đóng vai trò làm Chủ ngữ cho động từ số ít "is".'
  },
  {
    id: 'eng-g1-03',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: "Are you interested in (join) ________ our school's volunteer club this semester?",
    starter: '',
    answer: 'joining',
    acceptedAnswers: ['joining'],
    formula: 'be interested in + V-ing (hứng thú với việc gì)',
    hint: 'Sau giới từ "in" luôn dùng V-ing.',
    explanation: '"in" là giới từ, theo sau giới từ động từ luôn chia ở dạng danh động từ V-ing → "joining".'
  },
  {
    id: 'eng-g1-04',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'You should avoid (eat) ________ too much fast food late at night.',
    starter: '',
    answer: 'eating',
    acceptedAnswers: ['eating'],
    formula: 'avoid + V-ing (tránh làm gì)',
    hint: '"avoid" đi với V-ing hay to-V?',
    explanation: 'Động từ "avoid" (tránh) bắt buộc theo sau là Gerund (V-ing) → "eating".'
  },
  {
    id: 'eng-g1-05',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (cẩn thận bẫy "to"!).',
    original: 'We are really looking forward to (meet) ________ you at the airport tomorrow.',
    starter: '',
    answer: 'meeting',
    acceptedAnswers: ['meeting'],
    formula: 'look forward to + V-ing (mong chờ làm gì)',
    hint: '"to" trong "look forward to" là GIỚI TỪ, không phải to-infinitive!',
    explanation: 'Cụm "look forward to" có "to" là giới từ, vì vậy động từ theo sau bắt buộc là V-ing → "meeting".'
  },
  {
    id: 'eng-g1-06',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: "It's no use (try) ________ to persuade him; he has already made up his mind.",
    starter: '',
    answer: 'trying',
    acceptedAnswers: ['trying'],
    formula: "It's no use / It's no good + V-ing (thật vô ích khi làm gì)",
    hint: 'Sau cấu trúc cố định "It\'s no use" luôn dùng V-ing.',
    explanation: '"It\'s no use + V-ing" (vô ích khi làm gì) → "trying".'
  },
  {
    id: 'eng-g1-07',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Chia dạng phủ định của Gerund cho từ trong ngoặc.',
    original: 'Would you mind (not / make) ________ so much noise while I am studying?',
    starter: '',
    answer: 'not making',
    acceptedAnswers: ['not making'],
    formula: 'Would you mind + (not) + V-ing? (Bạn có phiền không làm gì?)',
    hint: 'Phủ định của Gerund đặt "not" ngay trước V-ing (nhớ bỏ "e" cuối "make" trước khi thêm -ing).',
    explanation: '"mind + V-ing" và dạng phủ định của danh động từ là "not + V-ing" → "not making".'
  },
  {
    id: 'eng-g1-08',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (phân biệt V-ing và to-V).',
    original: 'My father stopped (smoke) ________ five years ago because of his health.',
    starter: '',
    answer: 'smoking',
    acceptedAnswers: ['smoking'],
    formula: 'stop + V-ing (bỏ hẳn / dừng việc đang làm) ≠ stop + to-V (dừng lại để làm việc khác)',
    hint: 'Ngữ cảnh "vì sức khỏe" → bỏ hẳn thói quen hút thuốc.',
    explanation: '"stop + V-ing" nghĩa là từ bỏ hẳn một thói quen/hành động ("stopped smoking" = đã bỏ hút thuốc).'
  },
  {
    id: 'eng-g1-09',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (phân biệt V-ing và to-V).',
    original: 'I clearly remember (lock) ________ the front door before we left the house.',
    starter: '',
    answer: 'locking',
    acceptedAnswers: ['locking', 'having locked'],
    formula: 'remember + V-ing (nhớ việc ĐÃ làm) ≠ remember + to-V (nhớ PHẢI làm)',
    hint: '"before we left the house" cho thấy hành động khóa cửa ĐÃ xảy ra trong quá khứ.',
    explanation: 'Nhớ rõ một việc đã làm trong quá khứ dùng "remember + V-ing" (hoặc "having + V3") → "locking".'
  },
  {
    id: 'eng-g1-10',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'After living in Hanoi for two years, Minh is used to (drive) ________ in heavy traffic.',
    starter: '',
    answer: 'driving',
    acceptedAnswers: ['driving'],
    formula: 'be / get used to + V-ing (quen với việc gì) ≠ used to + V(bare) (đã từng làm gì)',
    hint: 'Có động từ to-be ("is used to") → quen với việc gì → + V-ing!',
    explanation: 'Phân biệt kỹ: "used to + V" (đã từng), còn "be/get used to + V-ing" (quen với việc gì) → "driving".'
  },
  {
    id: 'eng-g1-11',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Perfect Gerund)',
    catColor: '#ddd6fe',
    level: 'Vận dụng',
    instruction: 'Chia động từ ở dạng Danh động từ hoàn thành (Perfect Gerund: having + V3/ed).',
    original: "The boy denied (break) ________ his neighbor's window yesterday.",
    starter: '',
    answer: 'having broken',
    acceptedAnswers: ['having broken'],
    formula: 'deny + having + V3/ed (phủ nhận đã làm gì trước đó)',
    hint: 'V3 của "break" là "broken". Ghép với "having"!',
    explanation: 'Perfect Gerund ("having broken") sau "denied" nhấn mạnh hành động làm vỡ cửa kính đã xảy ra trước lúc cậu bé phủ nhận.'
  },
  {
    id: 'eng-g1-12',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'This historical museum is definitely worth (visit) ________ when you come to Hue.',
    starter: '',
    answer: 'visiting',
    acceptedAnswers: ['visiting'],
    formula: 'be worth + V-ing (đáng để làm gì)',
    hint: 'Cấu trúc "be worth" luôn theo sau bởi V-ing.',
    explanation: '"be worth + V-ing" (đáng để tham quan) luôn dùng dạng chủ động V-ing → "visiting".'
  },

  // --- DẠNG B: VIẾT LẠI CÂU DÙNG GERUND (12 câu) ---
  {
    id: 'eng-g2-01',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sử dụng Gerund làm chủ ngữ.',
    original: 'It is very relaxing to read books before bedtime.',
    starter: 'Reading ...',
    answer: 'Reading books before bedtime is very relaxing.',
    acceptedAnswers: [
      'Reading books before bedtime is very relaxing'
    ],
    formula: 'It is + adj + to-V  →  V-ing + is + adj',
    hint: 'Đưa cụm "Reading books before bedtime" lên làm chủ ngữ rồi theo sau bằng "is very relaxing".',
    explanation: 'Chuyển cấu trúc chủ ngữ giả "It is + adj + to-V" sang chủ ngữ là Danh động từ (V-ing) đi kèm động từ số ít "is".'
  },
  {
    id: 'eng-g2-02',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu đề nghị dùng "suggested + V-ing".',
    original: '"Why don\'t we organize a clean-up day this Sunday?" said Hoa.',
    starter: 'Hoa suggested ...',
    answer: 'Hoa suggested organizing a clean-up day this Sunday.',
    acceptedAnswers: [
      'Hoa suggested organizing a clean-up day this Sunday',
      'Hoa suggested organising a clean-up day this Sunday',
      'Hoa suggested organizing a clean-up day that Sunday',
      'Hoa suggested organising a clean-up day that Sunday'
    ],
    formula: '"Why don\'t we / Let\'s + V?"  →  S + suggested + V-ing',
    hint: 'Sau "suggested" dùng ngay động từ thêm -ing ("organizing").',
    explanation: 'Câu gợi ý rủ cùng làm ("Why don\'t we...") tường thuật bằng cấu trúc "S + suggested + V-ing".'
  },
  {
    id: 'eng-g2-03',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu dùng "be fond of + V-ing".',
    original: 'My grandmother likes growing vegetables in her small garden.',
    starter: 'My grandmother is fond of ...',
    answer: 'My grandmother is fond of growing vegetables in her small garden.',
    acceptedAnswers: [
      'My grandmother is fond of growing vegetables in her small garden'
    ],
    formula: 'S + like(s) + V-ing  →  S + be fond of + V-ing',
    hint: 'Giữ nguyên cụm "growing vegetables in her small garden" sau giới từ "of".',
    explanation: '"be fond of + V-ing" đồng nghĩa với "like / enjoy + V-ing" (thích làm gì).'
  },
  {
    id: 'eng-g2-04',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "spend + time + V-ing".',
    original: 'It took Phong two hours to finish his English essay.',
    starter: 'Phong spent ...',
    answer: 'Phong spent two hours finishing his English essay.',
    acceptedAnswers: [
      'Phong spent two hours finishing his English essay',
      'Phong spent 2 hours finishing his English essay'
    ],
    formula: 'It takes/took + sb + time + to-V  →  S + spend(s)/spent + time + V-ing',
    hint: 'Sau "spent two hours", đổi "to finish" thành "finishing".',
    explanation: 'Cặp chuyển đổi siêu phổ biến: "It took sb + time + to-V" ⇔ "S + spent + time + V-ing".'
  },
  {
    id: 'eng-g2-05',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "look forward to + V-ing".',
    original: 'I am very excited to travel to Da Lat with my classmates next month.',
    starter: 'I look forward to ...',
    answer: 'I look forward to travelling to Da Lat with my classmates next month.',
    acceptedAnswers: [
      'I look forward to travelling to Da Lat with my classmates next month',
      'I look forward to traveling to Da Lat with my classmates next month',
      'I am looking forward to travelling to Da Lat with my classmates next month',
      'I am looking forward to traveling to Da Lat with my classmates next month'
    ],
    formula: 'be excited to-V  →  look forward to + V-ing',
    hint: 'Đổi "to travel" thành "travelling" (hoặc "traveling" theo Anh-Mỹ).',
    explanation: '"look forward to" + V-ing diễn tả sự mong chờ hào hứng. Cả "travelling" (Anh-Anh) và "traveling" (Anh-Mỹ) đều chính xác.'
  },
  {
    id: 'eng-g2-06',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "feel like + V-ing".',
    original: 'Do you want to go out for a cup of milk tea tonight?',
    starter: 'Do you feel like ...',
    answer: 'Do you feel like going out for a cup of milk tea tonight?',
    acceptedAnswers: [
      'Do you feel like going out for a cup of milk tea tonight'
    ],
    formula: 'want + to-V  →  feel like + V-ing (thấy thích / muốn làm gì)',
    hint: 'Thay "want to go out" bằng "feel like going out".',
    explanation: 'Cấu trúc "feel like + V-ing" mang nghĩa "muốn / có hứng làm gì" tương đương "want to-V".'
  },
  {
    id: 'eng-g2-07',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "have difficulty (in) + V-ing".',
    original: 'She found it difficult to pronounce some English words correctly.',
    starter: 'She had difficulty ...',
    answer: 'She had difficulty pronouncing some English words correctly.',
    acceptedAnswers: [
      'She had difficulty pronouncing some English words correctly',
      'She had difficulty in pronouncing some English words correctly'
    ],
    formula: 'find it difficult + to-V  →  have difficulty (in) + V-ing',
    hint: 'Đổi "to pronounce" thành "(in) pronouncing".',
    explanation: 'Cấu trúc "have difficulty / trouble (in) + V-ing" diễn tả gặp khó khăn khi làm việc gì.'
  },
  {
    id: 'eng-g2-08',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "couldn\'t help + V-ing".',
    original: "When we watched that comedy, we couldn't stop laughing.",
    starter: "When we watched that comedy, we couldn't help ...",
    answer: "When we watched that comedy, we couldn't help laughing.",
    acceptedAnswers: [
      "When we watched that comedy, we couldn't help laughing"
    ],
    formula: "can't / couldn't stop + V-ing  →  can't / couldn't help + V-ing (không thể nhịn được)",
    hint: 'Thay "stop laughing" bằng "help laughing".',
    explanation: '"can\'t / couldn\'t help + V-ing" nghĩa là không thể kiềm chế / không thể nhịn được việc làm gì.'
  },
  {
    id: 'eng-g2-09',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Tường thuật lời xin lỗi dùng "apologized to sb for + V-ing / having V3".',
    original: '"I\'m sorry I arrived late for the meeting," Nam said to the teacher.',
    starter: 'Nam apologized to the teacher for ...',
    answer: 'Nam apologized to the teacher for arriving late for the meeting.',
    acceptedAnswers: [
      'Nam apologized to the teacher for arriving late for the meeting',
      'Nam apologised to the teacher for arriving late for the meeting',
      'Nam apologized to the teacher for having arrived late for the meeting',
      'Nam apologised to the teacher for having arrived late for the meeting'
    ],
    formula: 'apologize (to sb) for + V-ing / having + V3 (xin lỗi ai vì đã làm gì)',
    hint: 'Sau giới từ "for" dùng "arriving" hoặc Perfect Gerund "having arrived".',
    explanation: 'Câu tường thuật với danh động từ: "apologize to sb for + V-ing" (hoặc "having + V3" để nhấn mạnh việc đến muộn xảy ra trước).'
  },
  {
    id: 'eng-g2-10',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Tường thuật lời cảm ơn dùng "thanked sb for + V-ing / having V3".',
    original: '"Thank you for helping me solve this difficult problem," Linh said to Huy.',
    starter: 'Linh thanked Huy for ...',
    answer: 'Linh thanked Huy for helping her solve that difficult problem.',
    acceptedAnswers: [
      'Linh thanked Huy for helping her solve that difficult problem',
      'Linh thanked Huy for helping her solve this difficult problem',
      'Linh thanked Huy for having helped her solve that difficult problem',
      'Linh thanked Huy for having helped her solve this difficult problem'
    ],
    formula: 'thank sb for + V-ing / having + V3 (cảm ơn ai vì đã làm gì)',
    hint: 'Nhớ đổi đại từ "me" → "her" (và "this" → "that").',
    explanation: 'Trong câu tường thuật, đại từ "me" của Linh đổi thành "her"; sau "for" dùng "helping" hoặc "having helped".'
  },
  {
    id: 'eng-g2-11',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "prevented sb from + V-ing".',
    original: 'The heavy rain made it impossible for us to go camping.',
    starter: 'The heavy rain prevented ...',
    answer: 'The heavy rain prevented us from going camping.',
    acceptedAnswers: [
      'The heavy rain prevented us from going camping'
    ],
    formula: 'prevent / stop + sb + from + V-ing (ngăn cản ai làm gì)',
    hint: 'Ghép tân ngữ "us" + "from" + "going camping".',
    explanation: 'Cấu trúc "prevent someone from + V-ing" (ngăn cản ai làm gì) rất hay xuất hiện trong bài tự luận lớp 11.'
  },
  {
    id: 'eng-g2-12',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Perfect Gerund)',
    catColor: '#ddd6fe',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "regrets not + V-ing / not having + V3".',
    original: "He didn't review the grammar lessons carefully, and now he regrets it.",
    starter: 'He regrets not ...',
    answer: 'He regrets not reviewing the grammar lessons carefully.',
    acceptedAnswers: [
      'He regrets not reviewing the grammar lessons carefully',
      'He regrets not having reviewed the grammar lessons carefully'
    ],
    formula: 'regret + not + V-ing / not having + V3 (hối tiếc vì đã không làm gì)',
    hint: 'Đặt "not" trước "reviewing" (hoặc "having reviewed").',
    explanation: 'Hối tiếc về một việc đã không làm trong quá khứ dùng "regret not + V-ing" hoặc nhấn mạnh hơn bằng Perfect Gerund "regret not having + V3".'
  },

  // --- DẠNG C: NỐI CÂU & SỬA LỖI SAI DÙNG GERUND (6 câu) ---
  {
    id: 'eng-g3-01',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Nối câu (Gerund)',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Nối hai câu thành một câu hoàn chỉnh dùng "before + V-ing".',
    original: 'Wash your hands carefully. Then you have dinner.',
    starter: 'Wash your hands carefully before ...',
    answer: 'Wash your hands carefully before having dinner.',
    acceptedAnswers: [
      'Wash your hands carefully before having dinner',
      'Wash your hands carefully before eating dinner'
    ],
    formula: 'before / after + V-ing (khi hai vế cùng chủ ngữ)',
    hint: 'Bỏ "Then you", đổi "have" thành "having" sau giới từ "before".',
    explanation: 'Khi hai hành động cùng chủ ngữ, sau "before/after" rút gọn thành danh động từ V-ing → "before having dinner".'
  },
  {
    id: 'eng-g3-02',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Nối câu (Gerund)',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Nối hai câu dùng "without + V-ing".',
    original: "He left the room. He didn't say goodbye to anyone.",
    starter: 'He left the room without ...',
    answer: 'He left the room without saying goodbye to anyone.',
    acceptedAnswers: [
      'He left the room without saying goodbye to anyone'
    ],
    formula: 'without + V-ing (mà không làm gì)',
    hint: '"without" đã mang nghĩa phủ định nên bỏ "He didn\'t" và đổi "say" → "saying".',
    explanation: '"without + V-ing" thay cho mệnh đề phủ định "and didn\'t + V" → "without saying goodbye to anyone".'
  },
  {
    id: 'eng-g3-03',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Nối câu (Gerund)',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Nối hai câu dùng "Instead of + V-ing".',
    original: "Don't stay up late playing games. You should go to bed early.",
    starter: 'Instead of ...',
    answer: 'Instead of staying up late playing games, you should go to bed early.',
    acceptedAnswers: [
      'Instead of staying up late playing games, you should go to bed early',
      'Instead of staying up late playing games you should go to bed early'
    ],
    formula: 'Instead of + V-ing, S + should + V (Thay vì làm gì, hãy làm gì)',
    hint: 'Bỏ "Don\'t", đổi "stay" → "staying", đặt dấu phẩy trước "you should go to bed early".',
    explanation: '"Instead of" là cụm giới từ nên theo sau là V-ing ("staying up late playing games").'
  },
  {
    id: 'eng-g3-04',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Nối câu (Perfect Gerund)',
    catColor: '#ddd6fe',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "accused sb of + having V3 / V-ing".',
    original: 'They said that he had stolen the confidential files.',
    starter: 'They accused him of ...',
    answer: 'They accused him of having stolen the confidential files.',
    acceptedAnswers: [
      'They accused him of having stolen the confidential files',
      'They accused him of stealing the confidential files'
    ],
    formula: 'accuse sb of + having + V3 / V-ing (buộc tội ai đã làm gì)',
    hint: 'Đổi "had stolen" sang Perfect Gerund "having stolen" sau giới từ "of".',
    explanation: 'Cấu trúc "accuse someone of + having V3" nhấn mạnh hành động đánh cắp tài liệu đã xảy ra trước lời buộc tội (dùng "stealing" cũng đúng ngữ pháp).'
  },
  {
    id: 'eng-g3-05',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Sửa lỗi sai (Gerund)',
    catColor: '#fecaca',
    level: 'Vận dụng',
    instruction: 'Tìm lỗi sai trong câu sau và viết lại cả câu cho đúng.',
    original: 'Câu sai: "I am looking forward to hear from you soon."',
    starter: 'I am looking forward to ...',
    answer: 'I am looking forward to hearing from you soon.',
    acceptedAnswers: [
      'I am looking forward to hearing from you soon'
    ],
    formula: 'look forward to + V-ing (lỗi sai kinh điển: dùng nhầm V nguyên mẫu)',
    hint: 'Chú ý động từ "hear" đứng sau cụm "looking forward to".',
    explanation: 'Lỗi sai: "hear" → sửa thành "hearing" vì "to" trong "look forward to" là giới từ, bắt buộc cộng V-ing.'
  },
  {
    id: 'eng-g3-06',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Sửa lỗi sai (Gerund)',
    catColor: '#fecaca',
    level: 'Vận dụng',
    instruction: 'Tìm lỗi sai về hòa hợp chủ ngữ - động từ và viết lại câu đúng.',
    original: 'Câu sai: "Learning foreign languages are very useful for our future career."',
    starter: 'Learning foreign languages ...',
    answer: 'Learning foreign languages is very useful for our future career.',
    acceptedAnswers: [
      'Learning foreign languages is very useful for our future career'
    ],
    formula: 'V-ing (làm Chủ ngữ) + V(SỐ ÍT) — không chia theo danh từ số nhiều đứng sau V-ing!',
    hint: 'Chủ ngữ chính là "Learning" (việc học — số ít), KHÔNG phải "languages"!',
    explanation: 'Bẫy cực hay ra thi: dù "foreign languages" là số nhiều nhưng chủ ngữ thật là danh động từ "Learning" (việc học) nên động từ phải chia số ít: "are" → "is".'
  },

  // =========================================================================
  // BỔ SUNG +50 CÂU 5 DẠNG CHUYỂN ĐỔI QKĐ ↔ HTHT (MỖI DẠNG +10 CÂU)
  // =========================================================================

  // --- DẠNG 1 BỔ SUNG (10 câu: 3 Cơ bản, 4 Thông hiểu, 3 Vận dụng) ---
  {
    id: 'eng-t1-07',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'He bought that motorbike two years ago.',
    starter: 'He has had ...',
    answer: 'He has had that motorbike for two years.',
    acceptedAnswers: [
      'He has had that motorbike for two years',
      'He has had that motorbike for 2 years',
      'He has owned that motorbike for two years',
      'He has owned that motorbike for 2 years'
    ],
    formula: 'S + bought + O + time + ago  →  S + have/has had + O + for + time',
    hint: 'Đổi "bought" thành "has had" và "two years ago" thành "for two years".',
    explanation: 'Hành động mua xe cách đây 2 năm chuyển sang trạng thái đã sở hữu xe được 2 năm ("has had ... for two years").'
  },
  {
    id: 'eng-t1-08',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'Minh moved to Ho Chi Minh City in 2020.',
    starter: 'Minh has lived ...',
    answer: 'Minh has lived in Ho Chi Minh City since 2020.',
    acceptedAnswers: [
      'Minh has lived in Ho Chi Minh City since 2020',
      'Minh has been living in Ho Chi Minh City since 2020'
    ],
    formula: 'S + moved to + place + in + năm  →  S + have/has lived in + place + since + năm',
    hint: 'Đổi "in 2020" thành "since 2020" và dùng giới từ "in" sau "lived".',
    explanation: '"2020" là mốc thời gian cụ thể nên dùng "since 2020", bỏ "in".'
  },
  {
    id: 'eng-t1-09',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'She received the scholarship three days ago.',
    starter: 'She has received ...',
    answer: 'She has received the scholarship for three days.',
    acceptedAnswers: [
      'She has received the scholarship for three days',
      'She has received the scholarship for 3 days'
    ],
    formula: 'S + V2 + time + ago  →  S + have/has + V3 + for + time',
    hint: 'Chuyển "received" → "has received" và "three days ago" → "for three days".',
    explanation: 'Áp dụng trực tiếp Dạng 1 với chủ ngữ số ít "She" → "has received ... for three days".'
  },
  {
    id: 'eng-t1-10',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành dùng động từ gợi ý.',
    original: 'I first met Linh four years ago.',
    starter: 'I have known ...',
    answer: 'I have known Linh for four years.',
    acceptedAnswers: [
      'I have known Linh for four years',
      'I have known Linh for 4 years'
    ],
    formula: 'S + (first) met + O + time + ago  →  S + have/has known + O + for + time',
    hint: 'Bỏ "first", đổi "met" thành "have known" và "four years ago" → "for four years".',
    explanation: 'Gặp lần đầu cách đây 4 năm đồng nghĩa với đã quen biết được 4 năm ("have known ... for four years").'
  },
  {
    id: 'eng-t1-11',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'My sister got married in June 2022.',
    starter: 'My sister has been married ...',
    answer: 'My sister has been married since June 2022.',
    acceptedAnswers: [
      'My sister has been married since June 2022'
    ],
    formula: 'S + got married + in + mốc thời gian  →  S + have/has been married + since + mốc thời gian',
    hint: 'Thay giới từ "in" bằng "since" trước mốc thời gian "June 2022".',
    explanation: '"got married" (kết hôn — hành động) → "has been married" (đã kết hôn — trạng thái) + "since June 2022".'
  },
  {
    id: 'eng-t1-12',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'They opened this coffee shop six months ago.',
    starter: 'This coffee shop has been open ...',
    answer: 'This coffee shop has been open for six months.',
    acceptedAnswers: [
      'This coffee shop has been open for six months',
      'This coffee shop has been open for 6 months'
    ],
    formula: 'S + opened + O + time + ago  →  O + has/have been open + for + time',
    hint: 'Chuyển khoảng thời gian "six months ago" thành "for six months".',
    explanation: 'Quán cà phê mở cửa cách đây 6 tháng → đã hoạt động/mở cửa được 6 tháng ("has been open for six months").'
  },
  {
    id: 'eng-t1-13',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Chuyển ngược từ Hiện tại hoàn thành sang Quá khứ đơn.',
    original: 'We have had this pet dog for five years.',
    starter: 'We bought ...',
    answer: 'We bought this pet dog five years ago.',
    acceptedAnswers: [
      'We bought this pet dog five years ago',
      'We bought this pet dog 5 years ago',
      'We got this pet dog five years ago',
      'We got this pet dog 5 years ago'
    ],
    formula: 'S + have/has had + O + for + time  →  S + bought + O + time + ago',
    hint: 'Bỏ "for", thêm "ago" vào cuối câu sau khoảng thời gian "five years".',
    explanation: 'Viết ngược Dạng 1: "have had ... for five years" → "bought ... five years ago".'
  },
  {
    id: 'eng-t1-14',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành với mệnh đề mốc thời gian.',
    original: 'Our family moved into this neighborhood when I was five.',
    starter: 'Our family has lived ...',
    answer: 'Our family has lived in this neighborhood since I was five.',
    acceptedAnswers: [
      'Our family has lived in this neighborhood since I was five',
      'Our family has lived in this neighborhood since I was 5',
      'Our family has been living in this neighborhood since I was five',
      'Our family has been living in this neighborhood since I was 5'
    ],
    formula: 'S + moved into ... when + QKĐ  →  S + has/have lived in ... since + QKĐ',
    hint: 'Đổi "moved into" → "has lived in" và thay "when" bằng "since".',
    explanation: 'Mệnh đề "when I was five" là mốc thời gian quá khứ nên đổi "when" thành "since" và giữ nguyên thì QKĐ ở vế sau.'
  },
  {
    id: 'eng-t1-15',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chuyển ngược từ Hiện tại hoàn thành sang Quá khứ đơn.',
    original: 'Mr. Binh has been a physics teacher since 2015.',
    starter: 'Mr. Binh became ...',
    answer: 'Mr. Binh became a physics teacher in 2015.',
    acceptedAnswers: [
      'Mr. Binh became a physics teacher in 2015'
    ],
    formula: 'S + has/have been + N + since + năm  →  S + became + N + in + năm',
    hint: 'Với mốc năm "2015" trong Quá khứ đơn, nhớ đổi "since" thành giới từ "in"!',
    explanation: 'Ngược với "became ... in 2015 → has been ... since 2015", khi về QKĐ phải dùng "in 2015".'
  },
  {
    id: 'eng-t1-16',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành giữ nguyên nghĩa.',
    original: 'The historic bridge collapsed ten years ago.',
    starter: 'The historic bridge has been in ruins ...',
    answer: 'The historic bridge has been in ruins for ten years.',
    acceptedAnswers: [
      'The historic bridge has been in ruins for ten years',
      'The historic bridge has been in ruins for 10 years'
    ],
    formula: 'S + V2 + time + ago  →  S + has/have been + trạng thái + for + time',
    hint: 'Đổi "ten years ago" thành "for ten years" ngay sau cụm gợi ý.',
    explanation: 'Chuyển hành động sập cầu cách đây 10 năm sang trạng thái đổ nát kéo dài 10 năm ("has been in ruins for ten years").'
  },

  // --- DẠNG 2 BỔ SUNG (10 câu: 3 Cơ bản, 4 Thông hiểu, 3 Vận dụng) ---
  {
    id: 'eng-t2-07',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành phủ định.',
    original: 'The last time we met him was two weeks ago.',
    starter: "We haven't ...",
    answer: "We haven't met him for two weeks.",
    acceptedAnswers: [
      "We haven't met him for two weeks",
      "We haven't met him for 2 weeks"
    ],
    formula: "The last time + S + V2 + was + time + ago  →  S + haven't/hasn't + V3 + for + time",
    hint: 'V3 của "met" vẫn là "met", đổi "two weeks ago" → "for two weeks".',
    explanation: 'Áp dụng mẫu 3 Dạng 2: chuyển sang phủ định HTHT "We haven\'t met him for two weeks."'
  },
  {
    id: 'eng-t2-08',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành phủ định.',
    original: 'He last called his parents ten days ago.',
    starter: "He hasn't ...",
    answer: "He hasn't called his parents for ten days.",
    acceptedAnswers: [
      "He hasn't called his parents for ten days",
      "He hasn't called his parents for 10 days"
    ],
    formula: "S + last + V2 + time + ago  →  S + haven't/hasn't + V3 + for + time",
    hint: 'Bỏ "last", chia "hasn\'t called" và đổi "ten days ago" → "for ten days".',
    explanation: 'Áp dụng mẫu 2 Dạng 2 với chủ ngữ "He" → "He hasn\'t called his parents for ten days."'
  },
  {
    id: 'eng-t2-09',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành phủ định.',
    original: "It's five years since she last visited Hue.",
    starter: "She hasn't ...",
    answer: "She hasn't visited Hue for five years.",
    acceptedAnswers: [
      "She hasn't visited Hue for five years",
      "She hasn't visited Hue for 5 years"
    ],
    formula: "It's + time + since + S + last + V2  →  S + haven't/hasn't + V3 + for + time",
    hint: 'Đưa chủ ngữ "She" lên đầu với "hasn\'t visited Hue" + "for five years".',
    explanation: 'Mẫu 1 Dạng 2: đã 5 năm kể từ lần cuối cô ấy thăm Huế = cô ấy đã không thăm Huế được 5 năm rồi.'
  },
  {
    id: 'eng-t2-10',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành phủ định.',
    original: 'The last time it snowed here was in 2019.',
    starter: "It hasn't ...",
    answer: "It hasn't snowed here since 2019.",
    acceptedAnswers: [
      "It hasn't snowed here since 2019"
    ],
    formula: "The last time + S + V2 + was + in + năm  →  S + haven't/hasn't + V3 + since + năm",
    hint: 'Vì "in 2019" là mốc năm cụ thể nên đổi thành "since 2019" (bỏ "in").',
    explanation: 'Chú ý giới từ thời gian: "in 2019" (QKĐ) → "since 2019" (HTHT).'
  },
  {
    id: 'eng-t2-11',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "The last time".',
    original: "My dad hasn't smoked for six years.",
    starter: 'The last time ...',
    answer: 'The last time my dad smoked was six years ago.',
    acceptedAnswers: [
      'The last time my dad smoked was six years ago',
      'The last time my dad smoked was 6 years ago'
    ],
    formula: "S + haven't/hasn't + V3 + for + time  →  The last time + S + V2 + was + time + ago",
    hint: 'Bỏ "not", chia QKĐ "smoked", thêm "was six years ago".',
    explanation: 'Viết ngược sang mẫu "The last time + S + V2 + was + time + ago".'
  },
  {
    id: 'eng-t2-12',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "S + last + V2".',
    original: "I haven't bought a new pair of shoes for eight months.",
    starter: 'I last ...',
    answer: 'I last bought a new pair of shoes eight months ago.',
    acceptedAnswers: [
      'I last bought a new pair of shoes eight months ago',
      'I last bought a new pair of shoes 8 months ago'
    ],
    formula: "S + haven't/hasn't + V3 + for + time  →  S + last + V2 + time + ago",
    hint: 'Bỏ "haven\'t", dùng "last bought" và đổi "for eight months" → "eight months ago".',
    explanation: 'Viết ngược Dạng 2 về cấu trúc "S + last + V2 + time + ago".'
  },
  {
    id: 'eng-t2-13',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "It\'s ... since ...".',
    original: "We haven't had a family picnic for two years.",
    starter: "It's ...",
    answer: "It's two years since we last had a family picnic.",
    acceptedAnswers: [
      "It's two years since we last had a family picnic",
      "It's two years since we had a family picnic",
      "It's 2 years since we last had a family picnic",
      "It's 2 years since we had a family picnic",
      "It has been two years since we last had a family picnic",
      "It has been two years since we had a family picnic",
      "It has been 2 years since we last had a family picnic",
      "It has been 2 years since we had a family picnic"
    ],
    formula: "S + haven't/hasn't + V3 + for + time  →  It's + time + since + S + (last) + V2",
    hint: 'Sau "It\'s two years since", chia vế sau ở QKĐ khẳng định ("we last had...").',
    explanation: 'Cấu trúc "It\'s / It has been + khoảng thời gian + since + S + (last) + V2".'
  },
  {
    id: 'eng-t2-14',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu sang Hiện tại hoàn thành phủ định với mệnh đề mốc thời gian.',
    original: 'I last went swimming when I finished secondary school.',
    starter: "I haven't ...",
    answer: "I haven't gone swimming since I finished secondary school.",
    acceptedAnswers: [
      "I haven't gone swimming since I finished secondary school",
      "I haven't been swimming since I finished secondary school"
    ],
    formula: "S + last + V2 + when + QKĐ  →  S + haven't/hasn't + V3 + since + QKĐ",
    hint: 'Đổi "last went swimming" → "haven\'t gone/been swimming" và thay "when" bằng "since".',
    explanation: 'Khi mốc thời gian là cả một mệnh đề QKĐ ("when I finished..."), ta thay "when" bằng "since" và giữ nguyên thì QKĐ phía sau.'
  },
  {
    id: 'eng-t2-15',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "The last time" với mốc ngày cụ thể.',
    original: "She hasn't heard from her cousin since last Monday.",
    starter: 'The last time ...',
    answer: 'The last time she heard from her cousin was last Monday.',
    acceptedAnswers: [
      'The last time she heard from her cousin was last Monday'
    ],
    formula: "S + haven't/hasn't + V3 + since + past time  →  The last time + S + V2 + was + past time",
    hint: 'V2 của "heard" vẫn là "heard", bỏ "since", thêm "was last Monday".',
    explanation: 'Không thêm "on" trước "last Monday" (trước last/this/next/every + ngày không dùng giới từ).'
  },
  {
    id: 'eng-t2-16',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Chuyển đổi giữa 2 mẫu QKĐ của Dạng 2 (từ "The last time" sang "It\'s ... since").',
    original: 'The last time they cleaned the attic was three years ago.',
    starter: "It's ...",
    answer: "It's three years since they last cleaned the attic.",
    acceptedAnswers: [
      "It's three years since they last cleaned the attic",
      "It's three years since they cleaned the attic",
      "It's 3 years since they last cleaned the attic",
      "It's 3 years since they cleaned the attic",
      "It has been three years since they last cleaned the attic",
      "It has been three years since they cleaned the attic"
    ],
    formula: "The last time + S + V2 + was + time + ago  ⇔  It's + time + since + S + (last) + V2",
    hint: 'Đưa "three years" ra sau "It\'s", nối bằng "since" và bỏ "ago".',
    explanation: 'Đề thi lớp 11 rất hay yêu cầu chuyển trực tiếp giữa 3 mẫu QKĐ của Dạng 2 với nhau.'
  },

  // --- DẠNG 3 BỔ SUNG (10 câu: 3 Cơ bản, 4 Thông hiểu, 3 Vận dụng) ---
  {
    id: 'eng-t3-07',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Cơ bản',
    instruction: 'Viết lại câu hỏi dùng "How long".',
    original: 'When did she buy that bicycle?',
    starter: 'How long ...',
    answer: 'How long has she had that bicycle?',
    acceptedAnswers: [
      'How long has she had that bicycle',
      'How long has she owned that bicycle'
    ],
    formula: 'When did + S + buy + O?  →  How long + have/has + S + had + O?',
    hint: 'Đổi "buy" thành "had" (hoặc "owned") với trợ động từ "has".',
    explanation: 'Tương tự ví dụ trong ảnh: "buy" đổi thành "has she had" để hỏi khoảng thời gian sở hữu.'
  },
  {
    id: 'eng-t3-08',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Cơ bản',
    instruction: 'Viết lại câu hỏi dùng "How long".',
    original: 'When did they begin building this stadium?',
    starter: 'How long ...',
    answer: 'How long have they built this stadium?',
    acceptedAnswers: [
      'How long have they built this stadium',
      'How long have they been building this stadium'
    ],
    formula: 'When did + S + begin + V-ing?  →  How long + have/has + S + V3 / been V-ing?',
    hint: 'Bỏ "begin", đưa "build" về HTHT ("have they built" hoặc "have they been building").',
    explanation: 'Bỏ động từ khởi đầu "begin", chia động từ chính "build" ở Hiện tại hoàn thành (hoặc HTHT tiếp diễn).'
  },
  {
    id: 'eng-t3-09',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Cơ bản',
    instruction: 'Viết lại câu hỏi dùng "How long".',
    original: 'When did he start working for this bank?',
    starter: 'How long ...',
    answer: 'How long has he worked for this bank?',
    acceptedAnswers: [
      'How long has he worked for this bank',
      'How long has he been working for this bank'
    ],
    formula: 'When did + S + start + V-ing?  →  How long + have/has + S + V3 / been V-ing?',
    hint: 'Bỏ "start", chia "has he worked" hoặc "has he been working".',
    explanation: 'Hỏi thời điểm bắt đầu làm việc → hỏi đã làm việc được bao lâu rồi.'
  },
  {
    id: 'eng-t3-10',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu hỏi dùng "How long".',
    original: 'When did Nam and Mai get married?',
    starter: 'How long ...',
    answer: 'How long have Nam and Mai been married?',
    acceptedAnswers: [
      'How long have Nam and Mai been married'
    ],
    formula: 'When did + S + get married?  →  How long + have/has + S + been married?',
    hint: 'Đổi "get married" thành "been married" với chủ ngữ số nhiều "Nam and Mai".',
    explanation: 'Trạng thái đã kết hôn bao lâu dùng "have ... been married".'
  },
  {
    id: 'eng-t3-11',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu hỏi dùng "How long" (mẫu lần cuối).',
    original: 'When was the last time she played the piano?',
    starter: 'How long ...',
    answer: "How long hasn't she played the piano?",
    acceptedAnswers: [
      "How long hasn't she played the piano",
      'How long is it since she last played the piano',
      'How long has it been since she last played the piano'
    ],
    formula: "When was the last time + S + V2?  →  How long + haven't/hasn't + S + V3?",
    hint: 'Dùng trợ động từ phủ định "hasn\'t she played".',
    explanation: 'Mẫu 2 Dạng 3: "When was the last time...?" → "How long hasn\'t she played the piano?".'
  },
  {
    id: 'eng-t3-12',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu hỏi dùng "How long".',
    original: 'When did your cousin become a pilot?',
    starter: 'How long ...',
    answer: 'How long has your cousin been a pilot?',
    acceptedAnswers: [
      'How long has your cousin been a pilot'
    ],
    formula: 'When did + S + become + N?  →  How long + have/has + S + been + N?',
    hint: 'Đổi "become" thành "been" với trợ động từ "has".',
    explanation: '"become" (trở thành) khi hỏi khoảng thời gian chuyển thành "has ... been" (đã là phi công bao lâu).'
  },
  {
    id: 'eng-t3-13',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Thông hiểu',
    instruction: 'Viết ngược câu hỏi dùng "When did ...?".',
    original: 'How long have you lived in Hanoi?',
    starter: 'When did ...',
    answer: 'When did you move to Hanoi?',
    acceptedAnswers: [
      'When did you move to Hanoi',
      'When did you start living in Hanoi',
      'When did you begin living in Hanoi',
      'When did you start to live in Hanoi',
      'When did you begin to live in Hanoi'
    ],
    formula: 'How long + have/has + S + lived in ...?  →  When did + S + move to / start living in ...?',
    hint: 'Có thể dùng "move to Hanoi" hoặc "start living in Hanoi".',
    explanation: 'Đổi ngược từ câu hỏi khoảng thời gian sang câu hỏi mốc thời gian bắt đầu ở QKĐ.'
  },
  {
    id: 'eng-t3-14',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Vận dụng',
    instruction: 'Viết lại câu hỏi dùng "How long" (mẫu lần cuối).',
    original: 'When was the last time they cleaned the classroom?',
    starter: 'How long ...',
    answer: "How long haven't they cleaned the classroom?",
    acceptedAnswers: [
      "How long haven't they cleaned the classroom",
      'How long is it since they last cleaned the classroom',
      'How long has it been since they last cleaned the classroom'
    ],
    formula: "When was the last time + S + V2?  →  How long + haven't/hasn't + S + V3?",
    hint: 'Chủ ngữ số nhiều "they" → dùng "haven\'t they cleaned".',
    explanation: 'Chuyển đúng theo mẫu 2 Dạng 3: "How long haven\'t they cleaned the classroom?" (hoặc "How long is it since they last cleaned...").'
  },
  {
    id: 'eng-t3-15',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Vận dụng',
    instruction: 'Viết ngược câu hỏi dùng "When was the last time ...?".',
    original: "How long haven't you visited your hometown?",
    starter: 'When was the last time ...',
    answer: 'When was the last time you visited your hometown?',
    acceptedAnswers: [
      'When was the last time you visited your hometown'
    ],
    formula: "How long + haven't/hasn't + S + V3?  →  When was the last time + S + V2?",
    hint: 'Bỏ "not", đưa "visited" về QKĐ khẳng định sau "you".',
    explanation: 'Chú ý: trong câu "When was the last time + S + V2?", KHÔNG dùng trợ động từ "did" và KHÔNG có "not"!'
  },
  {
    id: 'eng-t3-16',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Vận dụng',
    instruction: 'Viết ngược câu hỏi dùng "When did ...?".',
    original: 'How long has Anna owned that antique violin?',
    starter: 'When did ...',
    answer: 'When did Anna buy that antique violin?',
    acceptedAnswers: [
      'When did Anna buy that antique violin',
      'When did Anna get that antique violin'
    ],
    formula: 'How long + have/has + S + owned/had + O?  →  When did + S + buy + O?',
    hint: 'Ngược với buy → have/own, đổi "owned" về nguyên mẫu "buy" sau "did Anna".',
    explanation: 'Sau "When did Anna" dùng động từ nguyên mẫu "buy" (không chia quá khứ).'
  },

  // --- DẠNG 4 BỔ SUNG (10 câu: 3 Cơ bản, 4 Thông hiểu, 3 Vận dụng) ---
  {
    id: 'eng-t4-07',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Cơ bản',
    instruction: 'Viết lại câu dùng "never ... before".',
    original: 'This is the first time I have eaten sushi.',
    starter: 'I have never ...',
    answer: 'I have never eaten sushi before.',
    acceptedAnswers: [
      'I have never eaten sushi before'
    ],
    formula: 'This is the first time + S + have/has + V3  →  S + have/has + never + V3 + ... + before',
    hint: 'Thêm "never" sau "have" và "before" ở cuối câu.',
    explanation: 'Đây là lần đầu tôi ăn sushi = Tôi chưa bao giờ ăn sushi trước đây.'
  },
  {
    id: 'eng-t4-08',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Cơ bản',
    instruction: 'Viết lại câu dùng "never ... before".',
    original: 'This is the first time she has been to Da Lat.',
    starter: 'She has never ...',
    answer: 'She has never been to Da Lat before.',
    acceptedAnswers: [
      'She has never been to Da Lat before'
    ],
    formula: 'This is the first time + S + has + V3  →  S + has + never + V3 + ... + before',
    hint: 'Giữ nguyên "been to Da Lat" và thêm "before" cuối câu.',
    explanation: 'Áp dụng chuẩn Dạng 4: "She has never been to Da Lat before."'
  },
  {
    id: 'eng-t4-09',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Cơ bản',
    instruction: 'Viết lại câu dùng "This is the first time".',
    original: 'I have never met a famous singer before.',
    starter: 'This is the first time ...',
    answer: 'This is the first time I have met a famous singer.',
    acceptedAnswers: [
      'This is the first time I have met a famous singer',
      'This is the first time I have ever met a famous singer'
    ],
    formula: 'S + have/has + never + V3 + before  →  This is the first time + S + have/has + (ever) + V3',
    hint: 'Bỏ "never" và "before", giữ nguyên "I have met a famous singer".',
    explanation: 'Khi chuyển sang "This is the first time...", động từ phía sau ở thể khẳng định HTHT và bỏ "never/before".'
  },
  {
    id: 'eng-t4-10',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "This is the first time".',
    original: 'She has never flown in a helicopter before.',
    starter: 'This is the first time ...',
    answer: 'This is the first time she has flown in a helicopter.',
    acceptedAnswers: [
      'This is the first time she has flown in a helicopter',
      'This is the first time she has ever flown in a helicopter'
    ],
    formula: 'S + has + never + V3 + before  →  This is the first time + S + has + (ever) + V3',
    hint: 'Giữ V3 "flown", bỏ "never" và "before".',
    explanation: 'Đổi từ câu phủ định "never ... before" sang "This is the first time + S + has + V3".'
  },
  {
    id: 'eng-t4-11',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "hasn\'t ... before".',
    original: 'This is the first time Minh has cooked dinner for his family.',
    starter: "Minh hasn't ...",
    answer: "Minh hasn't cooked dinner for his family before.",
    acceptedAnswers: [
      "Minh hasn't cooked dinner for his family before",
      "Minh hasn't ever cooked dinner for his family before"
    ],
    formula: "This is the first time + S + has + V3  →  S + hasn't + V3 + ... + before",
    hint: 'Dùng "hasn\'t cooked" và nhớ thêm "before" ở cuối câu.',
    explanation: 'Dùng "not ... before" tương đương "never ... before" theo ghi chú Dạng 4.'
  },
  {
    id: 'eng-t4-12',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "This is the first time".',
    original: "My grandparents haven't used a smartphone before.",
    starter: 'This is the first time ...',
    answer: 'This is the first time my grandparents have used a smartphone.',
    acceptedAnswers: [
      'This is the first time my grandparents have used a smartphone',
      'This is the first time my grandparents have ever used a smartphone'
    ],
    formula: "S + haven't + V3 + before  →  This is the first time + S + have + V3",
    hint: 'Bỏ "not" và "before", chia "have used".',
    explanation: 'Chủ ngữ số nhiều "my grandparents" đi với "have used".'
  },
  {
    id: 'eng-t4-13',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "never ... before".',
    original: 'This is the first time we have seen snow.',
    starter: 'We have never ...',
    answer: 'We have never seen snow before.',
    acceptedAnswers: [
      'We have never seen snow before'
    ],
    formula: 'This is the first time + S + have + V3  →  S + have + never + V3 + ... + before',
    hint: 'Ghép "We have never seen snow" + "before".',
    explanation: 'Chuyển từ "This is the first time..." sang "We have never seen snow before."'
  },
  {
    id: 'eng-t4-14',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "This is the first time" (biến thể so sánh nhất).',
    original: 'She has never watched such a touching movie before.',
    starter: 'This is the first time ...',
    answer: 'This is the first time she has watched such a touching movie.',
    acceptedAnswers: [
      'This is the first time she has watched such a touching movie',
      'This is the first time she has ever watched such a touching movie'
    ],
    formula: 'S + has + never + V3 + such a/an + adj + N + before  →  This is the first time + S + has + V3 + such a/an + adj + N',
    hint: 'Bỏ "never" và "before", giữ nguyên cụm "such a touching movie".',
    explanation: 'Dạng kết hợp với "such a + adj + N" cực phổ biến trong bài thi tự luận.'
  },
  {
    id: 'eng-t4-15',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "This is the first time" (với trạng từ bán phủ định "hardly").',
    original: 'He has hardly spoken in front of a large crowd before.',
    starter: 'This is the first time ...',
    answer: 'This is the first time he has spoken in front of a large crowd.',
    acceptedAnswers: [
      'This is the first time he has spoken in front of a large crowd',
      'This is the first time he has ever spoken in front of a large crowd'
    ],
    formula: 'Never = not = hardly = rarely = scarcely  →  bỏ từ phủ định & before khi đổi sang This is the first time',
    hint: 'Theo ghi chú trong ảnh: "hardly" tương đương "never", nên bỏ "hardly" và "before".',
    explanation: 'Áp dụng trực tiếp lưu ý Dạng 4 trong ảnh (Never = not = hardly = rarely = scarcely).'
  },
  {
    id: 'eng-t4-16',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng so sánh nhất với "This is the most ...".',
    original: 'I have never tasted such delicious pho before.',
    starter: 'This is the most delicious pho ...',
    answer: 'This is the most delicious pho I have ever tasted.',
    acceptedAnswers: [
      'This is the most delicious pho I have ever tasted',
      'This is the most delicious pho I have tasted',
      'This is the most delicious pho that I have ever tasted'
    ],
    formula: 'S + have/has + never + V3 + such + adj + N + before  →  This is the + so sánh nhất + N + S + have/has + ever + V3',
    hint: 'Sau "This is the most delicious pho", dùng mệnh đề HTHT khẳng định "I have ever tasted".',
    explanation: 'Biến thể nâng cao của Dạng 4: chuyển từ "never ... before" sang so sánh nhất + "S + have/has + ever + V3".'
  },

  // --- DẠNG 5 BỔ SUNG (10 câu: 3 Cơ bản, 4 Thông hiểu, 3 Vận dụng) ---
  {
    id: 'eng-t5-07',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành.',
    original: 'She started learning French two years ago.',
    starter: 'She has ...',
    answer: 'She has learned French for two years.',
    acceptedAnswers: [
      'She has learned French for two years',
      'She has learnt French for two years',
      'She has learned French for 2 years',
      'She has learnt French for 2 years',
      'She has been learning French for two years',
      'She has been learning French for 2 years'
    ],
    formula: 'S + started + V-ing + time + ago  →  S + have/has + V3 / been V-ing + for + time',
    hint: 'Bỏ "started", chia "has learned/learnt" (hoặc "has been learning") + "for two years".',
    explanation: 'Áp dụng chuẩn Dạng 5 với khoảng thời gian dùng "for two years".'
  },
  {
    id: 'eng-t5-08',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành.',
    original: 'They began building this bridge last month.',
    starter: 'They have ...',
    answer: 'They have built this bridge since last month.',
    acceptedAnswers: [
      'They have built this bridge since last month',
      'They have been building this bridge since last month'
    ],
    formula: 'S + began + V-ing + past time  →  S + have/has + V3 / been V-ing + since + past time',
    hint: '"last month" là mốc thời gian nên thêm "since last month".',
    explanation: 'Bỏ "began", đưa "build" sang HTHT ("have built" hoặc "have been building") + "since last month".'
  },
  {
    id: 'eng-t5-09',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành.',
    original: 'My brother started jogging every morning three months ago.',
    starter: 'My brother has ...',
    answer: 'My brother has jogged every morning for three months.',
    acceptedAnswers: [
      'My brother has jogged every morning for three months',
      'My brother has jogged every morning for 3 months',
      'My brother has been jogging every morning for three months',
      'My brother has been jogging every morning for 3 months'
    ],
    formula: 'S + started + V-ing + time + ago  →  S + has + V3 / been V-ing + for + time',
    hint: 'V3 của "jog" gấp đôi phụ âm cuối thành "jogged" (hoặc "been jogging").',
    explanation: 'Lưu ý chính tả: "jog" (1 âm tiết, kết thúc nguyên âm + phụ âm) gấp đôi "g" → "jogged".'
  },
  {
    id: 'eng-t5-10',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành.',
    original: 'He began to write his first novel in 2021.',
    starter: 'He has ...',
    answer: 'He has written his first novel since 2021.',
    acceptedAnswers: [
      'He has written his first novel since 2021',
      'He has been writing his first novel since 2021'
    ],
    formula: 'S + began + to-V + in + năm  →  S + has + V3 / been V-ing + since + năm',
    hint: 'V3 của "write" là "written", đổi "in 2021" → "since 2021".',
    explanation: 'Bỏ "began to", đổi "write" sang "has written" (hoặc "has been writing") và thay "in" bằng "since".'
  },
  {
    id: 'eng-t5-11',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành.',
    original: 'It started snowing heavily at 6 p.m.',
    starter: 'It has ...',
    answer: 'It has snowed heavily since 6 p.m.',
    acceptedAnswers: [
      'It has snowed heavily since 6 p.m.',
      'It has snowed heavily since 6 pm',
      'It has been snowing heavily since 6 p.m.',
      'It has been snowing heavily since 6 pm'
    ],
    formula: 'S + started + V-ing + at + giờ  →  S + has + V3 / been V-ing + since + giờ',
    hint: 'Thay giới từ "at" bằng "since" trước mốc giờ "6 p.m.".',
    explanation: 'Mốc giờ ở QKĐ dùng "at 6 p.m." → sang HTHT bỏ "at", thay bằng "since 6 p.m.".'
  },
  {
    id: 'eng-t5-12',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Chuyển ngược từ Hiện tại hoàn thành về "started".',
    original: 'Lan has practiced yoga for four years.',
    starter: 'Lan started ...',
    answer: 'Lan started practicing yoga four years ago.',
    acceptedAnswers: [
      'Lan started practicing yoga four years ago',
      'Lan started practising yoga four years ago',
      'Lan started to practice yoga four years ago',
      'Lan started to practise yoga four years ago',
      'Lan started practicing yoga 4 years ago',
      'Lan started to practice yoga 4 years ago'
    ],
    formula: 'S + has + V3 + for + time  →  S + started + V-ing / to-V + time + ago',
    hint: 'Sau "started" dùng V-ing ("practicing") hoặc to-V ("to practice"), đổi "for four years" → "four years ago".',
    explanation: 'Viết ngược Dạng 5 từ HTHT về QKĐ với "started".'
  },
  {
    id: 'eng-t5-13',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Chuyển ngược từ Hiện tại hoàn thành tiếp diễn về "began".',
    original: 'We have been waiting for the bus for twenty minutes.',
    starter: 'We began ...',
    answer: 'We began waiting for the bus twenty minutes ago.',
    acceptedAnswers: [
      'We began waiting for the bus twenty minutes ago',
      'We began to wait for the bus twenty minutes ago',
      'We began waiting for the bus 20 minutes ago',
      'We began to wait for the bus 20 minutes ago'
    ],
    formula: 'S + have/has been V-ing + for + time  →  S + began + V-ing / to-V + time + ago',
    hint: 'Bỏ "have been", dùng "began waiting" (hoặc "began to wait") + "twenty minutes ago".',
    explanation: 'Từ HTHT tiếp diễn ("have been waiting") đổi ngược về "began waiting / to wait + time + ago".'
  },
  {
    id: 'eng-t5-14',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Vận dụng',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành với mệnh đề "when".',
    original: 'They began raising charity funds when the flood hit the central region.',
    starter: 'They have ...',
    answer: 'They have raised charity funds since the flood hit the central region.',
    acceptedAnswers: [
      'They have raised charity funds since the flood hit the central region',
      'They have been raising charity funds since the flood hit the central region'
    ],
    formula: 'S + began + V-ing + when + QKĐ  →  S + have/has + V3 / been V-ing + since + QKĐ',
    hint: 'Đổi "began raising" → "have raised" (hoặc "have been raising") và thay "when" bằng "since".',
    explanation: 'Giữ nguyên mệnh đề QKĐ "the flood hit the central region" phía sau "since".'
  },
  {
    id: 'eng-t5-15',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Vận dụng',
    instruction: 'Chuyển ngược từ Hiện tại hoàn thành về "started" với mốc năm.',
    original: 'This factory has produced electric vehicles since 2019.',
    starter: 'This factory started ...',
    answer: 'This factory started producing electric vehicles in 2019.',
    acceptedAnswers: [
      'This factory started producing electric vehicles in 2019',
      'This factory started to produce electric vehicles in 2019'
    ],
    formula: 'S + has + V3 + since + năm  →  S + started + V-ing / to-V + in + năm',
    hint: 'Đổi "since 2019" thành "in 2019" khi chuyển về QKĐ!',
    explanation: 'Bẫy giới từ: "since 2019" (HTHT) bắt buộc đổi thành "in 2019" (QKĐ).'
  },
  {
    id: 'eng-t5-16',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Vận dụng',
    instruction: 'Chuyển ngược từ Hiện tại hoàn thành về "began" với mốc thứ trong tuần.',
    original: 'My mom has taken cooking classes since last Tuesday.',
    starter: 'My mom began ...',
    answer: 'My mom began taking cooking classes last Tuesday.',
    acceptedAnswers: [
      'My mom began taking cooking classes last Tuesday',
      'My mom began to take cooking classes last Tuesday'
    ],
    formula: 'S + has + V3 + since + last + thứ  →  S + began + V-ing / to-V + last + thứ (KHÔNG thêm on!)',
    hint: 'Chú ý: trước "last Tuesday" KHÔNG dùng giới từ "on"!',
    explanation: 'Điểm bẫy kinh điển: bỏ "since", giữ nguyên "last Tuesday" (không viết "on last Tuesday").'
  },

  // =========================================================================
  // BỔ SUNG +10 CÂU NÂNG CAO (HSG / 9–10 ĐIỂM) CHO 5 DẠNG CHUYỂN ĐỔI QKĐ ↔ HTHT
  // =========================================================================
  {
    id: 'eng-t1-17',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Nâng cao',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành (dùng cấu trúc trạng thái bị động / sở hữu phù hợp).',
    original: 'The municipal authorities closed the old railway station in 2018.',
    starter: 'The old railway station ...',
    answer: 'The old railway station has been closed since 2018.',
    acceptedAnswers: [
      'The old railway station has been closed since 2018'
    ],
    formula: 'S + closed + O + in + năm  →  O + has/have been closed + since + năm',
    hint: '',
    explanation: 'Chuyển cả thể bị động lẫn thì: "closed ... in 2018" → "has been closed since 2018" (đã bị đóng cửa từ năm 2018).'
  },
  {
    id: 'eng-t1-18',
    section: 'transform',
    category: 'dang1',
    catLabel: 'Dạng 1: QKĐ ↔ HTHT',
    catColor: '#bae6fd',
    level: 'Nâng cao',
    instruction: 'Viết lại câu sang thì Quá khứ đơn sao cho nghĩa không đổi.',
    original: 'Dr. Hanh has been in charge of the research department since she graduated from university.',
    starter: 'Dr. Hanh took charge ...',
    answer: 'Dr. Hanh took charge of the research department when she graduated from university.',
    acceptedAnswers: [
      'Dr. Hanh took charge of the research department when she graduated from university'
    ],
    formula: 'S + has been in charge of ... since + QKĐ  →  S + took charge of ... when + QKĐ',
    hint: '',
    explanation: 'Đảo ngược nâng cao: trạng thái "has been in charge of" → hành động bắt đầu "took charge of", đổi "since" thành "when".'
  },
  {
    id: 'eng-t2-17',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Nâng cao',
    instruction: 'Viết lại câu sang thì Hiện tại hoàn thành phủ định giữ nguyên nghĩa.',
    original: 'Our basketball team last won a regional championship when our former coach was still working here.',
    starter: 'Our basketball team ...',
    answer: "Our basketball team hasn't won a regional championship since our former coach was still working here.",
    acceptedAnswers: [
      "Our basketball team hasn't won a regional championship since our former coach was still working here",
      "Our basketball team hasn't won a regional championship since our former coach worked here",
      "Our basketball team haven't won a regional championship since our former coach was still working here"
    ],
    formula: "S + last + V2 + when + mệnh đề quá khứ  →  S + haven't/hasn't + V3 + since + mệnh đề quá khứ",
    hint: '',
    explanation: 'Chuyển mệnh đề mốc thời gian quá khứ tiếp diễn từ "when" sang "since" và đưa động từ chính về HTHT phủ định "hasn\'t won".'
  },
  {
    id: 'eng-t2-18',
    section: 'transform',
    category: 'dang2',
    catLabel: 'Dạng 2: Lần cuối (Last time)',
    catColor: '#fde68a',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng "Nobody" ở thì Hiện tại hoàn thành (cẩn thận bẫy phủ định kép!).',
    original: "It has been more than a decade since anyone stepped foot inside that abandoned mansion.",
    starter: 'Nobody ...',
    answer: 'Nobody has stepped foot inside that abandoned mansion for more than a decade.',
    acceptedAnswers: [
      'Nobody has stepped foot inside that abandoned mansion for more than a decade',
      'Nobody has stepped foot inside that abandoned mansion for over a decade'
    ],
    formula: "It has been + time + since + anyone + V2  →  Nobody + has + V3 + for + time (CHÚ Ý: Nobody đã mang nghĩa phủ định!)",
    hint: '',
    explanation: 'Bẫy cực khó: "Nobody" đã mang nghĩa phủ định nên động từ phía sau phải ở thể KHẲNG ĐỊNH ("has stepped", KHÔNG dùng "hasn\'t").'
  },
  {
    id: 'eng-t3-17',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Nâng cao',
    instruction: 'Viết lại câu hỏi dùng "How long".',
    original: 'When was the last time you had your teeth checked by a dentist?',
    starter: 'How long ...',
    answer: "How long haven't you had your teeth checked by a dentist?",
    acceptedAnswers: [
      "How long haven't you had your teeth checked by a dentist",
      'How long is it since you last had your teeth checked by a dentist',
      'How long has it been since you last had your teeth checked by a dentist',
      'How long is it since you had your teeth checked by a dentist',
      'How long has it been since you had your teeth checked by a dentist'
    ],
    formula: "When was the last time + S + had sth done?  →  How long + haven't + S + had sth done? / How long is it since + S + last + had sth done?",
    hint: '',
    explanation: 'Kết hợp thể truyền khiến (have sth done) với Dạng 3: trợ động từ "haven\'t" + V3 "had" ("haven\'t you had your teeth checked").'
  },
  {
    id: 'eng-t3-18',
    section: 'transform',
    category: 'dang3',
    catLabel: 'Dạng 3: When ↔ How long',
    catColor: '#fbcfe8',
    level: 'Nâng cao',
    instruction: 'Viết lại câu hỏi sang thì Quá khứ đơn bị động.',
    original: 'How long has this ancient temple been recognized as a national heritage site?',
    starter: 'When was ...',
    answer: 'When was this ancient temple recognized as a national heritage site?',
    acceptedAnswers: [
      'When was this ancient temple recognized as a national heritage site',
      'When was this ancient temple recognised as a national heritage site'
    ],
    formula: 'How long + has + S + been + V3 (bị động HTHT)?  →  When + was/were + S + V3 (bị động QKĐ)?',
    hint: '',
    explanation: 'Câu bị động ở Hiện tại hoàn thành ("has been recognized") khi chuyển sang câu hỏi mốc thời gian QKĐ dùng "When was + S + V3?".'
  },
  {
    id: 'eng-t4-17',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng đảo ngữ với "Never before" (chuẩn đề thi HSG!).',
    original: 'This is the first time I have witnessed such a spectacular solar eclipse.',
    starter: 'Never before ...',
    answer: 'Never before have I witnessed such a spectacular solar eclipse.',
    acceptedAnswers: [
      'Never before have I witnessed such a spectacular solar eclipse'
    ],
    formula: 'Never before + have/has + S + V3 ... (Đảo ngữ phủ định đầu câu!)',
    hint: '',
    explanation: 'Khi đưa "Never before" lên đầu câu, bắt buộc đảo trợ động từ "have" lên trước chủ ngữ "I": "Never before have I witnessed...".'
  },
  {
    id: 'eng-t4-18',
    section: 'transform',
    category: 'dang4',
    catLabel: 'Dạng 4: First time ↔ Never',
    catColor: '#ddd6fe',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng "This is the first time" (với trạng từ bán phủ định "scarcely").',
    original: 'Scarcely has our school organized such a large-scale robotics competition before.',
    starter: 'This is the first time ...',
    answer: 'This is the first time our school has organized such a large-scale robotics competition.',
    acceptedAnswers: [
      'This is the first time our school has organized such a large-scale robotics competition',
      'This is the first time our school has ever organized such a large-scale robotics competition',
      'This is the first time our school has organised such a large-scale robotics competition',
      'This is the first time our school has ever organised such a large-scale robotics competition'
    ],
    formula: 'Scarcely + has/have + S + V3 ... before  →  This is the first time + S + has/have + V3 ...',
    hint: '',
    explanation: 'Áp dụng quy tắc Never = not = hardly = rarely = scarcely và trả đảo ngữ về trật tự bình thường ("our school has organized"), bỏ "scarcely" và "before".'
  },
  {
    id: 'eng-t5-17',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng thì Hiện tại hoàn thành bị động.',
    original: 'Engineers started constructing the metro line in Hanoi over ten years ago.',
    starter: 'The metro line in Hanoi ...',
    answer: 'The metro line in Hanoi has been constructed for over ten years.',
    acceptedAnswers: [
      'The metro line in Hanoi has been constructed for over ten years',
      'The metro line in Hanoi has been constructed for over 10 years',
      'The metro line in Hanoi has been under construction for over ten years',
      'The metro line in Hanoi has been under construction for over 10 years'
    ],
    formula: 'S + started + V-ing + O + time + ago  →  O + has/have been + V3 (hoặc under construction) + for + time',
    hint: '',
    explanation: 'Chuyển đồng thời từ chủ động QKĐ sang bị động HTHT và đổi "over ten years ago" thành "for over ten years".'
  },
  {
    id: 'eng-t5-18',
    section: 'transform',
    category: 'dang5',
    catLabel: 'Dạng 5: Started/Began ↔ HTHT',
    catColor: '#bbf7d0',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng "started" với mệnh đề mốc thời gian.',
    original: 'She has been suffering from severe migraines since she changed her job.',
    starter: 'She started ...',
    answer: 'She started suffering from severe migraines when she changed her job.',
    acceptedAnswers: [
      'She started suffering from severe migraines when she changed her job',
      'She started to suffer from severe migraines when she changed her job'
    ],
    formula: 'S + has been V-ing + since + QKĐ  →  S + started + V-ing / to-V + when + QKĐ',
    hint: '',
    explanation: 'Viết ngược Dạng 5 với mệnh đề: "has been suffering ... since" → "started suffering / to suffer ... when".'
  },

  // =========================================================================
  // BỔ SUNG +50 CÂU GERUND (CHÚ TRỌNG THÔNG HIỂU, VẬN DỤNG & NÂNG CAO)
  // =========================================================================

  // --- DẠNG A BỔ SUNG: CHIA DẠNG ĐÚNG CỦA ĐỘNG TỪ (+20 câu) ---
  {
    id: 'eng-g1-13',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'He suggested (take) ________ a taxi to the station because it was raining heavily.',
    starter: '',
    answer: 'taking',
    acceptedAnswers: ['taking'],
    formula: 'suggest + V-ing (gợi ý làm gì)',
    hint: '',
    explanation: 'Động từ "suggest" khi không có mệnh đề "that" luôn theo sau bởi V-ing → "taking".'
  },
  {
    id: 'eng-g1-14',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'She kept (talk) ________ throughout the entire documentary film.',
    starter: '',
    answer: 'talking',
    acceptedAnswers: ['talking'],
    formula: 'keep + V-ing (tiếp tục làm gì)',
    hint: '',
    explanation: '"keep + V-ing" diễn tả hành động tiếp diễn liên tục → "talking".'
  },
  {
    id: 'eng-g1-15',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Cơ bản',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'We finished (decorate) ________ the house just before New Year\'s Eve.',
    starter: '',
    answer: 'decorating',
    acceptedAnswers: ['decorating'],
    formula: 'finish + V-ing (hoàn thành việc làm gì)',
    hint: '',
    explanation: 'Sau "finish" luôn dùng danh động từ V-ing → "decorating".'
  },
  {
    id: 'eng-g1-16',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'There is no point in (complain) ________ about the rules if you do nothing to change them.',
    starter: '',
    answer: 'complaining',
    acceptedAnswers: ['complaining'],
    formula: "There's no point (in) + V-ing (chẳng có ích gì khi làm gì)",
    hint: '',
    explanation: 'Cấu trúc cố định "There is no point in + V-ing" → "complaining".'
  },
  {
    id: 'eng-g1-17',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'The students spent the whole weekend (prepare) ________ for the science exhibition.',
    starter: '',
    answer: 'preparing',
    acceptedAnswers: ['preparing'],
    formula: 'spend + time/money + (on) + V-ing',
    hint: '',
    explanation: 'Cấu trúc "spend + thời gian + V-ing" → "preparing".'
  },
  {
    id: 'eng-g1-18',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'She is busy (revise) ________ her notes for the upcoming mid-term exam.',
    starter: '',
    answer: 'revising',
    acceptedAnswers: ['revising'],
    formula: 'be busy + V-ing (bận rộn làm gì)',
    hint: '',
    explanation: 'Sau "be busy" dùng trực tiếp V-ing (bỏ "e" cuối "revise") → "revising".'
  },
  {
    id: 'eng-g1-19',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Thông hiểu',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'Many local residents object to (build) ________ a noisy factory near the residential area.',
    starter: '',
    answer: 'building',
    acceptedAnswers: ['building'],
    formula: 'object to + V-ing (phản đối việc làm gì — "to" là giới từ)',
    hint: '',
    explanation: 'Trong cụm "object to", "to" là giới từ nên bắt buộc chia V-ing → "building".'
  },
  {
    id: 'eng-g1-20',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (phân biệt V-ing và to-V).',
    original: 'Your bicycle brakes need (repair) ________ immediately before you ride down that steep hill.',
    starter: '',
    answer: 'repairing',
    acceptedAnswers: ['repairing', 'to be repaired'],
    formula: 'S(vật) + need + V-ing  =  S(vật) + need + to be + V3 (mang nghĩa bị động)',
    hint: '',
    explanation: 'Chủ ngữ là vật ("bicycle brakes" — phanh xe cần được sửa) nên dùng Gerund mang nghĩa bị động: "need repairing" (= "need to be repaired").'
  },
  {
    id: 'eng-g1-21',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (phân biệt V-ing và to-V).',
    original: 'Taking that high-paying job abroad meant (leave) ________ his family behind for three years.',
    starter: '',
    answer: 'leaving',
    acceptedAnswers: ['leaving'],
    formula: 'mean + V-ing (có nghĩa là / đồng nghĩa với) ≠ mean + to-V (có ý định làm gì)',
    hint: '',
    explanation: 'Ở đây "meant" mang nghĩa "đồng nghĩa với / kéo theo việc" nên dùng V-ing → "leaving".'
  },
  {
    id: 'eng-g1-22',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (phân biệt V-ing và to-V).',
    original: 'I\'ll never forget (watch) ________ the sunrise from the peak of Fansipan with my best friends.',
    starter: '',
    answer: 'watching',
    acceptedAnswers: ['watching', 'having watched'],
    formula: 'forget + V-ing (quên kỷ niệm/việc ĐÃ làm) ≠ forget + to-V (quên PHẢI làm)',
    hint: '',
    explanation: '"I\'ll never forget + V-ing" luôn dùng để nói về một trải nghiệm đáng nhớ đã xảy ra trong quá khứ → "watching".'
  },
  {
    id: 'eng-g1-23',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (cẩn thận cụm "to" là giới từ).',
    original: 'She devoted most of her youth to (teach) ________ underprivileged children in mountainous areas.',
    starter: '',
    answer: 'teaching',
    acceptedAnswers: ['teaching'],
    formula: 'devote / dedicate + sth + to + V-ing (cống hiến cái gì cho việc gì)',
    hint: '',
    explanation: 'Cụm "devote ... to" có "to" là giới từ nên động từ theo sau chia V-ing → "teaching".'
  },
  {
    id: 'eng-g1-24',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (phân biệt V-ing và to-V).',
    original: 'If the soup tastes too bland, try (add) ________ a pinch of sea salt and black pepper.',
    starter: '',
    answer: 'adding',
    acceptedAnswers: ['adding'],
    formula: 'try + V-ing (thử làm xem kết quả) ≠ try + to-V (cố gắng hết sức làm gì)',
    hint: '',
    explanation: 'Gợi ý "thử thêm một chút muối xem sao" dùng "try + V-ing" → "adding".'
  },
  {
    id: 'eng-g1-25',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Gerund)',
    catColor: '#bae6fd',
    level: 'Vận dụng',
    instruction: 'Chia dạng đúng của động từ trong ngoặc.',
    original: 'The suspect finally confessed to (forge) ________ the company director\'s signature.',
    starter: '',
    answer: 'forging',
    acceptedAnswers: ['forging', 'having forged'],
    formula: 'confess to + V-ing / having V3 (thú nhận đã làm gì — "to" là giới từ)',
    hint: '',
    explanation: '"confess to" có "to" là giới từ → "forging" (hoặc Perfect Gerund "having forged").'
  },
  {
    id: 'eng-g1-26',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Passive Gerund (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Chia dạng Bị động của Danh động từ (Passive Gerund: being + V3/ed).',
    original: 'Most introverts dislike (interrupt) ________ while they are concentrating on a difficult task.',
    starter: '',
    answer: 'being interrupted',
    acceptedAnswers: ['being interrupted'],
    formula: 'dislike / hate / avoid / mind + being + V3/ed (bị/được làm gì)',
    hint: '',
    explanation: 'Ngữ cảnh bị động ("không thích BỊ ngắt lời") sau "dislike" → Passive Gerund: "being interrupted".'
  },
  {
    id: 'eng-g1-27',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Passive Gerund (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Chia dạng Bị động của Danh động từ (Passive Gerund).',
    original: 'The famous actor wore sunglasses and a cap to avoid (recognize) ________ by the paparazzi.',
    starter: '',
    answer: 'being recognized',
    acceptedAnswers: ['being recognized', 'being recognised'],
    formula: 'avoid + being + V3/ed (tránh bị làm gì)',
    hint: '',
    explanation: 'Để tránh BỊ nhận ra bởi tay săn ảnh → sau "avoid" chia Passive Gerund: "being recognized / being recognised".'
  },
  {
    id: 'eng-g1-28',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Perfect Gerund (Nâng cao)',
    catColor: '#ddd6fe',
    level: 'Nâng cao',
    instruction: 'Chia dạng Phủ định của Danh động từ hoàn thành (Negative Perfect Gerund).',
    original: 'She deeply regretted (not / accept) ________ the scholarship to study in Japan last year.',
    starter: '',
    answer: 'not having accepted',
    acceptedAnswers: ['not having accepted', 'not accepting'],
    formula: 'regret + not having + V3/ed (hối tiếc vì đã không làm gì trong quá khứ)',
    hint: '',
    explanation: 'Đặt "not" ngay trước "having + V3" → "not having accepted" (chấp nhận cả "not accepting").'
  },
  {
    id: 'eng-g1-29',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Perfect Passive Gerund (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Chia dạng Bị động Hoàn thành của Danh động từ (having been + V3/ed).',
    original: 'The athlete was extremely proud of (select) ________ to represent the country at the SEA Games.',
    starter: '',
    answer: 'having been selected',
    acceptedAnswers: ['having been selected', 'being selected'],
    formula: 'be proud of + having been + V3/ed (tự hào vì đã được làm gì)',
    hint: '',
    explanation: 'Hành động "ĐƯỢC chọn" vừa mang nghĩa bị động vừa xảy ra trước cảm xúc tự hào → Perfect Passive Gerund: "having been selected".'
  },
  {
    id: 'eng-g1-30',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Perfect Passive Gerund (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Chia dạng Bị động Hoàn thành của Danh động từ (having been + V3/ed).',
    original: 'The customer complained about (overcharge) ________ for the hotel room during the holiday.',
    starter: '',
    answer: 'having been overcharged',
    acceptedAnswers: ['having been overcharged', 'being overcharged'],
    formula: 'complain about + having been + V3/ed (phàn nàn vì đã bị làm gì)',
    hint: '',
    explanation: 'Khách hàng phàn nàn vì trước đó đã BỊ tính giá quá cao → "having been overcharged".'
  },
  {
    id: 'eng-g1-31',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Chia động từ (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (phân biệt go on + V-ing vs to-V).',
    original: 'Despite the sudden power cut, the speaker went on (explain) ________ the same slide in the dark.',
    starter: '',
    answer: 'explaining',
    acceptedAnswers: ['explaining'],
    formula: 'go on + V-ing (tiếp tục chính việc đang làm) ≠ go on + to-V (chuyển sang làm việc mới tiếp theo)',
    hint: '',
    explanation: 'Vẫn tiếp tục giảng đúng slide đó ("the same slide") → dùng "go on + V-ing" ("explaining").'
  },
  {
    id: 'eng-g1-32',
    section: 'gerund',
    category: 'g_form',
    catLabel: 'Passive Gerund (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Chia dạng đúng của động từ trong ngoặc (Passive Gerund sau "insist on").',
    original: 'The CEO insisted on (inform) ________ of every single change in the contract before signing.',
    starter: '',
    answer: 'being informed',
    acceptedAnswers: ['being informed'],
    formula: 'insist on + being + V3/ed (khăng khăng đòi được làm gì)',
    hint: '',
    explanation: 'CEO khăng khăng đòi ĐƯỢC thông báo (bị động) sau giới từ "on" → "being informed".'
  },

  // --- DẠNG B BỔ SUNG: VIẾT LẠI CÂU DÙNG GERUND (+20 câu) ---
  {
    id: 'eng-g2-13',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu sử dụng Gerund làm chủ ngữ.',
    original: 'It is dangerous to drive fast on icy roads.',
    starter: 'Driving ...',
    answer: 'Driving fast on icy roads is dangerous.',
    acceptedAnswers: [
      'Driving fast on icy roads is dangerous'
    ],
    formula: 'It is + adj + to-V  →  V-ing + is + adj',
    hint: '',
    explanation: 'Đưa cụm "Driving fast on icy roads" lên đầu câu làm chủ ngữ số ít đi với "is dangerous".'
  },
  {
    id: 'eng-g2-14',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu dùng "enjoy + V-ing".',
    original: 'My brother is really interested in collecting rare coins.',
    starter: 'My brother really enjoys ...',
    answer: 'My brother really enjoys collecting rare coins.',
    acceptedAnswers: [
      'My brother really enjoys collecting rare coins'
    ],
    formula: 'be interested in + V-ing  ⇔  enjoy + V-ing',
    hint: '',
    explanation: 'Thay "is really interested in" bằng "really enjoys" + V-ing ("collecting rare coins").'
  },
  {
    id: 'eng-g2-15',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Cơ bản',
    instruction: 'Viết lại câu dùng "mind + V-ing".',
    original: 'Could you please open the window for some fresh air?',
    starter: 'Would you mind ...',
    answer: 'Would you mind opening the window for some fresh air?',
    acceptedAnswers: [
      'Would you mind opening the window for some fresh air'
    ],
    formula: 'Could you please + V?  →  Would you mind + V-ing?',
    hint: '',
    explanation: 'Câu đề nghị lịch sự "Would you mind + V-ing?" → "Would you mind opening the window for some fresh air?".'
  },
  {
    id: 'eng-g2-16',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "congratulated ... on + V-ing / having V3".',
    original: '"Congratulations! You won the first prize in the English speaking contest," Mai said to Tuan.',
    starter: 'Mai congratulated Tuan on ...',
    answer: 'Mai congratulated Tuan on winning the first prize in the English speaking contest.',
    acceptedAnswers: [
      'Mai congratulated Tuan on winning the first prize in the English speaking contest',
      'Mai congratulated Tuan on having won the first prize in the English speaking contest'
    ],
    formula: 'congratulate sb on + V-ing / having V3 (chúc mừng ai vì đã làm gì)',
    hint: '',
    explanation: 'Tường thuật lời chúc mừng bằng "congratulated + O + on + winning / having won".'
  },
  {
    id: 'eng-g2-17',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "insisted on + V-ing".',
    original: '"I really must pay for the dinner tonight," Uncle Nam said.',
    starter: 'Uncle Nam insisted on ...',
    answer: 'Uncle Nam insisted on paying for the dinner that night.',
    acceptedAnswers: [
      'Uncle Nam insisted on paying for the dinner that night',
      'Uncle Nam insisted on paying for the dinner tonight'
    ],
    formula: 'insist on + V-ing (khăng khăng đòi làm gì)',
    hint: '',
    explanation: 'Sau "insisted on" dùng V-ing ("paying") và đổi "tonight" → "that night" trong câu tường thuật.'
  },
  {
    id: 'eng-g2-18',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "warned ... against + V-ing".',
    original: '"Don\'t swim in this deep river alone," the lifeguard told the boys.',
    starter: 'The lifeguard warned the boys against ...',
    answer: 'The lifeguard warned the boys against swimming in that deep river alone.',
    acceptedAnswers: [
      'The lifeguard warned the boys against swimming in that deep river alone',
      'The lifeguard warned the boys against swimming in this deep river alone'
    ],
    formula: 'warn sb against + V-ing (cảnh báo ai không nên làm gì)',
    hint: '',
    explanation: 'Giới từ "against" đã mang nghĩa ngăn cản/phản đối nên KHÔNG thêm "not": "warned ... against swimming".'
  },
  {
    id: 'eng-g2-19',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "succeeded in + V-ing".',
    original: 'After three attempts, she managed to pass her driving test.',
    starter: 'After three attempts, she succeeded in ...',
    answer: 'After three attempts, she succeeded in passing her driving test.',
    acceptedAnswers: [
      'After three attempts, she succeeded in passing her driving test'
    ],
    formula: 'manage + to-V  ⇔  succeed in + V-ing (thành công trong việc gì)',
    hint: '',
    explanation: 'Đổi "managed to pass" sang "succeeded in passing".'
  },
  {
    id: 'eng-g2-20',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Thông hiểu',
    instruction: 'Viết lại câu dùng "dreamed of + V-ing".',
    original: '"I have always wanted to become an astronaut," the little boy said.',
    starter: 'The little boy always dreamed of ...',
    answer: 'The little boy always dreamed of becoming an astronaut.',
    acceptedAnswers: [
      'The little boy always dreamed of becoming an astronaut',
      'The little boy always dreamt of becoming an astronaut'
    ],
    formula: 'dream of + V-ing (mơ ước trở thành / làm gì)',
    hint: '',
    explanation: 'Sau giới từ "of" của "dreamed of" dùng V-ing → "becoming an astronaut".'
  },
  {
    id: 'eng-g2-21',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "blamed ... for + (having) V-ing".',
    original: '"You caused the traffic accident because you drove carelessly," the driver said to him.',
    starter: 'The driver blamed him for ...',
    answer: 'The driver blamed him for causing the traffic accident.',
    acceptedAnswers: [
      'The driver blamed him for causing the traffic accident',
      'The driver blamed him for having caused the traffic accident',
      'The driver blamed him for causing the traffic accident because he drove carelessly',
      'The driver blamed him for having caused the traffic accident because he drove carelessly'
    ],
    formula: 'blame sb for + V-ing / having V3 (đổ lỗi cho ai vì đã làm gì)',
    hint: '',
    explanation: 'Cấu trúc "blame someone for + V-ing / having V3" để tường thuật lời đổ lỗi.'
  },
  {
    id: 'eng-g2-22',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "It\'s no use + V-ing".',
    original: 'There is no point in waiting for a bus that will never arrive.',
    starter: "It's no use ...",
    answer: "It's no use waiting for a bus that will never arrive.",
    acceptedAnswers: [
      "It's no use waiting for a bus that will never arrive"
    ],
    formula: "There is no point in + V-ing  ⇔  It's no use + V-ing",
    hint: '',
    explanation: 'Hai cấu trúc đồng nghĩa hoàn toàn: "It\'s no use" không cần giới từ "in" phía sau.'
  },
  {
    id: 'eng-g2-23',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "admitted + (having) V3".',
    original: '"Yes, I copied my classmate\'s answers during the test," the student said.',
    starter: 'The student admitted ...',
    answer: "The student admitted having copied his classmate's answers during the test.",
    acceptedAnswers: [
      "The student admitted having copied his classmate's answers during the test",
      "The student admitted copying his classmate's answers during the test",
      "The student admitted having copied her classmate's answers during the test",
      "The student admitted copying her classmate's answers during the test"
    ],
    formula: 'admit + having V3 / V-ing (thừa nhận đã làm gì)',
    hint: '',
    explanation: 'Nhớ đổi tính từ sở hữu "my" → "his/her" và chia "having copied" (hoặc "copying") sau "admitted".'
  },
  {
    id: 'eng-g2-24',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "can\'t stand + V-ing".',
    original: 'She really hates waiting in long queues at the supermarket.',
    starter: "She can't stand ...",
    answer: "She can't stand waiting in long queues at the supermarket.",
    acceptedAnswers: [
      "She can't stand waiting in long queues at the supermarket"
    ],
    formula: "hate + V-ing  ⇔  can't stand / can't bear + V-ing (không thể chịu nổi việc gì)",
    hint: '',
    explanation: '"can\'t stand + V-ing" diễn tả cảm giác cực kỳ ghét / không chịu đựng được việc gì.'
  },
  {
    id: 'eng-g2-25',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Gerund)',
    catColor: '#fde68a',
    level: 'Vận dụng',
    instruction: 'Viết lại câu dùng "worth + V-ing".',
    original: 'You should definitely read this book about climate change.',
    starter: 'This book about climate change is ...',
    answer: 'This book about climate change is definitely worth reading.',
    acceptedAnswers: [
      'This book about climate change is definitely worth reading',
      'This book about climate change is worth reading'
    ],
    formula: 'should read + O  →  O + is (definitely) worth reading',
    hint: '',
    explanation: 'Sau "be worth" dùng V-ing dạng chủ động ("worth reading", không dùng "worth being read").'
  },
  {
    id: 'eng-g2-26',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng cấu trúc "denied + having V3" (tường thuật phủ nhận hành động quá khứ).',
    original: '"I definitely did not leak the company\'s financial report to the press," the accountant said.',
    starter: 'The accountant denied ...',
    answer: "The accountant denied having leaked the company's financial report to the press.",
    acceptedAnswers: [
      "The accountant denied having leaked the company's financial report to the press",
      "The accountant denied leaking the company's financial report to the press"
    ],
    formula: 'deny + having V3 / V-ing (KHÔNG thêm "not" vì "deny" đã mang nghĩa phủ định!)',
    hint: '',
    explanation: 'Bẫy cực lớn: "deny" đã mang nghĩa phủ định ("phủ nhận"), tuyệt đối KHÔNG viết "denied not having leaked"!'
  },
  {
    id: 'eng-g2-27',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng cấu trúc "objected to + Possessive + V-ing".',
    original: 'My parents didn\'t like the fact that I stayed out past midnight.',
    starter: 'My parents objected to ...',
    answer: 'My parents objected to my staying out past midnight.',
    acceptedAnswers: [
      'My parents objected to my staying out past midnight',
      'My parents objected to me staying out past midnight'
    ],
    formula: 'object to + tính từ sở hữu / tân ngữ + V-ing (phản đối việc ai đó làm gì)',
    hint: '',
    explanation: 'Khi chủ ngữ của Gerund khác chủ ngữ chính ("parents" ≠ "I"), ta đặt tính từ sở hữu "my" (hoặc tân ngữ "me") trước "staying".'
  },
  {
    id: 'eng-g2-28',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng Passive Gerund ("being + V3") sau "hated".',
    original: 'She hated it when people treated her like a little child.',
    starter: 'She hated ...',
    answer: 'She hated being treated like a little child.',
    acceptedAnswers: [
      'She hated being treated like a little child'
    ],
    formula: 'hate it when people + V + O  →  S + hate + being + V3',
    hint: '',
    explanation: 'Rút gọn mệnh đề bị động sau "hated" thành Passive Gerund: "She hated being treated like a little child."'
  },
  {
    id: 'eng-g2-29',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng Perfect Gerund làm Chủ ngữ ("Having + V3").',
    original: 'Because he had failed the entrance exam twice, he decided to change his study method.',
    starter: 'Having failed ...',
    answer: 'Having failed the entrance exam twice, he decided to change his study method.',
    acceptedAnswers: [
      'Having failed the entrance exam twice, he decided to change his study method'
    ],
    formula: 'Because S + had + V3, S + V2  →  Having + V3, S + V2 (rút gọn mệnh đề nguyên nhân xảy ra trước)',
    hint: '',
    explanation: 'Nhấn mạnh hành động trượt kỳ thi xảy ra trước quyết định thay đổi phương pháp học → dùng "Having failed...".'
  },
  {
    id: 'eng-g2-30',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng "was praised for + having V3".',
    original: 'The teenager had rescued two children from the burning house, so he was praised by the mayor.',
    starter: 'The teenager was praised by the mayor for ...',
    answer: 'The teenager was praised by the mayor for having rescued two children from the burning house.',
    acceptedAnswers: [
      'The teenager was praised by the mayor for having rescued two children from the burning house',
      'The teenager was praised by the mayor for rescuing two children from the burning house'
    ],
    formula: 'be praised for + having + V3 (được khen ngợi vì trước đó đã làm gì)',
    hint: '',
    explanation: 'Sau giới từ "for", dùng Perfect Gerund "having rescued" nhấn mạnh hành động dũng cảm đã hoàn tất trước khi được tuyên dương.'
  },
  {
    id: 'eng-g2-31',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng "stopped ... from + being V3" (Passive Gerund).',
    original: 'The security guards didn\'t let the priceless painting be stolen by the thieves.',
    starter: 'The security guards prevented the priceless painting from ...',
    answer: 'The security guards prevented the priceless painting from being stolen by the thieves.',
    acceptedAnswers: [
      'The security guards prevented the priceless painting from being stolen by the thieves',
      'The security guards prevented the priceless painting from being stolen'
    ],
    formula: 'prevent + O + from + being + V3 (ngăn không cho cái gì bị làm gì)',
    hint: '',
    explanation: 'Kết hợp "prevent ... from" với Passive Gerund: bức tranh vô giá bị đánh cắp → "from being stolen".'
  },
  {
    id: 'eng-g2-32',
    section: 'gerund',
    category: 'g_rewrite',
    catLabel: 'Viết lại câu (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Viết lại câu dùng "was accused of + not having V3" (Negative Perfect Gerund).',
    original: 'They claimed that the company had not followed environmental safety regulations.',
    starter: 'The company was accused of ...',
    answer: 'The company was accused of not having followed environmental safety regulations.',
    acceptedAnswers: [
      'The company was accused of not having followed environmental safety regulations',
      'The company was accused of not following environmental safety regulations'
    ],
    formula: 'be accused of + not having + V3 (bị buộc tội vì đã không làm gì)',
    hint: '',
    explanation: 'Đặt "not" ngay sau giới từ "of" và trước "having followed" → "of not having followed".'
  },

  // --- DẠNG C BỔ SUNG: NỐI CÂU & SỬA LỖI SAI (+10 câu) ---
  {
    id: 'eng-g3-07',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Nối câu (Gerund)',
    catColor: '#bbf7d0',
    level: 'Cơ bản',
    instruction: 'Nối hai câu dùng "After + V-ing".',
    original: 'She finished her homework. Then she went out with her friends.',
    starter: 'After ...',
    answer: 'After finishing her homework, she went out with her friends.',
    acceptedAnswers: [
      'After finishing her homework, she went out with her friends',
      'After having finished her homework, she went out with her friends'
    ],
    formula: 'After + V-ing / having V3, S + V2',
    hint: '',
    explanation: 'Hai mệnh đề cùng chủ ngữ "she" → rút gọn vế xảy ra trước bằng "After finishing..." (hoặc "After having finished...").'
  },
  {
    id: 'eng-g3-08',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Nối câu (Gerund)',
    catColor: '#bbf7d0',
    level: 'Cơ bản',
    instruction: 'Nối hai câu dùng "by + V-ing".',
    original: 'You can improve your English pronunciation. Practice speaking every day.',
    starter: 'You can improve your English pronunciation by ...',
    answer: 'You can improve your English pronunciation by practicing speaking every day.',
    acceptedAnswers: [
      'You can improve your English pronunciation by practicing speaking every day',
      'You can improve your English pronunciation by practising speaking every day'
    ],
    formula: 'by + V-ing (bằng cách làm gì)',
    hint: '',
    explanation: 'Sau giới từ chỉ phương thức "by" dùng V-ing → "by practicing speaking every day".'
  },
  {
    id: 'eng-g3-09',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Sửa lỗi sai (Gerund)',
    catColor: '#fecaca',
    level: 'Cơ bản',
    instruction: 'Tìm lỗi sai trong câu sau và viết lại cả câu cho đúng.',
    original: 'Câu sai: "She suggested to visit the War Remnants Museum this afternoon."',
    starter: '',
    answer: 'She suggested visiting the War Remnants Museum this afternoon.',
    acceptedAnswers: [
      'She suggested visiting the War Remnants Museum this afternoon'
    ],
    formula: 'suggest + V-ing (KHÔNG dùng suggest + to-V!)',
    hint: '',
    explanation: 'Lỗi sai kinh điển: "suggested to visit" → sửa thành "suggested visiting".'
  },
  {
    id: 'eng-g3-10',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Sửa lỗi sai (Gerund)',
    catColor: '#fecaca',
    level: 'Cơ bản',
    instruction: 'Tìm lỗi sai trong câu sau và viết lại cả câu cho đúng.',
    original: 'Câu sai: "He avoided to answer my question about the broken vase."',
    starter: '',
    answer: 'He avoided answering my question about the broken vase.',
    acceptedAnswers: [
      'He avoided answering my question about the broken vase'
    ],
    formula: 'avoid + V-ing (KHÔNG dùng avoid + to-V!)',
    hint: '',
    explanation: 'Lỗi sai: "to answer" → sửa thành "answering" vì "avoid" luôn đi với V-ing.'
  },
  {
    id: 'eng-g3-11',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Nối câu (Gerund)',
    catColor: '#bbf7d0',
    level: 'Thông hiểu',
    instruction: 'Nối hai câu dùng "In spite of + V-ing".',
    original: 'He felt extremely exhausted. However, he kept running until the finish line.',
    starter: 'In spite of ...',
    answer: 'In spite of feeling extremely exhausted, he kept running until the finish line.',
    acceptedAnswers: [
      'In spite of feeling extremely exhausted, he kept running until the finish line'
    ],
    formula: 'In spite of / Despite + V-ing, S + V (Mặc dù làm gì / cảm thấy thế nào)',
    hint: '',
    explanation: 'Hai vế cùng chủ ngữ "he" → rút gọn thành "In spite of feeling extremely exhausted, ...".'
  },
  {
    id: 'eng-g3-12',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Sửa lỗi sai (Gerund)',
    catColor: '#fecaca',
    level: 'Thông hiểu',
    instruction: 'Tìm lỗi sai trong câu sau và viết lại cả câu cho đúng.',
    original: 'Câu sai: "My uncle is used to wake up at 5 a.m. every morning."',
    starter: '',
    answer: 'My uncle is used to waking up at 5 a.m. every morning.',
    acceptedAnswers: [
      'My uncle is used to waking up at 5 a.m. every morning',
      'My uncle is used to waking up at 5 am every morning'
    ],
    formula: 'be used to + V-ing (quen với) ≠ used to + V0 (đã từng)',
    hint: '',
    explanation: 'Có động từ "is" phía trước → "is used to + V-ing", sửa "wake" thành "waking".'
  },
  {
    id: 'eng-g3-13',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Sửa lỗi sai (Gerund)',
    catColor: '#fecaca',
    level: 'Thông hiểu',
    instruction: 'Tìm lỗi sai trong câu sau và viết lại cả câu cho đúng.',
    original: 'Câu sai: "That ancient citadel is really worth to explore when you travel to Central Vietnam."',
    starter: '',
    answer: 'That ancient citadel is really worth exploring when you travel to Central Vietnam.',
    acceptedAnswers: [
      'That ancient citadel is really worth exploring when you travel to Central Vietnam'
    ],
    formula: 'be worth + V-ing (KHÔNG dùng worth + to-V!)',
    hint: '',
    explanation: 'Lỗi sai: "worth to explore" → sửa thành "worth exploring".'
  },
  {
    id: 'eng-g3-14',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Sửa lỗi sai (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Tìm lỗi sai (không chỉ vị trí lỗi) và viết lại cả câu hoàn chỉnh cho đúng.',
    original: 'Câu sai: "Playing violent video games for hours have a negative impact on teenagers."',
    starter: '',
    answer: 'Playing violent video games for hours has a negative impact on teenagers.',
    acceptedAnswers: [
      'Playing violent video games for hours has a negative impact on teenagers'
    ],
    formula: '1 cụm V-ing làm chủ ngữ luôn chia động từ SỐ ÍT ("has", không chia theo "games" hay "hours"!)',
    hint: '',
    explanation: 'Dù có 2 danh từ số nhiều ("video games", "hours") nhưng chủ ngữ thật là 1 danh động từ "Playing" → sửa "have" thành "has".'
  },
  {
    id: 'eng-g3-15',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Sửa lỗi sai (Nâng cao)',
    catColor: '#fecaca',
    level: 'Nâng cao',
    instruction: 'Tìm lỗi sai tinh vi trong câu tường thuật sau và viết lại câu đúng.',
    original: 'Câu sai: "The witness denied not having seen the suspect near the bank that evening."',
    starter: '',
    answer: 'The witness denied having seen the suspect near the bank that evening.',
    acceptedAnswers: [
      'The witness denied having seen the suspect near the bank that evening'
    ],
    formula: 'deny + having V3 (KHÔNG dùng phủ định kép "denied not..." trừ khi muốn nói ngược nghĩa!)',
    hint: '',
    explanation: 'Lỗi phủ định kép: "denied" đã mang nghĩa "phủ nhận", phải bỏ "not" → "denied having seen".'
  },
  {
    id: 'eng-g3-16',
    section: 'gerund',
    category: 'g_combine',
    catLabel: 'Nối câu (Nâng cao)',
    catColor: '#ddd6fe',
    level: 'Nâng cao',
    instruction: 'Nối hai câu bằng Perfect Passive Gerund sau giới từ "Despite".',
    original: 'He had been warned repeatedly about the slippery mountain trail. Still, he decided to hike alone.',
    starter: 'Despite ...',
    answer: 'Despite having been warned repeatedly about the slippery mountain trail, he decided to hike alone.',
    acceptedAnswers: [
      'Despite having been warned repeatedly about the slippery mountain trail, he decided to hike alone',
      'Despite being warned repeatedly about the slippery mountain trail, he decided to hike alone'
    ],
    formula: 'Despite + having been + V3, S + V2 (Mặc dù trước đó đã bị/được làm gì)',
    hint: '',
    explanation: 'Kết hợp 3 điểm ngữ pháp nâng cao: giới từ "Despite" + Perfect Gerund + Thể bị động → "Despite having been warned repeatedly...".'
  }
];



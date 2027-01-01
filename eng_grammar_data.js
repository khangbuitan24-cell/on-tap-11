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
  }
];

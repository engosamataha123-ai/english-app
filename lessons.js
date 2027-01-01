/* Content for إنجليزي كل يوم — 30 lessons, 10 per track. */
window.LESSONS = [
  /* ================= مبتدئ ================= */
  {
    id: "b01", level: "beginner", situation: "تعارف", title: "أول كلمة",
    goal: "تقدّم نفسك وتسأل عن اسم حد.",
    dialogue: [
      { en: "Hi, I'm Omar. What's your name?", ar: "أهلاً، أنا عمر. ما اسمك؟" },
      { en: "I'm Sara. Nice to meet you.", ar: "أنا سارة. تشرفت بمعرفتك." }
    ],
    words: [
      { en: "hi", ar: "أهلاً" },
      { en: "name", ar: "اسم" },
      { en: "meet", ar: "يقابل" },
      { en: "nice", ar: "لطيف" }
    ],
    tip: "«I'm» اختصار «I am»، وبنستخدمه كل مرة نعرّف فيها بنفسنا.",
    check: [
      { q: "إيه معنى «name»؟", options: ["اسم", "بيت", "شغل", "رقم"], answer: 0 },
      { q: "أكمل: «Nice to ___ you.»", options: ["meet", "name", "hi", "I'm"], answer: 0 },
      { q: "إيه الرد المناسب على «What's your name?»", options: ["I'm Sara.", "I'm fine.", "It's ten.", "Yes, please."], answer: 0 }
    ]
  },
  {
    id: "b02", level: "beginner", situation: "مطعم", title: "بكام ده؟",
    goal: "تسأل عن السعر وتفهم الإجابة.",
    dialogue: [
      { en: "How much is this?", ar: "بكم هذا؟" },
      { en: "It's twenty pounds.", ar: "بعشرين جنيه." }
    ],
    words: [
      { en: "how much", ar: "بكم" },
      { en: "this", ar: "هذا" },
      { en: "twenty", ar: "عشرون" },
      { en: "pound", ar: "جنيه" },
      { en: "price", ar: "سعر" }
    ],
    tip: "«How much» للسعر، و«How many» للعدد. متلخبطهمش.",
    check: [
      { q: "إيه معنى «How much is this?»", options: ["بكم هذا؟", "إيه هذا؟", "فين هذا؟", "إمتى هذا؟"], answer: 0 },
      { q: "أكمل: «It's ten ___.»", options: ["pounds", "pound", "price", "much"], answer: 0 },
      { q: "عايز تعرف سعر حاجة، تقول إيه؟", options: ["How much is this?", "How are you?", "Where is this?", "What time is it?"], answer: 0 }
    ]
  },
  {
    id: "b03", level: "beginner", situation: "مطعم", title: "أطلب أكل",
    goal: "تطلب أكل بلطف في مطعم.",
    dialogue: [
      { en: "Can I have a chicken sandwich, please?", ar: "ممكن ساندوتش فراخ، لو سمحت؟" },
      { en: "Sure. Anything to drink?", ar: "أكيد. أي شيء تشربه؟" }
    ],
    words: [
      { en: "can I have", ar: "ممكن آخذ" },
      { en: "chicken", ar: "فراخ" },
      { en: "sandwich", ar: "ساندوتش" },
      { en: "please", ar: "لو سمحت" },
      { en: "drink", ar: "يشرب / مشروب" }
    ],
    tip: "كلمة «please» بتخلي الطلب ألطف، وحطها في الآخر.",
    check: [
      { q: "إيه معنى «chicken»؟", options: ["فراخ", "لحمة", "سمك", "عيش"], answer: 0 },
      { q: "أكمل: «Can I ___ a coffee, please?»", options: ["have", "drink", "please", "sure"], answer: 0 },
      { q: "الويتر سألك «Anything to drink?»، ترد إيه؟", options: ["Water, please.", "It's twenty pounds.", "I'm Sara.", "Nice to meet you."], answer: 0 }
    ]
  },
  {
    id: "b04", level: "beginner", situation: "مواصلات", title: "تاكسي",
    goal: "تقول للسواق يوديك فين وتسأل عن الوقت.",
    dialogue: [
      { en: "Take me to the station, please.", ar: "خذني إلى المحطة، لو سمحت." },
      { en: "OK. It's ten minutes from here.", ar: "تمام. عشر دقائق من هنا." }
    ],
    words: [
      { en: "take me", ar: "خذني" },
      { en: "station", ar: "محطة" },
      { en: "minutes", ar: "دقائق" },
      { en: "from", ar: "من" },
      { en: "here", ar: "هنا" }
    ],
    tip: "«Take me to…» أسهل جملة تنفعك في أي تاكسي في أي بلد.",
    check: [
      { q: "إيه معنى «station»؟", options: ["محطة", "شارع", "مطار", "فندق"], answer: 0 },
      { q: "أكمل: «It's ten ___ from here.»", options: ["minutes", "minute", "station", "take"], answer: 0 },
      { q: "عايز السواق يوديك المطار، تقول إيه؟", options: ["Take me to the airport, please.", "How much is this?", "I'm new here.", "Can I have water?"], answer: 0 }
    ]
  },
  {
    id: "b05", level: "beginner", situation: "شغل", title: "أول يوم",
    goal: "تعرّف بنفسك في مكان شغل جديد.",
    dialogue: [
      { en: "Hi, I'm new here. My name is Omar.", ar: "أهلاً، أنا جديد هنا. اسمي عمر." },
      { en: "Welcome! I'm Mona. I work in this office.", ar: "أهلاً بك! أنا منى. أعمل في هذا المكتب." }
    ],
    words: [
      { en: "new", ar: "جديد" },
      { en: "welcome", ar: "أهلاً بك" },
      { en: "work", ar: "يعمل" },
      { en: "office", ar: "مكتب" },
      { en: "my", ar: "ملكي (بتاعي)" }
    ],
    tip: "قول اسمك بعد «My name is…» ببطء، كده أسهل يفهموك.",
    check: [
      { q: "إيه معنى «office»؟", options: ["مكتب", "بيت", "محطة", "مطعم"], answer: 0 },
      { q: "أكمل: «I ___ in this office.»", options: ["work", "welcome", "new", "name"], answer: 0 },
      { q: "حد قالك «Welcome!»، ترد إيه؟", options: ["Thank you.", "Twenty pounds.", "Ten minutes.", "Where is the gate?"], answer: 0 }
    ]
  },
  {
    id: "b06", level: "beginner", situation: "مكالمة", title: "أول مكالمة",
    goal: "تبدأ مكالمة تليفون وتطلب حد.",
    dialogue: [
      { en: "Hello, this is Omar. Can I speak to Sara?", ar: "ألو، أنا عمر. ممكن أتكلم مع سارة؟" },
      { en: "Hold on a minute, please.", ar: "انتظر دقيقة، لو سمحت." }
    ],
    words: [
      { en: "hello", ar: "ألو / مرحباً" },
      { en: "speak", ar: "يتكلم" },
      { en: "hold on", ar: "انتظر" },
      { en: "minute", ar: "دقيقة" },
      { en: "this is", ar: "أنا (في التليفون)" }
    ],
    tip: "في التليفون بنقول «This is Omar» مش «I'm Omar».",
    check: [
      { q: "إيه معنى «hold on»؟", options: ["انتظر", "اتكلم", "اقفل", "اتصل"], answer: 0 },
      { q: "أكمل: «Can I ___ to Sara?»", options: ["speak", "hold", "hello", "this"], answer: 0 },
      { q: "عايز تعرّف بنفسك في التليفون، تقول إيه؟", options: ["This is Omar.", "I'm new here.", "Take me to the station.", "Nice to meet you, Sara."], answer: 0 }
    ]
  },
  {
    id: "b07", level: "beginner", situation: "إيميل", title: "إيميل قصير",
    goal: "تكتب إيميل قصير تطلب ميعاد.",
    dialogue: [
      { en: "Hi Sara, can we meet tomorrow at ten?", ar: "أهلاً سارة، ممكن نتقابل غداً الساعة عشرة؟" },
      { en: "Sure, see you then.", ar: "أكيد، أراك وقتها." }
    ],
    words: [
      { en: "tomorrow", ar: "غداً" },
      { en: "meet", ar: "يتقابل" },
      { en: "then", ar: "وقتها" },
      { en: "email", ar: "بريد إلكتروني" },
      { en: "send", ar: "يرسل" }
    ],
    tip: "«See you then» معناها «أشوفك في الميعاد ده».",
    check: [
      { q: "إيه معنى «tomorrow»؟", options: ["غداً", "أمس", "الآن", "بعد بكرة"], answer: 0 },
      { q: "أكمل: «Can we ___ tomorrow?»", options: ["meet", "send", "then", "email"], answer: 0 },
      { q: "عايز تطلب ميعاد في إيميل، أنسب جملة إيه؟", options: ["Can we meet tomorrow at ten?", "I work in this office.", "It's twenty pounds.", "Hold on a minute."], answer: 0 }
    ]
  },
  {
    id: "b08", level: "beginner", situation: "سفر", title: "في المطار",
    goal: "تلاقي بوابتك في المطار.",
    dialogue: [
      { en: "Where is the gate?", ar: "أين البوابة؟" },
      { en: "Gate twelve is on the left.", ar: "البوابة اثنا عشر على اليسار." }
    ],
    words: [
      { en: "where", ar: "أين" },
      { en: "gate", ar: "بوابة" },
      { en: "left", ar: "يسار" },
      { en: "flight", ar: "رحلة" },
      { en: "passport", ar: "جواز سفر" }
    ],
    tip: "«left» يسار و«right» يمين. خلي بالك منهم في المطار.",
    check: [
      { q: "إيه معنى «gate»؟", options: ["بوابة", "جواز سفر", "رحلة", "حقيبة"], answer: 0 },
      { q: "أكمل: «Gate twelve is on the ___.»", options: ["left", "flight", "where", "gate"], answer: 0 },
      { q: "عايز تسأل عن البوابة، تقول إيه؟", options: ["Where is the gate?", "How much is this?", "Can I have water?", "What's your name?"], answer: 0 }
    ]
  },
  {
    id: "b09", level: "beginner", situation: "مواصلات", title: "الساعة كام؟",
    goal: "تسأل عن الوقت وتقول ميعادك.",
    dialogue: [
      { en: "What time is it?", ar: "كم الساعة؟" },
      { en: "It's half past nine.", ar: "الساعة تسعة والنصف." }
    ],
    words: [
      { en: "what time", ar: "كم الساعة" },
      { en: "half past", ar: "والنصف" },
      { en: "o'clock", ar: "تمام الساعة" },
      { en: "early", ar: "مبكر" },
      { en: "late", ar: "متأخر" }
    ],
    tip: "«half past nine» = ٩:٣٠. في الإنجليزي بنقول النص بعد الساعة.",
    check: [
      { q: "إيه معنى «half past nine»؟", options: ["٩:٣٠", "٩:١٥", "٩:٤٥", "١٠:٣٠"], answer: 0 },
      { q: "أكمل: «The class starts at ten ___.»", options: ["o'clock", "half", "time", "late"], answer: 0 },
      { q: "عايز تعرف الوقت، تسأل إزاي؟", options: ["What time is it?", "Where is it?", "How much is it?", "Who is it?"], answer: 0 }
    ]
  },
  {
    id: "b10", level: "beginner", situation: "مطعم", title: "في السوبر ماركت",
    goal: "تسأل عن حاجة في السوبر ماركت.",
    dialogue: [
      { en: "Do you have milk?", ar: "عندكم لبن؟" },
      { en: "Yes, it's next to the bread.", ar: "نعم، إنه بجانب الخبز." }
    ],
    words: [
      { en: "do you have", ar: "عندكم" },
      { en: "milk", ar: "لبن" },
      { en: "bread", ar: "خبز" },
      { en: "next to", ar: "بجانب" },
      { en: "buy", ar: "يشتري" }
    ],
    tip: "«Do you have…?» تنفع في أي محل تسأل عن أي حاجة.",
    check: [
      { q: "إيه معنى «next to»؟", options: ["بجانب", "فوق", "تحت", "وراء"], answer: 0 },
      { q: "أكمل: «___ you have milk?»", options: ["Do", "Does", "Is", "Are"], answer: 0 },
      { q: "عايز تسأل عن الخبز، تقول إيه؟", options: ["Do you have bread?", "It's next to the milk.", "I buy bread.", "Bread is twenty."], answer: 0 }
    ]
  },

  /* ================= متوسط ================= */
  {
    id: "m01", level: "intermediate", situation: "تعارف", title: "أسئلة شخصية",
    goal: "تتكلم عن سكنك وشغلك بجمل أطول.",
    dialogue: [
      { en: "How long have you lived in Cairo?", ar: "منذ متى تعيش في القاهرة؟" },
      { en: "I've lived here for three years. I work at a bank.", ar: "أعيش هنا منذ ثلاث سنوات. أعمل في بنك." },
      { en: "That's interesting. What do you do there?", ar: "هذا مثير للاهتمام. ماذا تعمل هناك؟" }
    ],
    words: [
      { en: "how long", ar: "منذ متى / كم مدة" },
      { en: "lived", ar: "عاش" },
      { en: "for", ar: "لمدة" },
      { en: "bank", ar: "بنك" },
      { en: "interesting", ar: "مثير للاهتمام" }
    ],
    tip: "مع «for» بنقول المدة: for three years. ومع «since» بنقول البداية: since 2020.",
    check: [
      { q: "إيه الفرق الصح؟", options: ["I've lived here for three years.", "I've lived here since three years.", "I live here for three years ago.", "I'm living here since three years."], answer: 0 },
      { q: "أكمل: «I've lived here ___ three years.»", options: ["for", "since", "from", "during"], answer: 0 },
      { q: "«How long have you lived here?» الرد المناسب إيه؟", options: ["For three years.", "In Cairo.", "At a bank.", "Yes, I do."], answer: 0 }
    ]
  },
  {
    id: "m02", level: "intermediate", situation: "مطعم", title: "حجز ترابيزة",
    goal: "تحجز ترابيزة وتتفق على ميعاد بديل.",
    dialogue: [
      { en: "I'd like to book a table for two at eight.", ar: "أريد أن أحجز طاولة لشخصين الساعة الثامنة." },
      { en: "I'm sorry, we're fully booked at eight. Would nine work?", ar: "آسف، نحن محجوزون بالكامل الساعة الثامنة. هل يناسبك التاسعة؟" },
      { en: "Nine is fine. Thank you.", ar: "التاسعة مناسبة. شكراً." }
    ],
    words: [
      { en: "book", ar: "يحجز" },
      { en: "table", ar: "طاولة" },
      { en: "fully booked", ar: "محجوز بالكامل" },
      { en: "would nine work", ar: "هل تناسبك التاسعة" },
      { en: "fine", ar: "مناسب / تمام" }
    ],
    tip: "«I'd like to…» أرقى من «I want to…» في المطاعم والفنادق.",
    check: [
      { q: "إيه معنى «fully booked»؟", options: ["محجوز بالكامل", "مفتوح", "فاضي", "مغلق"], answer: 0 },
      { q: "أكمل: «I'd like to ___ a table for two.»", options: ["book", "make", "take", "work"], answer: 0 },
      { q: "المطعم قال «We're fully booked at eight»، ترد إيه؟", options: ["Would nine work?", "I'm fine, thanks.", "How much is it?", "Where is the table?"], answer: 0 }
    ]
  },
  {
    id: "m03", level: "intermediate", situation: "مواصلات", title: "الاتجاهات",
    goal: "تسأل عن الطريق وتفهم الاتجاهات.",
    dialogue: [
      { en: "How do I get to the museum?", ar: "كيف أصل إلى المتحف؟" },
      { en: "Take the metro to Sadat station, then walk for five minutes.", ar: "خذ المترو إلى محطة السادات، ثم امشِ خمس دقائق." },
      { en: "Is it far from the station?", ar: "هل هو بعيد عن المحطة؟" },
      { en: "No, it's just around the corner.", ar: "لا، إنه عند الناصية فقط." }
    ],
    words: [
      { en: "get to", ar: "يصل إلى" },
      { en: "walk", ar: "يمشي" },
      { en: "far", ar: "بعيد" },
      { en: "around the corner", ar: "عند الناصية" },
      { en: "then", ar: "ثم / بعدها" }
    ],
    tip: "«around the corner» معناها قريب جداً، مش «في الكورنة» حرفياً.",
    check: [
      { q: "إيه معنى «around the corner»؟", options: ["قريب جداً", "بعيد جداً", "على اليمين", "في المحطة"], answer: 0 },
      { q: "أكمل: «How do I ___ to the museum?»", options: ["get", "go", "take", "walk"], answer: 0, accept: [1] },
      { q: "عايز تسأل إذا كان المكان بعيد، تقول إيه؟", options: ["Is it far?", "Is it open?", "Is it cheap?", "Is it late?"], answer: 0 }
    ]
  },
  {
    id: "m04", level: "intermediate", situation: "شغل", title: "اجتماع",
    goal: "تراجع خطة وتطلب حاجة من زميل.",
    dialogue: [
      { en: "Let's go over the plan for next week.", ar: "لنراجع خطة الأسبوع القادم." },
      { en: "Could you send me the numbers before the meeting?", ar: "هل يمكنك إرسال الأرقام لي قبل الاجتماع؟" },
      { en: "Sure, I'll send them tonight.", ar: "أكيد، سأرسلها الليلة." }
    ],
    words: [
      { en: "go over", ar: "يراجع" },
      { en: "plan", ar: "خطة" },
      { en: "numbers", ar: "أرقام" },
      { en: "before", ar: "قبل" },
      { en: "tonight", ar: "الليلة" }
    ],
    tip: "«Could you…?» ألطف من «Can you…?» في الشغل.",
    check: [
      { q: "إيه معنى «go over»؟", options: ["يراجع", "يلغي", "يبدأ", "ينتهي"], answer: 0 },
      { q: "أكمل: «Could you ___ me the numbers?»", options: ["send", "sent", "sending", "sends"], answer: 0 },
      { q: "ألطف طريقة تطلب حاجة من زميل إيه؟", options: ["Could you send me the file?", "Send me the file.", "You must send the file.", "I want the file now."], answer: 0 }
    ]
  },
  {
    id: "m05", level: "intermediate", situation: "مكالمة", title: "تأجيل ميعاد",
    goal: "تأجل ميعاد بلطف وتتفق على بديل.",
    dialogue: [
      { en: "I'm afraid I can't make it at three.", ar: "للأسف لا أستطيع الحضور الساعة الثالثة." },
      { en: "No problem. Could we push it to four?", ar: "لا مشكلة. هل نؤجلها إلى الرابعة؟" },
      { en: "Four works for me. Sorry for the change.", ar: "الرابعة مناسبة لي. آسف على التغيير." }
    ],
    words: [
      { en: "I'm afraid", ar: "للأسف" },
      { en: "make it", ar: "أتمكن من الحضور" },
      { en: "push it", ar: "نؤجلها" },
      { en: "works for me", ar: "مناسبة لي" },
      { en: "change", ar: "تغيير" }
    ],
    tip: "«I'm afraid» هنا مش خوف، معناها «للأسف». بتلطّف الرفض.",
    check: [
      { q: "«I'm afraid I can't make it» معناها إيه؟", options: ["للأسف مش هقدر أجي", "أنا خايف أجي", "مش عايز أجي", "هأجي متأخر"], answer: 0 },
      { q: "أكمل: «Could we ___ it to four?»", options: ["push", "work", "make", "change"], answer: 0, accept: [3] },
      { q: "«Four works for me» معناها إيه؟", options: ["الرابعة مناسبة لي", "الرابعة شغل", "الرابعة صعبة", "الرابعة بعيدة"], answer: 0 }
    ]
  },
  {
    id: "m06", level: "intermediate", situation: "إيميل", title: "إيميل طلب",
    goal: "تكتب إيميل رسمي قصير تسأل عن فاتورة.",
    dialogue: [
      { en: "Dear Sara, I'm writing to ask about the invoice for November.", ar: "عزيزتي سارة، أكتب لأجل السؤال عن فاتورة نوفمبر." },
      { en: "Could you please confirm the total and the payment date?", ar: "هل يمكنك تأكيد الإجمالي وتاريخ الدفع؟" },
      { en: "Best regards, Omar", ar: "مع أطيب التحيات، عمر" }
    ],
    words: [
      { en: "I'm writing to", ar: "أكتب لأجل" },
      { en: "ask about", ar: "يسأل عن" },
      { en: "invoice", ar: "فاتورة" },
      { en: "confirm", ar: "يؤكد" },
      { en: "payment", ar: "دفع" },
      { en: "regards", ar: "تحيات" }
    ],
    tip: "«Best regards» ختام محترم لأي إيميل شغل.",
    check: [
      { q: "إيه معنى «invoice»؟", options: ["فاتورة", "إيصال دفع", "طلب", "عقد"], answer: 0 },
      { q: "أكمل: «Could you please ___ the total?»", options: ["confirm", "confirms", "confirming", "confirmed"], answer: 0 },
      { q: "إزاي تختم إيميل شغل؟", options: ["Best regards,", "Bye bye,", "See you,", "OK,"], answer: 0 }
    ]
  },
  {
    id: "m07", level: "intermediate", situation: "سفر", title: "في الفندق",
    goal: "تسجل دخولك وتطلب خروج متأخر.",
    dialogue: [
      { en: "Hello, I have a reservation under Osama.", ar: "مرحباً، عندي حجز باسم أسامة." },
      { en: "Could I have a late checkout tomorrow?", ar: "هل يمكنني الحصول على خروج متأخر غداً؟" },
      { en: "Certainly. Checkout is at two instead of twelve.", ar: "بالتأكيد. الخروج الساعة الثانية بدلاً من الثانية عشرة." }
    ],
    words: [
      { en: "reservation", ar: "حجز" },
      { en: "under", ar: "باسم" },
      { en: "late checkout", ar: "خروج متأخر" },
      { en: "certainly", ar: "بالتأكيد" },
      { en: "instead of", ar: "بدلاً من" }
    ],
    tip: "الحجز «under» اسمك، يعني باسمك. مش «with».",
    check: [
      { q: "«I have a reservation under Osama» معناها إيه؟", options: ["عندي حجز باسم أسامة", "عندي حجز تحت أسامة", "أسامة حجز لي", "أنا أسامة الحاجز"], answer: 0 },
      { q: "أكمل: «Checkout is at two ___ of twelve.»", options: ["instead", "under", "certainly", "late"], answer: 0 },
      { q: "عايز تطلب خروج متأخر، تقول إيه؟", options: ["Could I have a late checkout?", "Could I have a late breakfast?", "Can I check in later?", "Where is the checkout?"], answer: 0 }
    ]
  },
  {
    id: "m08", level: "intermediate", situation: "مطعم", title: "شكوى بلطف",
    goal: "تشكو من طلب غلط من غير ما تزعل حد.",
    dialogue: [
      { en: "Excuse me, this isn't what I ordered.", ar: "لو سمحت، هذا ليس ما طلبته." },
      { en: "I'm sorry about that. Would you like me to change it?", ar: "آسف على ذلك. هل تحب أن أغيّره؟" },
      { en: "Yes, please. Thank you.", ar: "نعم، لو سمحت. شكراً." }
    ],
    words: [
      { en: "excuse me", ar: "لو سمحت" },
      { en: "order", ar: "يطلب / طلب" },
      { en: "change", ar: "يغيّر" },
      { en: "sorry about", ar: "آسف على" },
      { en: "would you like", ar: "هل تحب" }
    ],
    tip: "ابدأ الشكوى بـ«Excuse me» وسيبها هادية، النتيجة بتبقى أحسن.",
    check: [
      { q: "إيه معنى «Excuse me»؟", options: ["لو سمحت", "آسف", "شكراً", "مع السلامة"], answer: 0 },
      { q: "أكمل: «This isn't what I ___.»", options: ["ordered", "order", "ordering", "orders"], answer: 0 },
      { q: "ألطف بداية لشكوى في مطعم إيه؟", options: ["Excuse me, this isn't what I ordered.", "This food is bad.", "You made a mistake.", "I want the manager."], answer: 0 }
    ]
  },
  {
    id: "m09", level: "intermediate", situation: "مكالمة", title: "عند الطبيب",
    goal: "توصف تعبك للطبيب وتجاوب على أسئلته.",
    dialogue: [
      { en: "I've had a headache since yesterday.", ar: "عندي صداع منذ أمس." },
      { en: "Do you have a temperature?", ar: "هل عندك حرارة؟" },
      { en: "Yes, and I feel tired all the time.", ar: "نعم، وأشعر بتعب طول الوقت." }
    ],
    words: [
      { en: "headache", ar: "صداع" },
      { en: "since", ar: "منذ" },
      { en: "temperature", ar: "حرارة" },
      { en: "tired", ar: "متعب" },
      { en: "all the time", ar: "طول الوقت" }
    ],
    tip: "«I've had… since…» بتقول إن الحالة بدأت من وقت معين ولسه مستمرة.",
    check: [
      { q: "إيه معنى «headache»؟", options: ["صداع", "مغص", "كحة", "حرارة"], answer: 0 },
      { q: "أكمل: «I've had a headache ___ yesterday.»", options: ["since", "for", "from", "at"], answer: 0 },
      { q: "الطبيب سألك «Do you have a temperature?»، ترد إيه؟", options: ["Yes, I do.", "Yes, I am.", "Yes, I have headache.", "Yes, it is."], answer: 0 }
    ]
  },
  {
    id: "m10", level: "intermediate", situation: "شغل", title: "الامتحان",
    goal: "تتكلم عن امتحان ومذاكرة.",
    dialogue: [
      { en: "How did the exam go?", ar: "كيف كان الامتحان؟" },
      { en: "Not bad, but I didn't finish the last question.", ar: "ليس سيئاً، لكني لم أنهِ السؤال الأخير." },
      { en: "Don't worry. You can revise it tonight.", ar: "لا تقلق. يمكنك مراجعته الليلة." }
    ],
    words: [
      { en: "exam", ar: "امتحان" },
      { en: "finish", ar: "ينهي" },
      { en: "worry", ar: "يقلق" },
      { en: "revise", ar: "يراجع" },
      { en: "last", ar: "الأخير" }
    ],
    tip: "«How did it go?» سؤال عام عن نتيجة أي حاجة، مش بس الامتحان.",
    check: [
      { q: "«How did the exam go?» معناها إيه؟", options: ["الامتحان كان إزاي؟", "الامتحان راح فين؟", "إمتى الامتحان؟", "فين الامتحان؟"], answer: 0 },
      { q: "أكمل: «I didn't ___ the last question.»", options: ["finish", "finished", "finishing", "finishes"], answer: 0 },
      { q: "إيه معنى «revise»؟", options: ["يراجع", "يكتب", "يقرأ بسرعة", "ينسى"], answer: 0 }
    ]
  },

  /* ================= متقدم ================= */
  {
    id: "a01", level: "advanced", situation: "شغل", title: "مقابلة عمل",
    goal: "تعرّف بنفسك في مقابلة بشكل احترافي.",
    dialogue: [
      { en: "Tell me a little about yourself.", ar: "حدّثني قليلاً عن نفسك." },
      { en: "I've been working as a web developer for four years, mostly on small business sites.", ar: "أعمل مطور ويب منذ أربع سنوات، وغالباً على مواقع الشركات الصغيرة." },
      { en: "What made you apply for this role?", ar: "ما الذي جعلك تتقدم لهذه الوظيفة؟" },
      { en: "I want to work on bigger projects with a stronger team.", ar: "أريد العمل على مشاريع أكبر مع فريق أقوى." }
    ],
    words: [
      { en: "apply for", ar: "يتقدم إلى" },
      { en: "role", ar: "وظيفة / دور" },
      { en: "mostly", ar: "غالباً" },
      { en: "project", ar: "مشروع" },
      { en: "team", ar: "فريق" }
    ],
    tip: "في المقابلة ابدأ بالخبرة والزمن: «I've been working as… for…».",
    check: [
      { q: "إيه معنى «apply for»؟", options: ["يتقدم لـ", "يوافق على", "يستقيل من", "يسأل عن"], answer: 0 },
      { q: "أكمل: «I've been working as a developer ___ four years.»", options: ["for", "since", "from", "during"], answer: 0 },
      { q: "أفضل رد على «Tell me about yourself» في مقابلة إيه؟", options: ["I've been working as a web developer for four years.", "I'm fine, thank you.", "My name is Omar and I like football.", "I don't know what to say."], answer: 0 }
    ]
  },
  {
    id: "a02", level: "advanced", situation: "مطعم", title: "تعديل الطلب",
    goal: "تعدّل طلبك وتعتذر عن خطأ بلباقة.",
    dialogue: [
      { en: "Would it be possible to change my order? I asked for the soup without cream.", ar: "هل من الممكن تغيير طلبي؟ لقد طلبت الشوربة بدون كريمة." },
      { en: "Of course. I do apologise for the mistake.", ar: "بالطبع. أعتذر بشدة عن الخطأ." },
      { en: "No harm done. Could you also bring some water?", ar: "لا ضرر. هل يمكنك أيضاً إحضار بعض الماء؟" }
    ],
    words: [
      { en: "would it be possible", ar: "هل من الممكن" },
      { en: "apologise", ar: "يعتذر" },
      { en: "mistake", ar: "خطأ" },
      { en: "no harm done", ar: "لا ضرر / ولا يهمك" },
      { en: "bring", ar: "يحضر / يجيب" }
    ],
    tip: "«Would it be possible to…» أرقى صيغة طلب، تنفع في المطاعم والفنادق والشغل.",
    check: [
      { q: "إيه معنى «No harm done»؟", options: ["ولا يهمك", "ممنوع الدخول", "أنا غلطان", "خد بالك"], answer: 0 },
      { q: "أكمل: «Would it be ___ to change my order?» (المعنى: ممكن؟)", options: ["possible", "possibly", "possibility", "impossible"], answer: 0 },
      { q: "أرقى طريقة تطلب تعديل إيه؟", options: ["Would it be possible to change my order?", "Change my order.", "My order is wrong.", "I don't want this."], answer: 0 }
    ]
  },
  {
    id: "a03", level: "advanced", situation: "مواصلات", title: "تأخير ومشكلة",
    goal: "تشرح مشكلة حصلت في الطريق وتحلّها.",
    dialogue: [
      { en: "The train was cancelled, so I had to take a taxi.", ar: "تم إلغاء القطار، فاضطررت لأخذ سيارة أجرة." },
      { en: "That explains why you're late. Did you tell the client?", ar: "هذا يفسر تأخرك. هل أخبرت العميل؟" },
      { en: "Yes, I called him and moved the meeting to eleven.", ar: "نعم، اتصلت به ونقلت الاجتماع إلى الحادية عشرة." }
    ],
    words: [
      { en: "cancelled", ar: "ملغى" },
      { en: "had to", ar: "اضطر إلى" },
      { en: "explains", ar: "يفسّر" },
      { en: "client", ar: "عميل" },
      { en: "move", ar: "ينقل / يؤجل" }
    ],
    tip: "«had to» ماضي «have to»: اضطررت. و«That explains why…» تفسّر سبب حاجة.",
    check: [
      { q: "إيه معنى «I had to take a taxi»؟", options: ["اضطررت لآخذ تاكسي", "كان عندي تاكسي", "أخذت تاكسي قبل كده", "مش عايز تاكسي"], answer: 0 },
      { q: "أكمل: «That ___ why you're late.»", options: ["explains", "explain", "explained", "explaining"], answer: 0, accept: [2] },
      { q: "إزاي تفسّر تأخرك لمديرك؟", options: ["The train was cancelled, so I had to take a taxi.", "I'm late because I'm late.", "The train is bad.", "I didn't want to come early."], answer: 0 }
    ]
  },
  {
    id: "a04", level: "advanced", situation: "شغل", title: "موعد نهائي",
    goal: "تناقش مخاطر موعد التسليم وتطلب متابعة.",
    dialogue: [
      { en: "If we don't get the approval by Thursday, we'll miss the deadline.", ar: "إذا لم نحصل على الموافقة قبل الخميس، سنفوّت الموعد النهائي." },
      { en: "I'll follow up with them today and let you know.", ar: "سأتابع معهم اليوم وأخبرك." },
      { en: "Thanks. Please keep it short and clear.", ar: "شكراً. اجعلها قصيرة وواضحة." }
    ],
    words: [
      { en: "approval", ar: "موافقة" },
      { en: "deadline", ar: "موعد نهائي" },
      { en: "follow up", ar: "يتابع" },
      { en: "let you know", ar: "أخبرك" },
      { en: "clear", ar: "واضح" }
    ],
    tip: "«If + مضارع، will + مصدر» هي القاعدة الأولى للشرط.",
    check: [
      { q: "إيه معنى «deadline»؟", options: ["الموعد النهائي", "الموعد الأول", "الخط الأخير", "العقد"], answer: 0 },
      { q: "أكمل: «If we don't get the approval, we ___ the deadline.»", options: ["will miss", "missed", "missing", "would miss"], answer: 0 },
      { q: "إيه معنى «follow up»؟", options: ["يتابع", "يلغي", "ينسى", "يبدأ من الأول"], answer: 0 }
    ]
  },
  {
    id: "a05", level: "advanced", situation: "مكالمة", title: "مكالمة رسمية",
    goal: "تتعامل مع مكالمة رسمية عن وظيفة.",
    dialogue: [
      { en: "Good morning, I'm calling regarding your application.", ar: "صباح الخير، أتصل بخصوص طلب التقديم الخاص بك." },
      { en: "Thank you for calling. I'm available any time after noon.", ar: "شكراً على الاتصال. أنا متاح أي وقت بعد الظهر." },
      { en: "Great. We'd like to invite you for an interview on Sunday.", ar: "عظيم. نود أن ندعوك لمقابلة يوم الأحد." }
    ],
    words: [
      { en: "regarding", ar: "بخصوص" },
      { en: "application", ar: "طلب تقديم" },
      { en: "available", ar: "متاح" },
      { en: "invite", ar: "يدعو" },
      { en: "interview", ar: "مقابلة" }
    ],
    tip: "«regarding» رسمية أكتر من «about» في المكالمات والإيميلات الرسمية.",
    check: [
      { q: "إيه معنى «regarding»؟", options: ["بخصوص", "بخصوصك", "بعد", "بالرغم من"], answer: 0 },
      { q: "أكمل: «I'm calling ___ your application.»", options: ["regarding", "regard", "regarded", "regards"], answer: 0 },
      { q: "إيه معنى «I'm available after noon»؟", options: ["أنا متاح بعد الظهر", "أنا مشغول بعد الظهر", "أنا في المكتب بعد الظهر", "أنا مسافر بعد الظهر"], answer: 0 }
    ]
  },
  {
    id: "a06", level: "advanced", situation: "إيميل", title: "إيميل اعتذار",
    goal: "تعتذر عن تأخير الرد وتبعت المرفقات.",
    dialogue: [
      { en: "Please accept my apologies for the delay in replying.", ar: "أرجو قبول اعتذاري عن تأخير الرد." },
      { en: "I was away on a short trip and have only just seen your message.", ar: "كنت مسافراً في رحلة قصيرة ولم أرَ رسالتك إلا الآن." },
      { en: "I've attached the file you asked for. Let me know if anything is missing.", ar: "أرفقت الملف الذي طلبته. أخبرني إذا كان هناك شيء ناقص." }
    ],
    words: [
      { en: "apologies", ar: "اعتذار" },
      { en: "delay", ar: "تأخير" },
      { en: "away", ar: "مسافر / بعيد" },
      { en: "attached", ar: "مرفق" },
      { en: "missing", ar: "ناقص" }
    ],
    tip: "«I've attached…» جملة أساسية في أي إيميل فيه ملف.",
    check: [
      { q: "إيه معنى «I've attached the file»؟", options: ["أرفقت الملف", "حذفت الملف", "قرأت الملف", "طبعت الملف"], answer: 0 },
      { q: "أكمل: «Please accept my apologies ___ the delay.»", options: ["for", "of", "to", "on"], answer: 0 },
      { q: "إزاي تعتذر عن تأخير الرد بشكل رسمي؟", options: ["Please accept my apologies for the delay in replying.", "Sorry I was late.", "I didn't reply.", "Sorry, I forgot you."], answer: 0 }
    ]
  },
  {
    id: "a07", level: "advanced", situation: "سفر", title: "مشكلة في المطار",
    goal: "تحل مشكلة رحلة ملغية وشنطة ضايعة.",
    dialogue: [
      { en: "My connecting flight was cancelled and my luggage hasn't arrived.", ar: "تم إلغاء رحلة الترانزيت الخاصة بي ولم تصل أمتعتي." },
      { en: "I'm sorry for the inconvenience. Do you have your baggage tag?", ar: "آسف على الإزعاج. هل لديك بطاقة الأمتعة؟" },
      { en: "Yes, here it is. Can you put me on the next flight?", ar: "نعم، تفضل. هل يمكنك وضعي على الرحلة التالية؟" }
    ],
    words: [
      { en: "connecting flight", ar: "رحلة ترانزيت" },
      { en: "luggage", ar: "أمتعة" },
      { en: "inconvenience", ar: "إزعاج" },
      { en: "baggage tag", ar: "بطاقة الأمتعة" },
      { en: "next flight", ar: "الرحلة التالية" }
    ],
    tip: "«luggage» غير معدودة: نقول «my luggage is…» مش «luggages».",
    check: [
      { q: "إيه معنى «connecting flight»؟", options: ["رحلة ترانزيت", "رحلة مباشرة", "رحلة داخلية", "رحلة ملغية"], answer: 0 },
      { q: "أكمل: «My luggage ___ arrived.»", options: ["hasn't", "haven't", "didn't", "isn't"], answer: 0 },
      { q: "عايز تطلب رحلة بديلة، تقول إيه؟", options: ["Can you put me on the next flight?", "Where is my gate?", "How much is a ticket?", "Is the airport far?"], answer: 0 }
    ]
  },
  {
    id: "a08", level: "advanced", situation: "شغل", title: "رأي مختلف",
    goal: "تقول رأيك وتعترض بلطف في اجتماع.",
    dialogue: [
      { en: "I see your point, but I'm not sure that's the whole picture.", ar: "أفهم وجهة نظرك، لكنني لست متأكداً أن هذه هي الصورة الكاملة." },
      { en: "What are we missing?", ar: "ما الذي ينقصنا؟" },
      { en: "We haven't looked at the cost of support after launch.", ar: "لم ننظر إلى تكلفة الدعم بعد الإطلاق." }
    ],
    words: [
      { en: "point", ar: "نقطة / رأي" },
      { en: "whole picture", ar: "الصورة الكاملة" },
      { en: "missing", ar: "ناقص" },
      { en: "cost", ar: "تكلفة" },
      { en: "launch", ar: "إطلاق" }
    ],
    tip: "«I see your point, but…» أسلوب محترم تعترض بيه من غير خناق.",
    check: [
      { q: "إيه معنى «the whole picture»؟", options: ["الصورة الكاملة", "الصورة القديمة", "الصورة الكبيرة", "الصورة الغلط"], answer: 0 },
      { q: "أكمل: «I see your ___, but I'm not sure.»", options: ["point", "picture", "cost", "launch"], answer: 0 },
      { q: "إزاي تعترض بلطف في اجتماع؟", options: ["I see your point, but I'm not sure that's the whole picture.", "You're wrong.", "That's a bad idea.", "I don't agree at all."], answer: 0 }
    ]
  },
  {
    id: "a09", level: "advanced", situation: "سفر", title: "الإيجار",
    goal: "تسأل عن تفاصيل شقة وإيجارها.",
    dialogue: [
      { en: "How much is the rent, and what does it include?", ar: "كم الإيجار، وماذا يشمل؟" },
      { en: "It's six thousand a month, and it includes water but not electricity.", ar: "ستة آلاف في الشهر، ويشمل المياه لكن ليس الكهرباء." },
      { en: "And the deposit?", ar: "وماذا عن التأمين؟" },
      { en: "One month's rent, returned when you move out.", ar: "إيجار شهر، يُرد عندما تخرج من الشقة." }
    ],
    words: [
      { en: "rent", ar: "إيجار" },
      { en: "include", ar: "يشمل" },
      { en: "deposit", ar: "تأمين / عربون" },
      { en: "move out", ar: "يخرج من السكن" },
      { en: "monthly", ar: "شهري" }
    ],
    tip: "«does it include» بنستخدم «does» مع he/she/it في السؤال.",
    check: [
      { q: "إيه معنى «deposit»؟", options: ["تأمين / عربون", "إيجار", "فاتورة", "عقد"], answer: 0 },
      { q: "أكمل: «What ___ it include?»", options: ["does", "do", "is", "are"], answer: 0 },
      { q: "إيه معنى «returned when you move out»؟", options: ["يُرد لما تسيب الشقة", "يُدفع كل شهر", "يُلغى بعد سنة", "يُزاد كل سنة"], answer: 0 }
    ]
  },
  {
    id: "a10", level: "advanced", situation: "شغل", title: "نهاية المقابلة",
    goal: "تجاوب على أسئلة المقابلة الصعبة.",
    dialogue: [
      { en: "What would you say is your biggest weakness?", ar: "ما الذي تعتبره أكبر نقطة ضعف لديك؟" },
      { en: "I used to take on too much at once, so now I plan my week before I start.", ar: "كنت أتحمل أكثر من طاقتي في وقت واحد، فصرت أخطط أسبوعي قبل أن أبدأ." },
      { en: "Where do you see yourself in five years?", ar: "أين ترى نفسك بعد خمس سنوات؟" },
      { en: "Leading a small team and still writing code every day.", ar: "أقود فريقاً صغيراً وما زلت أكتب الكود كل يوم." }
    ],
    words: [
      { en: "weakness", ar: "نقطة ضعف" },
      { en: "take on", ar: "يتحمل / يأخذ على عاتقه" },
      { en: "at once", ar: "في وقت واحد" },
      { en: "lead", ar: "يقود" },
      { en: "still", ar: "ما زال" }
    ],
    tip: "«I used to…» لحاجة كنت بتعملها زمان وبطلتها. من غير «used to» المعنى بيتغير.",
    check: [
      { q: "إيه معنى «I used to take on too much»؟", options: ["كنت بتحمل أكتر من طاقتي", "بستخدم كتير", "هأتحمل أكتر", "مش بحب الشغل"], answer: 0 },
      { q: "أكمل: «Where do you see ___ in five years?»", options: ["yourself", "you", "your", "yours"], answer: 0 },
      { q: "أفضل إجابة عن «biggest weakness» إيه؟", options: ["I used to take on too much at once, so now I plan my week.", "I have no weaknesses.", "I'm lazy sometimes.", "I don't like working."], answer: 0 }
    ]
  }
];

/* Placement test: 10 questions, easy to hard. */
window.PLACEMENT = [
  { q: "What ___ your name?", options: ["is", "are", "am", "be"], answer: 0 },
  { q: "إيه معنى «expensive»؟", options: ["غالي", "رخيص", "كبير", "جديد"], answer: 0 },
  { q: "I ___ from Egypt.", options: ["am", "is", "are", "be"], answer: 0 },
  { q: "She ___ to work by bus every day.", options: ["goes", "go", "going", "gone"], answer: 0 },
  { q: "I've lived here ___ 2019.", options: ["since", "for", "from", "at"], answer: 0 },
  { q: "إيه معنى «to borrow»؟", options: ["يستعير", "يشتري", "يبيع", "يعطي"], answer: 0 },
  { q: "If it rains, we ___ at home.", options: ["will stay", "stayed", "would stay", "staying"], answer: 0 },
  { q: "He said he ___ finished the report the day before.", options: ["had", "has", "have", "having"], answer: 0 },
  { q: "إيه معنى «to postpone»؟", options: ["يؤجل", "يلغي", "يبدأ", "ينهي"], answer: 0 },
  { q: "The report ___ by the team last week.", options: ["was written", "wrote", "is written", "writes"], answer: 0 }
];

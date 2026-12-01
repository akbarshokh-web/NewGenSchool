/**
 * NEWGEN School - Mock ma'lumotlar bazasi
 * Real ma'lumotlar va backend fallback simulyatsiyasi uchun to'liq dataset.
 * Eslatma: Oddiy matnli emojilar umuman ishlatilmagan.
 */

export const schoolInfo = {
  name: "NewGen School",
  tagline: "Yagona taвЂ™lim, IoT, AI va iqtisodiyot ekotizimi",
  city: "Toshkent shahri",
  academicYear: "2026вЂ“2027 oвЂquv yili",
  totalStudents: 1284,
  todayAttendance: "95.4%",
  ecoSchoolRank: "1-oвЂrin (Shahar bosqichi)",
  totalEduCoinsMinted: "14.8M EC"
};

export const userProfiles = {
  'OвЂquvchi': {
    name: "Ali Valiyev",
    role: "OвЂquvchi",
    grade: "9-A sinf",
    avatar: "AV",
    login: "ali.valiyev",
    coins: 480,
    attendance: "96.2%",
    healthStatus: "AвЂ™lo darajada",
    postureScore: "94% (ToвЂgвЂri qomat)",
    completedTasks: 42,
    treeProgress: 72
  },
  'Ota-ona': {
    name: "Dilnoza Valiyeva",
    role: "Ota-ona",
    childName: "Ali Valiyev",
    childGrade: "9-A sinf",
    avatar: "DV",
    login: "d.valiyeva",
    coins: 480,
    childAttendance: "96.2%",
    lastPurchase: "Robototexnika darsligi (80 EC)"
  },
  'Ustoz': {
    name: "Shoira Hakimova",
    role: "Ustoz",
    subject: "Informatika va AI asoslari",
    grade: "9-A sinf rahbari",
    avatar: "SH",
    login: "s.hakimova",
    activeClass: "9-A sinf",
    todayClasses: 5,
    pendingHomework: 6
  },
  'Psixolog': {
    name: "Nodira Rahimova",
    role: "Psixolog",
    title: "Maktab bosh psixolog-pedagogi",
    avatar: "NR",
    login: "n.rahimova",
    activeCases: 5,
    todayInterviews: 4,
    antiBullyingAlerts: 2
  },
  'Zavuch': {
    name: "Jasur Toshmatov",
    role: "Zavuch",
    title: "OвЂquv ishlari boвЂyicha direktor oвЂrinbosari",
    avatar: "JT",
    login: "j.toshmatov",
    isSuperAdmin: true,
    totalClasses: 38,
    teacherEvaluations: 42
  },
  'Direktor': {
    name: "Prof. Farhod Usmonov",
    role: "Direktor",
    title: "Maktab bosh direktori & Loyiha rahbari",
    avatar: "FU",
    login: "f.usmonov",
    isSuperAdmin: true,
    totalBudget: "340M soвЂm",
    iotSensorsActive: 48
  }
};

export const roleStatsData = {
  'OвЂquvchi': [
    { title: "EduCoin balansim", value: "480 EC", detail: "Topshiriqlardan +60 EC", icon: "Sparkles", tone: "yellow", sticker: "DAROMAD" },
    { title: "Mening davomatim", value: "96.2%", detail: "Oxirgi 30 kun meвЂ™yorda", icon: "CheckCircle2", tone: "mint", sticker: "MEвЂ™YOR" },
    { title: "Sinf Eco-Ranking", value: "1-oвЂrin", detail: "9-A sinf В· 1 420 ball", icon: "Leaf", tone: "lavender", sticker: "TOP 1" },
    { title: "Bugungi darslarim", value: "5 ta", detail: "Keyingisi: 10:30 Fizika", icon: "BookOpen", tone: "cyan", sticker: "JADVAL" }
  ],
  'Ota-ona': [
    { title: "Farzand davomati", value: "96.2%", detail: "Bugun 08:14 da maktabga kirdi", icon: "CheckCircle2", tone: "mint", sticker: "MAKTABDA" },
    { title: "OвЂrtacha oвЂzlashtirish", value: "4.8 / 5.0", detail: "Aniq va tabiiy fanlardan aвЂ™lo", icon: "TrendingUp", tone: "lavender", sticker: "AвЂ™LO" },
    { title: "EduCoin xarajatlari", value: "480 EC", detail: "Qoldiq balans meвЂ™yorda", icon: "Wallet", tone: "yellow", sticker: "HAMYON" },
    { title: "Qomat va salomatlik", value: "94% meвЂ™yor", detail: "Skolioz xavfi yoвЂq", icon: "HeartPulse", tone: "peach", sticker: "SOGвЂLOM" }
  ],
  'Ustoz': [
    { title: "Bugungi darslar", value: "5 ta dars", detail: "2 tasi yakunlandi В· 1 tasi hozir", icon: "Calendar", tone: "lavender", sticker: "FAOL" },
    { title: "9-A sinf faolligi", value: "89.4%", detail: "24/27 oвЂquvchi faol qatnashmoqda", icon: "Users", tone: "mint", sticker: "YAXSHI" },
    { title: "Tovushsiz Shivir", value: "12 ta signal", detail: "Tushunmadim: 5 | Sekinroq: 3", icon: "VolumeX", tone: "yellow", sticker: "JONLI" },
    { title: "Uy vazifasi tekshiruvi", value: "22 / 27", detail: "81% topshirildi", icon: "CheckSquare", tone: "cyan", sticker: "TEKSHIRUV" }
  ],
  'Psixolog': [
    { title: "Anonim Anti-Bulling SOS", value: "2 ta faol", detail: "Bugun kelib tushgan shoshilinch", icon: "ShieldAlert", tone: "pink", sticker: "DIQQAT" },
    { title: "ESP32 Shovqin signallari", value: "3 ta ogohlantirish", detail: "Koridor va 3-B sinf yoвЂlagi", icon: "Radio", tone: "yellow", sticker: "IOT MONITOR" },
    { title: "Kuzatuvdagi oвЂquvchilar", value: "5 nafar", detail: "Profilaktika rejasida", icon: "UsersRound", tone: "lavender", sticker: "NAZORATDA" },
    { title: "Rejalashtirilgan suhbatlar", value: "4 ta", detail: "2 tasi yakunlandi", icon: "HeartHandshake", tone: "mint", sticker: "REJADA" }
  ],
  'SuperAdmin': [
    { title: "Jami oвЂquvchilar", value: "1 284 nafar", detail: "38 ta sinf xonasida", icon: "GraduationCap", tone: "lavender", sticker: "MAKTAB" },
    { title: "Umumiy davomat", value: "95.4%", detail: "1 225 nafar oвЂquvchi qatnashmoqda", icon: "CheckCircle2", tone: "mint", sticker: "YUQORI" },
    { title: "IoT Sensor holati", value: "48 / 48 faol", detail: "Barcha ESP32 tugunlari onlayn", icon: "Cpu", tone: "cyan", sticker: "100% ONLINE" },
    { title: "EduCoin oylik aylanmasi", value: "24 850 EC", detail: "Bufet va Market tranzaksiyalari", icon: "Coins", tone: "yellow", sticker: "EKOTIZIM" }
  ]
};

export const initialAudioAlerts = [
  {
    id: 'alt-1',
    location: "2-qavat koridor",
    soundLevel: "88 dB",
    type: "siren",
    urgency: "high",
    title: "Baland baqir-chaqir va janjal xavfi aniqlandi",
    transcript: "ESP32-MIC-02 transkripsiya: 'Nega itaryapsan! ToвЂxta!' вЂ” 88 dB choвЂqqi.",
    desc: "ESP32-MIC-02 tuguni 85 dB dan yuqori shovqin qayd etdi. Janjal yoki bulling ehtimoli.",
    time: "5 daqiqa oldin",
    status: "Yangi",
    resolved: false,
    classRelevant: false
  },
  {
    id: 'alt-2',
    location: "B bino 1-qavat hojatxona",
    soundLevel: "46 dB",
    type: "leak",
    urgency: "medium",
    title: "Suv tomchilashi va sizishi aniqlandi",
    transcript: "ESP32-WATER-04 akustik tahlil: Doimiy tomchilash chastotasi (1.8 Hz).",
    desc: "Suv sensori doimiy tomchilash va namlik oshishini aniqladi. Tejamkorlik nazorati.",
    time: "14 daqiqa oldin",
    status: "Kuzatuvda",
    resolved: false,
    classRelevant: false
  },
  {
    id: 'alt-3',
    location: "3-B sinf xonasi",
    soundLevel: "82 dB",
    type: "warning",
    urgency: "medium",
    title: "Dars vaqtida baland shovqin va intizomsizlik",
    transcript: "ESP32-MIC-09: Dars paytida bir necha oвЂquvchining baland ovozda gaplashishi.",
    desc: "Dars davom etayotgan vaqtda meвЂ™yordan yuqori shovqin koвЂtarildi.",
    time: "32 daqiqa oldin",
    status: "Yangi",
    resolved: false,
    classRelevant: true
  },
  {
    id: 'alt-4',
    location: "Sportzal yoвЂlagi",
    soundLevel: "85 dB",
    type: "siren",
    urgency: "high",
    title: "Baland toвЂpolon va tortishuv signali",
    transcript: "ESP32-MIC-11: Tanaffus vaqtida keskin shovqin koвЂtarilishi qayd etildi.",
    desc: "Psixolog va navbatchi oвЂqituvchi tomonidan joyida tekshirildi.",
    time: "1 soat oldin",
    status: "Hal qilingan",
    resolved: true,
    classRelevant: false
  }
];

export const initialDisciplineCases = [
  {
    id: 'case-1',
    name: "Javohir Karimov",
    grade: "8-B",
    issue: "Tanaffusda kichik sinf oвЂquvchilarini masxara qilish va itarish",
    type: "Bezorilik (Bulling)",
    severity: "Yuqori",
    status: "Yangi",
    assignedTo: "Psixolog & Direktor",
    reportedBy: "Anonim SOS & Koridor navbatchisi",
    historyCount: 2,
    parentNotified: false,
    interviewScheduled: false,
    underWatch: false
  },
  {
    id: 'case-2',
    name: "Madina Rasulova",
    grade: "9-A",
    issue: "Dars davomida oвЂqituvchini eshitmaslik, telefondan chalgвЂish va jim oвЂtirmaslik",
    type: "Dars intizomini buzish",
    severity: "OвЂrta",
    status: "Kuzatuvda",
    assignedTo: "Sinf rahbari & Psixolog",
    reportedBy: "Shoira Hakimova (Ustoz)",
    historyCount: 1,
    parentNotified: true,
    interviewScheduled: false,
    underWatch: true
  },
  {
    id: 'case-3',
    name: "Bobur Olimov",
    grade: "9-B",
    issue: "Oshxona navbatida oвЂquvchilarni haqoratlash va turtish",
    type: "Tajovuzkor xulq-atvor",
    severity: "Yuqori",
    status: "Suhbat belgilandi",
    assignedTo: "Psixolog & Zavuch",
    reportedBy: "Bufet xodimi & ESP32 Mic",
    historyCount: 3,
    parentNotified: true,
    interviewScheduled: true,
    underWatch: true
  },
  {
    id: 'case-4',
    name: "Aziza Sobirova",
    grade: "7-A",
    issue: "Ketma-ket 4 kun uy vazifalarini bajarmaslik va darsda sustlik",
    type: "Dars qilmaslik",
    severity: "Past",
    status: "Vazifani nazoratga olish",
    assignedTo: "Sinf rahbari",
    reportedBy: "Matematika ustozi",
    historyCount: 0,
    parentNotified: false,
    interviewScheduled: false,
    underWatch: true
  },
  {
    id: 'case-5',
    name: "Sarvar Mirzayev",
    grade: "8-A",
    issue: "Dars paytida orqadagi oвЂquvchilarga qogвЂoz otish va jim oвЂtirmaslik",
    type: "Jim oвЂtirmaslik",
    severity: "OвЂrta",
    status: "Yangi",
    assignedTo: "Psixolog",
    reportedBy: "Fizika oвЂqituvchisi",
    historyCount: 1,
    parentNotified: false,
    interviewScheduled: false,
    underWatch: false
  }
];

export const initialSOSAlerts = [
  {
    id: 'sos-1',
    category: "Bulling va ruhiy bosim",
    location: "2-qavat orqa yoвЂlak",
    message: "Kattaroq sinf oвЂquvchilari har tanaffusda pul talab qilib, qoвЂrqitmoqda. Iltimos yordam bering.",
    time: "Bugun 10:15",
    status: "Tekshirilmoqda",
    priority: "Shoshilinch"
  },
  {
    id: 'sos-2',
    category: "Chetlatish va guruhdan chiqarish",
    location: "8-sinflar yoвЂlagi",
    message: "Sinfdoshlarim meni kamsitib, suhbatlarga qoвЂshmayapti va ustimdan kulishyapti.",
    time: "Bugun 09:30",
    status: "Yangi",
    priority: "OвЂrta"
  }
];

export const initialWhispers = [
  { id: 'w-1', subject: "Informatika / Rekursiya algoritmlari", type: "Mavzuni tushunmadim", time: "11:05", count: 5 },
  { id: 'w-2', subject: "Informatika / Rekursiya algoritmlari", type: "Sekinroq tushuntiring", time: "11:08", count: 3 },
  { id: 'w-3', subject: "Informatika / Massivlar va obyektlar", type: "Qayta misol keltiring", time: "10:45", count: 4 }
];

export const initialProducts = [
  {
    id: 'prod-1',
    name: "YogвЂoch oвЂymakorlik qutisi",
    seller: "Javohir Karimov",
    grade: "8-B sinf",
    category: "Hunarmandchilik",
    priceEC: 120,
    priceSom: 30000,
    rating: 4.9,
    stock: 3,
    description: "YongвЂoq daraxtidan milliy naqshlar bilan qoвЂlda oвЂyilgan antiqa quticha.",
    badge: "QOвЂL MEHNATI",
    tone: "peach"
  },
  {
    id: 'prod-2',
    name: "Mini AI Robot Maketi (3D Print)",
    seller: "Ali Valiyev",
    grade: "9-A sinf",
    category: "Robototexnika & STEM",
    priceEC: 180,
    priceSom: 45000,
    rating: 5.0,
    stock: 2,
    description: "Servo motor va LED chiroqlar bilan jihozlangan mini robot harakatlanuvchi maketi.",
    badge: "3D MAKET",
    tone: "lavender"
  },
  {
    id: 'prod-3',
    name: "Milliy Ipak Kashta SoвЂzanasi",
    seller: "Sevinch Sobirova",
    grade: "7-A sinf",
    category: "SanвЂ™at & Kashtachilik",
    priceEC: 90,
    priceSom: 22500,
    rating: 4.8,
    stock: 5,
    description: "Tabiiy ipak iplari bilan tikilgan nafis stol bezagi va sovgвЂabop suvenir.",
    badge: "KASHTA",
    tone: "pink"
  },
  {
    id: 'prod-4',
    name: "Eko-qalamdon (Qayta ishlangan)",
    seller: "Dilshod Rahimiy",
    grade: "9-B sinf",
    category: "Eko-Dizayn",
    priceEC: 65,
    priceSom: 16000,
    rating: 4.7,
    stock: 8,
    description: "YogвЂoch chiqindilari va ekologik toza lok bilan yasalgan chidamli qalamdon.",
    badge: "ECO-ART",
    tone: "mint"
  }
];

export const buffetMenu = [
  {
    id: 'buf-1',
    name: "Tovuqli SogвЂlom Sendvich",
    calories: "340 kkal",
    priceEC: 35,
    priceSom: 12000,
    prepTime: "2 daqiqa",
    type: "SogвЂlom taom",
    badge: "ENG KOвЂP SOTILGAN",
    tone: "yellow"
  },
  {
    id: 'buf-2',
    name: "Tabiiy Mevali Salat & Asal",
    calories: "180 kkal",
    priceEC: 30,
    priceSom: 10000,
    prepTime: "Tezkor",
    type: "Vitaminli",
    badge: "VITAMIN+",
    tone: "mint"
  },
  {
    id: 'buf-3',
    name: "Yangi Siqilgan Olma-Sabzi Sharbati",
    calories: "120 kkal",
    priceEC: 25,
    priceSom: 8000,
    prepTime: "1 daqiqa",
    type: "Ichimlik",
    badge: "TABIIY",
    tone: "peach"
  },
  {
    id: 'buf-4',
    name: "Tvorogli Pishiriq va YongвЂoq",
    calories: "220 kkal",
    priceEC: 28,
    priceSom: 9000,
    prepTime: "Tayyor",
    type: "Shirinlik",
    badge: "PRO-KALSIY",
    tone: "lavender"
  }
];

export const initialEcoRanking = [
  { rank: 1, grade: "9-A sinf", points: 1420, treeProgress: 72, wasteKg: 142, streak: "14 kun" },
  { rank: 2, grade: "8-B sinf", points: 1280, treeProgress: 68, wasteKg: 118, streak: "10 kun" },
  { rank: 3, grade: "7-A sinf", points: 1050, treeProgress: 59, wasteKg: 95, streak: "7 kun" },
  { rank: 4, grade: "10-A sinf", points: 940, treeProgress: 52, wasteKg: 82, streak: "5 kun" },
  { rank: 5, grade: "6-B sinf", points: 810, treeProgress: 44, wasteKg: 64, streak: "4 kun" }
];

export const wasteCategories = {
  'Plastik idish va qoplar': {
    decayTime: "450 yil",
    rewardEC: 15,
    ecoTip: "Plastikni qayta ishlash orqali har 1 tonnadan 1.5 barrel neft tejaladi.",
    boxColor: "Sariq quti (Plastik)",
    tone: "yellow"
  },
  'QogвЂoz va karton': {
    decayTime: "2 oydan 2 yilgacha",
    rewardEC: 10,
    ecoTip: "1 tonna qogвЂozni qayta ishlash 17 ta daraxtni saqlab qoladi.",
    boxColor: "KoвЂk quti (QogвЂoz)",
    tone: "cyan"
  },
  'Shisha butilka va bankalar': {
    decayTime: "4 000 yildan ortiq",
    rewardEC: 20,
    ecoTip: "Shisha 100% cheksiz marta qayta ishlanishi mumkin.",
    boxColor: "Yashil quti (Shisha)",
    tone: "mint"
  },
  'Metall va alyuminiy qutilar': {
    decayTime: "100 yildan 200 yilgacha",
    rewardEC: 18,
    ecoTip: "Alyuminiyni qayta ishlash yangi ishlab chiqarish energiyasining 95%ini tejaydi.",
    boxColor: "Kulrang quti (Metall)",
    tone: "lavender"
  },
  'Batareya va elektronika': {
    decayTime: "Zaharli moddalar 500+ yil",
    rewardEC: 30,
    ecoTip: "1 dona barmoq batareyasi 20 kv.m yerni ogвЂir metallar bilan zaharlaydi.",
    boxColor: "Qizil xavfsiz quti (Xavfli chiqindi)",
    tone: "pink"
  }
};

export const classroomDecorations = [
  { id: 'dec-1', name: "Smart Interaktiv Kvant Doskasi", priceEC: 90, category: "Texnologiya", boost: "+15% Faollik", slot: "board" },
  { id: 'dec-2', name: "Futuristik Ergonomik Smart Parta", priceEC: 70, category: "Jihoz", boost: "+10% Qomat", slot: "desk" },
  { id: 'dec-3', name: "OвЂquvchi AI Yordamchi Robot", priceEC: 140, category: "AI & STEM", boost: "+20% Bilim", slot: "robot" },
  { id: 'dec-4', name: "Kislorodli Fikus Eko-Daraxti", priceEC: 45, category: "Eko", boost: "+12% Toza havo", slot: "plant" },
  { id: 'dec-5', name: "Virtual Reallik (VR) Stansiyasi", priceEC: 110, category: "Texnologiya", boost: "+18% Fazoviy fikrlash", slot: "vr" },
  { id: 'dec-6', name: "IoT Mikro-Iqlim Stansiyasi", priceEC: 60, category: "IoT", boost: "+14% Toza havo", slot: "iot" }
];

export const careerPaths = [
  {
    id: "ai",
    field: "AI va Mashinali OвЂrganish Muhandisi",
    matchScore: 96,
    strengths: ["Matematik mantiq", "Algoritmlar", "Tahlil"],
    recommendedSubjects: ["Informatika", "Algebra", "Ingliz tili"],
    futureOutlook: "Kelajakda eng talabgir kasblardan biri, NewGen maktabida tayyorgarlik darajasi yuqori.",
    tone: "lavender"
  },
  {
    id: "bio",
    field: "Biotibbiyot va Neyro-Texnologiyalar",
    matchScore: 91,
    strengths: ["Biologiya", "Sensorika", "Tizimli tahlil"],
    recommendedSubjects: ["Biologiya", "Kimyo", "Fizika"],
    futureOutlook: "Odam salomatligini IoT va neyrotarmoqlar orqali kuzatish va davolash.",
    tone: "mint"
  },
  {
    id: "eco",
    field: "Yashil Energetika & Eko-Muhandislik",
    matchScore: 88,
    strengths: ["Tabiatni asrash", "Fizika", "Ijodiy fikrlash"],
    recommendedSubjects: ["Fizika", "Geografiya", "Eko-texnologiyalar"],
    futureOutlook: "Quyosh, shamol va qayta ishlash ekotizimlarini loyihalash mutaxassisi.",
    tone: "yellow"
  },
  {
    id: "design",
    field: "Raqamli Arxitektura & 3D Sanoat Dizayni",
    matchScore: 84,
    strengths: ["Fazoviy tasavvur", "Chizmachilik", "Ijodkorlik"],
    recommendedSubjects: ["Geometriya", "Texnologiya", "Tasviriy sanвЂ™at"],
    futureOutlook: "Aqlli shaharlar va ergonomik buyumlarni 3D modellashtirish mutaxassisi.",
    tone: "cyan"
  }
];

export const todaySchedule = [
  { time: "08:30 - 09:15", subject: "Matematika (Algebra)", room: "204-xona", teacher: "Shoira Hakimova", status: "Tugallandi" },
  { time: "09:25 - 10:10", subject: "Informatika va AI", room: "301-STEM lab", teacher: "Shoira Hakimova", status: "Tugallandi" },
  { time: "10:30 - 11:15", subject: "Fizika (Laboratoriya)", room: "108-xona", teacher: "Akmal Saidov", status: "Joriy dars" },
  { time: "11:25 - 12:10", subject: "Ingliz tili (IELTS prep)", room: "215-xona", teacher: "Gulnoza Aliyeva", status: "Kutilmoqda" },
  { time: "12:20 - 13:05", subject: "Biologiya va Eko-madaniyat", room: "Bio-Oazis", teacher: "Dilshod Bekov", status: "Kutilmoqda" }
];

export const classStudentsList = [
  { id: 'st-1', name: "Ali Valiyev", grade: "9-A", activity: 96, attendance: "Kelgan (08:14)", posture: 94, coins: 480, status: "AвЂ™lochi", avgGrade: "4.9" },
  { id: 'st-2', name: "Madina Rasulova", grade: "9-A", activity: 68, attendance: "Kelgan (08:27)", posture: 76, coins: 210, status: "Kuzatuvda", avgGrade: "3.8" },
  { id: 'st-3', name: "Bekzod Tursunov", grade: "9-A", activity: 91, attendance: "Kelgan (08:10)", posture: 90, coins: 395, status: "Faol", avgGrade: "4.7" },
  { id: 'st-4', name: "Zarina Qodirova", grade: "9-A", activity: 94, attendance: "Kelgan (08:05)", posture: 95, coins: 520, status: "Sardor", avgGrade: "5.0" },
  { id: 'st-5', name: "Sardor Alimov", grade: "9-A", activity: 78, attendance: "Kechikdi (08:38)", posture: 82, coins: 260, status: "Faol", avgGrade: "4.2" },
  { id: 'st-6', name: "Laylo Umarova", grade: "9-A", activity: 89, attendance: "Kelgan (08:18)", posture: 91, coins: 340, status: "Faol", avgGrade: "4.6" }
];

export const initialParentMessages = [
  {
    id: 'pm-1',
    toRole: "Ustoz",
    sender: "Shoira Hakimova (Ustoz)",
    isMe: false,
    text: "Assalomu alaykum, Dilnoza opa! Ali bugun Informatika darsida rekursiya mavzusini juda zoвЂr oвЂzlashtirdi va +25 EduCoin oldi.",
    time: "10:12"
  },
  {
    id: 'pm-2',
    toRole: "Ustoz",
    sender: "Dilnoza Valiyeva (Siz)",
    isMe: true,
    text: "Vaalaykum assalom, ustoz! Rahmat kattakon, uyda ham algoritm masalalarini ishlayapti.",
    time: "10:18"
  },
  {
    id: 'pm-3',
    toRole: "Psixolog",
    sender: "Nodira Rahimova (Psixolog)",
    isMe: false,
    text: "Assalomu alaykum! Alining qomat va emotsional barqarorlik koвЂrsatkichlari bu hafta 94% meвЂ™yorda.",
    time: "Kecha 16:40"
  }
];

export const initialPsychologistPlans = [
  {
    id: 'plan-1',
    studentName: "Javohir Karimov (8-B)",
    goal: "Tanaffusda tajovuzkorlikni kamaytirish va jamoada hamkorlik qilish",
    date: "Bugun, 14:00",
    method: "Individual suhbat + Ota-ona ishtiroki",
    done: false
  },
  {
    id: 'plan-2',
    studentName: "Bobur Olimov (9-B)",
    goal: "GвЂazabni boshqarish mashqlari va sport toвЂgaragiga yoвЂnaltirish",
    date: "Ertaga, 11:30",
    method: "Art-terapiya & Mentorlik",
    done: false
  },
  {
    id: 'plan-3',
    studentName: "9-A va 8-B sinflar",
    goal: "Anti-Bulling va doвЂstona muhit boвЂyicha trening",
    date: "Juma, 13:15",
    method: "Guruhli interaktiv trening",
    done: true
  }
];

export const initialFinancialTransactions = [
  { id: 'tx-101', user: "Ali Valiyev (9-A)", category: "NewGen Market", item: "YogвЂoch oвЂymakorlik qutisi", amountEC: -120, amountSom: 30000, type: "expense", time: "11:20" },
  { id: 'tx-102', user: "Zarina Qodirova (9-A)", category: "Eco-Ranking", item: "Shisha chiqindi topshirish", amountEC: 40, amountSom: 0, type: "income", time: "10:55" },
  { id: 'tx-103', user: "Bekzod Tursunov (9-A)", category: "Aqlli Bufet", item: "Tovuqli SogвЂlom Sendvich", amountEC: -35, amountSom: 12000, type: "expense", time: "10:25" },
  { id: 'tx-104', user: "9-A sinf", category: "AI Olimpiada", item: "Haftalik faollik bonusi", amountEC: 250, amountSom: 0, type: "income", time: "09:40" }
];

export const initialSystemLogs = [
  { id: 'log-1', actor: "Prof. Farhod Usmonov (Direktor)", action: "ESP32-MIC-02 shovqin chegarasini 85 dB qilib yangiladi", level: "Super Admin", time: "10:42" },
  { id: 'log-2', actor: "Jasur Toshmatov (Zavuch)", action: "8-B sinf tartib buzilishi boвЂyicha Psixologga topshiriq biriktirdi", level: "Super Admin", time: "10:18" },
  { id: 'log-3', actor: "Nodira Rahimova (Psixolog)", action: "Anonim SOS-1 holatini tekshirish jarayoniga oвЂtkazdi", level: "Xavfsizlik", time: "10:16" },
  { id: 'log-4', actor: "Shoira Hakimova (Ustoz)", action: "9-A sinf uchun AI Test generatori orqali 5 ta savol yaratdi", level: "TaвЂ™lim", time: "09:50" }
];

export const uzbekSpellingRules = [
  { wrong: "xamma", right: "hamma", rule: "'H' va 'X' imlosi: 'hamma' soвЂzi yumshoq 'h' harfi bilan yoziladi." },
  { wrong: "xar", right: "har", rule: "'Har' soвЂzi 'h' harfi bilan yoziladi (masalan: har kuni)." },
  { wrong: "xayot", right: "hayot", rule: "'Hayot' soвЂzida boвЂgвЂiz tovushi 'h' ishlatiladi." },
  { wrong: "xozir", right: "hozir", rule: "'Hozir' soвЂzi 'h' harfi bilan yoziladi." },
  { wrong: "maktap", right: "maktab", rule: "SoвЂz oxirida jarangsiz talaffuz qilinsa ham, asl yozuvda 'b' yoziladi (maktab -> maktabi)." },
  { wrong: "kitop", right: "kitob", rule: "Asl oвЂzagida 'b' tovushi saqlanadi (kitob -> kitobi)." },
  { wrong: "ozbek", right: "oвЂzbek", rule: "'OвЂ' tovushi uchun tutuq/qoshimcha belgi (oвЂ) yozilishi shart." },
  { wrong: "oqish", right: "oвЂqish", rule: "'OвЂqish' soвЂzida 'oвЂ' harfi tushib qolgan." },
  { wrong: "togri", right: "toвЂgвЂri", rule: "'OвЂ' va 'gвЂ' harflari toвЂliq yozilishi kerak." },
  { wrong: "boladi", right: "boвЂladi", rule: "'BoвЂladi' feвЂ™li 'oвЂ' harfi bilan yoziladi." },
  { wrong: "rahmatli", right: "rahmat", rule: "Tashakkur maвЂ™nosida 'rahmat' soвЂzi 'h' bilan yoziladi." },
  { wrong: "raxmat", right: "rahmat", rule: "'Rahmat' soвЂzi yumshoq 'h' harfi bilan yoziladi." },
  { wrong: "sovol", right: "savol", rule: "ToвЂgвЂri adabiy shakli: 'savol'." },
  { wrong: "muommo", right: "muammo", rule: "Ikkinchi boвЂgвЂinda 'a' unlisi yoziladi: 'muammo'." },
  { wrong: "xato", right: "xato", rule: "ToвЂgвЂri yozilgan." }
];

export const inclusiveSigns = [
  { id: 'sign-1', gesture: "Assalomu alaykum!", meaning: "Salomlashish ishorasi (qoвЂl koвЂkrakka qoвЂyiladi)", tone: "mint" },
  { id: 'sign-2', gesture: "Men savol bermoqchiman.", meaning: "KoвЂrsatkich barmoq yuqoriga koвЂtariladi", tone: "lavender" },
  { id: 'sign-3', gesture: "Iltimos, sekinroq gapiring.", meaning: "Ikki kaft pastga ohista tushiriladi", tone: "yellow" },
  { id: 'sign-4', gesture: "Rahmat, tushundim!", meaning: "Bosh irgвЂash va kaftni oldinga ochish", tone: "cyan" },
  { id: 'sign-5', gesture: "Menga yordam kerak.", meaning: "Bosh barmoq ikkinchi kaft ustiga qoвЂyiladi", tone: "pink" }
];

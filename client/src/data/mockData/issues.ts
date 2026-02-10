export interface Issue {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  status: "active" | "resolved" | "pending";
  votes: number;
  comments: number;
  support: number;
  image?: string;
  createdAt: string;
  author: {
    name: string;
    avatar?: string;
  };
}

export const mockIssues: Issue[] = [
  {
    id: "1",
    title: "Ko'cha yoritish muammosi",
    description:
      "Mahalla ko'chalarida yoritish tizimi ishlamayapti, bu esa aholi xavfsizligiga tahdid solmoqda. 2 haftadan beri hal qilinmagan.",
    location: "Yunusobod, 12-mavze",
    category: "Infratuzilma",
    status: "active",
    votes: 42,
    comments: 18,
    support: 85,
    image: "💡",
    createdAt: "2024-01-15",
    author: {
      name: "Azizbek Xolmirzayev",
      avatar: "👨‍💼",
    },
  },
  {
    id: "2",
    title: "Maktab binosi ta'mirlashga muhtoj",
    description:
      "45-maktab binosi eskirgan, tom oqiyapti va o'quv jarayoniga xalaqit bermoqda. Ota-onalar farzandlari xavfsizligidan xavotirda.",
    location: "Chilonzor, 9-kvartal",
    category: "Ta'lim",
    status: "pending",
    votes: 89,
    comments: 45,
    support: 92,
    image: "🏫",
    createdAt: "2024-01-10",
    author: {
      name: "Dilfuza Rahimova",
      avatar: "👩‍🏫",
    },
  },
  {
    id: "3",
    title: "Sog'lomlashtirish zonasini barpo etish",
    description:
      "Mahallada yoshlar va keksalar uchun sog'lomlashtirish zonasi yo'q. Sport maydonchasi, dam olish joylari kerak.",
    location: "Mirzo Ulug'bek, Yangi Hayot MFY",
    category: "Salomatlik",
    status: "active",
    votes: 156,
    comments: 67,
    support: 78,
    image: "🌳",
    createdAt: "2024-01-05",
    author: {
      name: "Javohir Saidov",
      avatar: "👨‍⚕️",
    },
  },
  {
    id: "4",
    title: "Suv ta'minoti uzilishi",
    description:
      "3-kvartalda 1 haftadan beri suv uzilgan. Aholi qiyinchiliklar boshdan kechirmoqda. Favqulodda yechim kerak.",
    location: "Yakkasaroy, 3-kvartal",
    category: "Kommunal",
    status: "active",
    votes: 234,
    comments: 89,
    support: 95,
    image: "💧",
    createdAt: "2024-01-12",
    author: {
      name: "Malika Olimova",
      avatar: "👩‍🔧",
    },
  },
  {
    id: "5",
    title: "Avtobus bekatiga soyabon yo'q",
    description:
      "Maktab oldidagi avtobus bekati ochiq, yomg'ir va quyoshda kutish qiyin. Bolalar sog'lig'i xavf ostida.",
    location: "Shayxontohur, Maktab 125",
    category: "Transport",
    status: "pending",
    votes: 67,
    comments: 23,
    support: 88,
    image: "🚌",
    createdAt: "2024-01-08",
    author: {
      name: "Shaxzod Ismoilov",
      avatar: "👨‍🎓",
    },
  },
  {
    id: "6",
    title: "Axlat tashish muammosi",
    description:
      "Mahallada axlat konteynerlari to'lib-toshgan, 3 kundan beri tozalanmagan. Sog'liq uchun xavfli vaziyat.",
    location: "Olmazor, 7-mavze",
    category: "Ekologiya",
    status: "active",
    votes: 123,
    comments: 56,
    support: 91,
    image: "🗑️",
    createdAt: "2024-01-14",
    author: {
      name: "Feruza Xasanova",
      avatar: "👩‍🔬",
    },
  },
  {
    id: "7",
    title: "Bolalar maydonchasini ta'mirlash",
    description:
      "Mahalla bolalar maydonchasi eskirgan, sog'liqqa zararli bo'lgan qismlar bor. Ta'mirlash zarur.",
    location: "Yashnabod, Yangiobod MFY",
    category: "Bolalar",
    status: "resolved",
    votes: 45,
    comments: 19,
    support: 76,
    image: "🎠",
    createdAt: "2024-01-03",
    author: {
      name: "Sanjar Jo'rayev",
      avatar: "👨‍👧‍👦",
    },
  },
  {
    id: "8",
    title: "Yo'l o'tish joyiga zebra yo'q",
    description:
      "Maktab oldidagi yo'l o'tish joyida zebra chiziqlari eskirgan, haydovchilar to'xtamayapti. Bolalar xavfda.",
    location: "Bektemir, 24-maktab",
    category: "Xavfsizlik",
    status: "active",
    votes: 98,
    comments: 34,
    support: 89,
    image: "🚸",
    createdAt: "2024-01-07",
    author: {
      name: "Olimjon Qodirov",
      avatar: "👮‍♂️",
    },
  },
  {
    id: "9",
    title: "Kutubxona kitoblari yangilanishi kerak",
    description:
      "Mahalla kutubxonasidagi kitoblar eskirgan, yangi kitoblar kerak. Aholi, ayniqsa yoshlar, kitob o'qishni xohlaydi.",
    location: "Sergeli, 11-mavze",
    category: "Madaniyat",
    status: "pending",
    votes: 56,
    comments: 21,
    support: 72,
    image: "📚",
    createdAt: "2024-01-09",
    author: {
      name: "Gulnora Karimova",
      avatar: "👩‍🏫",
    },
  },
  {
    id: "10",
    title: "Internet aloqasi sust",
    description:
      "Mahallada internet aloqasi juda sust, talabalar onlayn darslarda qiyinchilik chekmoqda.",
    location: "Uchtepa, Universitet shaharchasi",
    category: "Texnologiya",
    status: "active",
    votes: 187,
    comments: 78,
    support: 93,
    image: "📶",
    createdAt: "2024-01-13",
    author: {
      name: "Bahodir Nosirov",
      avatar: "👨‍💻",
    },
  },
  // Qo'shimcha 20+ muammo
  {
    id: "11",
    title: "Parkda o'yin maydonchasi yo'q",
    description:
      "Markaziy parkda bolalar uchun o'yin maydonchasi yo'q. Ota-onalar bolalarni dam olishga olib chiqishni xohlaydi.",
    location: "Navoiy ko'chasi, Markaziy park",
    category: "Dam olish",
    status: "active",
    votes: 76,
    comments: 32,
    support: 81,
    image: "🎪",
    createdAt: "2024-01-06",
    author: {
      name: "Laylo Tursunova",
      avatar: "👩‍👧‍👦",
    },
  },
  {
    id: "12",
    title: "Tibbiyot punkti ishlamayapti",
    description:
      "Mahalla tibbiyot punkti 2 haftadan beri ishlamayapti. Aholi, ayniqsa keksalar, muammolarni boshdan kechirmoqda.",
    location: "Hamza tumani, 5-MFY",
    category: "Tibbiyot",
    status: "active",
    votes: 134,
    comments: 45,
    support: 96,
    image: "🏥",
    createdAt: "2024-01-11",
    author: {
      name: "Dilorom Qurbonova",
      avatar: "👩‍⚕️",
    },
  },
  // Qo'shimcha muammolarni shu tarzda qo'shing (jami 30+ bo'lsin)
];

export const stats = {
  active: 24,
  resolved: 156,
  total: 892,
  resolutionRate: 65,
};

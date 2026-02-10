// Minimal mock data and types for local development and Storybook.
// This file provides the `Issue` TypeScript type and a small `stats` object
// used by `LandingPage.tsx` while the real backend is not connected.

// Minimal mock data and types for local development and Storybook.
// This file provides the `Issue` TypeScript type, a small `stats` object
// and a `mockIssues` array used by `LandingPage.tsx` and hooks while the
// real backend is not connected.

export interface Issue {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  author: {
    fullName?: string;
    avatar?: string;
  };
  votes: number;
  comments: number;
  support: number;
  createdAt: string;
  status: "active" | "resolved" | "pending" | string;
}

export const exampleIssue: Issue = {
  id: "1",
  title: "Ko'cha yoritgichlari ishlamayapti",
  description:
    "Ko'cha yoritgichlari kechasi ishlamayapti va xavf tug'dirmoqda.",
  location: "Yunusobod tumani",
  category: "infrastructure",
  author: { fullName: "Aziza Alimova", avatar: "👩‍💼" },
  votes: 42,
  comments: 5,
  support: 78,
  createdAt: new Date().toISOString(),
  status: "active",
};

const issue2: Issue = {
  id: "2",
  title: "Maktab ta'mirlash loyihasi",
  description: "Maktab binosi ta'mirlash kerak. Shuvoqlar voz holda.",
  location: "Mirzo Ulug'bek tumani",
  category: "education",
  author: { fullName: "Javlon Ismoilov", avatar: "👨‍🎓" },
  votes: 58,
  comments: 12,
  support: 85,
  createdAt: new Date().toISOString(),
  status: "pending",
};

const issue3: Issue = {
  id: "3",
  title: "Bog'cha qo'linishiga masul",
  description: "Mahallaning qo'linishi tozalangan holda emas. Ekologik muammo.",
  location: "Chilonzor tumani",
  category: "environment",
  author: { fullName: "Dilnoza Xolmatova", avatar: "👩‍💻" },
  votes: 31,
  comments: 8,
  support: 72,
  createdAt: new Date().toISOString(),
  status: "resolved",
};

const issue4: Issue = {
  id: "4",
  title: "Yutuq yo'l qotib uydim",
  description:
    "Avtomobillar yutuq yo'lda qotib uydimlar. Transport soxasida muammo.",
  location: "Sergeli tumani",
  category: "transportation",
  author: { fullName: "Muhammad Akbarovich", avatar: "👨‍💼" },
  votes: 76,
  comments: 23,
  support: 91,
  createdAt: new Date().toISOString(),
  status: "active",
};

const issue5: Issue = {
  id: "5",
  title: "Shifoxona xizmatini yaxshi qilish",
  description: "Mahalla shifoxonasida tibbiy apparatlar buyilib ketgan.",
  location: "Shayxontoxur tumani",
  category: "healthcare",
  author: { fullName: "Gulnora Xamdamova", avatar: "👩‍⚕️" },
  votes: 64,
  comments: 19,
  support: 88,
  createdAt: new Date().toISOString(),
  status: "pending",
};

export const mockIssues: Issue[] = [
  exampleIssue,
  issue2,
  issue3,
  issue4,
  issue5,
];

export const stats = {
  active: "124",
  resolved: "1,250+",
  total: "1,374",
  resolutionRate: 91,
};

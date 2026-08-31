import { DifficultyLevel } from '../types';

export interface LogicQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: DifficultyLevel;
}

export const logicQuestionsDb: LogicQuestion[] = [
  {
    id: 1,
    question: "Ketma-ketlikdagi keyingi sonni toping: 2, 4, 8, 16, ?",
    options: ["24", "30", "32", "64"],
    correctIndex: 2,
    explanation: "Har bir keyingi son oldingisini 2 ga ko'paytirish orqali hosil qilinadi ($n \\times 2$). Shuning uchun $16 \\times 2 = 32$.",
    difficulty: "oson"
  },
  {
    id: 2,
    question: "Ketma-ketlikdagi qonuniyatni aniqlang: 3, 6, 11, 18, ?",
    options: ["25", "27", "29", "31"],
    correctIndex: 1,
    explanation: "Sonlar orasidagi farq ketma-ket toq sonlar shaklida o'smoqda: +3, +5, +7, +9. $18 + 9 = 27$ (yoki $n^2 + 2$: $1^2+2=3, 2^2+2=6, 3^2+2=11, 4^2+2=18, 5^2+2=27$).",
    difficulty: "oson"
  },
  {
    id: 3,
    question: "Fibonachchi qonuniyati: 1, 1, 2, 3, 5, 8, 13, ?",
    options: ["18", "21", "24", "26"],
    correctIndex: 1,
    explanation: "Har bir son o'zidan oldingi ikki sonning yig'indisiga teng: $8 + 13 = 21$.",
    difficulty: "oson"
  },
  {
    id: 4,
    question: "Ketma-ketlik: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "48"],
    correctIndex: 1,
    explanation: "Sonlar orasidagi farq juft sonlar shaklida oshadi: +4, +6, +8, +10, +12. Demak, $30 + 12 = 42$ (yoki $n \\times (n+1)$: $1\\times2, 2\\times3, 3\\times4, 4\\times5, 5\\times6, 6\\times7=42$).",
    difficulty: "orta"
  },
  {
    id: 5,
    question: "Mantiqiy ketma-ketlik: 5, 10, 8, 16, 14, 28, ?",
    options: ["24", "26", "32", "56"],
    correctIndex: 1,
    explanation: "Qonuniyat: $\\times 2$, so'ng $-2$, $\\times 2$, $-2$, $\\times 2$, $-2$. Shuning uchun $28 - 2 = 26$.",
    difficulty: "orta"
  },
  {
    id: 6,
    question: "Sonlar kublari ketma-ketligi: 1, 8, 27, 64, 125, ?",
    options: ["196", "216", "225", "256"],
    correctIndex: 1,
    explanation: "Bu ketma-ketlik natural sonlarning kublaridan iborat: $1^3, 2^3, 3^3, 4^3, 5^3, 6^3 = 216$.",
    difficulty: "orta"
  },
  {
    id: 7,
    question: "Agar barcha A lar B bo'lsa va ba'zi B lar C bo'lsa, quyidagilardan qaysi biri aniq to'g'ri?",
    options: [
      "Barcha A lar C hisoblanadi",
      "Kamida bitta A albatta C dir",
      "Hech bir A - C bo'la olmaydi",
      "A ning C ga tegishli ekanligi noaniq, lekin mumkin"
    ],
    correctIndex: 3,
    explanation: "Sillogizm qoidasi: A lar to'plami B ning ichida, C esa B ning bir qismini kesib o'tadi. Shuning uchun A va C ning kesishishi majburiy emas, biroq imkonli.",
    difficulty: "orta"
  },
  {
    id: 8,
    question: "Murakkab sonlar qatori: 4, 9, 25, 49, 121, ?",
    options: ["144", "169", "196", "225"],
    correctIndex: 1,
    explanation: "Bu ketma-ketlik tub sonlarning kvadratlaridan iborat: $2^2, 3^2, 5^2, 7^2, 11^2, 13^2 = 169$.",
    difficulty: "qiyin"
  },
  {
    id: 9,
    question: "Ketma-ketlik: 7, 14, 17, 34, 37, 74, ?",
    options: ["77", "88", "111", "148"],
    correctIndex: 0,
    explanation: "Qonuniyat: $\\times 2$, $+3$, $\\times 2$, $+3$, $\\times 2$, $+3$. Shuning uchun $74 + 3 = 77$.",
    difficulty: "qiyin"
  },
  {
    id: 10,
    question: "Agar 5 ta ishchi 5 kunda 5 ta mahsulot tayyorlasa, 100 ta ishchi 100 kunda nechta mahsulot tayyorlaydi?",
    options: ["100", "500", "2000", "2500"],
    correctIndex: 2,
    explanation: "1 ta ishchi 5 kunda 1 ta mahsulot tayyorlaydi. 1 ta ishchi 1 kunda 0.2 mahsulot qiladi. 100 ta ishchi 1 kunda 20 ta mahsulot, 100 kunda esa $20 \\times 100 = 2000$ ta mahsulot tayyorlaydi.",
    difficulty: "qiyin"
  },
  {
    id: 11,
    question: "Sonlar zanjiri: 12, 15, 21, 30, 42, ?",
    options: ["55", "57", "60", "64"],
    correctIndex: 1,
    explanation: "Qo'shilayotgan sonlar 3 ga karrali: +3, +6, +9, +12, +15. Demak, $42 + 15 = 57$.",
    difficulty: "orta"
  },
  {
    id: 12,
    question: "Mantiqiy qiyoslash: Kitob sahifalari 1 dan 100 gacha raqamlansa, '9' raqami necha marta ishlatiladi?",
    options: ["10", "11", "19", "20"],
    correctIndex: 3,
    explanation: "Birliklar xonasida 10 marta (9, 19, 29, 39, 49, 59, 69, 79, 89, 99) va o'nliklar xonasida 10 marta (90, 91, 92, 93, 94, 95, 96, 97, 98, 99). Jami $10 + 10 = 20$ marta.",
    difficulty: "qiyin"
  }
];

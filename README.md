# 🧠 Miya Laboratoriyasi

**Miya Laboratoriyasi** — insonning xotira, reaksiya, diqqat, mantiq, vizual idrok va muammolarni yechish kabi asosiy kognitiv qobiliyatlarini o‘lchash va rivojlantirish uchun yaratilgan ilmiy-ommabop, interaktiv veb-platforma.

Ushbu loyiha to‘liq **o‘zbek tilida** yaratilgan bo‘lib, zamonaviy neyropsixologiya prinsiplari, interaktiv mini-o‘yinlar, dinamik radar diagrammalari va shaxsiy kognitiv profil tizimini o‘z ichiga oladi.

---

## 🌟 Asosiy Imkoniyatlar

* ⚡ **Tezkor Reaksiya Testi**: Millisoniya aniqligidagi refleks va nerv signallari tezligini o‘lchash, erta bosish (false-start) nazorati va 5 bosqichli ilmiy reyting.
* 🧠 **Vizual va Raqamli Xotira Testi**: 3 xil qiyinlik darajasi (*Oson*, *O‘rta*, *Qiyin*), raqamlar ketma-ketligini ko‘rsatish, yashirish va interaktiv klaviatura orqali tiklash.
* 🎯 **Konsentratsiya va Diqqat Testi**: Chalg‘ituvchi elementlar to‘ridan maxsus nishonlarni topish, ko‘p bosqichli vaqt poygasi va aniqlik tahlili.
* 🔢 **Mantiqiy Qonuniyatlar Testi**: Aniq matematik va mantiqiy ketma-ketliklar, javobdan so‘ng qonuniyatning batafsil formulali tushuntirishi.
* 👁 **Fazoviy va Vizual Idrok Testi**: Fazoviy burilishlar (*Mental Rotation*), simmetriya va nozik anomaliyalarni ajratish.
* 🧩 **Muammo Yechish va Strategiya**: Murakkab psixologik va kognitiv ssenariylarda eng maqbul qarorlarni tanlash.
* 📊 **Miya Radari (Radar Chart)**: 6 ta kognitiv yo‘nalish bo‘yicha shaxsiy intellektual salohiyat xaritasi va ilmiy tavsiyalar.
* 📈 **Natijalar Tarixi**: Barcha o‘tilgan testlar xronologiyasi, qidiruv, saralash va xavfsiz tozalash modali.
* 🏆 **Yutuqlar Tizimi (Achievements)**: 12 ta maxsus medal va unvonlar, ochilish animatsiyalari va g‘alaba fanfarlari.
* 🔥 **Kunlik Sinov (Daily Challenge)**: Bugungi sana bo‘yicha deterministik o‘zgarmas maxsus vazifa, 7 kunlik faollik zanjiri (Streak) va qo‘shimcha XP.
* 👤 **Shaxsiy Profil**: Ism, yosh, 10 xil neyron avatarlar va unvon pog‘onalari (*Boshlang‘ich Neyron* $\rightarrow$ *Kognitiv Professor*).
* ⚙️ **Moslashuvchan Sozlamalar**: 🌙 Qorong‘i / ☀️ Yorug‘ rejim, Web Audio API ovoz effektlari, animatsiyalar boshqaruvi va `LocalStorage` orqali to‘liq xotirada saqlanish.

---

## 🛠 Texnologiyalar

* **Frontend Freymvork**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
* **Yig‘uvchi (Bundler)**: [Vite](https://vitejs.dev/)
* **Uslublar & UI**: [Tailwind CSS](https://tailwindcss.com/) + Glassmorphism dizayn
* **Ikonkalar**: [Lucide React](https://lucide.dev/)
* **Vizualizatsiya**: Maxsus interaktiv SVG Radar Chart
* **Ovoz Tizimi**: Web Audio API Synthesizer (tashqi fayllarga bog‘lanmagan)
* **Animatsiyalar**: Canvas Confetti + Tailwind Animations
* **Ma'lumotlar Saqlanishi**: LocalStorage Service

---

## 📦 O‘rnatish

Loyihani o‘z kompyuteringizga yuklab olish va paketlarni o‘rnatish:

```bash
# 1. Repozitoriyani klonlash
git clone https://github.com/mirjalol636/miya-laboratoriyasi.git

# 2. Loyiha papkasiga o'tish
cd miya-laboratoriyasi

# 3. Kerakli paketlarni o'rnatish
npm install
```

---

## 🚀 Ishga Tushirish

Loyihani dasturchi rejimida ishga tushirish:

```bash
npm run dev
```

Brauzerda ochish: `http://localhost:5173`

---

## 🧪 Testlarni Ishga Tushirish va Yig‘ish

Loyihaning barcha TypeScript turlarini va ishlab chiqarish (production) yig‘ilishini tekshirish:

```bash
npm run build
```

Yig‘ilgan loyihani ko‘rib chiqish (preview):

```bash
npm run preview
```

---

## 📁 Loyiha Tuzilishi

```
miya-laboratoriyasi/
├── index.html                # Asosiy HTML hujjati
├── package.json              # Loyiha konfiguratsiyasi va bog'liqliklar
├── tsconfig.json             # TypeScript konfiguratsiyasi
├── vite.config.ts            # Vite sozlamalari
├── tailwind.config.js        # Tailwind CSS mavzulari va ranglar
├── postcss.config.js         # PostCSS sozlamalari
├── src/
│   ├── main.tsx              # React kirish nuqtasi
│   ├── App.tsx               # Asosiy ilova marshrutizatsiyasi
│   ├── index.css             # Glassmorphism va global CSS uslublar
│   ├── types/
│   │   └── index.ts          # TypeScript interfeyslari
│   ├── services/
│   │   ├── storageService.ts # LocalStorage ma'lumotlar xizmati
│   │   ├── audioService.ts   # Web Audio API sintezator xizmati
│   │   ├── dailyService.ts   # Kunlik sinov xizmati
│   │   └── achievementService.ts # Yutuqlar tizimi
│   ├── data/
│   │   ├── logicQuestions.ts # Mantiqiy savollar bazasi
│   │   ├── problemQuestions.ts # Ssenariyli psixologik savollar
│   │   ├── visualTasks.ts    # Fazoviy va vizual topshiriqlar
│   │   ├── attentionTasks.ts # Diqqat testlari konfiguratsiyasi
│   │   └── achievementsList.ts # 12 ta kognitiv yutuqlar
│   ├── components/
│   │   ├── Navbar.tsx        # Yuqori navigatsiya
│   │   ├── MobileNav.tsx     # Mobil pastki menyu
│   │   ├── Footer.tsx        # Laboratoriya futeri
│   │   ├── RadarChart.tsx    # SVG ko'p o'qli miya radari
│   │   ├── StatCard.tsx      # Metrika kartalari
│   │   ├── Modal.tsx         # Tasdiqlovchi modallar
│   │   ├── Toast.tsx         # Yutuqlar xabarnomasi
│   │   └── ErrorBoundary.tsx # Xatoliklar ushlovchi
│   ├── pages/
│   │   ├── Home.tsx          # Bosh sahifa (Landing)
│   │   ├── TestCenter.tsx    # Testlar tanlash markazi
│   │   ├── Results.tsx       # Fikrlash profili va tahlil
│   │   ├── History.tsx       # Natijalar tarixi
│   │   ├── Achievements.tsx  # Yutuqlar sahifasi
│   │   ├── DailyChallenge.tsx# Bugungi sinov
│   │   ├── Profile.tsx       # Foydalanuvchi profili
│   │   └── Settings.tsx      # Tizim sozlamalari
│   └── tests/
│       ├── ReactionTest.tsx  # ⚡ Reaksiya mini-o'yini
│       ├── MemoryTest.tsx    # 🧠 Xotira mini-o'yini
│       ├── AttentionTest.tsx # 🎯 Diqqat mini-o'yini
│       ├── LogicTest.tsx     # 🔢 Mantiq mini-o'yini
│       ├── VisualPerceptionTest.tsx # 👁 Vizual idrok mini-o'yini
│       └── ProblemSolvingTest.tsx   # 🧩 Muammo yechish mini-o'yini
└── README.md
```

---

## 👨‍💻 Muallif

* **Muallif**: [mirjalol636](https://github.com/mirjalol636)
* **Loyiha**: Miya Laboratoriyasi (Kognitiv va Psixologik Sinov Platformasi)
* **Litsenziya**: MIT

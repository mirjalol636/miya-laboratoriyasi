export interface ProblemScenario {
  id: number;
  situation: string;
  context: string;
  options: {
    text: string;
    score: number; // 0 to 100
    feedback: string;
  }[];
  scientificInsight: string;
}

export const problemQuestionsDb: ProblemScenario[] = [
  {
    id: 1,
    situation: "Vaqt tanqisligi va kutilmagan bosim",
    context: "Siz muhim loyiha ustida ishlayapsiz va topshirish muddatiga atigi 3 soat qoldi. To'satdan dasturda kutilmagan jiddiy xatolik paydo bo'ldi va sherigingiz javob bermayapti. Sizning harakatingiz:",
    options: [
      {
        text: "Darhol 2 daqiqa chuqur nafas olib, xatolikning eng asosiy sababini (Root Cause) aniqlash va minimal ishlovchi yechim (MVP) yaratish.",
        score: 100,
        feedback: "Eng mukammal yondashuv. Hissiy bosimni nazorat qilish va Pareto qoidasi (20% harakat orqali 80% natija) bo'yicha eng muhimini saqlab qolish."
      },
      {
        text: "Barcha kodni shoshilinch ravishda boshqatdan qayta yozib chiqishga urinish.",
        score: 25,
        feedback: "Vaqt yetishmasligi sababli xatolar yanada ko'payishi va loyihaning butunlay to'xtash xavfi yuqori."
      },
      {
        text: "Muddatni darhol keyinga surishni so'rab, hech narsa qilmasdan javob kutish.",
        score: 50,
        feedback: "Mas'uliyatdan qochish, biroq xabardor qilish to'g'ri. Ammo muammoni mustaqil yechishga urinmaslik samarasiz."
      },
      {
        text: "Xatoni e'tiborsiz qoldirib, xuddi hammasi joyidagidek loyihani topshirish.",
        score: 0,
        feedback: "Kritik kognitiv xato. Bu ishonch va sifatni to'liq yo'qotadi."
      }
    ],
    scientificInsight: "Kognitiv psixologiyada stress ostida 'Amigdala egallashi' (Amygdala Hijack) sodir bo'ladi. Birinchi navbatda parasimpatik asab tizimini faollashtirish orqali mantiqiy prefrontal korteksni ishga tushirish eng samarali strategiyadir."
  },
  {
    id: 2,
    situation: "Kognitiv tarafkashlik (Confirmation Bias) va qaror qabul qilish",
    context: "Siz uzoq vaqt yangi biznes g'oya ustida bosh qotirdingiz va uning 100% muvaffaqiyatiga ishonasiz. Biroq dastlabki 10 ta mijozdan 7 tasi mahsulotning noqulay ekanligini aytdi. Sizning keyingi qadamingiz:",
    options: [
      {
        text: "Mijozlarning tanqidiy fikrlarini tizimlashtirib, o'z gipotezangizning xato joylarini tahlil qilish va mahsulotni ularning ehtiyojiga moslashtirish (Pivot).",
        score: 100,
        feedback: "Yuqori darajadagi kognitiv moslashuvchanlik (Cognitive Flexibility). Ma'lumotlarga asoslangan xolis qaror."
      },
      {
        text: "Faqat ma'qullagan 3 ta mijozning maqtovlariga e'tibor qaratib, qolgan 7 tasini 'tushunmaydiganlar' deb hisoblash.",
        score: 10,
        feedback: "Klassik tasdiqlash xatosi (Confirmation Bias). O'z e'tiqodiga mos bo'lmagan faktlarni rad etish xavfli."
      },
      {
        text: "G'oyadan butunlay hafsalangiz pir bo'lib, loyihani darhol yopish.",
        score: 40,
        feedback: "Kognitiv qat'iyatlilik yetishmasligi. Tanqid rivojlanish uchun signaldir, voz kechish uchun emas."
      },
      {
        text: "Mahsulotni o'zgartirmasdan, reklama budjetini ikki barobar oshirish.",
        score: 30,
        feedback: "Qurilayotgan poydevor noto'g'ri bo'lsa, xarajatni oshirish faqat ziyonni ko'paytiradi."
      }
    ],
    scientificInsight: "Ratsional fikrlovchi inson o'z qarashlariga zid bo'lgan faktlarni ayniqsa qadrli deb biladi, chunki bu real voqelik bilan to'qnashuvdagi xatolarni erta tuzatish imkonini beradi."
  },
  {
    id: 3,
    situation: "Konflikt va Emotsional Intellekt (EQ)",
    context: "Ishxonadagi umumiy yig'ilishda hamkasbingiz sizning hisobotingizga asossiz va qo'pol tarzda e'tiroz bildirdi. Barcha sizning javobingizni kutmoqda. Siz:",
    options: [
      {
        text: "Xotirjamlik bilan uning fikrini oxirigacha tinglash, unga rahmat aytib, qo'pol ohangga berilmagan holda aniq raqamlar va faktlar bilan javob qaytarish.",
        score: 100,
        feedback: "Emotsional intellekt va professional diplomatiyaning eng yuqori namunasi."
      },
      {
        text: "O'sha zahotiyoq uning o'ziga ham qo'pol ohangda javob qaytarib, uning kamchiliklarini ochib tashlash.",
        score: 15,
        feedback: "Hissiyotlarga berilish jamoaviy obro'ni tushiradi va konfliktni yanada kuchaytiradi."
      },
      {
        text: "Hech narsa demasdan yerga qarab jim turish va yig'ilishdan keyin gina saqlash.",
        score: 35,
        feedback: "Passiv-tajovuzkor xulq-atvor ichki stressni oshiradi va muammoni hal qilmaydi."
      },
      {
        text: "Yig'ilishni darhol tark etib, rahbariyatga shikoyat xati yozish.",
        score: 40,
        feedback: "Vaziyatni o'z o'rnida mustaqil boshqara olmaslik belgisi."
      }
    ],
    scientificInsight: "Reaktiv emas, proaktiv javob berish prefrontal korteksning hissiy reaksiyalarni (Limbik tizim) nazorat qilish qobiliyatini ko'rsatadi."
  },
  {
    id: 4,
    situation: "Resurslarni boshqarish va Charchoq (Burnout)",
    context: "Bir vaqtning o'zida sizga 4 ta o'ta muhim vazifa yuklatildi. Siz 12 soatdan beri ishlayapsiz, diqqatingiz pasaygan va bosh og'rig'i boshlangan. Siz:",
    options: [
      {
        text: "Eng kechiktirib bo'lmaydigan 1 ta vazifani belgilab, 20 daqiqa dam olish (yoki uyqu), so'ngra faqat o'sha vazifani yakunlab qolganini ertangi kunga rejalashtirish.",
        score: 100,
        feedback: "Energiya boshqaruvi va kognitiv yuklamani (Cognitive Load) to'g'ri taqsimlash."
      },
      {
        text: "Ko'p miqdorda kofein ichib, tun bo'yi uxlamasdan barcha 4 ta vazifani parallel bajarishga urinish.",
        score: 15,
        feedback: "Kognitiv resurslar tugaganda qilingan ishda xatolar ehtimoli 400% ga oshadi va sog'liqqa putur yetadi."
      },
      {
        text: "Barcha vazifalarni shunchaki qoldirib, hech kimni ogohlantirmasdan uxlab qolish.",
        score: 30,
        feedback: "Dam olish zarur, biroq kommunikatsiyasiz qoldirish ishonchni yo'qotadi."
      },
      {
        text: "Har 10 daqiqada bir vazifadan ikkinchisiga o'tib, hammasini birdaniga boshlash.",
        score: 20,
        feedback: "Ko'p vazifalilik (Multitasking) illyuziyasi miyani 2 barobar tezroq toliqtiradi."
      }
    ],
    scientificInsight: "Inson miyasi cheklangan kognitiv energiyaga ega (Ego Depletion). Charchoq paytida dam olish va prioritetlashtirish eng yuqori unumdorlik formulasidir."
  },
  {
    id: 5,
    situation: "Noma'lumlik sharoitida tavakkalchilik",
    context: "Sizga yangi istiqbolli loyihani boshqarish taklif etildi, ammo bu sohada tajribangiz deyarli yo'q va muvaffaqiyatsizlik ehtimoli 30% ni tashkil etadi. Qaroringiz:",
    options: [
      {
        text: "Taklifni qabul qilish, 30% lik xatarlar bo'yicha zaxira reja (Plan B) tuzish va yetishmayotgan bilimlarni tezkor o'rganish rejasini ishlab chiqish.",
        score: 100,
        feedback: "O'sish tafakkuri (Growth Mindset) va xatarlarni oqilona boshqarish (Risk Management)."
      },
      {
        text: "Muvaffaqiyatsizlikdan qo'rqib, taklifni darhol rad etish va faqat odatiy qulay ishingizda qolish.",
        score: 40,
        feedback: "Qulaylik hududida qolib ketish (Fixed Mindset) uzoq muddatda o'sishni to'xtatadi."
      },
      {
        text: "Hech qanday tahlil va tayyorgarliksiz ko'r-ko'rona 'tavakkal' deb boshlash.",
        score: 30,
        feedback: "Asossiz optimizm va ehtiyotsizlik muvaffaqiyatsizlik xavfini keskin oshiradi."
      },
      {
        text: "Mas'uliyatni butunlay boshqa tajribasiz odamga topshirib, orqada turish.",
        score: 20,
        feedback: "Liderlik va kognitiv tashabbus yetishmasligi."
      }
    ],
    scientificInsight: "Carol Dweck tadqiqotlariga ko'ra, qiyinchiliklarni sinov va o'rganish imkoniyati sifatida qabul qiluvchi shaxslar uzoq muddatda ancha yuqori natijalarga erishadilar."
  }
];

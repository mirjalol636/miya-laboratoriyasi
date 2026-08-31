export type VisualTaskType = 'odd_one_out' | 'rotation' | 'mirror' | 'pattern';

export interface VisualChallenge {
  id: number;
  type: VisualTaskType;
  title: string;
  instruction: string;
  gridItems: {
    id: number;
    svgContent: string; // SVG path or symbol representation
    isTarget: boolean;
    rotationDeg?: number;
    color?: string;
  }[];
  explanation: string;
}

export const visualChallengesDb: VisualChallenge[] = [
  {
    id: 1,
    type: 'odd_one_out',
    title: 'Farqli burchakli shaklni toping',
    instruction: 'Quyidagi shakllar orasidan burchaklari soni yoki yo\'nalishi boshqalarga mos kelmaydigan yagona shaklni bosing.',
    gridItems: [
      { id: 1, svgContent: 'pentagon', isTarget: false },
      { id: 2, svgContent: 'pentagon', isTarget: false },
      { id: 3, svgContent: 'hexagon', isTarget: true }, // 6 burchak
      { id: 4, svgContent: 'pentagon', isTarget: false },
      { id: 5, svgContent: 'pentagon', isTarget: false },
      { id: 6, svgContent: 'pentagon', isTarget: false },
    ],
    explanation: "3-raqamli shakl 6 burchakli (Geksagon), qolgan barcha shakllar esa 5 burchakli (Pentagon) hisoblanadi."
  },
  {
    id: 2,
    type: 'rotation',
    title: 'Fazoviy burilish (Mental Rotation)',
    instruction: 'Asosiy shakl 90° soat strelkasi bo\'yicha burilganda qaysi biriga aylanadi?',
    gridItems: [
      { id: 1, svgContent: 'arrow-right-up', isTarget: false },
      { id: 2, svgContent: 'arrow-down-right', isTarget: true }, // To'g'ri 90 gradus burilish
      { id: 3, svgContent: 'arrow-left-down', isTarget: false },
      { id: 4, svgContent: 'arrow-up-left', isTarget: false },
    ],
    explanation: "Asosiy o'q 90 gradus o'ngga burilganda, yo'nalish pastki o'ng tomonga qaraydi."
  },
  {
    id: 3,
    type: 'mirror',
    title: 'Oyna aksi (Simmetriya)',
    instruction: 'Quyidagi shakllar orasidan chapdagi namunaning haqiqiy oynadagi aksini toping.',
    gridItems: [
      { id: 1, svgContent: 'shape-l-normal', isTarget: false },
      { id: 2, svgContent: 'shape-l-mirror', isTarget: true }, // Haqiqiy oyna aksi
      { id: 3, svgContent: 'shape-l-upsidedown', isTarget: false },
      { id: 4, svgContent: 'shape-l-rotated', isTarget: false },
    ],
    explanation: "Oynadagi akslantirishda vertikal o'q saqlanib, gorizontal tomonlar teskarisiga almashadi."
  },
  {
    id: 4,
    type: 'odd_one_out',
    title: "Rang va to'ldirish anomaliyasi",
    instruction: 'Barcha shakllar ichidan ichki chiziqlar yo\'nalishi farq qiluvchi shaklni aniqlang.',
    gridItems: [
      { id: 1, svgContent: 'stripes-diag-right', isTarget: false },
      { id: 2, svgContent: 'stripes-diag-right', isTarget: false },
      { id: 3, svgContent: 'stripes-diag-right', isTarget: false },
      { id: 4, svgContent: 'stripes-diag-left', isTarget: true }, // Farqli chiziq
      { id: 5, svgContent: 'stripes-diag-right', isTarget: false },
      { id: 6, svgContent: 'stripes-diag-right', isTarget: false },
    ],
    explanation: "4-raqamli doirada shtrix chiziqlar chapga yo'naltirilgan, boshqalarida esa o'ngga."
  },
  {
    id: 5,
    type: 'pattern',
    title: 'Matritsa davomiyligi',
    instruction: 'Doiralar soni va joylashuvi bo\'yicha ketma-ketlikdagi mantiqiy keyingi shaklni toping.',
    gridItems: [
      { id: 1, svgContent: 'dots-1', isTarget: false },
      { id: 2, svgContent: 'dots-2', isTarget: false },
      { id: 3, svgContent: 'dots-4-correct', isTarget: true }, // 1, 2, 3 -> 4
      { id: 4, svgContent: 'dots-5', isTarget: false },
    ],
    explanation: "Matritsada elementlar soni $2^n$ yoki $+1$ qonuniyati bilan ortib bormoqda."
  },
  {
    id: 6,
    type: 'rotation',
    title: '3D Fazoviy koordinatsiya',
    instruction: 'Uch o\'lchamli kubik boshqa tomondan qaralganda qaysi ko\'rinish to\'g\'ri hisoblanadi?',
    gridItems: [
      { id: 1, svgContent: 'cube-view-a', isTarget: false },
      { id: 2, svgContent: 'cube-view-correct', isTarget: true },
      { id: 3, svgContent: 'cube-view-b', isTarget: false },
      { id: 4, svgContent: 'cube-view-c', isTarget: false },
    ],
    explanation: "Kubning qarama-qarshi qirralari koordinatalari bo'yicha to'g'ri proyeksiyadir."
  }
];

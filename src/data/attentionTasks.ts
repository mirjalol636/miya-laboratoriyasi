export interface AttentionRoundConfig {
  roundNumber: number;
  targetSymbol: string;
  targetName: string;
  distractors: string[];
  gridSize: number; // e.g., 25 for 5x5, 36 for 6x6
  targetCount: number; // number of targets in the grid
  timeLimitSeconds: number;
}

export const attentionRounds: AttentionRoundConfig[] = [
  {
    roundNumber: 1,
    targetSymbol: '🔺',
    targetName: 'Qizil uchburchaklarni',
    distractors: ['🔻', '🔹', '🔸', '⬛', '⭕', '🔷'],
    gridSize: 24,
    targetCount: 6,
    timeLimitSeconds: 20,
  },
  {
    roundNumber: 2,
    targetSymbol: '🎯',
    targetName: 'Nishon belgilarini',
    distractors: ['🎪', '🎨', '🎲', '🎳', '🥊', '⚽'],
    gridSize: 24,
    targetCount: 5,
    timeLimitSeconds: 20,
  },
  {
    roundNumber: 3,
    targetSymbol: '⚡',
    targetName: 'Yashin belgilarini',
    distractors: ['💡', '⭐', '✨', '🌟', '🔥', '💥'],
    gridSize: 30,
    targetCount: 7,
    timeLimitSeconds: 22,
  },
  {
    roundNumber: 4,
    targetSymbol: '💠',
    targetName: 'Olmos gullarni',
    distractors: ['🔷', '🔹', '💎', '🔵', '🔘', '🌐'],
    gridSize: 30,
    targetCount: 8,
    timeLimitSeconds: 22,
  },
  {
    roundNumber: 5,
    targetSymbol: '👁️',
    targetName: 'Ko\'z nishonlarini',
    distractors: ['👓', '🕶️', '🔍', '🔎', '🔮', '🧿'],
    gridSize: 36,
    targetCount: 8,
    timeLimitSeconds: 25,
  },
];

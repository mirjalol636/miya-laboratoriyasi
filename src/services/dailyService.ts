import { DailyChallengeInfo, TestCategory } from '../types';
import { storageService } from './storageService';
import { achievementService } from './achievementService';

const DAILY_SCHEDULES: Array<{
  category: TestCategory;
  title: string;
  description: string;
  targetScore: number;
  xpReward: number;
}> = [
  {
    category: 'reaksiya',
    title: 'Yashin Tezligi Sinovi',
    description: 'Bugun reaksiyangizni sinang: o\'rtacha 280 ms dan tezroq natija ko\'rsating!',
    targetScore: 80,
    xpReward: 150,
  },
  {
    category: 'xotira',
    title: 'Neyron Zanjir Eslab Qolish',
    description: 'Kamida 7 ta raqamli yoki belgili ketma-ketlikni xatosiz qayta tering.',
    targetScore: 85,
    xpReward: 160,
  },
  {
    category: 'diqqat',
    title: 'Burgut Nigohi Marafon',
    description: 'Barcha chalg\'ituvchi belgilarni chetlab o\'tib, kamida 90% aniqlik bilan nishonlarni bosing.',
    targetScore: 85,
    xpReward: 150,
  },
  {
    category: 'mantiq',
    title: 'Matematik Qonuniyatlar Yechimi',
    description: 'Mantiqiy ketma-ketliklar bo\'yicha barcha savollarni 80%+ natija bilan yeching.',
    targetScore: 80,
    xpReward: 175,
  },
  {
    category: 'vizual',
    title: 'Fazoviy Shakllar Analizi',
    description: 'Aylantirilgan va oyna simmetriyasidagi barcha anomaliyalarni toping.',
    targetScore: 85,
    xpReward: 160,
  },
  {
    category: 'muammo',
    title: 'Strategik Qarorlar Qabul Qilish',
    description: 'Psixologik va kognitiv ssenariylarda eng oqilona yo\'lni tanlang.',
    targetScore: 85,
    xpReward: 170,
  },
];

export const dailyService = {
  getTodayDateString(): string {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  getTodayChallenge(): DailyChallengeInfo {
    const todayStr = this.getTodayDateString();
    const saved = storageService.getDailyChallenge();

    if (saved && saved.dateStr === todayStr) {
      return saved;
    }

    // Deterministic index calculation based on date hash
    let hash = 0;
    for (let i = 0; i < todayStr.length; i++) {
      hash = (hash * 31 + todayStr.charCodeAt(i)) & 0xffffffff;
    }
    const scheduleIndex = Math.abs(hash) % DAILY_SCHEDULES.length;
    const template = DAILY_SCHEDULES[scheduleIndex];

    const newDaily: DailyChallengeInfo = {
      dateStr: todayStr,
      category: template.category,
      title: template.title,
      description: template.description,
      targetScore: template.targetScore,
      xpReward: template.xpReward,
      completed: false,
    };

    storageService.saveDailyChallenge(newDaily);
    return newDaily;
  },

  completeChallenge(score: number): DailyChallengeInfo {
    const current = this.getTodayChallenge();
    if (!current.completed) {
      current.completed = true;
      current.completedAt = Date.now();
      current.bestScore = score;

      storageService.saveDailyChallenge(current);
      storageService.addXp(current.xpReward);
      achievementService.checkDailyChallengeCompletion();
    } else if (current.bestScore === undefined || score > current.bestScore) {
      current.bestScore = score;
      storageService.saveDailyChallenge(current);
    }
    return current;
  }
};

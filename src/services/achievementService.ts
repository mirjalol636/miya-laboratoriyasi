import { storageService } from './storageService';
import { audioService } from './audioService';
import { TestResult, Achievement } from '../types';
import confetti from 'canvas-confetti';

type AchievementListener = (achievement: Achievement) => void;
const listeners: Set<AchievementListener> = new Set();

export const achievementService = {
  subscribe(listener: AchievementListener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  notifyUnlock(achievement: Achievement) {
    audioService.playFanfare();
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#a855f7', '#38bdf8', '#10b981', '#f59e0b'],
      });
    } catch (e) {}

    listeners.forEach(fn => fn(achievement));
  },

  checkAfterTest(result: TestResult) {
    const results = storageService.getResults();

    // 1. Birinchi test
    if (results.length >= 1) {
      const unlocked = storageService.unlockAchievement('first_test');
      if (unlocked) this.notifyUnlock(unlocked);
    }

    // 2. 5 ta test ketma-ket
    const streakProg = Math.min(results.length, 5);
    storageService.updateAchievementProgress('five_tests_streak', streakProg);
    if (results.length >= 5) {
      const unlocked = storageService.unlockAchievement('five_tests_streak');
      if (unlocked) this.notifyUnlock(unlocked);
    }

    // 3. Mukammal 100%
    if (result.score >= 100) {
      const unlocked = storageService.unlockAchievement('perfect_100');
      if (unlocked) this.notifyUnlock(unlocked);
    }

    // 4. Reaksiya testlari
    if (result.category === 'reaksiya') {
      const reactionMs = result.details?.reactionTimeMs ? Number(result.details.reactionTimeMs) : null;
      if (reactionMs !== null) {
        if (reactionMs <= 250) {
          const unlocked = storageService.unlockAchievement('fast_reflex_250');
          if (unlocked) this.notifyUnlock(unlocked);
        }
        if (reactionMs <= 200) {
          const unlocked = storageService.unlockAchievement('super_reflex_200');
          if (unlocked) this.notifyUnlock(unlocked);
        }
      }
    }

    // 5. Xotira ustasi
    if (result.category === 'xotira' && (result.score >= 90 || (result.details?.maxStreak && result.details.maxStreak >= 8))) {
      const unlocked = storageService.unlockAchievement('memory_master');
      if (unlocked) this.notifyUnlock(unlocked);
    }

    // 6. Burgut nigohi (Diqqat)
    if (result.category === 'diqqat' && result.accuracy >= 95 && result.score >= 90) {
      const unlocked = storageService.unlockAchievement('attention_hawk');
      if (unlocked) this.notifyUnlock(unlocked);
    }

    // 7. Mantiq professori
    if (result.category === 'mantiq' && result.score >= 100) {
      const unlocked = storageService.unlockAchievement('logic_grandmaster');
      if (unlocked) this.notifyUnlock(unlocked);
    }

    // 8. Vizual skanner
    if (result.category === 'vizual' && result.score >= 95) {
      const unlocked = storageService.unlockAchievement('visual_perfectionist');
      if (unlocked) this.notifyUnlock(unlocked);
    }

    // 9. Strategik donishmand
    if (result.category === 'muammo' && result.score >= 90) {
      const unlocked = storageService.unlockAchievement('problem_solver');
      if (unlocked) this.notifyUnlock(unlocked);
    }

    // 10. Streak 3 kun
    const profile = storageService.getProfile();
    storageService.updateAchievementProgress('streak_3_days', profile.streakDays);
    if (profile.streakDays >= 3) {
      const unlocked = storageService.unlockAchievement('streak_3_days');
      if (unlocked) this.notifyUnlock(unlocked);
    }
  },

  checkDailyChallengeCompletion() {
    const unlocked = storageService.unlockAchievement('daily_champion');
    if (unlocked) this.notifyUnlock(unlocked);
  }
};

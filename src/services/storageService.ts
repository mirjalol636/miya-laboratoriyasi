import { UserProfile, TestResult, Achievement, AppSettings, DailyChallengeInfo, CognitiveProfile } from '../types';
import { initialAchievements } from '../data/achievementsList';

const KEYS = {
  PROFILE: 'miya_lab_profile_v1',
  RESULTS: 'miya_lab_results_v1',
  ACHIEVEMENTS: 'miya_lab_achievements_v1',
  SETTINGS: 'miya_lab_settings_v1',
  DAILY: 'miya_lab_daily_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Izlanuvchi',
  age: 24,
  avatar: '🧠',
  levelTitle: 'Boshlang\'ich Neyron',
  xp: 0,
  createdAt: Date.now(),
  streakDays: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
};

const DEFAULT_SETTINGS: AppSettings = {
  darkMode: true,
  soundEnabled: true,
  animationsEnabled: true,
  notificationsEnabled: true,
  hapticFeedback: true,
};

// Safe wrapper around LocalStorage
function safeGet<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    return JSON.parse(item) as T;
  } catch (e) {
    console.warn(`LocalStorage o'qishda xatolik [${key}]:`, e);
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn(`LocalStorage yozishda xatolik [${key}]:`, e);
    return false;
  }
}

export const storageService = {
  // Profile
  getProfile(): UserProfile {
    const profile = safeGet<UserProfile>(KEYS.PROFILE, DEFAULT_PROFILE);
    // Update streak if needed
    const today = new Date().toISOString().split('T')[0];
    if (profile.lastActiveDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (profile.lastActiveDate === yesterday) {
        profile.streakDays += 1;
      } else if (profile.lastActiveDate < yesterday) {
        profile.streakDays = 1;
      }
      profile.lastActiveDate = today;
      safeSet(KEYS.PROFILE, profile);
    }
    return profile;
  },

  saveProfile(profile: Partial<UserProfile>): UserProfile {
    const current = this.getProfile();
    const updated: UserProfile = {
      ...current,
      ...profile,
    };
    // Recalculate level title based on XP
    updated.levelTitle = this.calculateLevelTitle(updated.xp);
    safeSet(KEYS.PROFILE, updated);
    return updated;
  },

  addXp(amount: number): UserProfile {
    const profile = this.getProfile();
    profile.xp += amount;
    profile.levelTitle = this.calculateLevelTitle(profile.xp);
    safeSet(KEYS.PROFILE, profile);
    return profile;
  },

  calculateLevelTitle(xp: number): string {
    if (xp >= 5000) return 'Kognitiv Professor 👑';
    if (xp >= 3000) return 'Miya Akademigi 🌟';
    if (xp >= 1800) return 'Katta Tadqiqotchi ⚡';
    if (xp >= 900) return 'Kognitiv Master 🔬';
    if (xp >= 400) return 'Faol Sinovchi 🚀';
    if (xp >= 150) return 'O\'rta Neyron 💡';
    return 'Boshlang\'ich Neyron 🧠';
  },

  // Results History
  getResults(): TestResult[] {
    return safeGet<TestResult[]>(KEYS.RESULTS, []);
  },

  saveResult(result: Omit<TestResult, 'id' | 'timestamp' | 'dateStr'>): TestResult {
    const results = this.getResults();
    const newResult: TestResult = {
      ...result,
      id: 'res_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
      timestamp: Date.now(),
      dateStr: new Date().toLocaleDateString('uz-UZ', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    results.unshift(newResult);
    // Keep up to 200 latest results
    if (results.length > 200) {
      results.length = 200;
    }
    safeSet(KEYS.RESULTS, results);

    // Give XP based on score
    const earnedXp = Math.round(result.score * 1.5) + 15;
    this.addXp(earnedXp);

    return newResult;
  },

  clearResults(): boolean {
    return safeSet(KEYS.RESULTS, []);
  },

  deleteResult(id: string): TestResult[] {
    const results = this.getResults().filter(r => r.id !== id);
    safeSet(KEYS.RESULTS, results);
    return results;
  },

  // Achievements
  getAchievements(): Achievement[] {
    const stored = safeGet<Achievement[]>(KEYS.ACHIEVEMENTS, []);
    if (!stored || stored.length === 0) {
      safeSet(KEYS.ACHIEVEMENTS, initialAchievements);
      return initialAchievements;
    }
    // Merge new achievements if schema was updated
    const existingIds = new Set(stored.map(a => a.id));
    const missing = initialAchievements.filter(a => !existingIds.has(a.id));
    if (missing.length > 0) {
      const merged = [...stored, ...missing];
      safeSet(KEYS.ACHIEVEMENTS, merged);
      return merged;
    }
    return stored;
  },

  unlockAchievement(id: string): Achievement | null {
    const list = this.getAchievements();
    const target = list.find(a => a.id === id);
    if (target && !target.unlocked) {
      target.unlocked = true;
      target.unlockedAt = Date.now();
      safeSet(KEYS.ACHIEVEMENTS, list);
      this.addXp(100); // 100 bonus XP for achievement
      return target;
    }
    return null;
  },

  updateAchievementProgress(id: string, progress: number): Achievement | null {
    const list = this.getAchievements();
    const target = list.find(a => a.id === id);
    if (target && !target.unlocked) {
      target.progress = progress;
      if (target.maxProgress && target.progress >= target.maxProgress) {
        return this.unlockAchievement(id);
      }
      safeSet(KEYS.ACHIEVEMENTS, list);
    }
    return null;
  },

  // Settings
  getSettings(): AppSettings {
    return safeGet<AppSettings>(KEYS.SETTINGS, DEFAULT_SETTINGS);
  },

  saveSettings(settings: Partial<AppSettings>): AppSettings {
    const current = this.getSettings();
    const updated = { ...current, ...settings };
    safeSet(KEYS.SETTINGS, updated);
    return updated;
  },

  // Daily Challenge
  getDailyChallenge(): DailyChallengeInfo | null {
    return safeGet<DailyChallengeInfo | null>(KEYS.DAILY, null);
  },

  saveDailyChallenge(daily: DailyChallengeInfo): void {
    safeSet(KEYS.DAILY, daily);
  },

  // Cognitive Analytics Profile Calculation
  getCognitiveProfile(): CognitiveProfile {
    const results = this.getResults();

    const initialSums: Record<string, { total: number; count: number }> = {
      reaksiya: { total: 0, count: 0 },
      xotira: { total: 0, count: 0 },
      diqqat: { total: 0, count: 0 },
      mantiq: { total: 0, count: 0 },
      vizual: { total: 0, count: 0 },
      muammo: { total: 0, count: 0 },
    };

    let bestReaction: number | null = null;
    let totalAccuracySum = 0;

    results.forEach(res => {
      if (initialSums[res.category]) {
        initialSums[res.category].total += res.score;
        initialSums[res.category].count += 1;
      }
      totalAccuracySum += res.accuracy || res.score;

      if (res.category === 'reaksiya' && res.details?.reactionTimeMs) {
        const ms = Number(res.details.reactionTimeMs);
        if (bestReaction === null || ms < bestReaction) {
          bestReaction = ms;
        }
      }
    });

    const getAvg = (cat: string, defaultScore: number = 75) => {
      const item = initialSums[cat];
      if (!item || item.count === 0) return defaultScore;
      return Math.round(item.total / item.count);
    };

    const hasAnyResults = results.length > 0;
    const scores = {
      reaksiya: getAvg('reaksiya', hasAnyResults ? 70 : 85),
      xotira: getAvg('xotira', hasAnyResults ? 70 : 80),
      diqqat: getAvg('diqqat', hasAnyResults ? 70 : 88),
      mantiq: getAvg('mantiq', hasAnyResults ? 70 : 84),
      vizual: getAvg('vizual', hasAnyResults ? 70 : 86),
      muammo: getAvg('muammo', hasAnyResults ? 70 : 82),
    };

    const overall = Math.round(
      (scores.reaksiya + scores.xotira + scores.diqqat + scores.mantiq + scores.vizual + scores.muammo) / 6
    );

    const skillLabels: Record<string, string> = {
      reaksiya: 'Tezkor Reaksiya ⚡',
      xotira: 'Vizual va Raqamli Xotira 🧠',
      diqqat: 'Konsentratsiya va Diqqat 🎯',
      mantiq: 'Matematik va Mantiqiy Fikrlash 🔢',
      vizual: 'Fazoviy va Vizual Idrok 👁',
      muammo: 'Muammolarni Yechish va Strategiya 🧩',
    };

    let highestCat = 'reaksiya';
    let lowestCat = 'xotira';
    let maxVal = -1;
    let minVal = 999;

    (Object.keys(scores) as (keyof typeof scores)[]).forEach(k => {
      if (scores[k] > maxVal) {
        maxVal = scores[k];
        highestCat = k;
      }
      if (scores[k] < minVal) {
        minVal = scores[k];
        lowestCat = k;
      }
    });

    let cognitiveLevel = 'Mukammal daraja';
    if (overall >= 90) cognitiveLevel = 'Genius (Kognitiv Elita)';
    else if (overall >= 80) cognitiveLevel = 'Yuqori salohiyat';
    else if (overall >= 70) cognitiveLevel = 'Yaxshi faollik';
    else if (overall >= 60) cognitiveLevel = 'O\'rtacha me\'yor';
    else cognitiveLevel = 'Muntazam mashq kerak';

    return {
      ...scores,
      overallScore: overall,
      strongestSkill: skillLabels[highestCat] || 'Tezkor Reaksiya',
      improvementSkill: skillLabels[lowestCat] || 'Xotira',
      testsCompletedCount: results.length,
      bestReactionTimeMs: bestReaction,
      averageAccuracy: results.length ? Math.round(totalAccuracySum / results.length) : 88,
      cognitiveLevel,
    };
  },

  // Reset all
  resetAllData(): void {
    try {
      localStorage.removeItem(KEYS.PROFILE);
      localStorage.removeItem(KEYS.RESULTS);
      localStorage.removeItem(KEYS.ACHIEVEMENTS);
      localStorage.removeItem(KEYS.DAILY);
    } catch (e) {
      console.warn('LocalStorage tozalashda xatolik:', e);
    }
  }
};

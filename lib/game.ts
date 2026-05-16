import { badges, rewards } from "@/lib/data";
import type { FanState } from "@/lib/types";

export const starterState: FanState = {
  guestName: "",
  xp: 0,
  streak: 0,
  predictionAttempts: 0,
  predictionHits: 0,
  lastCheckIn: null,
  completedTasks: [],
  predictions: [],
  badges: [],
  rewards: []
};

export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function levelFromXp(xp: number) {
  return Math.max(1, Math.floor(xp / 180) + 1);
}

export function fanRank(xp: number) {
  if (xp >= 750) return "Legend";
  if (xp >= 500) return "Superfan";
  if (xp >= 280) return "Rising Fan";
  return "Rookie";
}

export function nextLevelProgress(xp: number) {
  const levelBase = (levelFromXp(xp) - 1) * 180;
  return Math.min(100, Math.round(((xp - levelBase) / 180) * 100));
}

export function accuracy(state: FanState) {
  if (!state.predictionAttempts) return 0;
  return Math.round((state.predictionHits / state.predictionAttempts) * 100);
}

export function unlocksFor(state: FanState) {
  const nextBadges = new Set(state.badges);
  const nextRewards = new Set(state.rewards);

  if (state.xp > 0) nextBadges.add("first-quest");
  if (state.predictionAttempts > 0) nextBadges.add("prediction-rookie");
  if (state.streak >= 2) nextBadges.add("streak-starter");
  if (state.xp >= 500) nextBadges.add("season-grinder");

  rewards.forEach((reward) => {
    const streakOk = !reward.streakRequired || state.streak >= reward.streakRequired;
    if (state.xp >= reward.xpRequired && streakOk) nextRewards.add(reward.id);
  });

  return {
    badges: badges.filter((badge) => nextBadges.has(badge.id)).map((badge) => badge.id),
    rewards: rewards.filter((reward) => nextRewards.has(reward.id)).map((reward) => reward.id)
  };
}

export function withUnlocks(state: FanState): FanState {
  return { ...state, ...unlocksFor(state) };
}

import type { Badge, Match, Reward } from "@/lib/types";

export const teams = [
  "Chennai Titans",
  "Mumbai Strikers",
  "Delhi Warriors",
  "Bengaluru Kings",
  "Kolkata Knights",
  "Hyderabad Hawks",
  "Punjab Royals",
  "Rajasthan Riders"
];

export const matches: Match[] = [
  {
    id: "m1",
    date: "May 18, 2026",
    venue: "Marina Cricket Arena",
    teamA: "Chennai Titans",
    teamB: "Mumbai Strikers",
    topPlayers: ["Arjun Rao", "Kabir Mehta", "Rohan Iyer", "Dev Patel"],
    scoreRanges: ["120-145", "146-170", "171-195", "196+"]
  },
  {
    id: "m2",
    date: "May 19, 2026",
    venue: "Capital Dome",
    teamA: "Delhi Warriors",
    teamB: "Bengaluru Kings",
    topPlayers: ["Nikhil Sen", "Vihaan Nair", "Karan Gill", "Ayaan Bose"],
    scoreRanges: ["110-135", "136-160", "161-185", "186+"]
  },
  {
    id: "m3",
    date: "May 20, 2026",
    venue: "Eden North",
    teamA: "Kolkata Knights",
    teamB: "Hyderabad Hawks",
    topPlayers: ["Reyansh Das", "Imran Khan", "Mihir Shah", "Samar Ali"],
    scoreRanges: ["125-150", "151-175", "176-200", "201+"]
  },
  {
    id: "m4",
    date: "May 21, 2026",
    venue: "Royal Grounds",
    teamA: "Punjab Royals",
    teamB: "Rajasthan Riders",
    topPlayers: ["Yash Batra", "Omar Siddiq", "Neel Arora", "Taran Singh"],
    scoreRanges: ["115-140", "141-165", "166-190", "191+"]
  }
];

export const dailyMissions = [
  { id: "checkin", label: "Daily check-in reward", xp: 40 },
  { id: "quiz", label: "Answer the tournament quiz", xp: 55 },
  { id: "fan-challenge", label: "Back a team for today", xp: 35 },
  { id: "bonus-task", label: "Make one match prediction", xp: 70 }
];

export const badges: Badge[] = [
  {
    id: "first-quest",
    label: "First Quest",
    description: "Complete your first FanQuest action.",
    icon: "Sparkles",
    requirement: "Earn any XP"
  },
  {
    id: "prediction-rookie",
    label: "Prediction Rookie",
    description: "Submit your first match prediction.",
    icon: "Target",
    requirement: "1 prediction"
  },
  {
    id: "streak-starter",
    label: "Streak Starter",
    description: "Build a 2 day streak.",
    icon: "Flame",
    requirement: "2 day streak"
  },
  {
    id: "season-grinder",
    label: "Season Grinder",
    description: "Reach 500 XP during the tournament.",
    icon: "Trophy",
    requirement: "500 XP"
  }
];

export const rewards: Reward[] = [
  {
    id: "avatar-frame",
    label: "Neon Avatar Frame",
    description: "A limited season profile frame.",
    xpRequired: 150
  },
  {
    id: "superfan-banner",
    label: "Superfan Banner",
    description: "Show your fan rank on the leaderboard.",
    xpRequired: 350
  },
  {
    id: "streak-multiplier",
    label: "2x Streak Multiplier",
    description: "Unlocks a bonus challenge path.",
    xpRequired: 450,
    streakRequired: 3
  },
  {
    id: "finals-voucher",
    label: "Finals Merch Voucher",
    description: "Demo reward for top seasonal fans.",
    xpRequired: 750,
    streakRequired: 5
  }
];

export const mockLeaders = [
  { name: "Asha", xp: 920, streak: 9, accuracy: 82 },
  { name: "Ravi", xp: 850, streak: 7, accuracy: 76 },
  { name: "Maya", xp: 790, streak: 6, accuracy: 73 },
  { name: "Ishan", xp: 620, streak: 5, accuracy: 69 },
  { name: "Noah", xp: 540, streak: 4, accuracy: 65 }
];

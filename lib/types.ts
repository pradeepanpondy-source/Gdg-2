export type Prediction = {
  matchId: string;
  winner: string;
  topPlayer: string;
  scoreRange: string;
  points: number;
  createdAt: string;
};

export type FanState = {
  guestName: string;
  xp: number;
  streak: number;
  predictionAttempts: number;
  predictionHits: number;
  lastCheckIn: string | null;
  completedTasks: string[];
  predictions: Prediction[];
  badges: string[];
  rewards: string[];
};

export type Match = {
  id: string;
  date: string;
  venue: string;
  teamA: string;
  teamB: string;
  topPlayers: string[];
  scoreRanges: string[];
};

export type Badge = {
  id: string;
  label: string;
  description: string;
  icon: string;
  requirement: string;
};

export type Reward = {
  id: string;
  label: string;
  description: string;
  xpRequired: number;
  streakRequired?: number;
};

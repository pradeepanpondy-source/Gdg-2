# FanQuest

FanQuest is a hackathon-ready, frontend-only fan engagement app built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, lucide-react, and localStorage.

## Features

- Guest-only onboarding with no login
- XP, levels, fan rank, streaks, prediction points, and accuracy meter
- Mock cricket tournament with 8 teams and upcoming match predictions
- Daily quests, check-in rewards, quiz task, fan challenge, and bonus XP task
- Badges, locked and unlocked rewards, fan progression, and streak rewards
- Global leaderboard, friends leaderboard demo, and top streak users
- Behavior-based personalization for prediction-heavy, comeback, and high-streak users
- Fully frontend-only: no database, backend, Supabase, or environment variables

## Routes

- `/` landing page
- `/onboarding` guest name flow
- `/dashboard` fan progress dashboard
- `/tournament` match predictions
- `/quests` daily quests
- `/rewards` badges and rewards
- `/leaderboard` rankings
- `/personalization` adaptive behavior demo

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Vercel Deployment

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Use the default Next.js framework settings.
4. Do not add environment variables.
5. Deploy.

FanQuest stores demo progress in `localStorage`, so each browser keeps its own guest progress.

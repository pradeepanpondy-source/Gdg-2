"use client";

import Link from "next/link";
import { Award, BarChart3, Flame, Gauge, Gift, Star, Target } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { ProgressBar } from "@/components/ProgressBar";
import { StatCard } from "@/components/StatCard";
import { dailyMissions, rewards } from "@/lib/data";
import { accuracy, fanRank, levelFromXp, nextLevelProgress, todayKey } from "@/lib/game";
import { useFanQuest } from "@/lib/useFanQuest";

export default function DashboardPage() {
  const { state, actions } = useFanQuest();
  const completedToday = dailyMissions.filter((mission) =>
    state.completedTasks.includes(`${todayKey()}-${mission.id}`)
  ).length;
  const rewardProgress = Math.round((state.rewards.length / rewards.length) * 100);

  return (
    <AppShell>
      <PageHeader eyebrow="Command center" title={`Welcome, ${state.guestName || "Guest Fan"}`}>
        Track XP, streaks, predictions, quests, and rewards through the tournament season.
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Level" value={`${levelFromXp(state.xp)}`} icon={Star} accent="bg-gold/20 text-gold" />
        <StatCard label="XP points" value={`${state.xp}`} icon={Award} accent="bg-mint/15 text-mint" />
        <StatCard label="Current streak" value={`${state.streak} days`} icon={Flame} accent="bg-ember/15 text-ember" />
        <StatCard label="Accuracy" value={`${accuracy(state)}%`} icon={Target} accent="bg-plum/15 text-plum" />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="panel rounded-lg p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black">Daily missions</h2>
              <p className="text-sm font-medium text-ink/60">{completedToday} of {dailyMissions.length} complete today</p>
            </div>
            <Link href="/quests" className="focus-ring rounded-lg bg-ink px-4 py-2 text-sm font-black text-white">
              Open
            </Link>
          </div>
          <div className="mt-5 grid gap-3">
            {dailyMissions.map((mission) => {
              const done = state.completedTasks.includes(`${todayKey()}-${mission.id}`);
              return (
                <button
                  key={mission.id}
                  type="button"
                  onClick={() => mission.id === "checkin" ? actions.checkIn() : actions.completeMission(mission.id)}
                  className="focus-ring flex items-center justify-between rounded-lg border border-black/10 bg-field px-4 py-3 text-left"
                >
                  <span>
                    <span className="block font-black">{mission.label}</span>
                    <span className="text-sm font-bold text-ink/55">+{mission.xp} XP</span>
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-black ${done ? "bg-mint text-white" : "bg-white text-ink/60"}`}>
                    {done ? "Done" : "Claim"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="panel rounded-lg p-5">
          <h2 className="text-xl font-black">Season progress</h2>
          <div className="mt-5 space-y-5">
            <ProgressBar label={`Level ${levelFromXp(state.xp)} progress`} value={nextLevelProgress(state.xp)} tone="ember" />
            <ProgressBar label="Reward progress" value={rewardProgress} tone="gold" />
            <ProgressBar label="Prediction accuracy" value={accuracy(state)} tone="plum" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-field p-4">
              <Gauge className="text-mint" size={22} />
              <p className="mt-2 text-sm font-bold text-ink/55">Fan rank</p>
              <p className="text-xl font-black">{fanRank(state.xp)}</p>
            </div>
            <div className="rounded-lg bg-field p-4">
              <Gift className="text-ember" size={22} />
              <p className="mt-2 text-sm font-bold text-ink/55">Unlocked</p>
              <p className="text-xl font-black">{state.rewards.length} rewards</p>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Link href="/tournament" className="panel rounded-lg p-5 font-black hover:bg-white">
          Make a prediction
        </Link>
        <Link href="/rewards" className="panel rounded-lg p-5 font-black hover:bg-white">
          View badge case
        </Link>
        <Link href="/leaderboard" className="panel rounded-lg p-5 font-black hover:bg-white">
          Check leaderboard
        </Link>
      </div>
    </AppShell>
  );
}

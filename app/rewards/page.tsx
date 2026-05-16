"use client";

import { Award, Flame, Lock, Medal, Unlock } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { ProgressBar } from "@/components/ProgressBar";
import { badges, rewards } from "@/lib/data";
import { fanRank, levelFromXp, nextLevelProgress } from "@/lib/game";
import { useFanQuest } from "@/lib/useFanQuest";

export default function RewardsPage() {
  const { state } = useFanQuest();

  return (
    <AppShell>
      <PageHeader eyebrow="Rewards" title="Badge case and unlock path">
        Fan progression turns repeat participation into visible status and rewards.
      </PageHeader>

      <section className="panel rounded-lg p-5">
        <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold text-ink/55">Fan level progression</p>
            <h2 className="mt-1 text-3xl font-black">Level {levelFromXp(state.xp)} {fanRank(state.xp)}</h2>
          </div>
          <ProgressBar label="Next fan level" value={nextLevelProgress(state.xp)} tone="ember" />
        </div>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <section className="panel rounded-lg p-5">
          <h2 className="flex items-center gap-2 text-xl font-black"><Medal size={21} /> Badges</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {badges.map((badge) => {
              const unlocked = state.badges.includes(badge.id);
              return (
                <div key={badge.id} className={`rounded-lg border p-4 ${unlocked ? "border-mint bg-mint/10" : "border-black/10 bg-field"}`}>
                  <div className="flex items-center justify-between">
                    <Award className={unlocked ? "text-mint" : "text-ink/35"} />
                    {unlocked ? <Unlock size={18} className="text-mint" /> : <Lock size={18} className="text-ink/35" />}
                  </div>
                  <h3 className="mt-3 font-black">{badge.label}</h3>
                  <p className="mt-1 text-sm font-medium text-ink/60">{badge.description}</p>
                  <p className="mt-3 text-xs font-black uppercase tracking-[0.14em] text-ink/45">{badge.requirement}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="panel rounded-lg p-5">
          <h2 className="flex items-center gap-2 text-xl font-black"><Flame size={21} /> Rewards</h2>
          <div className="mt-4 space-y-3">
            {rewards.map((reward) => {
              const unlocked = state.rewards.includes(reward.id);
              const progress = Math.min(100, Math.round((state.xp / reward.xpRequired) * 100));
              return (
                <div key={reward.id} className="rounded-lg border border-black/10 bg-field p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-black">{reward.label}</h3>
                      <p className="mt-1 text-sm font-medium text-ink/60">{reward.description}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-black ${unlocked ? "bg-mint text-white" : "bg-white text-ink/60"}`}>
                      {unlocked ? "Unlocked" : "Locked"}
                    </span>
                  </div>
                  <div className="mt-3">
                    <ProgressBar value={progress} tone={unlocked ? "mint" : "gold"} />
                    <p className="mt-2 text-xs font-bold text-ink/55">
                      Needs {reward.xpRequired} XP{reward.streakRequired ? ` and ${reward.streakRequired} day streak` : ""}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

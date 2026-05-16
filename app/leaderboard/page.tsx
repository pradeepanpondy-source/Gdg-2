"use client";

import { Flame, Medal, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { mockLeaders } from "@/lib/data";
import { accuracy } from "@/lib/game";
import { useFanQuest } from "@/lib/useFanQuest";

export default function LeaderboardPage() {
  const { state } = useFanQuest();
  const userRow = {
    name: state.guestName || "Guest Fan",
    xp: state.xp,
    streak: state.streak,
    accuracy: accuracy(state),
    current: true
  };
  const global = [...mockLeaders, userRow].sort((a, b) => b.xp - a.xp);
  const friends = [userRow, mockLeaders[2], mockLeaders[4]].sort((a, b) => b.xp - a.xp);
  const streaks = [...mockLeaders, userRow].sort((a, b) => b.streak - a.streak).slice(0, 5);

  return (
    <AppShell>
      <PageHeader eyebrow="Leaderboard" title="Season rankings">
        Global rankings, friends demo, and top streak users update with your local progress.
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="panel rounded-lg p-5">
          <h2 className="flex items-center gap-2 text-xl font-black"><Medal size={22} /> Global leaderboard</h2>
          <div className="mt-4 space-y-3">
            {global.map((row, index) => (
              <div key={`${row.name}-${index}`} className={`grid grid-cols-[44px_1fr_auto] items-center gap-3 rounded-lg p-3 ${"current" in row ? "bg-ember/12" : "bg-field"}`}>
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white font-black">{index + 1}</span>
                <div>
                  <p className="font-black">{row.name}</p>
                  <p className="text-sm font-bold text-ink/55">{row.accuracy}% accuracy</p>
                </div>
                <p className="font-black">{row.xp} XP</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-5">
          <section className="panel rounded-lg p-5">
            <h2 className="flex items-center gap-2 text-xl font-black"><Users size={22} /> Friends demo</h2>
            <div className="mt-4 space-y-3">
              {friends.map((row, index) => (
                <div key={`${row.name}-friend`} className="flex items-center justify-between rounded-lg bg-field p-3">
                  <span className="font-black">{index + 1}. {row.name}</span>
                  <span className="text-sm font-black text-mint">{row.xp} XP</span>
                </div>
              ))}
            </div>
          </section>

          <section className="panel rounded-lg p-5">
            <h2 className="flex items-center gap-2 text-xl font-black"><Flame size={22} /> Top streak users</h2>
            <div className="mt-4 space-y-3">
              {streaks.map((row) => (
                <div key={`${row.name}-streak`} className="flex items-center justify-between rounded-lg bg-field p-3">
                  <span className="font-black">{row.name}</span>
                  <span className="text-sm font-black text-ember">{row.streak} days</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}

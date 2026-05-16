"use client";

import { Brain, Check, Gift, Sparkles, Zap } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { dailyMissions } from "@/lib/data";
import { todayKey } from "@/lib/game";
import { useFanQuest } from "@/lib/useFanQuest";

const icons = {
  checkin: Gift,
  quiz: Brain,
  "fan-challenge": Sparkles,
  "bonus-task": Zap
};

export default function QuestsPage() {
  const { state, actions } = useFanQuest();

  return (
    <AppShell>
      <PageHeader eyebrow="Daily Quest" title="Today’s fan missions">
        Complete bite-sized actions to build repeat participation between match days.
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2">
        {dailyMissions.map((mission) => {
          const Icon = icons[mission.id as keyof typeof icons];
          const done = state.completedTasks.includes(`${todayKey()}-${mission.id}`);
          return (
            <article key={mission.id} className="panel rounded-lg p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-gold/20 text-ink">
                  <Icon size={24} />
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-black ${done ? "bg-mint text-white" : "bg-white text-ink/60"}`}>
                  {done ? "Complete" : `+${mission.xp} XP`}
                </span>
              </div>
              <h2 className="mt-5 text-xl font-black">{mission.label}</h2>
              <p className="mt-2 text-sm font-medium text-ink/60">
                {mission.id === "quiz" && "Quiz: which team has the highest current fan momentum? Pick your instinct and claim XP."}
                {mission.id === "fan-challenge" && "Challenge: choose a club to back today and keep your season habit alive."}
                {mission.id === "checkin" && "Claim a daily check-in reward to increase your streak and comeback energy."}
                {mission.id === "bonus-task" && "Make a match prediction on the tournament page to finish this bonus task."}
              </p>
              <button
                type="button"
                onClick={() => mission.id === "checkin" ? actions.checkIn() : actions.completeMission(mission.id)}
                disabled={done}
                className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 font-black text-white disabled:bg-black/20"
              >
                <Check size={18} />
                {done ? "Claimed" : "Complete Task"}
              </button>
            </article>
          );
        })}
      </div>
    </AppShell>
  );
}

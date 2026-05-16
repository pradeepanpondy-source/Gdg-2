"use client";

import Link from "next/link";
import { BrainCircuit, Flame, RotateCcw, Target, WandSparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { useFanQuest } from "@/lib/useFanQuest";

function recommendations(state: ReturnType<typeof useFanQuest>["state"]) {
  const cards = [];

  if (state.predictionAttempts >= 2) {
    cards.push({
      icon: Target,
      title: "More prediction challenges",
      copy: "You predict often, so FanQuest prioritizes match cards, score ranges, and player calls.",
      href: "/tournament",
      cta: "Predict next match"
    });
  }

  if (state.streak === 0 || !state.lastCheckIn) {
    cards.push({
      icon: RotateCcw,
      title: "Comeback bonus",
      copy: "You missed recent activity, so the app surfaces quick check-ins and bonus XP tasks.",
      href: "/quests",
      cta: "Claim comeback"
    });
  }

  if (state.streak >= 3) {
    cards.push({
      icon: Flame,
      title: "Multiplier challenges",
      copy: "Your streak is hot, so FanQuest recommends higher-value tasks and streak rewards.",
      href: "/rewards",
      cta: "View multiplier"
    });
  }

  if (!cards.length) {
    cards.push({
      icon: WandSparkles,
      title: "Balanced fan path",
      copy: "FanQuest is mixing quests, predictions, and reward prompts until your habits become clearer.",
      href: "/dashboard",
      cta: "Open dashboard"
    });
  }

  return cards;
}

export default function PersonalizationPage() {
  const { state } = useFanQuest();
  const cards = recommendations(state);

  return (
    <AppShell>
      <PageHeader eyebrow="Personalization" title="Behavior-based adaptation">
        A frontend-only rules engine changes the fan journey based on predictions, missed days, and streak momentum.
      </PageHeader>

      <section className="panel rounded-lg p-5">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-lg bg-plum/15 text-plum">
            <BrainCircuit size={24} />
          </span>
          <div>
            <h2 className="text-xl font-black">Current behavior profile</h2>
            <p className="mt-2 font-medium text-ink/65">
              {state.predictionAttempts} predictions, {state.streak} day streak, {state.xp} XP, {state.badges.length} badges.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className="panel rounded-lg p-5">
              <Icon size={26} className="text-ember" />
              <h3 className="mt-4 text-xl font-black">{card.title}</h3>
              <p className="mt-2 font-medium text-ink/65">{card.copy}</p>
              <Link href={card.href} className="focus-ring mt-5 inline-flex rounded-lg bg-ink px-4 py-3 font-black text-white">
                {card.cta}
              </Link>
            </article>
          );
        })}
      </div>

      <section className="mt-5 grid gap-3 rounded-lg border border-black/10 bg-white/70 p-5 sm:grid-cols-3">
        <div>
          <p className="text-sm font-black text-ink/45">Rule 1</p>
          <p className="font-bold">Predict often: show more prediction challenges.</p>
        </div>
        <div>
          <p className="text-sm font-black text-ink/45">Rule 2</p>
          <p className="font-bold">Miss days: show comeback bonus.</p>
        </div>
        <div>
          <p className="text-sm font-black text-ink/45">Rule 3</p>
          <p className="font-bold">High streak: show multiplier challenges.</p>
        </div>
      </section>
    </AppShell>
  );
}

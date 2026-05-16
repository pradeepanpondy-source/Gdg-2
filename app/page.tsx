import Link from "next/link";
import { ArrowRight, BadgeCheck, Flame, Trophy } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-8 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-black text-ink shadow-sm">
            <Trophy size={17} className="text-gold" />
            Season-long fan engagement
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
            FanQuest
          </h1>
          <p className="mt-5 max-w-xl text-xl font-semibold text-ink/70">
            Turn every tournament into a fan journey
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/onboarding"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ember px-5 py-4 text-base font-black text-white shadow-soft"
            >
              Start Season Quest
              <ArrowRight size={19} />
            </Link>
            <Link
              href="/dashboard"
              className="focus-ring inline-flex items-center justify-center rounded-lg border border-black/10 bg-white px-5 py-4 text-base font-black text-ink"
            >
              View Demo Dashboard
            </Link>
          </div>
        </div>

        <div className="panel relative overflow-hidden rounded-lg p-5">
          <div className="grid gap-4">
            {[
              { icon: Flame, label: "Daily streak missions", value: "4 day run", color: "text-ember" },
              { icon: BadgeCheck, label: "Reward unlocks", value: "6 badges", color: "text-mint" },
              { icon: Trophy, label: "Fan rank", value: "Rising Fan", color: "text-gold" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-lg border border-black/10 bg-field p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-ink/55">{item.label}</p>
                      <p className="mt-1 text-2xl font-black">{item.value}</p>
                    </div>
                    <Icon className={item.color} size={28} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-lg bg-ink p-5 text-white">
            <p className="text-sm font-bold text-white/65">Tonight's quest</p>
            <p className="mt-2 text-xl font-black">Predict Chennai Titans vs Mumbai Strikers</p>
            <div className="mt-4 h-3 rounded-full bg-white/15">
              <div className="h-3 w-2/3 rounded-full bg-gold" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

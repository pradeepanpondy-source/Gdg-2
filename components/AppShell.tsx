"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  BrainCircuit,
  Gift,
  Home,
  ListChecks,
  RotateCcw,
  Swords,
  Trophy
} from "lucide-react";
import { motion } from "framer-motion";
import { useFanQuest } from "@/lib/useFanQuest";

const nav = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/tournament", label: "Matches", icon: Swords },
  { href: "/quests", label: "Quests", icon: ListChecks },
  { href: "/rewards", label: "Rewards", icon: Gift },
  { href: "/leaderboard", label: "Ranks", icon: Trophy },
  { href: "/personalization", label: "Adapt", icon: BrainCircuit }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, actions } = useFanQuest();

  const reset = () => {
    actions.resetDemo();
    router.push("/");
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-field/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/dashboard" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-white">
              <BarChart3 size={20} />
            </span>
            <span>
              <span className="block text-lg font-black">FanQuest</span>
              <span className="block text-xs font-semibold text-ink/55">
                {state.guestName || "Guest mode"}
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={reset}
            className="focus-ring inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-bold text-ink shadow-sm"
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5 md:grid-cols-[220px_1fr]">
        <aside className="hidden md:block">
          <nav className="sticky top-20 space-y-2">
            {nav.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold transition ${
                    active ? "bg-ink text-white" : "bg-white/70 text-ink/70 hover:bg-white"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <motion.main
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </motion.main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-black/10 bg-white md:hidden">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 px-1 py-3 text-[11px] font-bold ${
                active ? "text-ember" : "text-ink/55"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

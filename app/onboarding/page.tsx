"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { useFanQuest } from "@/lib/useFanQuest";

export default function OnboardingPage() {
  const router = useRouter();
  const { actions } = useFanQuest();
  const [name, setName] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    actions.startGuest(name);
    router.push("/dashboard");
  };

  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="panel w-full max-w-lg rounded-lg p-6"
      >
        <span className="grid h-12 w-12 place-items-center rounded-lg bg-mint/15 text-mint">
          <UserRound size={24} />
        </span>
        <h1 className="mt-5 text-3xl font-black">Enter guest mode</h1>
        <p className="mt-2 font-medium text-ink/65">
          No login, no backend. FanQuest saves demo progress locally in your browser.
        </p>
        <label className="mt-6 block text-sm font-black text-ink" htmlFor="guestName">
          Guest name
        </label>
        <input
          id="guestName"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Captain Fan"
          className="focus-ring mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-3 font-bold"
        />
        <button
          type="submit"
          className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 py-4 font-black text-white"
        >
          Continue to Dashboard
          <ArrowRight size={18} />
        </button>
      </motion.form>
    </main>
  );
}

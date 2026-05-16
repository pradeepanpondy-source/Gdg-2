"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, MapPin, Trophy } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { matches } from "@/lib/data";
import { useFanQuest } from "@/lib/useFanQuest";

export default function TournamentPage() {
  const { state, actions } = useFanQuest();
  const [drafts, setDrafts] = useState<Record<string, { winner: string; topPlayer: string; scoreRange: string }>>({});

  const submit = (event: FormEvent<HTMLFormElement>, matchId: string) => {
    event.preventDefault();
    const match = matches.find((item) => item.id === matchId);
    const draft = drafts[matchId];
    if (!match || !draft?.winner || !draft?.topPlayer || !draft?.scoreRange) return;
    actions.addPrediction({ matchId, ...draft });
  };

  return (
    <AppShell>
      <PageHeader eyebrow="Tournament" title="Upcoming matches">
        Predict winners, top players, and score ranges to earn XP and prediction points.
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-2">
        {matches.map((match) => {
          const prediction = state.predictions.find((item) => item.matchId === match.id);
          const draft = drafts[match.id] || { winner: "", topPlayer: "", scoreRange: "" };
          return (
            <form key={match.id} onSubmit={(event) => submit(event, match.id)} className="panel rounded-lg p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.16em] text-mint">{match.date}</p>
                  <h2 className="mt-2 text-2xl font-black">{match.teamA}</h2>
                  <p className="font-black text-ink/40">vs</p>
                  <h3 className="text-2xl font-black">{match.teamB}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm font-bold text-ink/55">
                    <MapPin size={15} />
                    {match.venue}
                  </p>
                </div>
                {prediction ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-mint px-3 py-1 text-xs font-black text-white">
                    <CheckCircle2 size={14} />
                    +{prediction.points} XP
                  </span>
                ) : null}
              </div>

              <div className="mt-5 grid gap-3">
                <label className="text-sm font-black" htmlFor={`${match.id}-winner`}>Predict Winner</label>
                <select
                  id={`${match.id}-winner`}
                  value={draft.winner}
                  onChange={(event) => setDrafts((current) => ({
                    ...current,
                    [match.id]: { ...draft, winner: event.target.value }
                  }))}
                  className="focus-ring rounded-lg border border-black/10 bg-white px-4 py-3 font-bold"
                >
                  <option value="">Choose team</option>
                  <option value={match.teamA}>{match.teamA}</option>
                  <option value={match.teamB}>{match.teamB}</option>
                </select>

                <label className="text-sm font-black" htmlFor={`${match.id}-player`}>Predict Top Player</label>
                <select
                  id={`${match.id}-player`}
                  value={draft.topPlayer}
                  onChange={(event) => setDrafts((current) => ({
                    ...current,
                    [match.id]: { ...draft, topPlayer: event.target.value }
                  }))}
                  className="focus-ring rounded-lg border border-black/10 bg-white px-4 py-3 font-bold"
                >
                  <option value="">Choose player</option>
                  {match.topPlayers.map((player) => <option key={player}>{player}</option>)}
                </select>

                <label className="text-sm font-black" htmlFor={`${match.id}-score`}>Predict Score Range</label>
                <select
                  id={`${match.id}-score`}
                  value={draft.scoreRange}
                  onChange={(event) => setDrafts((current) => ({
                    ...current,
                    [match.id]: { ...draft, scoreRange: event.target.value }
                  }))}
                  className="focus-ring rounded-lg border border-black/10 bg-white px-4 py-3 font-bold"
                >
                  <option value="">Choose range</option>
                  {match.scoreRanges.map((range) => <option key={range}>{range}</option>)}
                </select>
              </div>

              <button
                type="submit"
                className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ember px-4 py-3 font-black text-white disabled:opacity-50"
              >
                <Trophy size={18} />
                {prediction ? "Update Prediction" : "Submit Prediction"}
              </button>
            </form>
          );
        })}
      </div>
    </AppShell>
  );
}

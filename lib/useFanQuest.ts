"use client";

import { useEffect, useMemo, useState } from "react";
import { dailyMissions } from "@/lib/data";
import { starterState, todayKey, withUnlocks } from "@/lib/game";
import type { FanState, Prediction } from "@/lib/types";

const STORAGE_KEY = "fanquest-demo-state";

function readState(): FanState {
  if (typeof window === "undefined") return starterState;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return starterState;

  try {
    return { ...starterState, ...JSON.parse(raw) };
  } catch {
    return starterState;
  }
}

export function useFanQuest() {
  const [state, setState] = useState<FanState>(starterState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(withUnlocks(readState()));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [ready, state]);

  const update = (recipe: (current: FanState) => FanState) => {
    setState((current) => withUnlocks(recipe(current)));
  };

  const actions = useMemo(
    () => ({
      startGuest(name: string) {
        update((current) => ({
          ...current,
          guestName: name.trim() || "Guest Fan",
          xp: current.xp || 25
        }));
      },
      completeMission(id: string) {
        const mission = dailyMissions.find((item) => item.id === id);
        if (!mission) return;
        update((current) => {
          const datedId = `${todayKey()}-${id}`;
          if (current.completedTasks.includes(datedId)) return current;
          return {
            ...current,
            xp: current.xp + mission.xp,
            completedTasks: [...current.completedTasks, datedId]
          };
        });
      },
      checkIn() {
        update((current) => {
          const today = todayKey();
          if (current.lastCheckIn === today) return current;
          return {
            ...current,
            xp: current.xp + 40,
            streak: current.streak + 1,
            lastCheckIn: today,
            completedTasks: [...new Set([...current.completedTasks, `${today}-checkin`])]
          };
        });
      },
      addPrediction(prediction: Omit<Prediction, "points" | "createdAt">) {
        update((current) => {
          const withoutExisting = current.predictions.filter(
            (item) => item.matchId !== prediction.matchId
          );
          const pseudoHit = (current.predictionAttempts + prediction.winner.length) % 3 !== 0;
          const points = 65 + (pseudoHit ? 25 : 0);
          return {
            ...current,
            xp: current.xp + points,
            predictionAttempts: current.predictionAttempts + 1,
            predictionHits: current.predictionHits + (pseudoHit ? 1 : 0),
            predictions: [
              ...withoutExisting,
              { ...prediction, points, createdAt: new Date().toISOString() }
            ],
            completedTasks: [
              ...new Set([...current.completedTasks, `${todayKey()}-bonus-task`])
            ]
          };
        });
      },
      resetDemo() {
        setState(starterState);
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }),
    []
  );

  return { state, ready, actions };
}

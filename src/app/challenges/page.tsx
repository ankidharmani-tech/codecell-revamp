"use client";

import { useState } from "react";
import { UniverseConfig, Week } from "@/data/challenges";
import MultiverseHub from "@/components/challenges/MultiverseHub";
import SingleWeekNetworkScene from "@/components/challenges/SingleWeekNetworkScene";
import DimensionalTransition from "@/components/challenges/DimensionalTransition";

type ViewState =
  | { mode: 'panels' }
  | { mode: 'entering'; universe: UniverseConfig; week: Week }
  | { mode: 'planet'; universe: UniverseConfig; week: Week }
  | { mode: 'exiting'; universe: UniverseConfig; week: Week };

export default function ChallengesPage() {
  const [viewState, setViewState] = useState<ViewState>({ mode: 'panels' });

  const handleSelectUniverse = (universe: UniverseConfig, week: Week) => {
    setViewState({ mode: 'entering', universe, week });
  };

  const handleBack = () => {
    if (viewState.mode === 'planet') {
      setViewState({ mode: 'exiting', universe: viewState.universe, week: viewState.week });
    }
  };

  return (
    <main className="h-[calc(100dvh-4rem)] w-full bg-black relative overflow-hidden flex flex-col mt-16">
      {viewState.mode !== 'planet' && (
        <MultiverseHub onSelectUniverse={handleSelectUniverse} />
      )}

      {viewState.mode === 'planet' && (
        <SingleWeekNetworkScene 
          universe={viewState.universe}
          weekIdx={viewState.week.id - 1}
          onBack={handleBack}
        />
      )}

      {viewState.mode === 'entering' && (
        <DimensionalTransition 
          universe={viewState.universe}
          direction="enter"
          onComplete={() => setViewState({ mode: 'planet', universe: viewState.universe, week: viewState.week })}
        />
      )}

      {viewState.mode === 'exiting' && (
        <DimensionalTransition 
          universe={viewState.universe}
          direction="exit"
          onComplete={() => setViewState({ mode: 'panels' })}
        />
      )}
    </main>
  );
}

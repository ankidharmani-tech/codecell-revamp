"use client";

import dynamic from "next/dynamic";

const SingleWeekNetworkScene = dynamic(() => import("@/components/challenges/SingleWeekNetworkScene"), { ssr: false });

export default function ChallengesPage() {
  return (
    <main className="h-screen w-full bg-[#021c0e] relative overflow-hidden">
      <SingleWeekNetworkScene />
    </main>
  );
}

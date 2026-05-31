"use client";

import dynamic from "next/dynamic";

const LeaderboardScene = dynamic(() => import("@/components/leaderboard/LeaderboardScene"), { ssr: false });

export default function LeaderboardPage() {
  return (
    <main className="h-screen w-full bg-[#021c0e] relative overflow-hidden">
      <LeaderboardScene />
    </main>
  );
}

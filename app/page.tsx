"use client";

import dynamic from "next/dynamic";

const MissionBoard = dynamic(
  () => import("../components/MissionBoard"),
  {
    ssr: false,
  }
);

export default function Home() {
  return <MissionBoard />;
}
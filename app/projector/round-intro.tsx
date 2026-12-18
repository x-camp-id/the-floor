"use client";
import { useEffect } from "react";
import FloorPageLayout from "../components/FloorPageLayout";
import { playSting, playWhoosh } from "./sfx";

const CSS = `
@keyframes intro-zoom {
  0% { transform: scale(4) rotate(-6deg); opacity: 0; filter: blur(12px) }
  60% { transform: scale(.92) rotate(1deg); opacity: 1; filter: blur(0) }
  100% { transform: scale(1) rotate(0) }
}
@keyframes intro-pulse { 0%,100% { transform: scale(1) } 50% { transform: scale(1.05) } }
@keyframes intro-sweep { from { transform: translateX(-120%) skewX(-20deg) } to { transform: translateX(120%) skewX(-20deg) } }
@keyframes intro-drop {
  0% { transform: translateY(-60px) scale(.6); opacity: 0 }
  70% { transform: translateY(6px) scale(1.08); opacity: 1 }
  100% { transform: none }
}
@keyframes intro-rise { from { transform: translateY(30px); opacity: 0 } to { transform: none; opacity: 1 } }
@keyframes intro-bar { from { transform: scaleX(0) } to { transform: scaleX(1) } }
`;

export type IntroStage = "ready" | "category";

/**
 * Plays between "Start Round" and the 3-2-1: a "GET READY!" card, then the
 * category for this duel.
 */
export function RoundIntro({
  stage,
  categoryName,
  challengerName,
  defenderName,
}: {
  stage: IntroStage;
  categoryName: string;
  challengerName: string;
  defenderName: string;
}) {
  useEffect(() => {
    if (stage === "ready") playWhoosh();
    else playSting();
  }, [stage]);

  return (
    <FloorPageLayout>
      <style>{CSS}</style>
      <div className="flex flex-col items-center justify-center w-full h-screen overflow-hidden text-center">
        {stage === "ready" ? (
          <p
            key="ready"
            className="text-[11rem] leading-none font-black italic text-yellow-400 drop-shadow-[0_10px_0_#b45309]"
            style={{
              animation:
                "intro-zoom .7s cubic-bezier(.2,1.4,.4,1) both, intro-pulse .8s .7s ease-in-out infinite",
            }}
          >
            GET READY!
          </p>
        ) : (
          <div key="category" className="flex flex-col items-center gap-8">
            <p
              className="text-4xl font-bold tracking-[0.5em] text-white/70"
              style={{ animation: "intro-rise .4s both" }}
            >
              THE CATEGORY IS
            </p>
            <div
              className="relative overflow-hidden rounded-3xl border-8 border-yellow-400 bg-gradient-to-b from-blue-600 to-blue-900 px-20 py-10 shadow-[0_0_120px_rgba(250,204,21,0.5)]"
              style={{ animation: "intro-drop .6s .2s cubic-bezier(.2,1.4,.4,1) both" }}
            >
              <p className="relative text-9xl font-black uppercase text-white drop-shadow-[0_6px_0_rgba(0,0,0,0.5)]">
                {categoryName}
              </p>
              <div
                className="absolute inset-y-0 w-1/3 bg-white/30"
                style={{ animation: "intro-sweep .9s .8s ease-in-out both" }}
              />
            </div>
            <div
              className="flex items-center gap-6 text-4xl font-black uppercase"
              style={{ animation: "intro-rise .4s .9s both" }}
            >
              <span className="text-[#ff6b35]">{challengerName}</span>
              <span className="text-white/50 italic">vs</span>
              <span className="text-[#00d4ff]">{defenderName}</span>
            </div>
            <div
              className="h-2 w-[40vw] origin-left rounded-full bg-yellow-400"
              style={{ animation: "intro-bar 2.4s linear both" }}
            />
          </div>
        )}
      </div>
    </FloorPageLayout>
  );
}

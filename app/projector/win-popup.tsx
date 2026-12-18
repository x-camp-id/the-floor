"use client";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import { emitSound } from "./sound-bus";

const ROLE_COLOR = { challenger: "#ff6b35", defender: "#00d4ff" };

const CSS = `
@keyframes win-popup-pop {
  0% { transform: scale(0) rotate(-8deg); opacity: 0 }
  60% { transform: scale(1.15) rotate(2deg); opacity: 1 }
  100% { transform: scale(1) rotate(0) }
}
@keyframes win-popup-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes win-popup-spin { to { transform: rotate(360deg) } }
@keyframes win-popup-wobble { 0%,100% { transform: rotate(-2deg) } 50% { transform: rotate(2deg) } }
`;

/**
 * Pops over the round screen the moment a duel ends (a clock hits zero or
 * the pictures run out): spinning rays in the winner's colour, a fanfare and
 * confetti. It stays up until the host presses "Finish Round".
 */
export function WinPopup({
  winnerName,
  winnerRole,
}: {
  winnerName: string;
  winnerRole: "challenger" | "defender";
}) {
  const color = ROLE_COLOR[winnerRole];

  useEffect(() => {
    emitSound("fanfare");
    confetti({ origin: { y: 0.6 }, particleCount: 200, spread: 360, startVelocity: 45 });
    const left = setTimeout(
      () => confetti({ angle: 60, origin: { x: 0, y: 0.8 }, particleCount: 80, spread: 70 }),
      250
    );
    const right = setTimeout(
      () => confetti({ angle: 120, origin: { x: 1, y: 0.8 }, particleCount: 80, spread: 70 }),
      400
    );
    return () => {
      clearTimeout(left);
      clearTimeout(right);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 overflow-hidden flex items-center justify-center"
      style={{ animation: "win-popup-fade .3s both" }}
    >
      <style>{CSS}</style>
      <div
        className="absolute w-[160vmax] h-[160vmax] opacity-40"
        style={{
          animation: "win-popup-spin 20s linear infinite",
          background: `repeating-conic-gradient(${color}55 0 10deg, transparent 10deg 20deg)`,
        }}
      />
      <div
        className="relative rounded-[2.5rem] px-24 py-14 text-center border-8 border-yellow-300 bg-gradient-to-b from-[#1a1a4a] to-black"
        style={{
          animation: "win-popup-pop .7s cubic-bezier(.2,1.6,.4,1) both",
          boxShadow: `0 0 0 8px ${color}, 0 0 160px ${color}`,
        }}
      >
        <p className="text-6xl font-black tracking-[0.25em] text-yellow-300 drop-shadow-[0_4px_0_#b45309]">
          CONGRATS!!
        </p>
        <p
          className="text-[8rem] leading-none font-black uppercase text-white mt-6 drop-shadow-[0_6px_0_rgba(0,0,0,0.6)]"
          style={{ animation: "win-popup-wobble 1.2s ease-in-out infinite" }}
        >
          {winnerName}
        </p>
        <p className="text-7xl font-black mt-4" style={{ color }}>
          WINS!
        </p>
        <p className="mt-6 text-2xl font-bold tracking-widest text-white/60">
          {winnerRole.toUpperCase()} TAKES THE TILE
        </p>
      </div>
    </div>
  );
}

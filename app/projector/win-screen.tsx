"use client";
import confetti from "canvas-confetti";
import { useEffect } from "react";

const CSS = `
@keyframes floor-win-pop {
  0% { transform: scale(0) rotate(-10deg); opacity: 0 }
  70% { transform: scale(1.2) rotate(3deg); opacity: 1 }
  100% { transform: scale(1) }
}
@keyframes floor-win-sweep { from { transform: rotate(-25deg) } to { transform: rotate(25deg) } }
`;

/**
 * "CONGRATS!! <name>" on a dark stage under two sweeping spotlights, with the
 * name dropping in letter by letter. Shown after every duel and, with the
 * confetti looping, when one player owns the whole floor.
 */
export function WinScreen({
  name,
  subtitle,
  loop = false,
}: {
  name: string;
  subtitle: string;
  /** Keep firing confetti until unmounted (the final win). */
  loop?: boolean;
}) {
  useEffect(() => {
    const burst = () =>
      confetti({ origin: { y: 0.5 }, particleCount: 150, spread: 360 });
    burst();
    if (!loop) return;
    const interval = setInterval(burst, 2000);
    return () => clearInterval(interval);
  }, [loop]);

  return (
    <main className="relative h-screen bg-black overflow-hidden text-white flex flex-col items-center justify-center">
      <style>{CSS}</style>
      {[0, 1].map((i) => (
        <div
          key={i}
          className="absolute -top-20 w-[40vw] h-[130vh] origin-top pointer-events-none"
          style={{
            animation: `floor-win-sweep 3s ${i * 1.5}s ease-in-out infinite alternate`,
            background:
              "linear-gradient(180deg, rgba(255,255,220,0.55), rgba(255,255,220,0) 80%)",
            clipPath: "polygon(45% 0, 55% 0, 100% 100%, 0 100%)",
            left: i === 0 ? "15%" : "45%",
          }}
        />
      ))}
      <p className="relative text-6xl font-black tracking-[0.3em] text-pink-400 mb-6">
        CONGRATS!!
      </p>
      <p className="relative flex flex-wrap justify-center text-[9rem] leading-none font-black uppercase px-8">
        {name.split("").map((ch, i) => (
          <span
            key={i}
            style={{ animation: `floor-win-pop .5s ${0.3 + i * 0.08}s both` }}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </p>
      <p
        className="relative text-5xl font-bold mt-8 text-yellow-300"
        style={{
          animation: `floor-win-pop .6s ${0.5 + name.length * 0.08}s both`,
        }}
      >
        {subtitle}
      </p>
    </main>
  );
}

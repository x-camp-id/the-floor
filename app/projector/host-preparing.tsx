"use client";
import FloorPageLayout from "../components/FloorPageLayout";

const CSS = `
@keyframes prep-tile { 0%,100% { opacity: .08 } 50% { opacity: .45 } }
@keyframes prep-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
@keyframes prep-dot { 0%,80%,100% { opacity: .2; transform: scale(.8) } 40% { opacity: 1; transform: scale(1.2) } }
`;

const COLS = 12;
const ROWS = 7;

/**
 * What the projector shows while no game is loaded: an idle "waiting" card
 * over a softly twinkling floor. The projector can be opened once on the TV
 * and left there -- a game started from the presenter replaces this screen
 * on its own.
 */
export function HostPreparing() {
  return (
    <FloorPageLayout>
      <style>{CSS}</style>
      <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 grid gap-2 p-2"
          style={{
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          }}
        >
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <div
              key={i}
              className="rounded-md border border-[#00d4ff]/60 bg-[#00d4ff]/30"
              style={{
                animation: `prep-tile ${3 + ((i * 7) % 5)}s ${((i * 13) % 17) / 4}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>
        <div
          className="relative flex flex-col items-center gap-8 rounded-[2rem] border-4 border-[#00d4ff] bg-black/80 px-24 py-16 shadow-[0_0_120px_rgba(0,212,255,0.45)]"
          style={{ animation: "prep-float 4s ease-in-out infinite" }}
        >
          <p className="text-8xl font-black metallic-text">THE FLOOR</p>
          <p className="flex items-center gap-4 text-5xl font-bold text-white">
            Host is preparing
            <span className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="inline-block h-4 w-4 rounded-full bg-yellow-400"
                  style={{ animation: `prep-dot 1.4s ${i * 0.2}s infinite` }}
                />
              ))}
            </span>
          </p>
          <p className="text-2xl text-white/50">The game will start on this screen</p>
        </div>
      </div>
    </FloorPageLayout>
  );
}

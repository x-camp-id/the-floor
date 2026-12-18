"use client";
import classNames from "classnames";
import { ReactNode } from "react";
import FloorPageLayout from "../components/FloorPageLayout";

const CHALLENGER_COLOR = "#ff6b35";
const DEFENDER_COLOR = "#00d4ff";

export type Side = "challenger" | "defender";

/**
 * The in-round projector screen: challenger | picture | defender.
 *
 * Whoever's clock is running gets a lit column with arrows pointing at the
 * picture; the other column fades right back so the room can tell at a
 * glance whose turn it is. Each column's fill drains with its clock.
 */
export function RoundView({
  image,
  challengerName,
  defenderName,
  challengerTime,
  defenderTime,
  maxTime,
  currentTurn,
  answer,
  isBad,
  isFinished,
}: {
  image: ReactNode;
  challengerName: string;
  defenderName: string;
  challengerTime: number;
  defenderTime: number;
  maxTime: number;
  currentTurn: Side;
  /** Empty while the answer is hidden. */
  answer: string;
  /** Passed, or out of time. */
  isBad: boolean;
  isFinished: boolean;
}) {
  const column = (side: Side) => {
    const active = currentTurn === side;
    const lost = isFinished && active;
    const won = isFinished && !active;
    const bad = active && isBad && !isFinished;
    const color = side === "challenger" ? CHALLENGER_COLOR : DEFENDER_COLOR;
    const fill = bad || lost ? "#ef4444" : won ? "#22c55e" : color;
    const time = side === "challenger" ? challengerTime : defenderTime;

    return (
      <div
        className={classNames(
          "relative flex flex-col items-center justify-between rounded-2xl py-6 overflow-hidden transition-all duration-500 border-4",
          active && !isFinished
            ? "opacity-100 scale-100"
            : won
              ? "opacity-100"
              : "opacity-25 scale-95"
        )}
        style={{
          borderColor: active || won ? fill : "#444",
          boxShadow: active || won ? `0 0 80px ${fill}` : undefined,
        }}
      >
        <div
          className="absolute bottom-0 left-0 right-0 transition-all duration-1000 ease-linear"
          style={{
            background: `linear-gradient(0deg, ${fill}, ${fill}55)`,
            height: `${(time / maxTime) * 100}%`,
          }}
        />
        <div className="relative text-center px-2">
          <p className="text-sm font-bold tracking-widest">
            {side.toUpperCase()}
          </p>
          <p className="text-3xl font-black uppercase break-words">
            {side === "challenger" ? challengerName : defenderName}
          </p>
        </div>
        <p className="relative text-8xl font-black tabular-nums drop-shadow-lg">
          {time}
        </p>
        <p className="relative text-2xl font-black h-8">
          {won
            ? "WINNER"
            : active && !isFinished
              ? side === "challenger"
                ? "▶ ▶ ▶"
                : "◀ ◀ ◀"
              : ""}
        </p>
      </div>
    );
  };

  return (
    <FloorPageLayout>
      <div className="grid grid-cols-[1fr_4fr_1fr] gap-6 p-8 h-screen">
        {column("challenger")}
        <div className="flex flex-col gap-4 min-h-0">
          <div className="flex-1 bg-white rounded-2xl p-4 flex items-center justify-center min-h-0">
            {image}
          </div>
          <div
            className={classNames(
              "h-20 rounded-xl flex items-center justify-center text-4xl font-black uppercase",
              isBad ? "bg-red-500" : "bg-blue-700"
            )}
          >
            {answer}
          </div>
        </div>
        {column("defender")}
      </div>
    </FloorPageLayout>
  );
}

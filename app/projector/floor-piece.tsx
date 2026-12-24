"use client";
import classNames from "classnames";
import type { FloorData } from "../data";

export function FloorPiece({
  floorPiece,
  categoryName,
  isSelected,
  isRandomizing = false,
  isHighlighted = isRandomizing,
  onSelect,
  selectedFloorPiece,
}: {
  floorPiece: FloorData;
  /** Display name for the tile's category -- ids are opaque for community ones. */
  categoryName: string;
  /** Selected floor piece */
  isSelected: boolean;
  /** Highlighted floor piece surrounding the selected floor piece */
  isHighlighted: boolean;

  isRandomizing: boolean;
  onSelect: (floorPiece: FloorData) => void;
  selectedFloorPiece?: FloorData;
}) {
  const onClick = () => {
    if (isRandomizing || (!isHighlighted && selectedFloorPiece)) return;

    onSelect(floorPiece);
  };

  return (
    <button
      disabled={isRandomizing}
      className={classNames(
        "flex flex-col items-center justify-center border border-white font-bold leading-tight min-h-0 min-w-0 overflow-hidden p-2",
        {
          "bg-blue-100 text-black": isSelected,
          "bg-blue-400": isHighlighted,
          "text-white": !isSelected && !isHighlighted,
          "border-yellow-500 border-2": isHighlighted,
        }
      )}
      onClick={onClick}
    >
      <p className="max-w-full break-words">{floorPiece.person}</p>
      {(isSelected || isHighlighted) && !isRandomizing && <p className="max-w-full break-words text-[0.6em]">{categoryName}</p>}
    </button>
  );
}


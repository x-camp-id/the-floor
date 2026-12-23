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
        "flex flex-col items-center justify-center border border-white font-bold h-20 min-h-20",
        {
          "bg-blue-100 text-black": isSelected,
          "bg-blue-400": isHighlighted,
          "text-white": !isSelected && !isHighlighted,
          "border-yellow-500 border-2": isHighlighted,
        }
      )}
      onClick={onClick}
    >
      <p>{floorPiece.person}</p>
      {(isSelected || isHighlighted) && !isRandomizing && <p>{categoryName}</p>}
    </button>
  );
}


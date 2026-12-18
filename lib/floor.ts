import type { FloorData } from "../app/data";

/**
 * Categories of the tiles a player can challenge: the up/down/left/right
 * neighbours of the tile at `selectedIndex` on the 4-column floor that belong
 * to someone else.
 */
export const getHighlightedFloorPieceCategories = (
  selectedIndex: number,
  selectedPerson: string,
  floorPieces: FloorData[]
): string[] => {
  if (selectedIndex === -1) return [];

  const COLS = 4;
  const adjacentIndices: number[] = [];

  // Above
  if (selectedIndex >= COLS) {
    adjacentIndices.push(selectedIndex - COLS);
  }

  // Below
  if (selectedIndex < floorPieces.length - COLS) {
    adjacentIndices.push(selectedIndex + COLS);
  }

  // Left (check we're not on the left edge)
  if (selectedIndex % COLS !== 0) {
    adjacentIndices.push(selectedIndex - 1);
  }

  // Right (check we're not on the right edge)
  if (selectedIndex % COLS !== COLS - 1) {
    adjacentIndices.push(selectedIndex + 1);
  }

  return adjacentIndices
    .filter((index) => floorPieces[index]?.person !== selectedPerson)
    .map((index) => floorPieces[index])
    .map((piece) => piece?.category);
};

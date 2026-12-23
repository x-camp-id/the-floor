import { describe, expect, it, vi } from "vitest";
import { FloorPiece } from "../app/projector/floor-piece";
import type { FloorData } from "../app/data";
const piece: FloorData = { person: "A", category: "one", hasPlayed: false, isStillInTheGame: true };
describe("projector tile", () => {
  it.each([undefined, piece])("rejects clicks during randomization with selection %s", selectedFloorPiece => {
    const onSelect = vi.fn();
    const button = FloorPiece({ floorPiece: piece, categoryName: "one", isSelected: false, isHighlighted: true, isRandomizing: true, onSelect, selectedFloorPiece });
    expect(button.props.disabled).toBe(true);
    button.props.onClick();
    expect(onSelect).not.toHaveBeenCalled();
  });
  it("allows an eligible click when randomization finishes", () => {
    const onSelect = vi.fn();
    const button = FloorPiece({ floorPiece: piece, categoryName: "one", isSelected: false, isHighlighted: true, isRandomizing: false, onSelect, selectedFloorPiece: piece });
    button.props.onClick();
    expect(onSelect).toHaveBeenCalledWith(piece);
  });
});

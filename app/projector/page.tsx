"use client";
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { CategoryId, FloorData, GameDetails } from "../data";
import { categoryDisplayName } from "../categories/registry";
import { WinScreen } from "./win-screen";
import { HostPreparing } from "./host-preparing";
import { eligibleTargets, eligibleTerritory, gridColumns, markPlayerPlayed, mergeTerritories, playerKey, randomizerCycle, samePlayer, sameTerritory } from "../../lib/floor-game";
import { useCommunityCategories } from "../categories/useCommunityCategories";
import { FloorPiece } from "./floor-piece";
import {
  PRESENTER_MESSAGE_TYPE,
  PROJECTOR_MESSAGE_TYPE,
} from "../presenter/page";
import Round from "./round";
import { emitSound } from "./sound-bus";
import { useLocalStorage } from "usehooks-ts";
import FloorPageLayout from "../components/FloorPageLayout";
import { useSoundHost } from "./sound-bus";
import { useHasUserActivation, useSoundOutput } from "./sound-output";
import { unlockSfx } from "./sfx";

interface Round {
  category: CategoryId;
  challenger: FloorData;
  defender: FloorData;
}

/** Identifies this projector window in PINGs, so the presenter can tell
 * when more than one is open. */
const projectorId = Math.random().toString(36).slice(2);

/** Whether this window has been clicked yet, i.e. may play sound. Sent with
 * every PONG so the presenter can tell the host to click it. */
let audioUnlocked = false;

export function Projector() {
  const [mounted, setMounted] = useState(false);

  const [gameDetails, setGameDetails, removeGameDetails] = useLocalStorage<
    GameDetails | undefined
  >("the-floor-data", undefined);

  const [selectedFloorPiece, setSelectedFloorPiece] = useLocalStorage<
    FloorData | undefined
  >("the-floor-selected-floor-piece", undefined);

  const [round, setRound] = useLocalStorage<Round | undefined>(
    "the-floor-round",
    undefined
  );

  const inPlay = useMemo(
    () => [
      ...(gameDetails?.data?.map((piece: FloorData) => piece.category) ?? []),
      round?.category,
    ],
    [gameDetails, round?.category]
  );
  const { categories: communityCategories } = useCommunityCategories(inPlay);

  const [isRandomizing, setIsRandomizing] = useState(false);
  const isRandomizingRef = useRef(false);
  // A practice round started from the presenter, outside any game.
  const [singleRound, setSingleRound] = useState<CategoryId | null>(null);
  // Handler for presenter tile clicks, kept in a ref so the channel
  // subscription below doesn't churn on every render. Assigned further down.
  const tileHandler = useRef<(person: string, category: CategoryId, playerId?: string) => void>(
    () => {}
  );

  // Ensure we only render after hydration to avoid mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const onRestart = useCallback(() => {
    if (randomizeIntervalRef.current) clearInterval(randomizeIntervalRef.current);
    if (randomizeTimeoutRef.current) clearTimeout(randomizeTimeoutRef.current);
    isRandomizingRef.current = false;
    setIsRandomizing(false);
    removeGameDetails();
    setSelectedFloorPiece(undefined);
    setRound(undefined);
  }, [removeGameDetails, setSelectedFloorPiece, setRound]);

  const randomizeIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const randomizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => () => {
    if (randomizeIntervalRef.current) clearInterval(randomizeIntervalRef.current);
    if (randomizeTimeoutRef.current) clearTimeout(randomizeTimeoutRef.current);
  }, []);

  const onRandomize = useCallback(() => {
    if (isRandomizingRef.current || round) return;
    if (!gameDetails) return;
    const { pieces, candidates } = randomizerCycle(gameDetails.data);
    if (candidates.length === 0) return;

    isRandomizingRef.current = true;
    setIsRandomizing(true);
    emitSound("choosing-the-contestant");
    // Everyone had played: save the new cycle, or it would reset every time.
    if (pieces !== gameDetails.data) setGameDetails({ ...gameDetails, data: pieces });

    const pick = () =>
      setSelectedFloorPiece(
        candidates[Math.floor(Math.random() * candidates.length)]
      );
    randomizeIntervalRef.current = setInterval(pick, 250);

    // Settle after 2 to 4 seconds. The pick only counts as a turn once a duel
    // starts, so going back to the floor doesn't use it up.
    randomizeTimeoutRef.current = setTimeout(() => {
      if (randomizeIntervalRef.current) {
        clearInterval(randomizeIntervalRef.current);
        randomizeIntervalRef.current = null;
      }
      pick();
      isRandomizingRef.current = false;
      setIsRandomizing(false);
    }, 2000 + Math.random() * 2000);
  }, [gameDetails, round, setSelectedFloorPiece, setGameDetails]);

  useEffect(() => {
    const channel = new BroadcastChannel("the-floor-projector");
    channel.addEventListener("message", (event) => {
      switch (event.data.type) {
        case PROJECTOR_MESSAGE_TYPE.RANDOMIZER:
          onRandomize();
          break;
        case PROJECTOR_MESSAGE_TYPE.GO_BACK_TO_FLOOR:
          setSelectedFloorPiece(undefined);
          break;
        case PROJECTOR_MESSAGE_TYPE.RESTART:
          onRestart();
          break;
        case PROJECTOR_MESSAGE_TYPE.SELECT_TILE:
          tileHandler.current(event.data.person, event.data.category, event.data.playerId);
          break;
        case PROJECTOR_MESSAGE_TYPE.START_SINGLE_ROUND:
          setSingleRound(event.data.category);
          break;
        case PROJECTOR_MESSAGE_TYPE.PING: {
          const reply = new BroadcastChannel("the-floor-presenter");
          reply.postMessage({
            audioUnlocked,
            id: projectorId,
            type: PRESENTER_MESSAGE_TYPE.PROJECTOR_PONG,
          });
          reply.close();
          break;
        }
        default:
          console.warn("Unknown message type", event.data.type);
          break;
      }
    });

    // Cleanup on unmount
    return () => {
      channel.close();
    };
  }, [onRestart, onRandomize]);

  const highlightedIndices = useMemo(() => selectedFloorPiece
    ? eligibleTargets(gameDetails?.data ?? [], selectedFloorPiece) : [], [selectedFloorPiece, gameDetails]);

  const onSelectOrMerge = (winner: FloorData, loser: FloorData, newCategory: CategoryId) => {
    if (!round || !gameDetails) return;
    const pieces = mergeTerritories(gameDetails.data, round.challenger, round.defender, winner);
    setGameDetails({ ...gameDetails, data: pieces });
    const merged = pieces.find(p => samePlayer(p, winner) && p.category === newCategory);
    setSelectedFloorPiece(merged ? eligibleTerritory(pieces, merged) : undefined);
    setRound(undefined);
  };

  const onStartRound = useCallback(
    (floorPiece: FloorData) => {
      if (isRandomizingRef.current || round) return;
      if (!gameDetails) return;
      if (selectedFloorPiece == null) {
        setSelectedFloorPiece(eligibleTerritory(gameDetails.data, floorPiece));
        return;
      }

      if (!eligibleTargets(gameDetails.data, selectedFloorPiece).some(i => sameTerritory(gameDetails.data[i], floorPiece))) return;
      setGameDetails({
        ...gameDetails,
        data: markPlayerPlayed(gameDetails.data, selectedFloorPiece),
      });
      setRound({
        category: floorPiece.category,
        challenger: selectedFloorPiece,
        defender: floorPiece,
      });
    },
    [selectedFloorPiece, setSelectedFloorPiece, setRound, setGameDetails, gameDetails, round]
  );

  // Tile clicks from the presenter follow the same rules as clicking a tile
  // here: first pick a challenger, then only a highlighted neighbour.
  useEffect(() => {
    tileHandler.current = (person, category, playerId) => {
      if (isRandomizingRef.current || round) return;
      const piece = gameDetails?.data?.find(
        (p) => p.person === person && p.category === category && (playerId ? p.playerId === playerId : !p.playerId)
      );
      if (!piece) return;
      if (
        selectedFloorPiece &&
        !highlightedIndices.some(i => sameTerritory(gameDetails!.data[i], piece))
      )
        return;
      onStartRound(piece);
    };
  });

  const whoIsRemaining = useMemo(
    () =>
      new Set(gameDetails?.data?.map(playerKey) ?? []),
    [gameDetails]
  );

  if (singleRound) {
    const player = (person: string): FloorData => ({
      category: singleRound,
      hasPlayed: true,
      isStillInTheGame: true,
      person,
    });
    return (
      <Round
        key={singleRound}
        category={singleRound}
        challenger={player("Challenger")}
        defender={player("Defender")}
        onFinish={() => setSingleRound(null)}
      />
    );
  }

  if (!gameDetails) {
    return <HostPreparing />;
  }

  // Don't render until after hydration to avoid mismatch
  if (!mounted) {
    return (
      <FloorPageLayout>
        <div className="h-screen w-full" />
      </FloorPageLayout>
    );
  }

  if (whoIsRemaining.size === 1) {
    return (
      <WinScreen
        name={gameDetails.data[0]?.person ?? ""}
        subtitle="takes the whole floor!"
        loop
      />
    );
  }

  if (round) {
    return (
      <Round
        category={round.category}
        challenger={round.challenger}
        defender={round.defender}
        onFinish={onSelectOrMerge}
      />
    );
  }

  const columns = gridColumns(gameDetails.data.length);
  const rows = Math.ceil(gameDetails.data.length / columns);

  return (
    <FloorPageLayout>
      <div
        className="grid h-screen w-full p-8"
        style={{
          // Tiles inherit this, so names grow and shrink with the tile.
          fontSize: `max(0.75rem, min(${10 / columns}vw, ${22 / rows}vh))`,
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {gameDetails?.data?.map((floorPiece: FloorData, index: number) => {
          const isSameCategoryAndPerson =
            !!selectedFloorPiece && sameTerritory(selectedFloorPiece, floorPiece);

          const isHighlighted = highlightedIndices.includes(index);

          return (
            <FloorPiece
              key={floorPiece.category + "-" + index}
              floorPiece={floorPiece}
              categoryName={categoryDisplayName(
                floorPiece.category,
                communityCategories
              )}
              isSelected={isSameCategoryAndPerson}
              isHighlighted={!isRandomizing && isHighlighted}
              isRandomizing={isRandomizing}
              onSelect={onStartRound}
              selectedFloorPiece={selectedFloorPiece}
            />
          );
        })}
      </div>
    </FloorPageLayout>
  );
}

/**
 * When the host routes sound to the projector (for Google Meet tab sharing),
 * this window plays the game's sounds -- but the browser refuses until it has
 * been clicked once, so ask for that click.
 */
function ProjectorSound() {
  const [output] = useSoundOutput();
  const activated = useHasUserActivation();
  const isOutput = output === "projector";
  useSoundHost(isOutput);

  useEffect(() => {
    audioUnlocked = activated;
  }, [activated]);

  if (!isOutput || activated) return null;
  return (
    <button
      type="button"
      onClick={unlockSfx}
      className="fixed inset-x-0 top-6 z-50 mx-auto w-fit rounded-full border-2 border-yellow-400 bg-black/85 px-8 py-4 text-2xl font-bold text-yellow-300 shadow-2xl animate-pulse cursor-pointer"
    >
      🔊 Click here once to enable sound
    </button>
  );
}

export default function ProjectorPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Projector />
      <ProjectorSound />
    </Suspense>
  );
}

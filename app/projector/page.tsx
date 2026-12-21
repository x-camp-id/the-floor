"use client";
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { CategoryId, FLOOR_DATA, FloorData, GameDetails } from "../data";
import { categoryDisplayName } from "../categories/registry";
import { WinScreen } from "./win-screen";
import { HostPreparing } from "./host-preparing";
import { getHighlightedFloorPieceCategories } from "../../lib/floor";
import { useCommunityCategories } from "../categories/useCommunityCategories";
import classNames from "classnames";
import {
  PRESENTER_MESSAGE_TYPE,
  PROJECTOR_MESSAGE_TYPE,
} from "../presenter/page";
import Round from "./round";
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
  // A practice round started from the presenter, outside any game.
  const [singleRound, setSingleRound] = useState<CategoryId | null>(null);
  // Handler for presenter tile clicks, kept in a ref so the channel
  // subscription below doesn't churn on every render. Assigned further down.
  const tileHandler = useRef<(person: string, category: CategoryId) => void>(
    () => {}
  );

  // Ensure we only render after hydration to avoid mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const onRestart = useCallback(() => {
    removeGameDetails();
    setSelectedFloorPiece(undefined);
    setRound(undefined);
  }, [removeGameDetails, setSelectedFloorPiece, setRound]);

  const randomizeIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const randomizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const finalSelectedPieceRef = useRef<FloorData | null>(null);

  const onRandomize = useCallback(() => {
    setIsRandomizing(true);

    // Clear any existing randomize timers
    if (randomizeIntervalRef.current) {
      clearInterval(randomizeIntervalRef.current);
    }
    if (randomizeTimeoutRef.current) {
      clearTimeout(randomizeTimeoutRef.current);
    }

    const unrandomizedPieces =
      gameDetails?.data?.filter((piece) => !piece.hasPlayed) ?? [];

    if (unrandomizedPieces.length === 0) {
      setIsRandomizing(false);
      return;
    }

    // Start interval that picks a random piece every second
    randomizeIntervalRef.current = setInterval(() => {
      const randomFloorPiece =
        unrandomizedPieces[
          Math.floor(Math.random() * unrandomizedPieces.length)
        ];
      if (randomFloorPiece) {
        finalSelectedPieceRef.current = randomFloorPiece;
        setSelectedFloorPiece(randomFloorPiece);
      }
    }, 250);

    // Random duration between 4 and 6 seconds
    const randomDuration = 2000 + Math.random() * 2000; // 4000-6000ms

    // After random duration, stop the interval and mark the final piece as randomized
    randomizeTimeoutRef.current = setTimeout(() => {
      if (randomizeIntervalRef.current) {
        clearInterval(randomizeIntervalRef.current);
        randomizeIntervalRef.current = null;
      }

      const finalPiece = finalSelectedPieceRef.current;
      if (finalPiece) {
        setIsRandomizing(false);
        setGameDetails((prev) => {
          return {
            ...prev,
            data:
              prev?.data?.map((piece) => ({
                ...piece,
                hasPlayed:
                  piece.person === finalPiece.person ? true : piece.hasPlayed,
              })) ?? [],
          };
        });
      }
    }, randomDuration);
  }, [gameDetails, setSelectedFloorPiece, setGameDetails]);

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
          tileHandler.current(event.data.person, event.data.category);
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
      if (randomizeIntervalRef.current) {
        clearInterval(randomizeIntervalRef.current);
      }
      if (randomizeTimeoutRef.current) {
        clearTimeout(randomizeTimeoutRef.current);
      }

      channel.close();
    };
  }, [onRestart, onRandomize]);

  const highlightedFloorPieceCategories = useMemo(() => {
    const allSelectedFloorPieces =
      gameDetails?.data
        ?.map((piece: FloorData, index: number) => {
          const isSameCategory =
            piece.category === selectedFloorPiece?.category;
          const isSamePerson = piece.person === selectedFloorPiece?.person;
          const isValid = isSameCategory && isSamePerson;

          return isValid ? index : null;
        })
        .filter((index) => index != null) ?? [];

    if (allSelectedFloorPieces.length === 0) return [];

    const highlightedFloorPieceCategories = allSelectedFloorPieces
      .flatMap((index) =>
        getHighlightedFloorPieceCategories(
          index,
          selectedFloorPiece?.person ?? "",
          gameDetails?.data ?? []
        )
      )
      // Filter out selected piece if it's in the highlighted categories
      .filter((category) => category !== selectedFloorPiece?.category);

    return highlightedFloorPieceCategories;
  }, [selectedFloorPiece, gameDetails]);

  const onSelectOrMerge = (
    winner: FloorData,
    loser: FloorData,
    newCategory: CategoryId
  ) => {
    const newWinnerPiece = {
      ...winner,
      hasPlayed: true,
      category: newCategory,
    };

    const newFloorPieces =
      gameDetails?.data?.map((piece: FloorData) => {
        // Overwrite the newly selected floor piece with the winning one (existing piece for now)
        if (
          piece.category === loser.category &&
          piece.person === loser.person
        ) {
          return newWinnerPiece;
        }

        if (
          piece.category === winner.category &&
          piece.person === winner.person
        ) {
          return newWinnerPiece;
        }

        return piece;
      }) ?? [];

    setGameDetails((prev) => {
      return {
        ...prev,
        data: newFloorPieces,
      };
    });
    setSelectedFloorPiece(newWinnerPiece);
    setRound(undefined);
  };

  const onStartRound = useCallback(
    (floorPiece: FloorData) => {
      if (selectedFloorPiece == null) {
        setSelectedFloorPiece(floorPiece);
        return;
      }

      setRound({
        category: floorPiece.category,
        challenger: selectedFloorPiece,
        defender: floorPiece,
      });
    },
    [selectedFloorPiece, setSelectedFloorPiece, setRound]
  );

  // Tile clicks from the presenter follow the same rules as clicking a tile
  // here: first pick a challenger, then only a highlighted neighbour.
  useEffect(() => {
    tileHandler.current = (person, category) => {
      if (isRandomizing || round) return;
      const piece = gameDetails?.data?.find(
        (p) => p.person === person && p.category === category
      );
      if (!piece) return;
      if (
        selectedFloorPiece &&
        !highlightedFloorPieceCategories.includes(piece.category)
      )
        return;
      onStartRound(piece);
    };
  });

  const whoIsRemaining = useMemo(
    () =>
      new Set(gameDetails?.data?.map((piece: FloorData) => piece.person) ?? []),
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
        <div className="grid grid-cols-4 grid-rows-10 h-full p-20 w-full" />
      </FloorPageLayout>
    );
  }

  if (whoIsRemaining.size === 1) {
    return (
      <WinScreen
        name={Array.from(whoIsRemaining)[0]}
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

  return (
    <FloorPageLayout>
      <div className="grid grid-cols-4 grid-rows-9 h-full p-20 w-full">
        {gameDetails?.data?.map((floorPiece: FloorData, index: number) => {
          const isSameCategoryAndPerson =
            selectedFloorPiece?.category === floorPiece.category &&
            selectedFloorPiece?.person === floorPiece.person;

          const isHighlighted = highlightedFloorPieceCategories.includes(
            floorPiece.category
          );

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

function FloorPiece({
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
    if (!isHighlighted && selectedFloorPiece) return;

    onSelect(floorPiece);
  };

  return (
    <button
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

export default function ProjectorPage({ params }: { params: Promise<any> }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Projector />
      <ProjectorSound />
    </Suspense>
  );
}

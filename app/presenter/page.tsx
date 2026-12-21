"use client";

import { useEffect, useMemo, useState } from "react";
import { CategoryId, FloorData, GameDetails } from "../data";
import {
  categoryDisplayName,
  isAudioExample,
  listSelectableCategories,
  resolveCategory,
  type ResolvedExample,
} from "../categories/registry";
import { useCommunityCategories } from "../categories/useCommunityCategories";
import { REVEAL_STATE, RoundDisplay } from "../projector/round";
import FloorButton from "../components/FloorButton";
import FloorPageLayout from "../components/FloorPageLayout";
import { useLocalStorage } from "usehooks-ts";
import Link from "next/link";
import { getHighlightedFloorPieceCategories } from "../../lib/floor";
import { useSoundHost } from "../projector/sound-bus";
import { type SoundOutput, useSoundOutput } from "../projector/sound-output";
import {
  MAX_ROUND_SECONDS,
  MIN_ROUND_SECONDS,
  useRoundSeconds,
} from "../projector/round-settings";
import { useSongPlayer } from "../hooks/useSongPlayer";

export enum PROJECTOR_MESSAGE_TYPE {
  RANDOMIZER = "RANDOMIZER",
  GO_BACK_TO_FLOOR = "GO_BACK_TO_FLOOR",
  RESTART = "RESTART",
  START_ROUND = "START_ROUND",
  FINISH_ROUND = "FINISH_ROUND",
  PASS_ROUND = "PASS_ROUND",
  REVEAL_ROUND = "REVEAL_ROUND",
  REPLAY_SONG = "REPLAY_SONG",
  /** Host clicked a tile on the presenter's copy of the floor. */
  SELECT_TILE = "SELECT_TILE",
  /** Play one practice round on the projector, outside any game. */
  START_SINGLE_ROUND = "START_SINGLE_ROUND",
  /** "Is a projector open?" -- answered with PRESENTER_MESSAGE_TYPE.PROJECTOR_PONG. */
  PING = "PING",
}

const PROJECTOR_WINDOW_NAME = "the-floor-projector";

export enum PRESENTER_MESSAGE_TYPE {
  SET_CURRENT_ROUND_EXAMPLE = "SET_CURRENT_ROUND_EXAMPLE",
  END_ROUND = "END_ROUND",
  PROJECTOR_PONG = "PROJECTOR_PONG",
}

/**
 * Pass and Correct only work while a picture is up and someone's clock is
 * running. The round reads NOT_REVEALED from Start Round on, but no one has
 * the turn until the 3-2-1 ends.
 */
function canMarkAnswer(round: {
  roundState: REVEAL_STATE;
  currentTurn?: "challenger" | "defender";
}): boolean {
  return round.roundState === REVEAL_STATE.NOT_REVEALED && !!round.currentTurn;
}

/**
 * Projector status. Until one answers our pings, prompt to open it; once one
 * is connected, say so (and warn if a second one is answering too, since two
 * projectors would each run their own round).
 */
function ProjectorHint({
  onOpen,
  projectors,
}: {
  onOpen: () => void;
  /** How many projector windows answered the last pings. */
  projectors: number;
}) {
  if (projectors === 1) {
    return (
      <div className="w-full max-w-3xl rounded-lg border-2 border-green-400/70 bg-green-500/10 p-3 text-green-200 font-semibold">
        ✓ Projector connected.
      </div>
    );
  }
  if (projectors > 1) {
    return (
      <div className="w-full max-w-3xl rounded-lg border-2 border-red-400/80 bg-red-500/15 p-3 text-red-100 font-semibold">
        ⚠ {projectors} projector windows are open. Close all but the one on
        the TV, or they&rsquo;ll fight over the round.
      </div>
    );
  }
  return (
    <div className="w-full max-w-3xl flex flex-col sm:flex-row items-center gap-4 rounded-lg border-2 border-yellow-400/70 bg-yellow-400/10 p-4">
      <p className="flex-1 text-white/90">
        <span className="font-bold text-yellow-300">Projector:</span> open it
        once, drag it to the TV and fullscreen it (F11). Leave it there -- it
        shows &ldquo;Host is preparing&rdquo; and follows everything you do
        here.
      </p>
      <FloorButton
        variant="rectangular"
        className="font-semibold shrink-0"
        onClick={onOpen}
      >
        Open Projector
      </FloorButton>
    </div>
  );
}

/**
 * Pings the projector every 2s; returns how many distinct ones answered and
 * whether they have all been clicked (so they're allowed to play sound).
 */
function useProjectorCount(): { count: number; audioUnlocked: boolean } {
  const [count, setCount] = useState(0);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  useEffect(() => {
    const seen = new Map<string, { at: number; audioUnlocked: boolean }>();
    const inbox = new BroadcastChannel("the-floor-presenter");
    const outbox = new BroadcastChannel("the-floor-projector");
    inbox.addEventListener("message", (event) => {
      if (event.data.type === PRESENTER_MESSAGE_TYPE.PROJECTOR_PONG) {
        seen.set(event.data.id, {
          at: Date.now(),
          audioUnlocked: !!event.data.audioUnlocked,
        });
      }
    });
    const tick = () => {
      const cutoff = Date.now() - 5000;
      for (const [id, { at }] of seen) if (at < cutoff) seen.delete(id);
      setCount(seen.size);
      setAudioUnlocked(
        seen.size > 0 && [...seen.values()].every((p) => p.audioUnlocked)
      );
      outbox.postMessage({ type: PROJECTOR_MESSAGE_TYPE.PING });
    };
    tick();
    const interval = setInterval(tick, 2000);
    return () => {
      clearInterval(interval);
      inbox.close();
      outbox.close();
    };
  }, []);
  return { audioUnlocked, count };
}

const ROUND_TIME_PRESETS = [30, 45, 60, 90];

/**
 * Each player's clock in a duel. Typed values are kept as text while editing
 * and saved on blur/Enter, so clearing the box to type a new number doesn't
 * snap it back to the minimum mid-keystroke.
 */
function RoundTimeSetting({
  seconds,
  onChange,
}: {
  seconds: number;
  onChange: (seconds: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft != null && draft.trim() !== "") onChange(Number(draft));
    setDraft(null);
  };
  return (
    <div className="w-full max-w-3xl flex flex-col gap-2 rounded-lg border-2 border-white/20 bg-white/5 p-3">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="round-seconds" className="font-bold text-white">
          ⏱ Time per player:
        </label>
        <div className="flex items-center gap-2">
          <input
            id="round-seconds"
            type="number"
            inputMode="numeric"
            min={MIN_ROUND_SECONDS}
            max={MAX_ROUND_SECONDS}
            step={5}
            value={draft ?? String(seconds)}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
            className="w-24 bg-gray-900 text-white p-1.5 rounded-md border-2 border-[#00d4ff] text-center font-bold focus:outline-none focus:ring-2 focus:ring-[#00d4ff]"
          />
          <span className="text-white/70">seconds</span>
        </div>
        <div className="flex gap-1 rounded-lg border border-white/20 p-1">
          {ROUND_TIME_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setDraft(null);
                onChange(preset);
              }}
              aria-pressed={seconds === preset}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                seconds === preset
                  ? "bg-[#00d4ff] text-black"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              {preset}s
            </button>
          ))}
        </div>
      </div>
      <p className="text-sm text-white/60">
        Takes effect when the next round starts ({MIN_ROUND_SECONDS}–
        {MAX_ROUND_SECONDS}s).
      </p>
    </div>
  );
}

/**
 * Where the game's sound comes from. "This window" suits a room (both
 * windows share the computer's speakers); "Projector" is for Google Meet,
 * which only carries the audio of the tab being shared.
 */
function SoundOutputPicker({
  output,
  onChange,
  projectors,
  projectorAudioUnlocked,
}: {
  output: SoundOutput;
  onChange: (output: SoundOutput) => void;
  projectors: number;
  projectorAudioUnlocked: boolean;
}) {
  const option = (value: SoundOutput, label: string) => (
    <button
      type="button"
      onClick={() => onChange(value)}
      aria-pressed={output === value}
      className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
        output === value
          ? "bg-[#00d4ff] text-black"
          : "text-white/80 hover:bg-white/10"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="w-full max-w-3xl flex flex-col gap-2 rounded-lg border-2 border-white/20 bg-white/5 p-3">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-bold text-white">🔊 Sound plays from:</span>
        <div className="flex gap-1 rounded-lg border border-white/20 p-1">
          {option("presenter", "This window")}
          {option("projector", "Projector")}
        </div>
      </div>
      {output === "projector" && (
        <p className="text-sm text-white/70">
          For Google Meet: share the projector as a <b>Chrome tab</b> with
          &ldquo;Also share tab audio&rdquo; on.
          {projectors > 0 && !projectorAudioUnlocked && (
            <span className="block mt-1 font-semibold text-yellow-300">
              ⚠ Click once anywhere on the projector window -- browsers
              won&rsquo;t let it play sound until it&rsquo;s been clicked.
            </span>
          )}
        </p>
      )}
    </div>
  );
}

/**
 * The host's copy of the floor. Clicking a tile does what clicking it on the
 * projector would: the first click picks the challenger, the next picks one
 * of their highlighted neighbours and starts the duel.
 */
function PresenterFloor({
  pieces,
  selected,
  categoryName,
  onSelect,
}: {
  pieces: FloorData[];
  selected?: FloorData;
  categoryName: (id: CategoryId) => string;
  onSelect: (piece: FloorData) => void;
}) {
  const selectedIndex = pieces.findIndex(
    (p) => p.person === selected?.person && p.category === selected?.category
  );
  const neighbours =
    selectedIndex === -1
      ? []
      : getHighlightedFloorPieceCategories(
          selectedIndex,
          selected?.person ?? "",
          pieces
        ).filter((c) => c !== selected?.category);

  return (
    <div className="flex flex-col gap-3">
      <p className="text-white/80">
        {selected
          ? `${selected.person} is challenging -- click a yellow tile to start the duel, or "Go Back to Floor" to cancel.`
          : "Click a tile to pick the challenger, or use the Randomizer."}
      </p>
      <div className="grid grid-cols-4 gap-1">
        {pieces.map((piece, i) => {
          const isSelected = i === selectedIndex;
          const isNeighbour = neighbours.includes(piece.category);
          const clickable = !selected || isNeighbour;
          return (
            <button
              key={`${piece.category}-${i}`}
              disabled={!clickable}
              onClick={() => onSelect(piece)}
              className={`flex flex-col items-center justify-center min-h-16 p-2 border font-bold transition-colors ${
                isSelected
                  ? "bg-blue-100 text-black border-white"
                  : isNeighbour
                    ? "bg-blue-400 text-white border-yellow-400 border-2 hover:bg-yellow-400 hover:text-black"
                    : clickable
                      ? "text-white border-white/60 hover:bg-white/10"
                      : "text-white/40 border-white/20 cursor-not-allowed"
              }`}
            >
              <span>{piece.person}</span>
              <span className="text-xs font-normal opacity-80">
                {categoryName(piece.category)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Live mirror of the projector's clocks for the host. */
function PresenterTimer({
  round,
  roundSeconds,
}: {
  /** The clock length, shown before the projector reports the real times. */
  roundSeconds: number;
  round: {
    challenger: FloorData;
    defender: FloorData;
    roundState: REVEAL_STATE;
    challengerTimeLeft?: number;
    defenderTimeLeft?: number;
    currentTurn?: "challenger" | "defender";
    countdown?: number | null;
  };
}) {
  const paused = round.roundState === REVEAL_STATE.REVEALED;
  const side = (who: "challenger" | "defender") => {
    const time =
      (who === "challenger" ? round.challengerTimeLeft : round.defenderTimeLeft) ??
      roundSeconds;
    const active = round.currentTurn === who;
    const color = who === "challenger" ? "#ff6b35" : "#00d4ff";
    return (
      <div
        className={`flex-1 rounded-lg border-4 p-4 flex items-center justify-between transition-all ${
          active ? "" : "opacity-40"
        }`}
        style={{
          borderColor: active ? color : "#444",
          boxShadow: active ? `0 0 30px ${color}66` : undefined,
        }}
      >
        <div>
          <p className="text-xs font-bold tracking-widest text-white/60">
            {who.toUpperCase()}
            {active ? (paused ? " · PAUSED" : " · TICKING") : ""}
          </p>
          <p className="text-2xl font-bold text-white">
            {who === "challenger" ? round.challenger.person : round.defender.person}
          </p>
        </div>
        <p
          className={`text-6xl font-black tabular-nums ${
            time <= 10 ? "text-red-500" : "text-white"
          }`}
        >
          {time}
        </p>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-2">
      {round.countdown != null && (
        <p className="text-center text-4xl font-black text-yellow-400">
          Starting in {round.countdown}…
        </p>
      )}
      <div className="flex gap-4">
        {side("challenger")}
        {side("defender")}
      </div>
    </div>
  );
}

export default function PresenterPage({
  params,
  searchParams,
}: {
  params: Promise<any>;
  searchParams: Promise<any>;
}) {
  const [selectedFloorPiece] = useLocalStorage<FloorData | undefined>(
    "the-floor-selected-floor-piece",
    undefined
  );
  const [roundDetails, setRoundDetails] = useState<{
    category: CategoryId;
    challenger: FloorData;
    defender: FloorData;
    exampleIndex: number;
    roundState: REVEAL_STATE;
    example: ResolvedExample;
    challengerTimeLeft?: number;
    defenderTimeLeft?: number;
    currentTurn?: "challenger" | "defender";
    countdown?: number | null;
  }>();
  const [gameDetails, setGameDetails] = useState<GameDetails | undefined>(
    undefined
  );
  const [liveGameDetails, setLiveGameDetails] = useLocalStorage<
    GameDetails | undefined
  >("the-floor-data", undefined);
  const [hasResumedLiveGame, setHasResumedLiveGame] = useState(false);

  // Game setup state
  const [searchQuery, setSearchQuery] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [newPlayerCategory, setNewPlayerCategory] = useState<
    CategoryId | undefined
  >(undefined);
  const [editPlayerName, setEditPlayerName] = useState("");
  const [editPlayerCategory, setEditPlayerCategory] = useState<
    CategoryId | undefined
  >(undefined);

  const [demoDetails, setDemoDetails] = useState<{
    category: CategoryId;
  }>();

  const [debugExamples, setDebugExamples] = useState<ResolvedExample[]>();

  const inPlay = useMemo(
    () => [
      ...(liveGameDetails?.data?.map((piece) => piece.category) ?? []),
      roundDetails?.category,
    ],
    [liveGameDetails, roundDetails?.category]
  );
  const { categories: communityCategories } = useCommunityCategories(inPlay);

  const desktopPlayWarning = (
    <div
      className="w-full bg-yellow-500/10 border-2 border-yellow-400/80 rounded-lg p-4 text-yellow-100 lg:hidden"
      style={{ boxShadow: "0 0 20px rgba(234, 179, 8, 0.15)" }}
    >
      <p className="font-bold">Desktop required to play.</p>
      <p className="text-sm text-yellow-100/90 mt-1">
        The presenter opens a separate projector window and uses multiple
        windows/pop-ups, so gameplay isn’t supported on mobile.
      </p>
    </div>
  );

  const examples = useMemo(() => {
    if (roundDetails?.category == null) {
      return [];
    }

    if (debugExamples) {
      return debugExamples;
    }

    return resolveCategory(roundDetails.category, communityCategories)?.examples ?? [];
  }, [roundDetails?.category, debugExamples, communityCategories]);

  const channel = new BroadcastChannel("the-floor-projector");

  // Game sound plays from this window unless the host routed it to the
  // projector -- see projector/sound-output.ts.
  const [soundOutput, setSoundOutput] = useSoundOutput();
  const playsSoundHere = soundOutput === "presenter";
  useSoundHost(playsSoundHere);
  const { count: projectorCount, audioUnlocked: projectorAudioUnlocked } =
    useProjectorCount();
  const [roundSeconds, setRoundSeconds] = useRoundSeconds();
  const settingsPanel = (
    <>
      <SoundOutputPicker
        output={soundOutput}
        onChange={setSoundOutput}
        projectors={projectorCount}
        projectorAudioUnlocked={projectorAudioUnlocked}
      />
      <RoundTimeSetting seconds={roundSeconds} onChange={setRoundSeconds} />
    </>
  );

  // Song categories: the clip is audible only while someone is guessing it.
  const songs = useSongPlayer({
    examples: roundDetails && playsSoundHere ? examples : [],
    index: roundDetails?.exampleIndex ?? 0,
    playing:
      playsSoundHere &&
      roundDetails?.currentTurn != null &&
      roundDetails.roundState === REVEAL_STATE.NOT_REVEALED,
  });
  // If this window was reloaded and not clicked yet, the first song can be
  // refused; the host's next click anywhere (e.g. Start Round) retries it.
  const unlockSongs = songs.unlock;
  useEffect(() => {
    if (!songs.blocked) return;
    window.addEventListener("pointerdown", unlockSongs, true);
    window.addEventListener("keydown", unlockSongs, true);
    return () => {
      window.removeEventListener("pointerdown", unlockSongs, true);
      window.removeEventListener("keydown", unlockSongs, true);
    };
  }, [songs.blocked, unlockSongs]);

  // The projector is opened once, dragged to the TV and left there; it
  // follows the game on its own. If one is already answering pings -- even
  // one opened by hand, which window.open can't find by name -- don't open
  // another.
  const openProjector = () => {
    if (projectorCount > 0) return;
    window.open("/projector", PROJECTOR_WINDOW_NAME);
  };

  const triggerStartDemoRound = () => {
    channel.postMessage({
      category: demoDetails?.category,
      type: PROJECTOR_MESSAGE_TYPE.START_SINGLE_ROUND,
    });
    setDemoDetails(undefined);
  };

  const triggerSelectTile = (piece: FloorData) => {
    channel.postMessage({
      category: piece.category,
      person: piece.person,
      type: PROJECTOR_MESSAGE_TYPE.SELECT_TILE,
    });
  };

  const triggerRandomizer = () => {
    channel.postMessage({ type: PROJECTOR_MESSAGE_TYPE.RANDOMIZER });
  };

  const triggerGoBackToFloor = () => {
    channel.postMessage({ type: PROJECTOR_MESSAGE_TYPE.GO_BACK_TO_FLOOR });
  };

  const triggerStartRound = () => {
    channel.postMessage({ type: PROJECTOR_MESSAGE_TYPE.START_ROUND });
  };

  const triggerFinishRound = (forceWin?: "challenger" | "defender") => {
    channel.postMessage({
      type: PROJECTOR_MESSAGE_TYPE.FINISH_ROUND,
      forceWin,
    });

    setRoundDetails(undefined);
    setDebugExamples(undefined);
  };

  const triggerPassRound = () => {
    channel.postMessage({ type: PROJECTOR_MESSAGE_TYPE.PASS_ROUND });
  };

  const triggerRevealRound = () => {
    channel.postMessage({ type: PROJECTOR_MESSAGE_TYPE.REVEAL_ROUND });
  };

  const triggerReplaySong = () => {
    if (playsSoundHere) songs.replay();
    else channel.postMessage({ type: PROJECTOR_MESSAGE_TYPE.REPLAY_SONG });
  };

  const triggerRestart = () => {
    channel.postMessage({ type: PROJECTOR_MESSAGE_TYPE.RESTART });
  };

  useEffect(() => {
    const channel = new BroadcastChannel("the-floor-presenter");
    channel.addEventListener("message", (event) => {
      switch (event.data.type) {
        case PRESENTER_MESSAGE_TYPE.SET_CURRENT_ROUND_EXAMPLE:
          setRoundDetails({
            category: event.data.category,
            challenger: event.data.challenger,
            challengerTimeLeft: event.data.challengerTimeLeft,
            countdown: event.data.countdown,
            currentTurn: event.data.currentTurn,
            defender: event.data.defender,
            defenderTimeLeft: event.data.defenderTimeLeft,
            example: event.data.example,
            exampleIndex: event.data.selectedExampleIndex,
            roundState: event.data.state,
          });
          // The projector shuffles each round; mirror its order so the
          // presenter's answer list lines up with the picture on screen.
          setDebugExamples(event.data.debugExamples);
          break;
        case PRESENTER_MESSAGE_TYPE.END_ROUND:
          setRoundDetails(undefined);
          setDebugExamples(undefined);
          break;
        case PRESENTER_MESSAGE_TYPE.PROJECTOR_PONG:
          break; // counted by useProjectorCount
        default:
          console.warn("Unknown message type", event.data.type);
          break;
      }
    });

    return () => {
      channel.close();
    };
  }, []);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Only handle keyboard shortcuts when in round mode
      if (!roundDetails) return;

      // Check if we're in a state where buttons are visible
      if (
        roundDetails.roundState === REVEAL_STATE.FINISHED ||
        roundDetails.roundState === REVEAL_STATE.NOT_STARTED
      ) {
        return;
      }

      // Handle "1" key for Pass
      if (event.key === "1") {
        if (canMarkAnswer(roundDetails)) {
          triggerPassRound();
        }
      }

      // "R" restarts the current song preview on the projector
      if (event.key === "r" || event.key === "R") {
        if (roundDetails.example && isAudioExample(roundDetails.example)) {
          triggerReplaySong();
        }
      }

      // Handle "2" key for Correct
      if (event.key === "2") {
        if (canMarkAnswer(roundDetails)) {
          triggerRevealRound();
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [roundDetails, playsSoundHere]);

  // GAME SETUP
  if (gameDetails) {
    // Get used categories to prevent duplicates
    const usedCategories = new Set(gameDetails.data.map((p) => p.category));

    // Filter players based on search query. Match on the display name so
    // searching for a community category finds it by what's on screen rather
    // than by its opaque id.
    const filteredPlayers = gameDetails.data.filter((player) => {
      const query = searchQuery.toLowerCase();
      return (
        player.person.toLowerCase().includes(query) ||
        categoryDisplayName(player.category, communityCategories)
          .toLowerCase()
          .includes(query)
      );
    });

    // Get available categories (not used by other players)
    const getAvailableCategories = (currentCategory?: CategoryId) =>
      listSelectableCategories(communityCategories).filter(
        ({ id }) => !usedCategories.has(id) || id === currentCategory
      );

    const handleAddPlayer = () => {
      if (!newPlayerName.trim() || newPlayerCategory === undefined) return;

      // Check if category is already used
      if (usedCategories.has(newPlayerCategory)) {
        alert("This category is already assigned to another player!");
        return;
      }

      const newPlayer: FloorData = {
        person: newPlayerName.trim(),
        category: newPlayerCategory,
        hasPlayed: false,
        isStillInTheGame: true,
      };

      setGameDetails({
        data: [...gameDetails.data, newPlayer],
      });

      setNewPlayerName("");
      setNewPlayerCategory(undefined);
    };

    const handleUpdatePlayer = (index: number) => {
      if (!editPlayerName.trim() || editPlayerCategory === undefined) return;

      // Check if category is already used by another player
      const currentPlayer = gameDetails.data[index];
      if (
        editPlayerCategory !== currentPlayer.category &&
        usedCategories.has(editPlayerCategory)
      ) {
        alert("This category is already assigned to another player!");
        return;
      }

      const updatedData = [...gameDetails.data];
      updatedData[index] = {
        ...updatedData[index],
        person: editPlayerName.trim(),
        category: editPlayerCategory,
      };

      setGameDetails({ data: updatedData });
      setEditingIndex(null);
    };

    const handleDeletePlayer = (index: number) => {
      const updatedData = gameDetails.data.filter((_, i) => i !== index);
      setGameDetails({ data: updatedData });
      if (editingIndex === index) {
        setEditingIndex(null);
      }
    };

    const handleStartEdit = (index: number) => {
      const player = gameDetails.data[index];
      setEditPlayerName(player.person);
      setEditPlayerCategory(player.category);
      setEditingIndex(index);
    };

    const handleCancelEdit = () => {
      setEditingIndex(null);
      setEditPlayerName("");
      setEditPlayerCategory(undefined);
    };

    return (
      <FloorPageLayout>
        <div className="p-8 md:p-20 flex flex-col gap-6 w-full max-w-7xl mx-auto">
          <h3
            className="text-4xl font-bold mb-4 glow-text"
            style={{ color: "#00d4ff" }}
          >
            Game Setup
          </h3>

          {desktopPlayWarning}

          {/* Search Bar */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search players or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 text-white p-3 rounded-md border-2 border-[#00d4ff] focus:outline-none focus:ring-2 focus:ring-[#00d4ff] focus:ring-offset-2 focus:ring-offset-black"
              style={{ boxShadow: "0 0 10px rgba(0, 212, 255, 0.3)" }}
            />
          </div>

          {/* Add New Player Form */}
          <div className="bg-gray-900/50 p-6 rounded-lg border-2 border-[#00d4ff] mb-6">
            <h4
              className="text-2xl font-bold mb-4 glow-text"
              style={{ color: "#00d4ff" }}
            >
              Add New Player
            </h4>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Player name"
                value={newPlayerName}
                onChange={(e) => setNewPlayerName(e.target.value)}
                className="flex-1 bg-gray-800 text-white p-3 rounded-md border-2 border-[#00d4ff] focus:outline-none focus:ring-2 focus:ring-[#00d4ff]"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddPlayer();
                }}
              />
              <select
                value={newPlayerCategory || ""}
                onChange={(e) =>
                  setNewPlayerCategory(e.target.value || undefined)
                }
                className="flex-1 bg-gray-800 text-white p-3 rounded-md border-2 border-[#00d4ff] focus:outline-none focus:ring-2 focus:ring-[#00d4ff]"
              >
                <option value="">Select category...</option>
                {getAvailableCategories().map(({ id, name, source }) => (
                  <option key={id} value={id}>
                    {source === "community" ? `${name} (community)` : name}
                  </option>
                ))}
              </select>
              <FloorButton
                variant="rectangular"
                className="font-semibold"
                onClick={handleAddPlayer}
                disabled={
                  !newPlayerName.trim() || newPlayerCategory === undefined
                }
              >
                Add Player
              </FloorButton>
            </div>
          </div>

          {/* Players List */}
          <div className="flex flex-col gap-4 mb-6">
            <h4
              className="text-2xl font-bold glow-text"
              style={{ color: "#00d4ff" }}
            >
              Players ({gameDetails.data.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto">
              {filteredPlayers.length === 0 ? (
                <div className="col-span-full text-center text-white/60 py-8">
                  {searchQuery
                    ? "No players found matching your search"
                    : "No players added yet"}
                </div>
              ) : (
                filteredPlayers.map((player, index) => {
                  const actualIndex = gameDetails.data.indexOf(player);
                  const isEditing = editingIndex === actualIndex;

                  return (
                    <div
                      key={actualIndex}
                      className="bg-gray-900/50 p-4 rounded-lg border-2 border-[#00d4ff] flex flex-col gap-3"
                    >
                      {isEditing ? (
                        <>
                          <input
                            type="text"
                            value={editPlayerName}
                            onChange={(e) => setEditPlayerName(e.target.value)}
                            className="bg-gray-800 text-white p-2 rounded-md border border-[#00d4ff] focus:outline-none focus:ring-2 focus:ring-[#00d4ff]"
                            onKeyDown={(e) => {
                              if (e.key === "Enter")
                                handleUpdatePlayer(actualIndex);
                              if (e.key === "Escape") handleCancelEdit();
                            }}
                          />
                          <select
                            value={editPlayerCategory || ""}
                            onChange={(e) =>
                              setEditPlayerCategory(e.target.value || undefined)
                            }
                            className="bg-gray-800 text-white p-2 rounded-md border border-[#00d4ff] focus:outline-none focus:ring-2 focus:ring-[#00d4ff]"
                          >
                            {getAvailableCategories(player.category).map(
                              ({ id, name, source }) => (
                                <option key={id} value={id}>
                                  {source === "community"
                                    ? `${name} (community)`
                                    : name}
                                </option>
                              )
                            )}
                          </select>
                          <div className="flex gap-2">
                            <FloorButton
                              variant="rectangular"
                              className="flex-1 text-sm font-semibold"
                              onClick={() => handleUpdatePlayer(actualIndex)}
                            >
                              Save
                            </FloorButton>
                            <FloorButton
                              variant="rectangular"
                              className="flex-1 text-sm font-semibold"
                              onClick={handleCancelEdit}
                            >
                              Cancel
                            </FloorButton>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex flex-col gap-1">
                            <p className="text-xl font-bold text-white">
                              {player.person}
                            </p>
                            <p
                              className="text-sm font-semibold"
                              style={{ color: "#00d4ff" }}
                            >
                              {categoryDisplayName(
                                player.category,
                                communityCategories
                              )}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <FloorButton
                              variant="rectangular"
                              className="flex-1 text-sm font-semibold"
                              onClick={() => handleStartEdit(actualIndex)}
                            >
                              Edit
                            </FloorButton>
                            <FloorButton
                              variant="rectangular"
                              className="flex-1 text-sm font-semibold"
                              onClick={() => handleDeletePlayer(actualIndex)}
                            >
                              Delete
                            </FloorButton>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end pt-4 border-t-2 border-[#00d4ff]/30">
            <FloorButton
              variant="rectangular"
              className="font-bold text-lg w-full sm:w-auto"
              onClick={() => setGameDetails(undefined)}
            >
              Cancel
            </FloorButton>
            <FloorButton
              variant="rectangular"
              className="font-bold text-lg w-full sm:w-auto"
              onClick={() => {
                if (gameDetails.data.length === 0) {
                  alert("Please add at least one player to start the game!");
                  return;
                }
                setLiveGameDetails(gameDetails);
                setGameDetails(undefined);
              }}
              disabled={gameDetails.data.length === 0}
            >
              Start Game
            </FloorButton>
          </div>
        </div>
      </FloorPageLayout>
    );
  }

  // DEMO SETUP
  if (demoDetails) {
    return (
      <FloorPageLayout>
        <div className="p-8 md:p-20 flex flex-col gap-6">
          <h3
            className="text-4xl font-bold mb-6 glow-text"
            style={{ color: "#00d4ff" }}
          >
            Demo Details
          </h3>
          {desktopPlayWarning}
          <ProjectorHint onOpen={openProjector} projectors={projectorCount} />
          {settingsPanel}
          <label className="text-xl font-bold flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center mb-4">
            <span className="glow-text" style={{ color: "#00d4ff" }}>
              Category:
            </span>
            <select
              onChange={(e) => setDemoDetails({ category: e.target.value })}
              value={demoDetails?.category}
              className="w-full sm:w-auto bg-gray-900 text-white p-3 rounded-md border-2 border-[#00d4ff] focus:outline-none focus:ring-2 focus:ring-[#00d4ff] focus:ring-offset-2 focus:ring-offset-black"
              style={{ boxShadow: "0 0 10px rgba(0, 212, 255, 0.3)" }}
            >
              {listSelectableCategories(communityCategories).map(
                ({ id, name, source }) => (
                  <option key={id} value={id}>
                    {source === "community" ? `${name} (community)` : name}
                  </option>
                )
              )}
            </select>
          </label>
          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6">
            <FloorButton
              variant="rectangular"
              className="font-bold text-lg w-full sm:w-auto"
              onClick={() => setDemoDetails(undefined)}
            >
              Cancel
            </FloorButton>
            <FloorButton
              variant="rectangular"
              className="font-bold text-lg w-full sm:w-auto"
              onClick={triggerStartDemoRound}
            >
              Start
            </FloorButton>
          </div>
        </div>
      </FloorPageLayout>
    );
  }

  // ROUND MODE
  if (roundDetails) {
    return (
      <FloorPageLayout>
        <div className="p-8 md:p-20 flex flex-col gap-6">
          <h3
            className="text-4xl font-bold mb-6 glow-text"
            style={{ color: "#00d4ff" }}
          >
            Round Details
          </h3>
          {desktopPlayWarning}
          {settingsPanel}
          <PresenterTimer round={roundDetails} roundSeconds={roundSeconds} />
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            {roundDetails.roundState === REVEAL_STATE.NOT_STARTED && (
              <FloorButton
                variant="rectangular"
                className="cursor-pointer font-bold text-lg"
                onClick={() => triggerStartRound()}
              >
                Start Round
              </FloorButton>
            )}
            {roundDetails.roundState === REVEAL_STATE.FINISHED && (
              <FloorButton
                variant="rectangular"
                className="cursor-pointer font-bold text-lg"
                onClick={() => triggerFinishRound()}
              >
                Finish Round
              </FloorButton>
            )}
            {roundDetails.roundState !== REVEAL_STATE.FINISHED &&
              roundDetails.roundState !== REVEAL_STATE.NOT_STARTED && (
                <div className="flex flex-col gap-4">
                  <p className="text-xl text-white font-semibold">
                    Use the keyboard to pass or correct the round:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <FloorButton
                      variant="rectangular"
                      className="cursor-pointer font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      onClick={() => triggerPassRound()}
                      style={{ backgroundColor: "#dc2626", borderColor: "#fca5a5" }}
                      disabled={!canMarkAnswer(roundDetails)}
                    >
                      Pass{" "}
                      <code className="ml-2 px-2 py-1 bg-black/30 rounded">
                        [1]
                      </code>
                    </FloorButton>
                    <FloorButton
                      variant="rectangular"
                      className="cursor-pointer font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      onClick={() => triggerRevealRound()}
                      style={{ backgroundColor: "#16a34a", borderColor: "#86efac" }}
                      disabled={!canMarkAnswer(roundDetails)}
                    >
                      Correct{" "}
                      <code className="ml-2 px-2 py-1 bg-black/30 rounded">
                        [2]
                      </code>
                    </FloorButton>
                    {roundDetails.example &&
                      isAudioExample(roundDetails.example) && (
                        <FloorButton
                          variant="rectangular"
                          className="cursor-pointer font-bold text-lg"
                          onClick={() => triggerReplaySong()}
                        >
                          Replay song{" "}
                          <code className="ml-2 px-2 py-1 bg-black/30 rounded">
                            [R]
                          </code>
                        </FloorButton>
                      )}
                  </div>
                </div>
              )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div
              className="flex flex-col gap-4 bg-gray-900/50 p-6 rounded-lg border-2 border-[#00d4ff]"
              style={{ boxShadow: "0 0 20px rgba(0, 212, 255, 0.2)" }}
            >
              <p className="text-xl text-white">
                Current Answer:{" "}
                <span
                  className="font-bold glow-text"
                  style={{ color: "#00d4ff" }}
                >
                  {roundDetails.example?.name}
                </span>
                {roundDetails.example &&
                  isAudioExample(roundDetails.example) && (
                    <span className="text-white/70">
                      {" "}
                      — {roundDetails.example.artist}
                    </span>
                  )}
              </p>
              <p className="text-lg text-white">
                Example #:{" "}
                <span className="font-bold" style={{ color: "#00d4ff" }}>
                  {roundDetails.exampleIndex}
                </span>
              </p>
              <p className="text-lg text-white">
                Total # of Examples:{" "}
                <span className="font-bold" style={{ color: "#00d4ff" }}>
                  {examples?.length}
                </span>
              </p>

              <p className="text-lg text-white">
                Alternatives:{" "}
                <span className="font-semibold" style={{ color: "#ff6b35" }}>
                  {roundDetails.example?.alternatives.join(", ")}
                </span>
              </p>

              <div className="flex flex-row gap-3 mt-4">
                <FloorButton
                  variant="rectangular"
                  className="cursor-pointer font-semibold text-sm flex-1"
                  onClick={() => triggerFinishRound("challenger")}
                >
                  Force Win ({roundDetails.challenger.person})
                </FloorButton>

                <FloorButton
                  variant="rectangular"
                  className="cursor-pointer font-semibold text-sm flex-1"
                  onClick={() => triggerFinishRound("defender")}
                >
                  Force Win ({roundDetails.defender.person})
                </FloorButton>
              </div>
            </div>

            {roundDetails.category && (
              // White like the projector's board: RoundDisplay draws black
              // text and plenty of the pictures are transparent PNGs meant for
              // a light background. It also needs a real height -- the images
              // are absolutely positioned at h-full.
              <div
                className="h-[45vh] bg-white p-4 rounded-lg border-2 border-[#00d4ff] overflow-hidden"
                style={{ boxShadow: "0 0 20px rgba(0, 212, 255, 0.2)" }}
              >
                <RoundDisplay
                  examples={examples}
                  selectedExampleIndex={roundDetails.exampleIndex}
                />
              </div>
            )}
          </div>
        </div>
      </FloorPageLayout>
    );
  }

  if (liveGameDetails && !hasResumedLiveGame) {
    const players = liveGameDetails.data;
    return (
      <FloorPageLayout>
        <div className="p-8 md:p-20 flex flex-col gap-6 max-w-3xl mx-auto">
          <h3
            className="text-4xl font-bold mb-2 glow-text"
            style={{ color: "#00d4ff" }}
          >
            Resume Game in Progress?
          </h3>
          <p className="text-white/80">
            We found a saved game with {players.length}{" "}
            {players.length === 1 ? "player" : "players"}
            {players.length > 0 ? ":" : "."}
          </p>
          {players.length > 0 && (
            <ul className="text-white/90 list-disc list-inside">
              {players.map((p, i) => (
                <li key={i}>
                  <span className="font-semibold">{p.person}</span> —{" "}
                  {categoryDisplayName(p.category, communityCategories)}
                </li>
              ))}
            </ul>
          )}
          {desktopPlayWarning}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
            <FloorButton
              variant="rectangular"
              className="font-semibold"
              onClick={() => setHasResumedLiveGame(true)}
            >
              Resume Game
            </FloorButton>
            <FloorButton
              variant="rectangular"
              className="font-semibold"
              onClick={() => {
                triggerRestart();
                setLiveGameDetails(undefined);
              }}
            >
              Start New Game
            </FloorButton>
          </div>
        </div>
      </FloorPageLayout>
    );
  }

  if (liveGameDetails) {
    return (
      <FloorPageLayout>
        <div className="p-8 md:p-20 flex flex-col gap-6">
          <h3
            className="text-4xl font-bold mb-6 glow-text"
            style={{ color: "#00d4ff" }}
          >
            Live Game Details
          </h3>
          {desktopPlayWarning}
          <ProjectorHint onOpen={openProjector} projectors={projectorCount} />
          {settingsPanel}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <FloorButton
              variant="rectangular"
              className="font-semibold"
              onClick={() => triggerRandomizer()}
            >
              Randomizer
            </FloorButton>
            <FloorButton
              variant="rectangular"
              className="font-semibold"
              onClick={() => triggerGoBackToFloor()}
            >
              Go Back to Floor
            </FloorButton>
            <FloorButton
              variant="rectangular"
              className="font-semibold"
              onClick={() => {
                triggerRestart();
                setLiveGameDetails(undefined);
                setHasResumedLiveGame(false);
              }}
            >
              End Game
            </FloorButton>
          </div>
          <PresenterFloor
            pieces={liveGameDetails.data}
            selected={selectedFloorPiece}
            categoryName={(id) => categoryDisplayName(id, communityCategories)}
            onSelect={triggerSelectTile}
          />
        </div>
      </FloorPageLayout>
    );
  }

  return (
    <FloorPageLayout>
      <div className="flex flex-col items-center justify-center gap-6 md:gap-8 p-8 md:p-20">
        {desktopPlayWarning}
        {/* Logo-style title */}
        <div className="text-center mb-8">
          <div className="text-5xl sm:text-7xl md:text-9xl font-black metallic-text mb-4">
            THE FLOOR
          </div>
          <div className="text-base sm:text-lg md:text-2xl text-white/80 font-light mt-4">
            Play The Floor at home
          </div>
        </div>

        <ProjectorHint onOpen={openProjector} projectors={projectorCount} />
          {settingsPanel}

        {/* Main action button */}
        <div className="mt-8">
          <FloorButton
            variant="square"
            className="font-bold text-xl relative z-10"
            onClick={() => setGameDetails({ data: [] })}
          >
            Start Game
          </FloorButton>
        </div>

        {/* Additional control buttons */}
        <div className="flex flex-col gap-8 mt-8">
          <FloorButton
            variant="rectangular"
            className="font-semibold text-base"
            onClick={() => setDemoDetails({ category: "Apps" })}
          >
            Start Single Round
          </FloorButton>
          <Link
            className="font-semibold text-base text-center"
            href="/categories"
            prefetch={false}
          >
            View available categories
          </Link>
          <Link
            className="font-semibold text-base text-center"
            href="/community"
            prefetch={false}
          >
            Community categories
          </Link>
          <Link
            className="font-semibold text-base text-center"
            href="/about"
            prefetch={false}
          >
            About this game
          </Link>
        </div>
      </div>
    </FloorPageLayout>
  );
}

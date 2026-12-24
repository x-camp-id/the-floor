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
import CategoryOptions from "../components/CategoryOptions";
import { useCommunityCategories } from "../categories/useCommunityCategories";
import { REVEAL_STATE, RoundDisplay } from "../projector/round";
import FloorButton from "../components/FloorButton";
import FloorPageLayout from "../components/FloorPageLayout";
import { useLocalStorage } from "usehooks-ts";
import Link from "next/link";
import { eligibleTargets, gridColumns, playerKey, sameTerritory } from "../../lib/floor-game";
import Setup from "./setup";
import { emitSound, useSoundHost } from "../projector/sound-bus";
import { useSoundMuted } from "../projector/sound-output";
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
        once, drag it to the TV and fullscreen it (F11). Leave it there: it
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
              ⚠ Click once anywhere on the projector window. Browsers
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
  const neighbours = selected ? eligibleTargets(pieces, selected) : [];

  return (
    <div className="flex flex-col gap-3">
      <p className="text-white/80">
        {selected
          ? `${selected.person} is challenging. Click a yellow tile to start the duel, or "Go Back to Floor" to cancel.`
          : "Click a tile to pick the challenger, or use the Randomizer."}
      </p>
      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${gridColumns(pieces.length)}, minmax(0, 1fr))`,
        }}
      >
        {pieces.map((piece, i) => {
          const isSelected = !!selected && sameTerritory(piece, selected);
          const isNeighbour = neighbours.includes(i);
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

/**
 * Ends the duel by hand. Asks on the page instead of with window.confirm(),
 * which can freeze the projector's clock while its dialog is open.
 */
function ForceWin({
  challenger,
  defender,
  disabled,
  onConfirm,
}: {
  challenger: string;
  defender: string;
  disabled: boolean;
  onConfirm: (winner: "challenger" | "defender") => void;
}) {
  const [asking, setAsking] = useState<"challenger" | "defender" | null>(null);

  if (asking && !disabled) {
    return (
      <div
        role="alertdialog"
        aria-label="Confirm Force Win"
        className="flex flex-col gap-3 rounded-lg border-2 border-yellow-400 bg-yellow-400/10 p-3"
      >
        <p className="font-semibold text-yellow-200">
          End this round and give the win to{" "}
          {asking === "challenger" ? challenger : defender}?
        </p>
        <div className="flex gap-3">
          <FloorButton
            className="flex-1 text-sm"
            onClick={() => {
              setAsking(null);
              onConfirm(asking);
            }}
          >
            Yes, end round
          </FloorButton>
          <FloorButton
            className="flex-1 text-sm"
            onClick={() => setAsking(null)}
          >
            Cancel
          </FloorButton>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <FloorButton
        className="flex-1 text-sm"
        disabled={disabled}
        onClick={() => setAsking("challenger")}
      >
        Force Win ({challenger})
      </FloorButton>
      <FloorButton
        className="flex-1 text-sm"
        disabled={disabled}
        onClick={() => setAsking("defender")}
      >
        Force Win ({defender})
      </FloorButton>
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

export default function PresenterPage() {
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
  const [muted, setMuted] = useSoundMuted();
  const playsSoundHere = soundOutput === "presenter";
  useSoundHost(playsSoundHere);
  const { count: projectorCount, audioUnlocked: projectorAudioUnlocked } =
    useProjectorCount();
  const [roundSeconds, setRoundSeconds] = useRoundSeconds();
  const settingsPanel = (
    <details className="w-full max-w-3xl rounded-lg border-2 border-white/20 bg-black/30">
      <summary className="cursor-pointer p-3 font-semibold text-white">
        Sound &amp; time settings
        <span className="ml-2 text-sm font-normal text-white/60">
          {roundSeconds}s per player
          {muted && " · all audio muted"}
        </span>
        {/* Must be seen even while the panel is closed. */}
        {soundOutput === "projector" &&
          projectorCount > 0 &&
          !projectorAudioUnlocked && (
            <span className="mt-1 block text-sm text-yellow-300">
              ⚠ Click the projector window once to enable sound.
            </span>
          )}
      </summary>
      <div className="flex flex-col items-start gap-3 p-3 pt-0">
      <SoundOutputPicker
        output={soundOutput}
        onChange={setSoundOutput}
        projectors={projectorCount}
        projectorAudioUnlocked={projectorAudioUnlocked}
      />
        <button
          type="button"
          onClick={() => setMuted(!muted)}
          className="cursor-pointer rounded border border-white/40 px-2 py-1 text-xs text-white/80 hover:bg-white/10"
        >
          {muted ? "Unmute all audio" : "Mute all audio"}
        </button>
        <RoundTimeSetting seconds={roundSeconds} onChange={setRoundSeconds} />
      </div>
    </details>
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
      playerId: piece.playerId,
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
    emitSound("music-stop");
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
      const target = event.target as HTMLElement | null;
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || target?.isContentEditable || target?.closest("input, textarea, select, button, [contenteditable=true]")) return;
      // Space on the settings panel opens and closes it.
      if (event.code === "Space" && target?.closest("summary")) return;
      // Only handle keyboard shortcuts when in round mode
      if (!roundDetails) return;

      // Check if we're in a state where buttons are visible
      if (
        roundDetails.roundState === REVEAL_STATE.FINISHED ||
        roundDetails.roundState === REVEAL_STATE.NOT_STARTED
      ) {
        return;
      }

      // 2 passes
      if (event.key === "2") {
        if (canMarkAnswer(roundDetails)) {
          triggerPassRound();
        }
      }

      if (event.code === "Space" && canMarkAnswer(roundDetails)) { event.preventDefault(); emitSound("incorrect-buzz"); }

      // "R" restarts the current song preview on the projector
      if (event.key === "r" || event.key === "R") {
        if (roundDetails.example && isAudioExample(roundDetails.example)) {
          triggerReplaySong();
        }
      }

      // 1 marks correct
      if (event.key === "1") {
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

  // The setup maintains its roster in sessionStorage; live play remains shared.
  if (gameDetails) {
    return <Setup onCancel={() => setGameDetails(undefined)} onStart={(game) => {
      emitSound("music-opening");
      setLiveGameDetails(game);
      setGameDetails(undefined);
      setHasResumedLiveGame(true);
    }} />;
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
              <CategoryOptions
                categories={listSelectableCategories(communityCategories)}
                stored={communityCategories}
              />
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

  // ROUND MODE: clocks, answer and controls first, so the host never has to
  // scroll for them during a duel.
  if (roundDetails) {
    const isFinished = roundDetails.roundState === REVEAL_STATE.FINISHED;
    const notStarted = roundDetails.roundState === REVEAL_STATE.NOT_STARTED;
    const example = roundDetails.example;
    return (
      <FloorPageLayout>
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 p-4 md:p-6">
          <h3 className="sr-only">Round Details</h3>
          {desktopPlayWarning}
          <PresenterTimer round={roundDetails} roundSeconds={roundSeconds} />
          <div className="flex flex-col gap-1 rounded-lg border-2 border-[#00d4ff] bg-gray-900/50 p-4">
            <p className="flex justify-between text-sm text-white/60">
              <span>Current answer</span>
              <span>
                {roundDetails.exampleIndex + 1} of {examples.length}
              </span>
            </p>
            <p
              className="text-3xl font-bold glow-text"
              style={{ color: "#00d4ff" }}
            >
              {example?.name}
              {example && isAudioExample(example) && (
                <span className="text-white/70"> — {example.artist}</span>
              )}
            </p>
            {!!example?.alternatives.length && (
              <p className="text-lg text-white">
                Alternatives:{" "}
                <span className="font-semibold" style={{ color: "#ff6b35" }}>
                  {example.alternatives.join(", ")}
                </span>
              </p>
            )}
          </div>
          <div>
            {notStarted && (
              <FloorButton
                className="font-bold text-lg"
                onClick={() => triggerStartRound()}
              >
                Start Round
              </FloorButton>
            )}
            {isFinished && (
              <FloorButton
                className="font-bold text-lg"
                onClick={() => triggerFinishRound()}
              >
                Finish Round
              </FloorButton>
            )}
            {!isFinished && !notStarted && (
              <div className="flex flex-wrap gap-3">
                <FloorButton
                  variant="rectangular"
                  className="cursor-pointer font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  onClick={() => triggerRevealRound()}
                  style={{ backgroundColor: "#16a34a", borderColor: "#86efac" }}
                  disabled={!canMarkAnswer(roundDetails)}
                >
                  Correct{" "}
                  <code className="ml-2 px-2 py-1 bg-black/30 rounded">
                    [1]
                  </code>
                </FloorButton>
                <FloorButton
                  variant="rectangular"
                  className="cursor-pointer font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  onClick={() => triggerPassRound()}
                  style={{ backgroundColor: "#dc2626", borderColor: "#fca5a5" }}
                  disabled={!canMarkAnswer(roundDetails)}
                >
                  Pass{" "}
                  <code className="ml-2 px-2 py-1 bg-black/30 rounded">
                    [2]
                  </code>
                </FloorButton>
                <FloorButton variant="rectangular" className="cursor-pointer font-bold text-lg" style={{ backgroundColor: "#ffffff", color: "#111827", borderColor: "#d1d5db" }} disabled={!canMarkAnswer(roundDetails)} onClick={() => emitSound("incorrect-buzz")}>Incorrect [Space]</FloorButton>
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
            )}
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {roundDetails.category && (
              // White like the projector's board: RoundDisplay draws black
              // text and plenty of the pictures are transparent PNGs meant for
              // a light background. It also needs a real height -- the images
              // are absolutely positioned at h-full.
              <div className="h-[40vh] overflow-hidden rounded-lg border-2 border-[#00d4ff] bg-white p-4">
                <RoundDisplay
                  examples={examples}
                  selectedExampleIndex={roundDetails.exampleIndex}
                />
              </div>
            )}
            <div className="flex flex-col gap-4">
              <ForceWin
                challenger={roundDetails.challenger.person}
                defender={roundDetails.defender.person}
                disabled={isFinished}
                onConfirm={triggerFinishRound}
              />
              {settingsPanel}
            </div>
          </div>
        </div>
      </FloorPageLayout>
    );
  }

  if (liveGameDetails && !hasResumedLiveGame) {
    const players = liveGameDetails.data;
    const playerCount = new Set(players.map(playerKey)).size;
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
            We found a saved game with {playerCount}{" "}
            {playerCount === 1 ? "player" : "players"} and {players.length}{" "}
            {players.length === 1 ? "tile" : "tiles"}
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
              className="font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={projectorCount === 0}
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
          {projectorCount === 0 && (
            <p role="status" className="text-center text-yellow-300">
              Buka projector dulu
            </p>
          )}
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

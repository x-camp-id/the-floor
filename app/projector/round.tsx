/* eslint-disable @next/next/no-img-element */
"use client";
import classNames from "classnames";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CategoryId, FloorData } from "../data";
import {
  isAudioExample,
  resolveCategory,
  type ResolvedAudioExample,
  type ResolvedExample,
} from "../categories/registry";
import { useCommunityCategories } from "../categories/useCommunityCategories";
import {
  PRESENTER_MESSAGE_TYPE,
  PROJECTOR_MESSAGE_TYPE,
} from "../presenter/page";
import { emitSound, emitSoundAndWait } from "./sound-bus";
import { useSoundOutput } from "./sound-output";
import { DEFAULT_ROUND_SECONDS, useRoundSeconds } from "./round-settings";
import { useSongPlayer } from "../hooks/useSongPlayer";
import FloorPageLayout from "../components/FloorPageLayout";
import { RoundView } from "./round-view";
import { seededShuffle } from "../../lib/shuffle";
import { useLightImage } from "../../lib/lightImage";
import { IntroStage, RoundIntro } from "./round-intro";
import { WinPopup } from "./win-popup";

/** How long each intro card stays up before the next step, in ms. */
// Allow the 6.06 s duel-intro cue to finish before countdown begins.
const INTRO_MS: Record<IntroStage, number> = { category: 4500, ready: 1600 };

export enum REVEAL_STATE {
  NOT_STARTED = "NOT_STARTED",
  NOT_REVEALED = "NOT_REVEALED",
  REVEALED = "REVEALED",
  PASSED = "PASSED",
  FINISHED = "FINISHED",
}

/**
 * How many images stay mounted around the one on screen.
 *
 * Every example used to be mounted at once with only opacity hiding the rest,
 * so opening a round downloaded the whole category -- 75 MB for City
 * Skylines, 60 MB for Pop Divas -- to show one picture at a time. The index
 * only ever advances by one, so keeping a single frame behind for the
 * crossfade and a few ahead to preload gives the identical instant
 * transition for a fraction of the bytes.
 */
const KEEP_BEHIND = 1;
const KEEP_AHEAD = 3;

/** Each player's clock at the start of a duel, unless the host changed it. */
export const ROUND_SECONDS = DEFAULT_ROUND_SECONDS;

export default function Round({
  category,
  challenger,
  defender,
  onFinish,
}: {
  category: CategoryId;
  challenger: FloorData;
  defender: FloorData;
  onFinish: (
    winner: FloorData,
    loser: FloorData,
    newCategory: CategoryId
  ) => void;
}) {
  const restore = useMemo(() => [category], [category]);
  const {
    categories: communityCategories,
    ready: categoriesReady,
    restoring,
  } = useCommunityCategories(restore);
  const resolved = useMemo(
    () => resolveCategory(category, communityCategories),
    [category, communityCategories]
  );
  const rawExamples = useMemo(() => resolved?.examples ?? [], [resolved]);
  // One send-only channel for the lifetime of the component. Constructing it
  // during render created a new one every frame, none of which were ever
  // closed -- and because it sits in onRoundFinish's dependency list, it also
  // made that callback (and everything depending on it) unstable.
  //
  // Opened on demand rather than during render so it survives the unmount
  // cleanup below: in development React mounts, tears down and remounts, and a
  // channel captured during the first render is already closed by the time the
  // effects run again. Posting to it throws InvalidStateError.
  const presenterChannelRef = useRef<BroadcastChannel | null>(null);
  const channel = useCallback(() => {
    if (!presenterChannelRef.current) {
      presenterChannelRef.current = new BroadcastChannel("the-floor-presenter");
    }
    return presenterChannelRef.current;
  }, []);

  const [selectedExampleIndex, setSelectedExampleIndex] = useState(0);

  // The host's clock length (presenter setting). Read again on START_ROUND,
  // so a change made while this round waits to start still applies.
  const [roundSeconds] = useRoundSeconds();
  const roundSecondsRef = useRef(roundSeconds);
  useEffect(() => {
    roundSecondsRef.current = roundSeconds;
  }, [roundSeconds]);
  const [startedMaxTime, setMaxTime] = useState(roundSeconds);
  const [challengerClock, setChallengerTimeLeft] = useState(roundSeconds);
  const [defenderClock, setDefenderTimeLeft] = useState(roundSeconds);

  const [currentTurn, setCurrentTurn] = useState<"challenger" | "defender">();

  const [countdown, setCountdown] = useState<number | null>(null);
  const [intro, setIntro] = useState<IntroStage | null>(null);

  const [revealExampleName, setRevealExampleName] = useState<REVEAL_STATE>(
    REVEAL_STATE.NOT_STARTED
  );

  // Until Start Round the clocks just show the current setting, so a change
  // made on the presenter while this round waits shows up on both screens
  // right away. START_ROUND copies it into the clocks for real.
  const notStarted = revealExampleName === REVEAL_STATE.NOT_STARTED;
  const maxTime = notStarted ? roundSeconds : startedMaxTime;
  const challengerTimeLeft = notStarted ? roundSeconds : challengerClock;
  const defenderTimeLeft = notStarted ? roundSeconds : defenderClock;

  const revealExampleNameRef = useRef(revealExampleName);
  const selectedExampleIndexRef = useRef(selectedExampleIndex);

  // Every round plays the category in a fresh random order. The seed is
  // drawn once per round, so a later re-resolution of the category -- e.g.
  // community categories refetching -- gives the same order instead of
  // reshuffling the pictures mid-round. A new round remounts this component
  // and draws a new seed.
  const [shuffleSeed] = useState(() => Math.floor(Math.random() * 2 ** 32));
  const examples = useMemo(
    () => seededShuffle(rawExamples, shuffleSeed),
    [rawExamples, shuffleSeed]
  );

  // Song categories: the clip is audible only while someone is guessing it.
  // Whichever window is the sound output plays it (see sound-output.ts);
  // here it also drives the equalizer animation on screen.
  const songPlaying =
    currentTurn != null && revealExampleName === REVEAL_STATE.NOT_REVEALED;
  useEffect(() => {
    emitSound(currentTurn && revealExampleName !== REVEAL_STATE.FINISHED ? "music-duel" : "music-main");
  }, [currentTurn, revealExampleName === REVEAL_STATE.FINISHED]);
  useEffect(() => {
    emitSound(songPlaying && examples.some(isAudioExample) ? "music-preview-on" : "music-preview-off");
    return () => emitSound("music-preview-off");
  }, [songPlaying, examples]);
  useEffect(() => () => { emitSound("music-preview-off"); emitSound("music-main"); }, []);
  const [soundOutput] = useSoundOutput();
  const playsSongsHere = soundOutput === "projector";
  const songs = useSongPlayer({
    examples: playsSongsHere ? examples : [],
    index: selectedExampleIndex,
    playing: playsSongsHere && songPlaying,
  });
  // A refused song is retried on the next click in this window (the
  // "click to enable sound" prompt).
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

  useEffect(() => {
    revealExampleNameRef.current = revealExampleName;
  }, [revealExampleName]);

  useEffect(() => {
    selectedExampleIndexRef.current = selectedExampleIndex;
  }, [selectedExampleIndex]);

  useEffect(
    () => () => {
      presenterChannelRef.current?.close();
      presenterChannelRef.current = null;
    },
    []
  );

  const onRoundFinish = useCallback(
    (forceWin?: "challenger" | "defender") => {
      let winner =
        challengerTimeLeft > defenderTimeLeft ? challenger : defender;

      let loser = challengerTimeLeft > defenderTimeLeft ? defender : challenger;

      if (forceWin) {
        winner = forceWin === "challenger" ? challenger : defender;
        loser = forceWin === "challenger" ? defender : challenger;
      }

      onFinish(winner, loser, challenger.category);

      channel().postMessage({
        type: PRESENTER_MESSAGE_TYPE.END_ROUND,
      });
    },
    [
      challenger,
      challengerTimeLeft,
      defender,
      defenderTimeLeft,
      onFinish,
      revealExampleName,
      channel,
    ]
  );

  const onNext = useCallback(
    async (wait: Promise<void>) => {
      await wait;

      // A clock can run out while this timer waits (a pass leaves the clock
      // running for 3 s). Advancing then would reopen a finished round: Pass
      // and Correct come back, and a Correct hands the turn on, so the player
      // who ran out could still win on a 0-0 tie.
      if (revealExampleNameRef.current === REVEAL_STATE.FINISHED) {
        return false;
      }

      // Read the index as it is when the timer fires rather than when this
      // callback was created. Advancing from a captured value meant a call
      // made a few examples ago would set the round back to that example,
      // showing the wrong picture for a frame.
      const current = selectedExampleIndexRef.current;
      if (examples.length - 1 === current) {
        revealExampleNameRef.current = REVEAL_STATE.FINISHED;
        setRevealExampleName(REVEAL_STATE.FINISHED);
        return false;
      }

      setRevealExampleName(REVEAL_STATE.NOT_REVEALED);
      setSelectedExampleIndex(current + 1);
      return true;
    },
    [examples]
  );

  // Pass and Correct only count once the 3-2-1 is over. START_ROUND sets
  // NOT_REVEALED before the intro, so without the turn check a press during
  // the intro used up a picture and started the challenger's clock early.
  const onPass = useCallback(async () => {
    if (revealExampleName !== REVEAL_STATE.NOT_REVEALED || !currentTurn) {
      return;
    }

    setRevealExampleName(REVEAL_STATE.PASSED);
    emitSound("pass-buzz");
    await onNext(new Promise(resolve => setTimeout(resolve, 3000)));
  }, [currentTurn, onNext, revealExampleName]);

  const onReveal = useCallback(async () => {
    if (revealExampleName !== REVEAL_STATE.NOT_REVEALED || !currentTurn) {
      return;
    }

    setRevealExampleName(REVEAL_STATE.REVEALED);
    const advanced = await onNext(emitSoundAndWait("correct-ding", 1000, 4000));
    if (advanced) setCurrentTurn(currentTurn === "challenger" ? "defender" : "challenger");
  }, [currentTurn, onNext, revealExampleName]);

  const introSound = useRef<Promise<void> | null>(null);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);

  // "GET READY!" -> category card -> countdown.
  useEffect(() => {
    if (intro === null) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      if (intro === "ready") { setIntro("category"); return; }
      await introSound.current;
      if (cancelled) return;
      setIntro(null);
      setCountdown(3);
      void emitSoundAndWait("countdown", 4000, 7000).then(() => {
        if (!cancelled && mounted.current) { setCountdown(null); setCurrentTurn("challenger"); }
      });
    }, INTRO_MS[intro]);
    return () => { clearTimeout(timer); /* countdown continues after intro unmounts */
      if (intro === "ready") cancelled = true;
    };
  }, [intro]);

  useEffect(() => {
    if (countdown === null) {
      return;
    }

    if (countdown <= 1) return;

    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  useEffect(() => {
    if (!currentTurn) {
      return;
    }

    // Set the ref as well as the state, so a next-picture timer that fires
    // before React re-renders already sees the round as finished.
    const finishOnTime = () => {
      if (revealExampleNameRef.current === REVEAL_STATE.FINISHED) return;
      emitSound("times-up");
      revealExampleNameRef.current = REVEAL_STATE.FINISHED;
      setRevealExampleName(REVEAL_STATE.FINISHED);
    };

    const interval = setInterval(async () => {
      // Check the ref value to avoid needing revealExampleName in dependencies
      if (
        // If the answer is revealed, don't count down
        revealExampleNameRef.current === REVEAL_STATE.REVEALED ||
        // If the round is finished, don't count down
        revealExampleNameRef.current === REVEAL_STATE.FINISHED
      ) {
        return;
      }

      if (currentTurn === "challenger") {
        setChallengerTimeLeft((prev) => {
          const newTime = prev - 1;
          if (newTime <= 0) {
            finishOnTime();
            return 0;
          }
          return newTime;
        });
      } else {
        setDefenderTimeLeft((prev) => {
          const newTime = prev - 1;
          if (newTime <= 0) {
            finishOnTime();
            return 0;
          }
          return newTime;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [currentTurn]);

  // The handlers change identity on every example, but the subscription must
  // not: it is held in a ref so the effect below can run exactly once.
  const replaySong = songs.replay;
  const handlers = useRef({ onPass, onReveal, onRoundFinish, replaySong });
  useEffect(() => {
    handlers.current = { onPass, onReveal, onRoundFinish, replaySong };
  }, [onRoundFinish, onPass, onReveal, replaySong]);

  useEffect(() => {
    // This previously returned its cleanup from inside the message listener
    // rather than from the effect, so no channel was ever closed. Combined
    // with deps that changed on every example, each advance left another live
    // listener behind, and a single press from the presenter reached all of
    // them at once.
    const channel = new BroadcastChannel("the-floor-projector");

    const onMessage = (event: MessageEvent) => {
      switch (event.data.type) {
        case PROJECTOR_MESSAGE_TYPE.START_ROUND: {
          const seconds = roundSecondsRef.current;
          setMaxTime(seconds);
          setChallengerTimeLeft(seconds);
          setDefenderTimeLeft(seconds);
          introSound.current = emitSoundAndWait("round-duel-starts", 0, 9000);
          setIntro("ready");
          setRevealExampleName(REVEAL_STATE.NOT_REVEALED);
          break;
        }
        case PROJECTOR_MESSAGE_TYPE.FINISH_ROUND:
          handlers.current.onRoundFinish(event.data.forceWin);
          break;
        case PROJECTOR_MESSAGE_TYPE.PASS_ROUND:
          handlers.current.onPass();
          break;
        case PROJECTOR_MESSAGE_TYPE.REVEAL_ROUND:
          handlers.current.onReveal();
          break;
        case PROJECTOR_MESSAGE_TYPE.REPLAY_SONG:
          // A no-op unless the songs play in this window.
          handlers.current.replaySong();
          break;
        case PROJECTOR_MESSAGE_TYPE.PING:
          // Handled by the projector page.
          break;
        default:
          console.warn("Unknown message type", event.data.type);
          break;
      }
    };

    channel.addEventListener("message", onMessage);

    return () => {
      channel.removeEventListener("message", onMessage);
      channel.close();
    };
  }, []);


  useEffect(() => {
    const example = examples[selectedExampleIndex];
    channel().postMessage({
      category,
      challenger,
      challengerTimeLeft,
      countdown,
      currentTurn,
      debugExamples: examples,
      defender,
      defenderTimeLeft,
      example,
      selectedExampleIndex,
      state: revealExampleName,
      type: PRESENTER_MESSAGE_TYPE.SET_CURRENT_ROUND_EXAMPLE,
    });
  }, [
    challengerTimeLeft,
    defenderTimeLeft,
    currentTurn,
    countdown,
    selectedExampleIndex,
    examples,
    channel,
    category,
    revealExampleName,
    challenger,
    defender,
  ]);

  const isFinished = revealExampleName === REVEAL_STATE.FINISHED;
  const isBad =
    revealExampleName === REVEAL_STATE.PASSED ||
    revealExampleName === REVEAL_STATE.FINISHED;

  // A saved game can name a community category this browser no longer holds.
  // Say so rather than showing an empty white board for 45 seconds -- but only
  // once the store has actually been read, or the server (which has no
  // localStorage) would render this for every community category.
  if (!resolved && categoriesReady && restoring.has(String(category))) {
    return (
      <FloorPageLayout>
        <div className="flex flex-col items-center justify-center w-full h-full gap-4 p-10 text-center">
          <p className="text-4xl font-bold text-white/80">Loading category…</p>
        </div>
      </FloorPageLayout>
    );
  }

  if (!resolved && categoriesReady) {
    return (
      <FloorPageLayout>
        <div className="flex flex-col items-center justify-center w-full h-full gap-4 p-10 text-center">
          <p className="text-6xl font-bold text-yellow-500">
            Category unavailable
          </p>
          <p className="text-2xl text-white/80">
            “{String(category)}” isn’t in this browser and couldn’t be
            fetched. It may have been deleted or hidden.
          </p>
        </div>
      </FloorPageLayout>
    );
  }

  if (currentTurn == null && intro !== null) {
    return (
      <>
        <RoundIntro
          stage={intro}
          categoryName={resolved?.name ?? String(category)}
          challengerName={challenger.person}
          defenderName={defender.person}
        />
      </>
    );
  }

  if (currentTurn == null) {
    return (
      <FloorPageLayout>
        <div className="flex items-center justify-center w-full h-full">
          <p className="text-[12rem] font-bold text-yellow-500 text-center">
            {countdown !== null ? countdown : "THE FLOOR"}
          </p>
        </div>
      </FloorPageLayout>
    );
  }

  const current = examples[selectedExampleIndex];
  const answerRevealed = revealExampleName !== REVEAL_STATE.NOT_REVEALED;

  // Same rule as onRoundFinish: more time left wins, a tie goes to the defender.
  const challengerWins = challengerTimeLeft > defenderTimeLeft;
  return (
    <>
      {isFinished && (
        <WinPopup
          winnerName={challengerWins ? challenger.person : defender.person}
          winnerRole={challengerWins ? "challenger" : "defender"}
        />
      )}
      <RoundView
      image={
        <RoundDisplay
          examples={examples}
          selectedExampleIndex={selectedExampleIndex}
          hideAnswer={!answerRevealed}
          playing={songPlaying}
        />
      }
      challengerName={challenger.person}
      defenderName={defender.person}
      challengerTime={challengerTimeLeft}
      defenderTime={defenderTimeLeft}
      maxTime={maxTime}
      currentTurn={currentTurn}
      answer={
        answerRevealed && current
          ? isAudioExample(current)
            ? `${current.name} — ${current.artist}`
            : current.name
          : ""
      }
      isBad={isBad}
      isFinished={isFinished}
      />
    </>
  );
}

/**
 * Shown over the projector until someone clicks it. Browsers only let a page
 * play sound after a click *in that page*, and nobody clicks the projector.
 */
export function RoundDisplay({
  examples,
  selectedExampleIndex,
  hideAnswer = false,
  playing = false,
}: {
  examples: ResolvedExample[];
  selectedExampleIndex: number;
  /**
   * Song categories show the cover and title, which give the answer away.
   * The projector hides them until the answer is called; the presenter
   * always sees them.
   */
  hideAnswer?: boolean;
  /** Animates the equalizer while a song is audible. */
  playing?: boolean;
}) {
  const current = examples[selectedExampleIndex];
  // A white logo on a transparent background would vanish on the white
  // board, so such a picture gets a dark panel behind it instead.
  const darkBackdrop = useLightImage(
    current && "src" in current ? current.src : undefined
  );

  if (current && isAudioExample(current)) {
    return (
      <SongDisplay example={current} hideAnswer={hideAnswer} playing={playing} />
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div
        aria-hidden
        className={classNames(
          "absolute inset-0 rounded-xl bg-neutral-800 transition-opacity duration-200",
          darkBackdrop ? "opacity-100" : "opacity-0"
        )}
      />
      {examples.map((example, index) => {
        const isSelected = index === selectedExampleIndex;
        if (isAudioExample(example)) return null;
        if ("text" in example) {
          return (
            <p
              className={classNames(
                "text-8xl text-wrap text-center font-bold text-black absolute",
                {
                  "opacity-0 pointer-events-none": !isSelected,
                  "opacity-100": isSelected,
                }
              )}
              key={index}
            >
              {example.text}
            </p>
          );
        }

        // Outside the window the image is not in the DOM at all, so the
        // browser never requests it.
        if (
          index < selectedExampleIndex - KEEP_BEHIND ||
          index > selectedExampleIndex + KEEP_AHEAD
        ) {
          return null;
        }

        return (
          <img
            src={example.src}
            alt=""
            className={classNames(
              "absolute h-full w-auto max-w-full object-contain rounded transition-opacity duration-200",
              {
                "opacity-0 pointer-events-none": !isSelected,
                "opacity-100": isSelected,
              }
            )}
            key={`${example.src}-${index}`}
            // The board is white, so a white logo on a transparent background
            // would vanish. drop-shadow follows the alpha outline: such a logo
            // gets a dark rim, and every other picture just a faint shadow.
            style={{
              filter:
                "drop-shadow(0 0 1px rgba(0,0,0,0.55)) drop-shadow(0 2px 6px rgba(0,0,0,0.2))",
            }}
            loading="eager"
            decoding="sync"
          />
        );
      })}
    </div>
  );
}

const EQUALIZER_BARS = 9;

function SongDisplay({
  example,
  hideAnswer,
  playing,
}: {
  example: ResolvedAudioExample;
  hideAnswer: boolean;
  playing: boolean;
}) {
  if (!hideAnswer) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-6 text-black">
        {example.audio.artworkUrl && (
          <img
            src={example.audio.artworkUrl}
            alt=""
            className="min-h-0 flex-1 aspect-square object-contain rounded-xl shadow-2xl"
          />
        )}
        <div className="text-center">
          <p className="text-6xl font-black">{example.name}</p>
          <p className="text-3xl font-semibold text-black/60">
            {example.artist}
          </p>
        </div>
        <p className="text-xs text-black/40">Preview courtesy of Apple Music</p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-10 text-black">
      <div className="flex h-56 items-end gap-3" aria-hidden>
        {Array.from({ length: EQUALIZER_BARS }, (_, i) => (
          <span
            key={i}
            className="equalizer-bar w-8 rounded-t-lg bg-gradient-to-t from-[#ff6b35] to-[#00d4ff]"
            style={{
              animationDelay: `${(i * 137) % 600}ms`,
              animationPlayState: playing ? "running" : "paused",
            }}
          />
        ))}
      </div>
      <p className="text-7xl font-black">♪ Tebak lagunya! ♪</p>
    </div>
  );
}

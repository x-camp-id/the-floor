export const title = "The Floor: one duel round";

export const state = (v) => {
  if (v.done)
    return v.firstOut !== "none" && v.winner === v.firstOut
      ? "Back on the floor, the player who ran out wins"
      : "Back on the floor";
  if (v.rs === "NOT_STARTED") return "Waiting for Start Round";
  if (v.intro)
    return v.rs === "NOT_REVEALED" && v.turn === "none"
      ? "Intro and 3-2-1"
      : "Intro still on, but a picture was already marked";
  if (v.firstOut !== "none" && v.rs !== "FINISHED")
    return "Round back on after a clock hit zero";
  if (v.rs === "NOT_REVEALED") return "Guessing, clock running";
  if (v.rs === "REVEALED") return "Correct, answer shown, clocks paused";
  if (v.rs === "PASSED") return "Passed, answer shown, clock still running";
  return "Round over";
};

export const group = (v) =>
  v.done ? "end" : v.rs === "NOT_STARTED" || v.intro ? "intro" : "play";
export const colors = { intro: "blue", play: "teal", end: "tan" };

const EARLY = "Intro still on, but a picture was already marked";
export const step = (action, from, to) => {
  // Hidden to keep the chart readable: from the early-marked intro, the 3-2-1
  // ending straight into "Round over" / "Round back on", and Finish Round.
  if (state(from) === EARLY &&
      ["Round over", "Round back on after a clock hit zero"].includes(state(to)) &&
      action === "IntroEnds") return null;
  if (state(from) === EARLY && action === "HostFinishes") return null;
  switch (action) {
    case "HostStarts": return "host presses Start Round";
    case "IntroEnds": return "the 3-2-1 ends";
    case "HostPasses": return "host presses Pass";
    case "HostMarksCorrect": return "host presses Correct";
    case "Tick":
      return to.rs === "FINISHED" && from.rs !== "FINISHED"
        ? "the guessing player's clock hits zero"
        : "a second passes";
    case "TimerFires":
      if (to.rs === "FINISHED") return "the next-picture timer fires [on the last picture]";
      return from.pending === "pass"
        ? "3 s later the next picture shows"
        : "1 s later the next picture shows and the turn flips";
    case "HostFinishes": return "host presses Finish Round";
    default: return null;
  }
};

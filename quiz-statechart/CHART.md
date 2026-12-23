# Duel round statechart

```mermaid
---
title: "The Floor: one duel round"
---
stateDiagram-v2
  state "Legend" as legend {
    lg0: intro
    lg1: play
    lg2: end
    lg3: Breaks NothingBeforeCountdownEnds or OutOfTimeEndsRound or RunOutLoses
    lg4: Path to the NothingBeforeCountdownEnds or OutOfTimeEndsRound or RunOutLoses bug
  }
  class lg0 blue
  class lg1 teal
  class lg2 tan
  class lg3 breaks
  class lg4 bugPath
  s0: Waiting for Start Round
  s1: Intro and 3-2-1
  s2: Guessing, clock running
  s3: Intro still on, but a picture was already marked
  s4: Round over
  s5: Correct, answer shown, clocks paused
  s6: Passed, answer shown, clock still running
  s7: Back on the floor
  s8: Round back on after a clock hit zero
  s9: Back on the floor, the player who ran out wins
  [*] --> s0
  s0 --> s1: host presses Start Round
  s1 --> s2: the 3-2-1 ends
  s1 --> s3: host presses Correct or host presses Pass
  s2 --> s4: the guessing player's clock hits zero
  s2 --> s5: host presses Correct
  s2 --> s6: host presses Pass
  s3 --> s5: the 3-2-1 ends
  s3 --> s6: the 3-2-1 ends
  s4 --> s7: host presses Finish Round
  s5 --> s2: 1 s later the next picture shows and the turn flips
  s6 --> s4: the guessing player's clock hits zero or the next-picture timer fires [on the last picture]
  s3 --> s2: the 3-2-1 ends
  s4 --> s4: a second passes
  s3 --> s1: 3 s later the next picture shows
  s4 --> s8: 3 s later the next picture shows
  s6 --> s2: 3 s later the next picture shows
  s8 --> s4: the guessing player's clock hits zero or the next-picture timer fires [on the last picture]
  s8 --> s8: host presses Correct or 1 s later the next picture shows and the turn flips
  s5 --> s4: the next-picture timer fires [on the last picture]
  s4 --> s9: host presses Finish Round
  classDef breaks fill:#ffecee,stroke:#e72e3b,stroke-width:2.5px,color:#cd2834
  class s0 blue
  class s0 bugPath
  class s1 blue
  class s1 bugPath
  class s2 teal
  class s2 bugPath
  class s3 blue
  class s3 breaks
  class s3 bugPath
  class s4 teal
  class s4 bugPath
  class s5 teal
  class s5 bugPath
  class s6 teal
  class s6 bugPath
  class s7 tan
  class s8 teal
  class s8 breaks
  class s8 bugPath
  class s9 tan
  class s9 breaks
  class s9 bugPath
```

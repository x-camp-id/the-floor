---- MODULE Duel ----
\* One duel round of The Floor (app/projector/round.tsx + presenter buttons).
\* One Tick = one second of the 1s clock interval.
EXTENDS Naturals

CONSTANTS T, N, PassWait, RevealWait

VARIABLES
  rs,        \* reveal state: NOT_STARTED | NOT_REVEALED | REVEALED | PASSED | FINISHED
  intro,     \* GET READY / category card / 3-2-1 is on screen
  turn,      \* "none" | "challenger" | "defender"
  idx,       \* picture number 1..N
  cT, dT,    \* clocks
  pending,   \* "none" | "pass" | "reveal": an onNext timer is waiting
  wait,      \* ticks left before that timer fires
  firstOut,  \* ghost: who ran out of time first
  done,      \* host pressed Finish Round
  winner

vars == <<rs, intro, turn, idx, cT, dT, pending, wait, firstOut, done, winner>>

Init ==
  /\ rs = "NOT_STARTED" /\ intro = FALSE /\ turn = "none" /\ idx = 1
  /\ cT = T /\ dT = T /\ pending = "none" /\ wait = 0
  /\ firstOut = "none" /\ done = FALSE /\ winner = "none"

Live == ~done

\* Presenter: "Start Round" shown only in NOT_STARTED.
HostStarts ==
  /\ Live /\ rs = "NOT_STARTED"
  /\ rs' = "NOT_REVEALED" /\ intro' = TRUE
  /\ UNCHANGED <<turn, idx, cT, dT, pending, wait, firstOut, done, winner>>

\* Countdown hits 0: setCurrentTurn("challenger").
IntroEnds ==
  /\ Live /\ intro
  /\ intro' = FALSE /\ turn' = "challenger"
  /\ UNCHANGED <<rs, idx, cT, dT, pending, wait, firstOut, done, winner>>

\* Presenter enables Pass / Correct whenever rs = NOT_REVEALED.
HostPasses ==
  /\ Live /\ rs = "NOT_REVEALED"
  /\ rs' = "PASSED" /\ pending' = "pass" /\ wait' = PassWait
  /\ UNCHANGED <<intro, turn, idx, cT, dT, firstOut, done, winner>>

HostMarksCorrect ==
  /\ Live /\ rs = "NOT_REVEALED"
  /\ rs' = "REVEALED" /\ pending' = "reveal" /\ wait' = RevealWait
  /\ UNCHANGED <<intro, turn, idx, cT, dT, firstOut, done, winner>>

Running == turn /= "none" /\ rs \notin {"REVEALED", "FINISHED"}

\* One second passes. The interval ticks the active clock unless paused.
\* A pending onNext timer must fire before its wait drops below 0.
Tick ==
  /\ Live
  /\ (turn /= "none" \/ pending /= "none")
  /\ ~(pending /= "none" /\ wait = 0)
  /\ wait' = IF pending /= "none" THEN wait - 1 ELSE wait
  /\ IF Running
       THEN LET t == IF turn = "challenger" THEN cT ELSE dT
                nt == IF t > 0 THEN t - 1 ELSE 0
            IN /\ cT' = IF turn = "challenger" THEN nt ELSE cT
               /\ dT' = IF turn = "defender" THEN nt ELSE dT
               /\ rs' = IF nt = 0 THEN "FINISHED" ELSE rs
               /\ firstOut' = IF nt = 0 /\ firstOut = "none" THEN turn ELSE firstOut
       ELSE UNCHANGED <<cT, dT, rs, firstOut>>
  /\ UNCHANGED <<intro, turn, idx, pending, done, winner>>

\* onNext fires: last picture -> FINISHED, else next picture, NOT_REVEALED.
\* After a correct answer the turn flips (undefined -> challenger).
TimerFires ==
  /\ Live /\ pending /= "none" /\ wait <= 1
  /\ IF idx = N
       THEN rs' = "FINISHED" /\ idx' = idx
       ELSE rs' = "NOT_REVEALED" /\ idx' = idx + 1
  /\ turn' = IF pending = "reveal"
               THEN (IF turn = "challenger" THEN "defender" ELSE "challenger")
               ELSE turn
  /\ pending' = "none" /\ wait' = 0
  /\ UNCHANGED <<intro, cT, dT, firstOut, done, winner>>

\* Presenter: "Finish Round" shown only in FINISHED. More time wins, tie -> defender.
HostFinishes ==
  /\ Live /\ rs = "FINISHED"
  /\ done' = TRUE
  /\ winner' = IF cT > dT THEN "challenger" ELSE "defender"
  /\ UNCHANGED <<rs, intro, turn, idx, cT, dT, pending, wait, firstOut>>

BackOnFloor == done /\ UNCHANGED vars

Next ==
  \/ HostStarts \/ IntroEnds \/ HostPasses \/ HostMarksCorrect
  \/ Tick \/ TimerFires \/ HostFinishes \/ BackOnFloor

Spec == Init /\ [][Next]_vars

\* Once someone's clock hits zero, the round stays over.
OutOfTimeEndsRound == (firstOut /= "none" /\ ~done) => rs = "FINISHED"
\* The player who ran out of time first loses.
RunOutLoses == (done /\ firstOut /= "none") => winner /= firstOut
\* Nothing can be marked and no clock runs until the 3-2-1 is over.
NothingBeforeCountdownEnds == (intro /\ ~done) => (rs = "NOT_REVEALED" /\ turn = "none")
====

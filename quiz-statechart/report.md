# Duel

TLC reached 309 states and 595 steps. The chart draws 10 states and 20 arrows.
The chart does not draw 215 steps that stay in one chart state.
The view hides 158 steps, so the chart does not draw them.

## NothingBeforeCountdownEnds breaks
The shortest path has 2 steps:
0. Waiting for Start Round
1. host presses Start Round: Intro and 3-2-1
2. host presses Pass: Intro still on, but a picture was already marked

## OutOfTimeEndsRound breaks
The shortest path has 6 steps:
0. Waiting for Start Round
1. host presses Start Round: Intro and 3-2-1
2. host presses Pass: Intro still on, but a picture was already marked
3. the 3-2-1 ends: Passed, answer shown, clock still running
4. the guessing player's clock hits zero: Round over
5. a second passes: Round over
6. 3 s later the next picture shows: Round back on after a clock hit zero

## RunOutLoses breaks
The shortest path has 12 steps:
0. Waiting for Start Round
1. host presses Start Round: Intro and 3-2-1
2. host presses Correct: Intro still on, but a picture was already marked
3. the 3-2-1 ends: Correct, answer shown, clocks paused
4. 1 s later the next picture shows and the turn flips: Guessing, clock running
5. host presses Pass: Passed, answer shown, clock still running
6. the guessing player's clock hits zero: Round over
7. a second passes: Round over
8. 3 s later the next picture shows: Round back on after a clock hit zero
9. host presses Correct: Round back on after a clock hit zero
10. 1 s later the next picture shows and the turn flips: Round back on after a clock hit zero
11. the guessing player's clock hits zero: Round over
12. host presses Finish Round: Back on the floor, the player who ran out wins

## Rules that hold
NoDeadlock

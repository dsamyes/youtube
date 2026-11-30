# "Why You Can't Fall Out of a Roller Coaster Loop" (format v2, 2026-11-30)

Format: cartoon-3d-short kit, 34.4 s of narration (123 words, 3.58 words/s, Kokoro am_michael @1.2), the danger on
screen at frame 0 (the car upside down at the top of the loop, the fairground far below), captions burned in. Our own
characters and story. Hero: **Gus**; the one who knows: his wife.

## Facts

| Fact in the script | Value | Where it comes from |
|---|---|---|
| "You can't fall out of a roller coaster loop" | at the top the seat still pushes on the rider as long as the train is faster than sqrt(g r); at the film's speed it pushes with 0.84 of his weight | `calc.json` seat_push_at_the_top_in_body_weights; Pendrill 2005; the textbook example (0.8 g at the top) |
| "Not a drop spills. Nothing falls." | with the seat (and the cup) pushing toward the middle of the loop, everything in the car is pressed "down" into it as on the ground: 0.84 g toward the seat | `calc.json` seat_push_at_the_top_in_body_weights (> 0); the bucket demonstration (UC Irvine, UCSB) |
| "the train wants to fly straight on. The track bends it round, so the seat keeps shoving him, even at the top" | Newton's first law; at the top N + m g = m v² / r, so N = m (v²/r − g) | `calc_video.py` (seat_g); University of Sydney bucket problem (same equation) |
| "it only takes twenty miles an hour" | v_min = sqrt(g r) = sqrt(9.81 × 8.00) = 8.86 m/s = 19.8 mph for a loop whose top curves with a radius of 8 m (26 ft) | `calc.json` min_speed_at_the_top_mph; checked two ways in `calc_video.py` (energy: a drop of r/2, Pendrill; bisection); formula in the University of Sydney problem and in Pendrill |
| "That's a bike rolling down a hill" | 20 mph: an ordinary coasting speed on a bicycle downhill | everyday comparison of a speed; not a computed figure |
| "Gus is going faster" | 12.0 m/s = 26.8 mph at the top (the textbook loop) | `calc.json` speed_at_the_top_mph; Serway's example as quoted in The Physics Factbook |
| "his seat pushes him almost as hard as his couch at home" | 0.84 of his weight (150 lb on a 180-lb man); a couch pushes with all of it (1.00) | `calc.json` seat_push_at_the_top_in_body_weights, seat_push_on_a_180_lb_man_lb; published result of the same example: 0.8 g |
| "The harness is just the backup" | in the loop the seat does the holding; the restraint matters when a train is slow or stops | follows from N > 0 above the minimum speed (`calc.json`); Pendrill 2005 on loops ridden near 0 g |
| "Swing a bucket of water over your head, fast, and you stay dry" | the same condition: at arm's length (1 m) the bucket needs 3.1 m/s at the top, one turn every 2.0 s or quicker | `calc.json` bucket_min_speed_m_s, bucket_slowest_turn_s; UC Irvine demo 1D50.41 ("about 3 m/s"); University of Sydney problem |
| "Gus tries it. Too slow." | below that speed gravity pulls the water down faster than the bucket turns | same |

Assumptions (said in the description, shown in the picture): the top of the loop curves with a radius of 8 m and the
train passes it at 12 m/s, the numbers of the standard textbook example; a real loop is a teardrop (tight at the top,
wide at the bottom, Pendrill 2005; Wikipedia "Vertical loop"), and each coaster has its own radius and speed, so its
own minimum: sqrt(g r) gives 15 mph for a 5 m top and 22 mph for a 10 m top. "Twenty miles an hour" is this loop's.
The seat's push is the force of the seat on the rider at the very top; lower in the loop it is larger.

Not seen at the primary source: Serway, Faughn and Moses, *College Physics* (the book itself); its example and result
(12.0 m/s, 8.00 m, 0.8 g at the top) are read from The Physics Factbook's table, and `calc_video.py` reproduces the
0.8 g (0.84) from those inputs. An Eastern Illinois University course page first chosen for the formula no longer
opens (404); the University of Sydney problem sheet and Pendrill's paper carry the formula instead. The University of
Sydney and UC Irvine pages were read through search results (two that agree).

## Sources

- A.-M. Pendrill, "Rollercoaster loop shapes", Physics Education 40 (2005) 517: https://physics.gu.se/LISEBERG/eng/loop_pe.html (read)
- The Physics Factbook, "Acceleration of a roller coaster" (Serway's example: 12.0 m/s at the top of a loop of radius 8.00 m; 0.8 g at the top, 2.8 g at the bottom): https://hypertextbook.com/facts/2006/SaintedymWills.shtml (read)
- University of Sydney, School of Physics, mechanics problem "Bucket" (v² >= r g at the top): https://www.physics.usyd.edu.au/~helenj/Mechanics/Problems/L6-bucket.pdf
- UC Irvine, Physics lecture demonstrations, 1D50.41 "Swinging a Cup of Water": https://physics.uci.edu/~demos/entries/1D50.41.html
- Wikipedia, "Vertical loop" (teardrop loops since 1976): https://en.wikipedia.org/wiki/Vertical_loop (read)

## Script (10 lines)

1. You can't fall out of a roller coaster loop. Gus screams anyway.
2. He's upside down, high over the fairground. His wife sips her soda.
3. Not a drop spills. Nothing falls. Not even Gus.
4. You see, the train wants to fly straight on. The track bends it round, so the seat keeps shoving him, even at the top.
5. And up there, it only takes twenty miles an hour.
6. That's a bike rolling down a hill.
7. Gus is going faster. So upside down, his seat pushes him almost as hard as his couch at home.
8. The harness is just the backup.
9. It's the bucket trick. Swing a bucket of water over your head, fast, and you stay dry.
10. At home, Gus tries it. Too slow.

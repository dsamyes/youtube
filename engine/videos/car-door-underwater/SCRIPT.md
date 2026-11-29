# "Why You Can't Open a Car Door Underwater" (format v2, 2026-11-29)

Format: cartoon-3d-short kit, 32.7 s of narration (122 words, 3.73 words/s, Kokoro am_michael @1.2), the danger on
screen at frame 0, captions burned in. Our own characters and story. Hero: **Gus**; the one who knows: his wife.

## Facts

| Fact in the script | Value | Where it comes from |
|---|---|---|
| "You can't open a car door underwater" | with the water at the window sill the push on the door is about 526 lb; pushing at the handle edge still takes about 263 lb, from a seat | `calc.json` push_water_at_sill_lb, push_needed_at_the_handle_edge_lb; APEX Calculus ("most adults would find it very difficult to apply over 500 lb of force to a car door while seated inside") |
| "water is heavy" | 62.4 lb per cubic foot (sea water 64.0) | APEX Calculus; `calc_video.py` GAMMA |
| "With the sea up to the window, it leans on that door with over five hundred pounds" | 526.5 lb (fresh water), 540 lb (sea water) on a door 40 in wide and 27 in high below the window | `calc.json` push_water_at_sill_lb, push_water_at_sill_sea_water_lb; APEX Calculus, car door example: 526.5 lb; formula F = ρ g H² W / 2 also in Ask the Van (University of Illinois) |
| "That's a grand piano" | a small grand piano weighs 540 lb | Steinway & Sons, model S specification; `calc.json` pianos = 0.97 |
| "the deeper the water, the harder it leans" | the push grows with depth: about 1,230 lb with the water at the roof, 2.3 times the sill figure | `calc.json` push_water_at_roof_18in_over_sill_lb, times_harder_at_the_roof |
| "The door only gives when the car is full of water too" | same water on both sides: net push 0 | `calc.json` net_push_when_the_car_is_full_lb; the old advice quoted (and rejected) in JEMS |
| "Nobody should wait for that" | vehicle-submersion researchers call waiting for the car to fill the wrong thing to teach | JEMS on the tests of Dr. Gordon Giesbrecht (University of Manitoba) |
| "The way out is the window, right away, while it still works" | seatbelts off, windows open, out; a car floats 15 to 63 s before the water reaches the bottom of the side windows; electric windows normally work for 30 to 60 s | JEMS (same article) |

Assumptions said in the film in one clause: "with the sea up to the window" (and, shown in the picture, the car still
dry inside). The door size is that of a small hatchback; a bigger door gives a bigger number. The piano is a
comparison of weight; the tide around a parked car is the cartoon's way to put a car in water without an accident.

Not seen at the primary source: Giesbrecht and McDonald's journal papers (publisher pages would not open); their
findings are taken from the JEMS article that interviews Giesbrecht, and a second search result (a review hosted by
Kids and Cars) agrees on the one-minute window and on "seatbelts, windows, out". The Steinway weight was read on
dealer and Steinway UK pages in search results (540 lb; one older Steinway page says 267 kg = 589 lb, still "over
five hundred pounds"). A rescue trainer quoted on television ("up to 500 pounds with the water a foot or two above
the bottom of the door") agrees with the model: 104 lb at one foot, 416 lb at two, 526 lb at 27 inches.

## Sources

- APEX Calculus, section 6.5/7.6 "Fluid Forces", example of the car door: https://sites.und.edu/timothy.prescott/apex/web/apex.Ch6.S5.html
- University of Illinois, Department of Physics, Ask the Van, "Water Pressure on a Door": https://van.physics.illinois.edu/ask/listing/2241
- JEMS, "A tried and true approach to escaping from sinking vehicles and the guy behind the testing": https://www.jems.com/patient-care/a-tried-and-true-approach-to-escaping-from-sinking-vehicles-and-the-guy-behind-the-testing/
- Steinway & Sons, model S (5 ft 1 in grand): net weight 540 lb (252 kg): https://msteinert.com/steinway-model-s

## Script (11 lines)

1. You can't open a car door underwater. Gus is pushing anyway.
2. He parked on the beach for a nap, and the tide came in.
3. He shoves with his shoulder. He kicks with both feet.
4. The door doesn't move an inch.
5. You see, water is heavy. With the sea up to the window, it leans on that door with over five hundred pounds.
6. That's a grand piano, pushing back.
7. And the deeper the water, the harder it leans.
8. The door only gives when the car is full of water too. Nobody should wait for that.
9. The way out is the window, right away, while it still works.
10. His wife knows. She presses one button, and climbs out.
11. Gus is still pushing the door.

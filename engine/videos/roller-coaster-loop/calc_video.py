#!/usr/bin/env python3
"""Numbers of 'Why You Can't Fall Out of a Roller Coaster Loop'. Standard library only.

Stated inputs (the textbook loop: Serway & Jewett, the worked roller-coaster example quoted by The Physics
Factbook): the top of the loop curves with a radius of 8.00 m and the train passes it at 12.0 m/s.
At the top both gravity and the seat push toward the centre of the curve:  N + m g = m v^2 / r.
  -> the seat's push in units of the rider's weight:  N / (m g) = v^2 / (g r) - 1
  -> the slowest speed at which the seat still pushes (N = 0):  v_min = sqrt(g r)
Writes calc.json; exits 1 when a check fails.
"""
import json, math, sys
from pathlib import Path

G = 9.80665            # m/s^2
MPH = 0.44704          # m/s per mph
R_TOP = 8.00           # m, radius of the curve at the top of the loop (textbook example)
V_TOP = 12.0           # m/s, speed of the train at the top (textbook example)
R_BUCKET = 1.0         # m, shoulder to the water in a bucket swung at arm's length (arm 0.7 m + bucket 0.3 m)
SERWAY_TOP_G = 0.8     # published result for these inputs (seat force at the top, in g)

def seat_g(v, r):      # seat push at the top, in units of the rider's weight (negative = the harness has to hold him)
    return v * v / (G * r) - 1.0

v_min = math.sqrt(G * R_TOP)
seat = seat_g(V_TOP, R_TOP)
# independent route to v_min: energy. Pendrill (Physics Education 2005): a train that starts from rest r/2 above
# the top of a circular loop arrives there exactly weightless. Speed after falling r/2: sqrt(2 g r/2).
v_from_height = math.sqrt(2 * G * (R_TOP / 2))
# numerical route: bisect on the seat force
lo, hi = 0.0, 50.0
for _ in range(80):
    mid = (lo + hi) / 2
    lo, hi = (mid, hi) if seat_g(mid, R_TOP) < 0 else (lo, mid)
v_bisect = (lo + hi) / 2
v_bucket = math.sqrt(G * R_BUCKET)
t_bucket = 2 * math.pi * R_BUCKET / v_bucket

out = {
    "inputs": {"g_m_s2": G, "radius_at_the_top_m": R_TOP, "radius_at_the_top_ft": round(R_TOP / 0.3048, 1),
               "speed_at_the_top_m_s": V_TOP, "bucket_radius_m": R_BUCKET},
    "min_speed_at_the_top_m_s": round(v_min, 2),
    "min_speed_at_the_top_mph": round(v_min / MPH, 1),          # "twenty miles an hour"
    "speed_at_the_top_mph": round(V_TOP / MPH, 1),              # "Gus is going faster"
    "seat_push_at_the_top_in_body_weights": round(seat, 2),     # "almost as hard as his couch" (a couch pushes with 1.00)
    "seat_push_on_a_180_lb_man_lb": round(180 * seat),
    "turning_acceleration_at_the_top_g": round(V_TOP ** 2 / (G * R_TOP), 2),
    "bucket_min_speed_m_s": round(v_bucket, 2),
    "bucket_min_speed_mph": round(v_bucket / MPH, 1),
    "bucket_slowest_turn_s": round(t_bucket, 2),                # slower than one turn in this time and the water falls
    "checks": {"v_min_from_a_drop_of_r_over_2_m_s": round(v_from_height, 2), "v_min_by_bisection_m_s": round(v_bisect, 2),
               "seat_push_at_v_min": round(seat_g(v_min, R_TOP), 6), "published_seat_push_g": SERWAY_TOP_G},
    "sources": {
        "loop": "A.-M. Pendrill, 'Rollercoaster loop shapes', Physics Education 40 (2005) 517 https://physics.gu.se/LISEBERG/eng/loop_pe.html",
        "min_speed": "University of Sydney, School of Physics, mechanics problem 'Bucket' (the push on the water must not be negative: v^2 >= r g) https://www.physics.usyd.edu.au/~helenj/Mechanics/Problems/L6-bucket.pdf",
        "bucket": "UC Irvine, Physics lecture demonstrations 1D50.41 'Swinging a Cup of Water' (about 3 m/s for a 1 m circle) https://physics.uci.edu/~demos/entries/1D50.41.html",
        "textbook_example": "The Physics Factbook, 'Acceleration of a roller coaster' (Serway: 12.0 m/s at the top of a loop of radius 8.00 m; 0.8 g at the top) https://hypertextbook.com/facts/2006/SaintedymWills.shtml",
        "shape": "Wikipedia, 'Vertical loop' (teardrop loops since 1976) https://en.wikipedia.org/wiki/Vertical_loop",
    },
}
Path(__file__).with_name("calc.json").write_text(json.dumps(out, indent=2) + "\n")
ok = [
    abs(v_from_height - v_min) < 1e-9,                 # energy route = force route (Pendrill's h0 = r/2)
    abs(v_bisect - v_min) < 1e-6,                      # numerical root = closed form
    abs(seat_g(v_min, R_TOP)) < 1e-9,                  # limiting case: weightless exactly at v_min
    seat_g(0.0, R_TOP) == -1.0,                        # limiting case: standing still upside down, the harness carries all of him
    abs(seat - SERWAY_TOP_G) < 0.06,                   # the textbook's published 0.8 g
    19.0 <= v_min / MPH <= 20.5,                       # "twenty miles an hour"
    V_TOP > v_min and 0.75 <= seat < 1.0,              # "faster" and "almost as hard as his couch"
    1.8 <= t_bucket <= 2.2,                            # a bucket needs a turn every two seconds
]
print(json.dumps(out, indent=1))
if not all(ok):
    print("CHECK FAILED", ok); sys.exit(1)
print("all checks passed")

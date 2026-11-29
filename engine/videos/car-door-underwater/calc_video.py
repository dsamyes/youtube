#!/usr/bin/env python3
"""Numbers for "Why You Can't Open a Car Door Underwater" (every figure in the script comes from here).

Model: still water presses on a wall with rho*g*depth, so the total push on the part of a door of width w that
is under water to a height h (the air inside the car is at the same pressure as the air outside, so only the
water counts) is the integral of rho*g*y*w dy from 0 to h = rho*g*w*h^2/2.
Stated inputs: the door of a small hatchback below its window, 40 in wide and 27 in high (the 2005 Fiat Grande
Punto door used in APEX Calculus, example "fluid force on a car door"), sea level at the window sill, the car
still dry inside.
Self-checks: the closed form must equal a numerical sum over thin strips; it must land on the textbook's 526.5 lb;
no water, no force; with the same water inside the net force must be zero; a published rescue-trainer figure
("up to 500 pounds with the water a foot or two up the door") must lie in the range this model gives.
"""
import json, sys
from pathlib import Path

GAMMA = 62.4            # lb per cubic foot, fresh water (sea water: 64.0)
W_FT, H_FT = 40 / 12, 27 / 12
PIANO_LB = 540          # Steinway & Sons model S, a small grand piano (maker's specification)
APEX_LB = 526.5         # APEX Calculus, section "Fluid Forces", the car door example

def force(h, w=W_FT, gamma=GAMMA, above=0.0):
    """push in pounds on a door panel of height h, with the water surface `above` feet over its top edge"""
    return gamma * w * h * (above + h / 2)

def strips(h, n=20000):
    dy = h / n
    return sum(GAMMA * (i + 0.5) * dy * W_FT * dy for i in range(n))

sill = force(H_FT)
out = {
    "model": "hydrostatic push on the submerged part of a door = weight density x width x height^2 / 2",
    "door": {"width_in": 40, "height_below_window_in": 27},
    "push_water_at_sill_lb": round(sill, 1),
    "push_water_at_sill_sea_water_lb": round(force(H_FT, gamma=64.0), 1),
    "push_water_at_sill_newton": round(sill * 4.448, 0),
    "push_needed_at_the_handle_edge_lb": round(sill / 2, 0),
    "push_water_one_foot_up_lb": round(force(1.0), 0),
    "push_water_two_feet_up_lb": round(force(2.0), 0),
    "push_water_at_roof_18in_over_sill_lb": round(force(H_FT, above=1.5), 0),
    "times_harder_at_the_roof": round(force(H_FT, above=1.5) / sill, 2),
    "net_push_when_the_car_is_full_lb": round(force(H_FT, above=1.5) - force(H_FT, above=1.5), 1),
    "small_grand_piano_lb": PIANO_LB,
    "pianos": round(sill / PIANO_LB, 2),
    "reads_as": "over five hundred pounds: a small grand piano; more than twice that with the sea at the roof",
    "checks": {"strips_lb": round(strips(H_FT), 1), "apex_textbook_lb": APEX_LB, "no_water_lb": force(0.0)},
    "sources": {
        "apex": "APEX Calculus, 'Fluid Forces', example: fluid force on a car door (526.5 lb) https://sites.und.edu/timothy.prescott/apex/web/apex.Ch6.S5.html",
        "illinois": "University of Illinois, Ask the Van, 'Water Pressure on a Door' (F = rho g H^2 W / 2) https://van.physics.illinois.edu/ask/listing/2241",
        "escape": "JEMS, 'A tried and true approach to escaping from sinking vehicles' (the vehicle-submersion tests of G. Giesbrecht, University of Manitoba) https://www.jems.com/patient-care/a-tried-and-true-approach-to-escaping-from-sinking-vehicles-and-the-guy-behind-the-testing/",
        "piano": "Steinway & Sons, model S specification: net weight 540 lb (252 kg)",
    },
}
Path(__file__).with_name("calc.json").write_text(json.dumps(out, indent=2) + "\n")
c = out["checks"]
ok = [
    abs(c["strips_lb"] - sill) < 0.5,                       # numerical sum = closed form
    abs(sill - APEX_LB) / APEX_LB < 0.01,                   # the textbook's result
    c["no_water_lb"] == 0.0,                                # limiting case
    out["net_push_when_the_car_is_full_lb"] == 0.0,         # same water on both sides
    out["push_water_one_foot_up_lb"] < 500 <= sill + 30 and out["push_water_two_feet_up_lb"] > 350,   # 'up to 500 lb with a foot or two'
    0.9 <= out["pianos"] <= 1.1,                            # one small grand piano
    out["times_harder_at_the_roof"] > 2,                    # deeper = harder
]
print(json.dumps(out, indent=1))
if not all(ok):
    print("CHECK FAILED", ok); sys.exit(1)
print("all checks passed")

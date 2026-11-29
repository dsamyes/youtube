#!/usr/bin/env python3
"""Numbers for "Why Quicksand Can't Swallow You" (every figure in the script comes from here).

Model: a body floats in a liquid when it has pushed aside its own weight of it (Archimedes), so the share of the
body below the surface is density of the body / density of the liquid. Quicksand is sand grains with water in the
gaps; its density follows from the share of the volume the grains take.
Cited (not computed): the force to pull a foot out of packed quicksand at 1 cm/s, about 10^4 N
(Khaldoun, Eiser, Wegdam & Bonn, Nature 437, 635, 2005: "the force needed to lift a medium-sized car").
Self-checks: an iceberg must come out near nine tenths under water; a person in fresh water must just float;
the mixture density must land near the published 2 g/ml; the cited force must be the weight of a real small car.
"""
import json, sys
from pathlib import Path

G = 9.81
RHO_QUARTZ = 2.65      # g/ml, sand grains (quartz)
RHO_SALT_WATER = 1.03  # g/ml, the water in the gaps (Khaldoun et al. used salt water)
RHO_BODY = 1.0         # g/ml, a person: 0.985 (lungs full) to about 1.06 (breathed out)
RHO_QS_CITED = 2.0     # g/ml, quicksand (Khaldoun et al. 2005; National Geographic 2005)
F_FOOT_N = 1.0e4       # N at 1 cm/s (Khaldoun et al. 2005)

def mix(phi):          # density of grains + water, phi = share of the volume that is grains
    return phi * RHO_QUARTZ + (1 - phi) * RHO_SALT_WATER

def sunk(rho_body, rho_liquid):   # share of a floating body below the surface
    return min(1.0, rho_body / rho_liquid)

rho_loose, rho_packed = mix(0.41), mix(0.60)
out = {
    "model": "Archimedes: share below the surface = density of the body / density of the liquid",
    "quicksand_density_g_ml": {"cited": RHO_QS_CITED, "loose_grains_41pct": round(rho_loose, 2), "packed_grains_60pct": round(rho_packed, 2)},
    "times_denser_than_a_person": {"cited": RHO_QS_CITED / RHO_BODY, "range": [round(rho_loose / 1.06, 2), round(rho_packed / 0.985, 2)]},
    "share_of_body_below_surface": {"cited_density": sunk(RHO_BODY, RHO_QS_CITED), "range": [round(sunk(0.985, rho_packed), 2), round(sunk(1.06, rho_loose), 2)],
                                    "reads_as": "about half of you: the waist, a little deeper in loose sand"},
    "foot_force": {"newtons": F_FOOT_N, "speed_cm_s": 1, "pounds_force": round(F_FOOT_N / 4.448, 0), "weight_of_kg": round(F_FOOT_N / G, 0),
                   "reads_as": "the weight of a small car (about a metric ton)"},
    "checks": {
        "iceberg_share_under_water": round(sunk(0.917, 1.025), 3),
        "person_in_fresh_water_share_under": round(sunk(0.985, 1.0), 3),
        "packed_mixture_vs_cited": round(rho_packed / RHO_QS_CITED, 3),
        "car_mass_kg": round(F_FOOT_N / G, 0),
    },
    "sources": {
        "khaldoun": "A. Khaldoun, E. Eiser, G. H. Wegdam, D. Bonn, 'Liquefaction of quicksand under stress', Nature 437, 635 (2005), doi:10.1038/437635a",
        "nature_news": "https://www.nature.com/news/2005/050926/full/news050926-9.html",
        "natgeo": "https://www.nationalgeographic.com/science/article/quicksand-science-why-it-traps-how-to-escape/",
    },
}
Path(__file__).with_name("calc.json").write_text(json.dumps(out, indent=2) + "\n")
c = out["checks"]
ok = [
    0.87 <= c["iceberg_share_under_water"] <= 0.92,             # published: about nine tenths of an iceberg is under water
    0.95 <= c["person_in_fresh_water_share_under"] <= 1.0,      # a person just floats in a pool
    0.95 <= c["packed_mixture_vs_cited"] <= 1.05,               # grains + water must give the published 2 g/ml
    900 <= c["car_mass_kg"] <= 1600,                            # a small to medium car
    0.45 <= out["share_of_body_below_surface"]["cited_density"] <= 0.55,
]
print(json.dumps(out, indent=1))
if not all(ok):
    print("CHECK FAILED", ok); sys.exit(1)
print("all checks passed")

# car-door-underwater - soundtrack cue sheet

Written by `engine/toon/audio/build.py` from `shots.json`, `voice/` and `audio/score.json`; do not edit, rebuild. All sound is original and synthesized in numpy/scipy (no samples). The manual is `engine/toon/audio/README.md`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch); the master limiter is the only dynamics.

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 1,593,600 samples = 996 frames at 30 fps = 33.200 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems with the mix's master gain and limiter gain (they sum to the mix) |
| `cues.md` | this sheet (the verification block at the end is written by the checks) |
| `verify.json` | every measurement and the result of every check, as data |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 1.4 LU, max momentary -9.4 LUFS, max short-term -12.9 LUFS
- Stems: voice -14.4 LUFS, music -23.9 LUFS, sfx -29.5 LUFS (master gain +7.56 dB on everything; the voice file itself is -21.2 LUFS)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 7.85 dB, active (>0.1 dB) on 25.97 % of samples, >0.5 dB on 12.25 %, >3 dB on 1.575 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.1 LUFS
  Loudness range:
    LRA:         1.4 LU
    Threshold: -34.1 LUFS
    LRA low:   -14.7 LUFS
    LRA high:  -13.3 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section | frames | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| 1 theme | 0-319 | -14.3 | -22.9 | -28.7 | -22.0 | 7.6 | 7.7 | 3.8 |
| 2 mystery | 319-445 | -13.9 | -24.8 | -29.4 | -23.6 | 9.6 | 9.2 | 6.6 |
| 3 silence | 445-491 | -17.7 | -53.6 | -27.5 | -27.5 | 9.8 | 10.3 | 7.9 |
| 4 mystery | 491-708 | -14.3 | -25.5 | -29.6 | -24.1 | 9.9 | 10.3 | 5.6 |
| 5 silence | 708-750 | -13.5 | -54.0 | -31.9 | -31.9 | 18.4 | 18.6 | 14.5 |
| 6 runup | 750-843 | -14.7 | -23.9 | -29.9 | -23.0 | 8.3 | 8.5 | 2.8 |
| 7 finale | 843-996 | -14.5 | -23.2 | -31.1 | -22.6 | 8.1 | 8.8 | 5.8 |

## Music map (key D major, plan tempo 128 bpm, tune "hop", seed 2911)
The tune: `D- A B D- F# E | E- B D Db- A | D E F#- D B Db A | D-`. Music level per section, LU under the voice (after a -3 dB speech duck keyed from words.json): 1 theme -9.5, 2 mystery -11.5, 4 mystery -11.5, 6 runup -9.5, 7 finale -9.5. Applied section gains (dB): 1 theme -10.0, 2 mystery -11.0, 3 silence -12.1, 4 mystery -12.1, 5 silence -13.3, 6 runup -13.3, 7 finale -12.8.

| frame | time s | music |
|---|---|---|
| 0.0 | 0.00 | THEME: D major, swung, 135.4 bpm, 6 bars; clarinet tune, pizzicato boom-chick, brushes |
| 159.5 | 5.32 | theme bar 4: the tune lands on the home note, 'pom-pom' answer on beats 3 and 4 |
| 212.7 | 7.09 | second statement: tune doubled by marimba and glockenspiel |
| 292.4 | 9.75 | stop chord (dominant seventh): the band leaves the next two beats to the sound effects, vibes ring |
| 319.0 | 10.63 | MYSTERY: the tune at half speed in B minor (vibes), tick-tock woodblock + pizzicato, 114 bpm felt in two; soft |
| 382.0 | 12.73 | half cadence: the tick-tock slows and stops |
| 445.0 | 14.83 | (no music: silence, the ring before it is choked) |
| 491.0 | 16.37 | MYSTERY: the tune at half speed in B minor (vibes), tick-tock woodblock + pizzicato, 133 bpm felt in two; soft |
| 599.5 | 19.98 | answering phrase a step higher |
| 653.8 | 21.79 | half cadence: the tick-tock slows and stops |
| 708.0 | 23.60 | (no music: silence, the ring before it is choked) |
| 750.0 | 25.00 | RUN-UP: the ostinato on the dominant seventh, 218 bpm and accelerating, 3 bars up into the next section |
| 843.0 | 28.10 | FINALE: the tune comes home, D major, warm and a little faster (125.9 bpm): clarinet + glock + marimba, soft horns, pad |
| 957.4 | 31.91 | tag: tutti home chord ('ta-da'), one low pizzicato dominant ... |
| 986.0 | 32.87 | BUTTON: final home chord (pizzicato, marimba, glock, clarinet, soft timpani, triangle), choked to silence by the last frame |

## SFX cues (every event of shots.json, in frame order)
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive -6 dB (standard mix rule). BEDS are integrated loudness, not reduced. Both are then ducked -2 dB while the narrator speaks. 'mix LUFS' = the cue's level in the final mix before that duck (voice stem = -14.4 LUFS integrated). Reverb by place: inside = room, ocean = open, side = open. No dead cuts.

| # | frame | to | time s | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 64 | 0.000 | amb_ocean_night (bed) | night ocean: slow swells, foam, water lapping on the boat, timber creaks | -21.0 | -21.0 | -34.6 | +0.00 |
| 2 | 0 |  | 0.000 | splash | big splash: thump, slap, bubble cloud, spray: the sea slaps up the door as he shoves | -3.0 | -9.0 | -22.6 | +0.00 |
| 3 | 8 |  | 0.267 | oof | 'ugh': Gus shoves the door | -6.0 | -12.0 | -25.6 | +0.00 |
| 4 | 22 |  | 0.733 | thud | heavy soft thud: second shove, the car rocks | -5.0 | -11.0 | -24.6 | +0.00 |
| 5 | 44 |  | 1.467 | thud | heavy soft thud: third shove | -5.0 | -11.0 | -24.6 | +0.00 |
| 6 | 64 | 106 | 2.133 | bubbling (bed) | bubbling liquid | -22.0 | -22.0 | -35.6 | +0.00 |
| 7 | 64 |  | 2.133 | whoosh | quick whoosh (ease-out burst): cut into the car | -10.0 | -16.0 | -29.6 | +0.00 |
| 8 | 79 |  | 2.633 | oof | 'ugh': both hands against the door | -6.0 | -12.0 | -25.6 | +0.00 |
| 9 | 91 |  | 3.033 | paper_flick | paper flaps + board knock: his wife turns a page | -11.0 | -17.0 | -30.6 | +0.00 |
| 10 | 106 | 194 | 3.533 | amb_ocean_night (bed) | night ocean: slow swells, foam, water lapping on the boat, timber creaks | -21.0 | -21.0 | -34.6 | +0.00 |
| 11 | 126 |  | 4.200 | bird_tweet | bird chirps: the gull on the roof | -11.0 | -17.0 | -30.6 | +0.20 |
| 12 | 164 | 186 | 5.467 | slide_whistle_up | slide whistle rising 294 -> 1109 Hz over 22 frames: the tide climbs the car | -7.0 | -13.0 | -26.6 | +0.00 |
| 13 | 186 |  | 6.200 | oof | 'oh': he wakes up | -6.0 | -12.0 | -25.6 | +0.00 |
| 14 | 194 | 273 | 6.467 | bubbling (bed) | bubbling liquid | -22.0 | -22.0 | -35.6 | +0.00 |
| 15 | 197 |  | 6.567 | thud | heavy soft thud: shoulder into the door | -5.0 | -11.0 | -24.6 | +0.00 |
| 16 | 215 |  | 7.167 | thud | heavy soft thud: shoulder again | -5.0 | -11.0 | -24.6 | +0.00 |
| 17 | 241 |  | 8.033 | bonk | cartoon bonk: both feet against the door | -6.0 | -12.0 | -25.6 | +0.00 |
| 18 | 255 |  | 8.500 | bonk | cartoon bonk: both feet again | -6.0 | -12.0 | -25.6 | +0.00 |
| 19 | 273 | 371 | 9.100 | amb_ocean_night (bed) | night ocean: slow swells, foam, water lapping on the boat, timber creaks | -21.0 | -21.0 | -34.6 | +0.00 |
| 20 | 277 |  | 9.233 | squeak | rubber squeak: his face slides down the glass | -8.0 | -14.0 | -27.6 | +0.00 |
| 21 | 305 |  | 10.167 | pop | small bright pop: the fish lets out one bubble | -8.0 | -14.0 | -27.6 | +0.00 |
| 22 | 332 |  | 11.067 | pop | small bright pop: scale and water cube pop onto the roof | -8.0 | -14.0 | -27.6 | +0.00 |
| 23 | 350 |  | 11.667 | thud | heavy soft thud: the water drops onto the scale, the car dips | -5.0 | -11.0 | -24.6 | +0.00 |
| 24 | 371 | 491 | 12.367 | bubbling (bed) | bubbling liquid | -22.0 | -22.0 | -35.6 | +0.00 |
| 25 | 371 |  | 12.367 | whoosh | quick whoosh (ease-out burst): cut into the car | -10.0 | -16.0 | -29.6 | +0.00 |
| 26 | 377 |  | 12.567 | ting | triangle 'ting' (1175 Hz): the water level at the sill | -9.0 | -15.0 | -28.6 | +0.00 |
| 27 | 412 |  | 13.733 | arrow_pop | card pops in: pop + tiny D6 blip | -8.0 | -14.0 | -27.6 | +0.00 |
| 28 | 432 |  | 14.400 | thud | heavy soft thud: they press on the door | -5.0 | -11.0 | -24.6 | +0.00 |
| 29 | 445 |  | 14.833 | pop | small bright pop: the gauge | -8.0 | -14.0 | -27.6 | +0.00 |
| 30 | 453 | 470 | 15.100 | slide_whistle_up | slide whistle rising 294 -> 1109 Hz over 17 frames: the needle sweeps up | -7.0 | -13.0 | -26.6 | +0.00 |
| 31 | 472 |  | 15.733 | timer_ding | kitchen-timer bell, rings about 1 s: five hundred pounds | -4.0 | -10.0 | -23.6 | -0.15 |
| 32 | 491 | 547 | 16.367 | amb_ocean_night (bed) | night ocean: slow swells, foam, water lapping on the boat, timber creaks | -21.0 | -21.0 | -34.6 | +0.00 |
| 33 | 493 | 508 | 16.433 | slide_whistle_down | slide whistle falling 1109 -> 294 Hz over 15 frames: the piano sinks | -7.0 | -13.0 | -26.6 | +0.00 |
| 34 | 508 |  | 16.933 | metal_clang | metal clang: the piano lands, strings jangle | -6.0 | -12.0 | -25.6 | +0.00 |
| 35 | 523 |  | 17.433 | thud | heavy soft thud: it shoves the car | -5.0 | -11.0 | -24.6 | +0.00 |
| 36 | 547 | 750 | 18.233 | bubbling (bed) | bubbling liquid | -22.0 | -22.0 | -35.6 | +0.00 |
| 37 | 552 |  | 18.400 | power_up | power up: the sea rises over the roof | -8.0 | -14.0 | -27.6 | +0.00 |
| 38 | 583 |  | 19.433 | impact_kick | speed-surge kick (sub thump + upward air burst): the arrows grow | -5.0 | -11.0 | -24.6 | +0.00 |
| 39 | 590 | 612 | 19.667 | door_creak | door creak: the door groans | -9.0 | -15.0 | -28.6 | +0.00 |
| 40 | 600 |  | 20.000 | gulp | cartoon gulp: Gus gulps | -7.0 | -13.0 | -26.6 | +0.00 |
| 41 | 628 |  | 20.933 | splash | plop + bubbles: water comes in | -5.0 | -11.0 | -24.6 | +0.00 |
| 42 | 667 |  | 22.233 | arrow_pop | card pops in: pop + tiny D6 blip | -8.0 | -14.0 | -27.6 | +0.00 |
| 43 | 686 | 702 | 22.867 | door_creak | door creak: the door swings open | -9.0 | -15.0 | -28.6 | +0.00 |
| 44 | 708 |  | 23.600 | buzzer | 'wrong' buzzer: red cross: nobody should wait for that | -6.0 | -12.0 | -25.6 | +0.00 |
| 45 | 750 | 843 | 25.000 | amb_ocean_night (bed) | night ocean: slow swells, foam, water lapping on the boat, timber creaks | -21.0 | -21.0 | -34.6 | +0.00 |
| 46 | 758 |  | 25.267 | thud | heavy soft thud: he shoves the door | -5.0 | -11.0 | -24.6 | +0.00 |
| 47 | 770 |  | 25.667 | arrow_pop | card pops in: pop + tiny D6 blip | -8.0 | -14.0 | -27.6 | +0.00 |
| 48 | 792 |  | 26.400 | pop | small bright pop: the stopwatch | -8.0 | -14.0 | -27.6 | +0.00 |
| 49 | 796 | 838 | 26.533 | timer_ticks | egg timer: 13 tick-tocks, one every 3.5 frames, last one on f838 | -14.0 | -20.0 | -33.6 | -0.15 |
| 50 | 826 |  | 27.533 | twinkle | sparkle run of five tiny bells: the window switch still works | -9.0 | -15.0 | -28.6 | +0.00 |
| 51 | 843 | 936 | 28.100 | bubbling (bed) | bubbling liquid | -22.0 | -22.0 | -35.6 | +0.00 |
| 52 | 855 |  | 28.500 | paper_flick | paper flaps + board knock: she lowers her magazine | -11.0 | -17.0 | -30.6 | +0.00 |
| 53 | 884 |  | 29.467 | click | click: one button | -11.0 | -17.0 | -30.6 | +0.00 |
| 54 | 886 | 902 | 29.533 | decel_whoosh | slowing down: air band + faint tone sinking in pitch and level | -10.0 | -16.0 | -29.6 | +0.00 |
| 55 | 912 |  | 30.400 | whoosh | quick whoosh (ease-out burst): she dives out | -10.0 | -16.0 | -29.6 | +0.00 |
| 56 | 930 |  | 31.000 | splash | plop + bubbles: outside | -5.0 | -11.0 | -24.6 | +0.00 |
| 57 | 936 | 996 | 31.200 | amb_ocean_night (bed) | night ocean: slow swells, foam, water lapping on the boat, timber creaks | -21.0 | -21.0 | -34.6 | +0.00 |
| 58 | 955 |  | 31.833 | thud | heavy soft thud: Gus shoves the door again | -5.0 | -11.0 | -24.6 | +0.00 |
| 59 | 970 |  | 32.333 | paper_flick | paper flaps + board knock: she turns a page on the roof | -11.0 | -17.0 | -30.6 | +0.00 |

## Verification (measured from the written WAV files; nobody listened)
- **Result: all checks passed**
  - note: the blind onset detector hears these events early or late, usually because a louder sound starts within 3 frames of them: amb_ocean_night@106 -1.40 (snr 11.4), slide_whistle_up@164 -2.70 (snr 11.8), amb_ocean_night@273 -1.90 (snr 10.8), arrow_pop@412 -1.16 (snr 41.5), gulp@600 -2.86 (snr 10.2), twinkle@826 -2.06 (snr 59.0), whoosh@912 -1.18 (snr 28.1), amb_ocean_night@936 -2.50 (snr 7.8)
  - note: these events do not stand out in the SFX stem (a louder sound covers their start): oof@8, door_creak@590
- Files: `mix.wav` 1,593,600 samples, 48000 Hz, 2 ch, 24-bit, peak -1.21 dBFS, 0 clipped; `stem_voice.wav` 1,593,600 samples, 48000 Hz, 2 ch, 24-bit, peak -0.66 dBFS, 0 clipped; `stem_music.wav` 1,593,600 samples, 48000 Hz, 2 ch, 24-bit, peak -8.73 dBFS, 0 clipped; `stem_sfx.wav` 1,593,600 samples, 48000 Hz, 2 ch, 24-bit, peak -5.81 dBFS, 0 clipped
- Loudness of `mix.wav`: **-14.01 LUFS** integrated, true peak **-1.2 dBTP** (sample peak -1.21 dBFS), LRA 1.38 LU, max momentary -9.37 LUFS. Stems minus mix: -126.6 dB.
- Event onsets in `stem_sfx.wav` (59 events, tolerance 1 frame): matched 59/59 within tolerance (largest error 0.18 frame, largest lag 172 samples); blind band-flux detector resolved 56 of them, 48 within tolerance (largest error 2.86 frame). Not resolved blind (soft starts under louder sounds, placement confirmed by the matched test): oof@8, bubbling@547, door_creak@590.
- Voice minus bed (music + sfx) in 300-3000 Hz while the narrator speaks: **8.13 dB** over 26.36 s of speech (400 ms windows: median 7.26, 10th percentile 0.52, 90th 13.52 dB). Minimum 6 dB overall, 4 dB per section.
- Silence gaps longer than 0.5 s (50 ms RMS): mix under -50 dBFS: none; score under -60 dBFS (frames): 446.8-490.9, 709.9-749.9 (intended: the 'silence' sections); unintended: none; bed (music + sfx) under -60 dBFS: none.
- Spectrum of the mix: DC -68.3 dBFS, below 20 Hz -41.9 dB, above 12 kHz -45.5 dB of the total energy, centroid 815 Hz. Bands (dB of total): 0-20 Hz -41.9, 20-60 Hz -26.6, 60-300 Hz -3.8, 300-3000 Hz -3.0, 3000-8000 Hz -11.0, 8000-12000 Hz -24.6, 12000-16000 Hz -45.5, 16000-24000 Hz -67.4.
- Score landmarks: first sound at f0.0; 1 theme: onset at f0.0 (plan f0); 2 mystery: onset at f318.86 (plan f319); 3 silence f445-491: -240.0 dBFS; 4 mystery: onset at f490.97 (plan f491); 5 silence f708-750: -240.0 dBFS; 6 runup: onset at f749.94 (plan f750); 7 finale: onset at f843.08 (plan f843), button at f985.82 (plan f986); last 10 ms -81.8 dBFS.

### Voice minus bed per score section (speech band, while speaking)
| section | frames | level difference dB | median of 400 ms windows | 10th percentile |
|---|---|---|---|---|
| 1 theme | 0-319 | 6.98 | 4.47 | -0.85 |
| 2 mystery | 319-445 | 8.53 | 5.45 | 2.12 |
| 3 silence | 445-491 | 8.4 | 8.97 | 6.04 |
| 4 mystery | 491-708 | 9.27 | 7.96 | 1.26 |
| 5 silence | 708-750 | 19.26 | 18.7 | 11.14 |
| 6 runup | 750-843 | 8.23 | 6.72 | -0.47 |
| 7 finale | 843-996 | 7.89 | 7.82 | 3.65 |

### Voice minus bed per narration line (speech band, while speaking)
| line | frames | level difference dB | text |
|---|---|---|---|
| 1 | 0-105 | 6.61 | You can't open a car door underwater. Gus is pushing anyway. |
| 2 | 108-192 | 6.24 | He parked on the beach for a nap, and the tide came in. |
| 3 | 196-272 | 7.32 | He shoves with his shoulder. He kicks with both feet. |
| 4 | 275-318 | 8.07 | The door doesn't move an inch. |
| 5 | 321-489 | 8.51 | You see, water is heavy. With the sea up to the window, it leans on th |
| 6 | 493-546 | 9.65 | That's a grand piano, pushing back. |
| 7 | 549-615 | 9.57 | And the deeper the water, the harder it leans. |
| 8 | 619-748 | 10.3 | The door only gives when the car is full of water too. Nobody should w |
| 9 | 752-841 | 8.23 | The way out is the window, right away, while it still works. |
| 10 | 845-934 | 7.14 | His wife knows. She presses one button, and climbs out. |
| 11 | 938-981 | 9.76 | Gus is still pushing the door. |

### Onset of every event in the SFX stem
err = detected onset minus the frame in shots.json, in frames. matched = cross-correlation with the cue rendered alone + its 10 % rise; blind = first strong band-energy rise within 3 frames (snr = largest rise over the local median; under 5 = not resolved). alive = share of the event's energy that sounds before the next dead cut or the end of the film.

| frame | event | matched onset | err | lag samples | blind onset | err | snr | alive |
|---|---|---|---|---|---|---|---|---|
| 0 | splash | 0.0 | +0.00 | 2 | -0.16 | -0.16 | 38.2 | 1.00 |
| 0-64 | amb_ocean_night | 0.04 | +0.04 | 2 | -0.16 | -0.16 | 32.1 | 1.00 |
| 8 | oof | 8.08 | +0.08 | 2 | - | - | 3.1 | 1.00 |
| 22 | thud | 22.0 | +0.00 | 2 | 21.92 | -0.08 | 10.1 | 1.00 |
| 44 | thud | 44.0 | +0.00 | 2 | 43.94 | -0.06 | 12.9 | 1.00 |
| 64 | whoosh | 63.99 | -0.01 | 2 | 63.98 | -0.02 | 8.8 | 1.00 |
| 64-106 | bubbling | 64.0 | +0.00 | 1 | 64.04 | +0.04 | 6.1 | 1.00 |
| 79 | oof | 79.04 | +0.04 | 2 | 79.1 | +0.10 | 8.6 | 1.00 |
| 91 | paper_flick | 91.0 | +0.00 | 2 | 90.86 | -0.14 | 51.0 | 1.00 |
| 106-194 | amb_ocean_night | 106.04 | +0.04 | 1 | 104.6 | -1.40 | 11.4 | 1.00 |
| 126 | bird_tweet | 126.18 | +0.18 | 2 | 126.32 | +0.32 | 999.0 | 1.00 |
| 164-186 | slide_whistle_up | 164.02 | +0.02 | 1 | 161.3 | -2.70 | 11.8 | 1.00 |
| 186 | oof | 186.04 | +0.04 | 2 | 186.2 | +0.20 | 6.2 | 1.00 |
| 194-273 | bubbling | 194.01 | +0.01 | 1 | 194.18 | +0.18 | 6.1 | 1.00 |
| 197 | thud | 197.0 | +0.00 | 2 | 196.88 | -0.12 | 29.7 | 1.00 |
| 215 | thud | 215.0 | +0.00 | 2 | 214.88 | -0.12 | 30.8 | 1.00 |
| 241 | bonk | 241.0 | +0.00 | 1 | 240.02 | -0.98 | 29.4 | 1.00 |
| 255 | bonk | 255.0 | +0.00 | 1 | 254.9 | -0.10 | 24.1 | 1.00 |
| 273-371 | amb_ocean_night | 273.08 | +0.08 | 2 | 271.1 | -1.90 | 10.8 | 1.00 |
| 277 | squeak | 277.09 | +0.09 | 2 | 277.22 | +0.22 | 10.4 | 1.00 |
| 305 | pop | 305.0 | +0.00 | 1 | 305.06 | +0.06 | 13.2 | 1.00 |
| 332 | pop | 332.0 | +0.00 | 1 | 332.0 | +0.00 | 19.6 | 1.00 |
| 350 | thud | 350.0 | +0.00 | 2 | 349.94 | -0.06 | 15.3 | 1.00 |
| 371 | whoosh | 371.03 | +0.03 | 2 | 371.12 | +0.12 | 9.8 | 1.00 |
| 371-491 | bubbling | 371.0 | +0.00 | 1 | 371.06 | +0.06 | 9.8 | 1.00 |
| 377 | ting | 377.0 | +0.00 | 2 | 377.0 | +0.00 | 95.2 | 1.00 |
| 412 | arrow_pop | 412.0 | +0.00 | 1 | 410.84 | -1.16 | 41.5 | 1.00 |
| 432 | thud | 432.0 | +0.00 | 2 | 431.84 | -0.16 | 24.2 | 1.00 |
| 445 | pop | 445.0 | +0.00 | 1 | 444.86 | -0.14 | 42.1 | 1.00 |
| 453-470 | slide_whistle_up | 453.02 | +0.02 | 1 | 452.96 | -0.04 | 20.6 | 1.00 |
| 472 | timer_ding | 472.06 | +0.06 | 93 | 471.86 | -0.14 | 57.1 | 1.00 |
| 491-547 | amb_ocean_night | 491.1 | +0.10 | 2 | 490.04 | -0.96 | 9.1 | 1.00 |
| 493-508 | slide_whistle_down | 493.03 | +0.03 | 1 | 493.04 | +0.04 | 55.7 | 1.00 |
| 508 | metal_clang | 507.89 | -0.11 | -172 | 507.92 | -0.08 | 458.7 | 1.00 |
| 523 | thud | 523.0 | +0.00 | 2 | 522.92 | -0.08 | 13.9 | 1.00 |
| 547-750 | bubbling | 547.02 | +0.02 | 1 | - | - | 4.6 | 1.00 |
| 552 | power_up | 552.04 | +0.04 | 1 | 552.08 | +0.08 | 9.1 | 1.00 |
| 583 | impact_kick | 583.0 | +0.00 | 1 | 582.5 | -0.50 | 18.1 | 1.00 |
| 590-612 | door_creak | 590.06 | +0.06 | 2 | - | - | 4.0 | 1.00 |
| 600 | gulp | 600.07 | +0.07 | -3 | 597.14 | -2.86 | 10.2 | 1.00 |
| 628 | splash | 628.0 | +0.00 | 1 | 627.92 | -0.08 | 20.9 | 1.00 |
| 667 | arrow_pop | 667.0 | +0.00 | 1 | 666.86 | -0.14 | 64.5 | 1.00 |
| 686-702 | door_creak | 686.06 | +0.06 | 2 | 685.94 | -0.06 | 28.7 | 1.00 |
| 708 | buzzer | 708.03 | +0.03 | 0 | 707.96 | -0.04 | 17.0 | 1.00 |
| 750-843 | amb_ocean_night | 750.08 | +0.08 | 2 | 749.36 | -0.64 | 10.6 | 1.00 |
| 758 | thud | 758.0 | +0.00 | 2 | 757.94 | -0.06 | 13.6 | 1.00 |
| 770 | arrow_pop | 770.0 | +0.00 | 1 | 770.0 | -0.00 | 12.5 | 1.00 |
| 792 | pop | 792.0 | +0.00 | 1 | 792.02 | +0.02 | 15.5 | 1.00 |
| 796-838 | timer_ticks | 796.0 | +0.00 | 1 | 795.92 | -0.08 | 14.6 | 1.00 |
| 826 | twinkle | 826.01 | +0.01 | 2 | 823.94 | -2.06 | 59.0 | 1.00 |
| 843-936 | bubbling | 843.01 | +0.01 | 1 | 842.24 | -0.76 | 8.1 | 1.00 |
| 855 | paper_flick | 855.0 | +0.00 | 2 | 854.84 | -0.16 | 81.3 | 1.00 |
| 884 | click | 884.0 | +0.00 | 2 | 883.88 | -0.12 | 75.4 | 1.00 |
| 886-902 | decel_whoosh | 886.09 | +0.09 | 1 | 885.98 | -0.02 | 21.3 | 1.00 |
| 912 | whoosh | 911.98 | -0.02 | 2 | 910.82 | -1.18 | 28.1 | 1.00 |
| 930 | splash | 930.0 | +0.00 | 1 | 929.9 | -0.10 | 17.7 | 1.00 |
| 936-996 | amb_ocean_night | 936.05 | +0.05 | 2 | 933.5 | -2.50 | 7.8 | 1.00 |
| 955 | thud | 955.0 | +0.00 | 2 | 954.92 | -0.08 | 11.8 | 1.00 |
| 970 | paper_flick | 970.0 | +0.00 | 2 | 969.92 | -0.08 | 19.6 | 1.00 |

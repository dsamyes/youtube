# quicksand - soundtrack cue sheet

Written by `engine/toon/audio/build.py` from `shots.json`, `voice/` and `audio/score.json`; do not edit, rebuild. All sound is original and synthesized in numpy/scipy (no samples). The manual is `engine/toon/audio/README.md`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch); the master limiter is the only dynamics.

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 1,644,800 samples = 1028 frames at 30 fps = 34.267 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems with the mix's master gain and limiter gain (they sum to the mix) |
| `cues.md` | this sheet (the verification block at the end is written by the checks) |
| `verify.json` | every measurement and the result of every check, as data |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 1.1 LU, max momentary -10.2 LUFS, max short-term -13.2 LUFS
- Stems: voice -14.4 LUFS, music -24.5 LUFS, sfx -29.5 LUFS (master gain +8.18 dB on everything; the voice file itself is -21.8 LUFS)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 8.77 dB, active (>0.1 dB) on 25.50 % of samples, >0.5 dB on 12.90 %, >3 dB on 1.442 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.1 LUFS
  Loudness range:
    LRA:         1.1 LU
    Threshold: -34.1 LUFS
    LRA low:   -14.6 LUFS
    LRA high:  -13.5 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section | frames | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| 1 silence | 0-88 | -13.9 | - | -28.2 | -28.2 | 14.3 | 14.8 | 10.4 |
| 2 theme | 88-252 | -14.1 | -23.3 | -29.4 | -22.5 | 8.4 | 9.3 | 4.5 |
| 3 mystery | 252-681 | -14.5 | -25.4 | -29.0 | -24.3 | 9.8 | 9.9 | 6.1 |
| 4 lullaby | 681-841 | -14.3 | -25.3 | -29.9 | -24.0 | 9.8 | 9.6 | 6.7 |
| 5 runup | 841-914 | -13.8 | -22.8 | -31.3 | -22.1 | 8.3 | 9.5 | 2.4 |
| 6 finale | 914-1028 | -14.1 | -23.2 | -30.4 | -22.7 | 8.6 | 8.4 | 4.9 |

## Music map (key G major, plan tempo 126 bpm, tune "tiptoe", seed 2811)
The tune: `B D G- G A B- | C A E- F# A C- | B- G D E- A F# | G-`. Music level per section, LU under the voice (after a -3 dB speech duck keyed from words.json): 2 theme -9.5, 3 mystery -11.5, 4 lullaby -11.5, 5 runup -9.5, 6 finale -9.5. Applied section gains (dB): 1 silence -11.5, 2 theme -11.5, 3 mystery -11.5, 4 lullaby -13.7, 5 runup -13.5, 6 finale -14.1.

| frame | time s | music |
|---|---|---|
| 0.0 | 0.00 | (no music: silence) |
| 88.0 | 2.93 | THEME: G major, swung, 131.7 bpm, 3 bars; clarinet tune, pizzicato boom-chick, brushes |
| 224.7 | 7.49 | stop chord (dominant seventh): the band leaves the next two beats to the sound effects, vibes ring |
| 252.0 | 8.40 | MYSTERY: the tune at half speed in E minor (vibes), tick-tock woodblock + pizzicato, 134 bpm felt in two; soft |
| 573.8 | 19.12 | answering phrase a step higher |
| 627.4 | 20.91 | half cadence: the tick-tock slows and stops |
| 681.0 | 22.70 | LULLABY: the tune rocking in 6/8, Eb major (the home note is its third), music box + harp + warm pad, 68 dotted-quarters a minute |
| 787.7 | 26.26 | last bar climbs to an unresolved second (a rising slide whistle can aim for the same note) |
| 841.0 | 28.03 | RUN-UP: the ostinato on the dominant seventh, 191 bpm and accelerating, 2 bars up into the next section |
| 914.0 | 30.47 | FINALE: the tune comes home, G major, warm and a little faster (173.1 bpm): clarinet + glock + marimba, soft horns, pad |
| 997.2 | 33.24 | tag: tutti home chord ('ta-da'), one low pizzicato dominant ... |
| 1018.0 | 33.93 | BUTTON: final home chord (pizzicato, marimba, glock, clarinet, soft timpani, triangle), choked to silence by the last frame |

## SFX cues (every event of shots.json, in frame order)
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive -6 dB (standard mix rule). BEDS are integrated loudness, not reduced. Both are then ducked -2 dB while the narrator speaks. 'mix LUFS' = the cue's level in the final mix before that duck (voice stem = -14.4 LUFS integrated). Reverb by place: beach = open, board = open, under = room. No dead cuts.

| # | frame | to | time s | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 157 | 0.000 | amb_ocean_night (bed) | night ocean: slow swells, foam, water lapping on the boat, timber creaks | -21.0 | -21.0 | -34.7 | +0.00 |
| 2 | 0 | 88 | 0.000 | bubbling (bed) | bubbling liquid | -22.0 | -22.0 | -35.7 | +0.00 |
| 3 | 0 |  | 0.000 | splat | wet splat: slap + squelch + glops + thud (Gus drops into the quicksand to the waist) | -4.0 | -10.0 | -23.7 | -0.10 |
| 4 | 16 |  | 0.533 | oof | 'oh': he flails | -6.0 | -12.0 | -25.7 | +0.00 |
| 5 | 45 |  | 1.500 | whoosh | quick whoosh (ease-out burst): cut to the close-up | -10.0 | -16.0 | -29.7 | +0.00 |
| 6 | 56 |  | 1.867 | oof | 'ugh': he heaves himself up | -6.0 | -12.0 | -25.7 | +0.00 |
| 7 | 70 |  | 2.333 | thud | heavy soft thud: sucked back down | -5.0 | -11.0 | -24.7 | +0.00 |
| 8 | 92 |  | 3.067 | drip | water drop: he looks down at his waist | -10.0 | -16.0 | -29.7 | +0.00 |
| 9 | 121 |  | 4.033 | pop | small bright pop: thought bubble | -8.0 | -14.0 | -27.7 | +0.00 |
| 10 | 142 |  | 4.733 | gulp | cartoon gulp: he gulps | -7.0 | -13.0 | -26.7 | +0.00 |
| 11 | 157 | 252 | 5.233 | amb_garden (bed) | garden air: light breeze, sparrows | -25.0 | -25.0 | -38.7 | +0.00 |
| 12 | 168 |  | 5.600 | push_whoosh | push: hands on the back + jingle + soft whoosh | -9.0 | -15.0 | -28.7 | +0.10 |
| 13 | 200 |  | 6.667 | oof | 'ugh': she pulls with all her weight | -6.0 | -12.0 | -25.7 | +0.00 |
| 14 | 206 |  | 6.867 | squeak | rubber squeak: he stretches | -8.0 | -14.0 | -27.7 | +0.00 |
| 15 | 222 |  | 7.400 | boing | spring 'boing': her grip slips, he snaps back | -5.0 | -11.0 | -24.7 | +0.00 |
| 16 | 236 |  | 7.867 | thud | heavy soft thud: hands on her hips; he has not moved | -5.0 | -11.0 | -24.7 | +0.00 |
| 17 | 252 |  | 8.400 | whoosh | quick whoosh (ease-out burst): into the cutaway | -10.0 | -16.0 | -29.7 | +0.00 |
| 18 | 280 |  | 9.333 | pop | small bright pop: magnifier: sand grains | -8.0 | -14.0 | -27.7 | +0.00 |
| 19 | 306 |  | 10.200 | drip | water drop: water fills the gaps | -10.0 | -16.0 | -29.7 | +0.00 |
| 20 | 331 |  | 11.033 | pop | small bright pop: cup of quicksand on the scale | -8.0 | -14.0 | -27.7 | +0.00 |
| 21 | 341 |  | 11.367 | pop | small bright pop: cup with tiny Gus on the scale | -8.0 | -14.0 | -27.7 | +0.00 |
| 22 | 367 |  | 12.233 | thud | heavy soft thud: the sand cup goes down: twice the weight | -5.0 | -11.0 | -24.7 | +0.00 |
| 23 | 399 |  | 13.300 | whoosh | quick whoosh (ease-out burst): back to the cutaway | -10.0 | -16.0 | -29.7 | +0.00 |
| 24 | 405 | 420 | 13.500 | slide_whistle_up | slide whistle rising 392 -> 1480 Hz over 15 frames: he bobs up to the waist | -7.0 | -13.0 | -26.7 | +0.00 |
| 25 | 424 |  | 14.133 | cork_pop | cork pop: the cork in the glass | -3.0 | -9.0 | -22.7 | +0.00 |
| 26 | 463 |  | 15.433 | ting | triangle 'ting' (1568 Hz): the level at his waist | -9.0 | -15.0 | -28.7 | +0.00 |
| 27 | 496 | 520 | 16.533 | slide_whistle_down | slide whistle falling 1480 -> 392 Hz over 24 frames: the lens goes down to his legs | -7.0 | -13.0 | -26.7 | +0.00 |
| 28 | 545 |  | 18.167 | thud | heavy soft thud: the grains lock tight | -5.0 | -11.0 | -24.7 | +0.00 |
| 29 | 556 |  | 18.533 | squeak | rubber squeak: squeezed | -8.0 | -14.0 | -27.7 | +0.00 |
| 30 | 595 |  | 19.833 | oof | 'ugh': he yanks one foot | -6.0 | -12.0 | -25.7 | +0.00 |
| 31 | 597 |  | 19.900 | arrow_pop | card pops in: pop + tiny D6 blip | -8.0 | -14.0 | -27.7 | +0.00 |
| 32 | 623 |  | 20.767 | thud | heavy soft thud: sucked back down | -5.0 | -11.0 | -24.7 | +0.00 |
| 33 | 642 |  | 21.400 | whoosh | quick whoosh (ease-out burst): cut to the car | -10.0 | -16.0 | -29.7 | +0.00 |
| 34 | 655 |  | 21.833 | oof | 'oof': the car lands in her hands | -6.0 | -12.0 | -25.7 | +0.00 |
| 35 | 663 |  | 22.100 | car_horn | car horn, beep-beep: the car | -5.0 | -11.0 | -24.7 | +0.00 |
| 36 | 681 | 765 | 22.700 | amb_ocean_night (bed) | night ocean: slow swells, foam, water lapping on the boat, timber creaks | -21.0 | -21.0 | -34.7 | +0.00 |
| 37 | 689 |  | 22.967 | ting | triangle 'ting' (1245 Hz): palms up: stop | -9.0 | -15.0 | -28.7 | +0.00 |
| 38 | 722 |  | 24.067 | squeak | rubber squeak: wiggle | -8.0 | -14.0 | -27.7 | +0.00 |
| 39 | 737 |  | 24.567 | squeak | rubber squeak: wiggle | -8.0 | -14.0 | -27.7 | +0.00 |
| 40 | 752 |  | 25.067 | drip | water drop: slowly | -10.0 | -16.0 | -29.7 | +0.00 |
| 41 | 765 | 841 | 25.500 | bubbling (bed) | bubbling liquid | -22.0 | -22.0 | -35.7 | +0.00 |
| 42 | 771 |  | 25.700 | drip | water drop: water runs down | -10.0 | -16.0 | -29.7 | +0.00 |
| 43 | 781 |  | 26.033 | drip | water drop: water runs down | -10.0 | -16.0 | -29.7 | +0.00 |
| 44 | 790 |  | 26.333 | drip | water drop: water runs down | -10.0 | -16.0 | -29.7 | +0.00 |
| 45 | 805 |  | 26.833 | power_down | power down: the packed sand loosens | -8.0 | -14.0 | -27.7 | +0.00 |
| 46 | 825 |  | 27.500 | cork_pop | cork pop: his feet come free | -3.0 | -9.0 | -22.7 | +0.00 |
| 47 | 841 | 973 | 28.033 | amb_ocean_night (bed) | night ocean: slow swells, foam, water lapping on the boat, timber creaks | -21.0 | -21.0 | -34.7 | +0.00 |
| 48 | 842 |  | 28.067 | whoosh | quick whoosh (ease-out burst): he leans back | -10.0 | -16.0 | -29.7 | +0.00 |
| 49 | 865 | 885 | 28.833 | slide_whistle_up | slide whistle rising 392 -> 1480 Hz over 20 frames: he floats up | -7.0 | -13.0 | -26.7 | +0.00 |
| 50 | 897 |  | 29.900 | squeak | rubber squeak: pool toy | -8.0 | -14.0 | -27.7 | +0.00 |
| 51 | 933 |  | 31.100 | ding | friendly two-bell 'ding': thumbs-up | -7.0 | -13.0 | -26.7 | +0.00 |
| 52 | 954 |  | 31.800 | question_blip | '?': two soft blips, the second one bending up like a question (A5, C#6 -> E6) | -7.0 | -13.0 | -26.7 | +0.00 |
| 53 | 973 |  | 32.433 | whoosh | quick whoosh (ease-out burst): down into the sand | -10.0 | -16.0 | -29.7 | +0.00 |
| 54 | 996 |  | 33.200 | pop | small bright pop: one bubble from the slippers | -8.0 | -14.0 | -27.7 | +0.00 |

## Verification (measured from the written WAV files; nobody listened)
- **Result: all checks passed**
  - note: the blind onset detector hears these events early or late, usually because a louder sound starts within 3 frames of them: gulp@142 -2.18 (snr 8.4), slide_whistle_up@405 -1.84 (snr 294.2), bubbling@765 -1.30 (snr 13.2), drip@771 -2.02 (snr 65.3), amb_ocean_night@841 -2.60 (snr 10.9)
- Files: `mix.wav` 1,644,800 samples, 48000 Hz, 2 ch, 24-bit, peak -1.21 dBFS, 0 clipped; `stem_voice.wav` 1,644,800 samples, 48000 Hz, 2 ch, 24-bit, peak -0.42 dBFS, 0 clipped; `stem_music.wav` 1,644,800 samples, 48000 Hz, 2 ch, 24-bit, peak -7.93 dBFS, 0 clipped; `stem_sfx.wav` 1,644,800 samples, 48000 Hz, 2 ch, 24-bit, peak -6.47 dBFS, 0 clipped
- Loudness of `mix.wav`: **-14.01 LUFS** integrated, true peak **-1.2 dBTP** (sample peak -1.21 dBFS), LRA 1.11 LU, max momentary -10.16 LUFS. Stems minus mix: -126.7 dB.
- Event onsets in `stem_sfx.wav` (54 events, tolerance 1 frame): matched 54/54 within tolerance (largest error 0.11 frame, largest lag 4 samples); blind band-flux detector resolved 53 of them, 48 within tolerance (largest error 2.6 frame). Not resolved blind (soft starts under louder sounds, placement confirmed by the matched test): amb_garden@157.
- Voice minus bed (music + sfx) in 300-3000 Hz while the narrator speaks: **8.36 dB** over 26.43 s of speech (400 ms windows: median 7.72, 10th percentile 1.9, 90th 11.89 dB). Minimum 6 dB overall, 4 dB per section.
- Silence gaps longer than 0.5 s (50 ms RMS): mix under -50 dBFS: none; score under -60 dBFS (frames): 0-87.9 (intended: the 'silence' sections); unintended: none; bed (music + sfx) under -60 dBFS: none.
- Spectrum of the mix: DC -67.8 dBFS, below 20 Hz -41.7 dB, above 12 kHz -44.6 dB of the total energy, centroid 838 Hz. Bands (dB of total): 0-20 Hz -41.7, 20-60 Hz -33.3, 60-300 Hz -3.8, 300-3000 Hz -3.0, 3000-8000 Hz -11.0, 8000-12000 Hz -24.0, 12000-16000 Hz -44.6, 16000-24000 Hz -68.1.
- Score landmarks: first sound at f87.98; 1 silence f0-88: -240.0 dBFS; 2 theme: onset at f87.98 (plan f88); 3 mystery: onset at f251.9 (plan f252); 4 lullaby: onset at f680.96 (plan f681); 5 runup: onset at f840.86 (plan f841); 6 finale: onset at f914.0 (plan f914), button at f1017.92 (plan f1018); last 10 ms -74.2 dBFS.

### Voice minus bed per score section (speech band, while speaking)
| section | frames | level difference dB | median of 400 ms windows | 10th percentile |
|---|---|---|---|---|
| 1 silence | 0-88 | 13.19 | 11.67 | 7.22 |
| 2 theme | 88-252 | 7.85 | 8.19 | 2.28 |
| 3 mystery | 252-681 | 8.35 | 7.47 | 1.72 |
| 4 lullaby | 681-841 | 8.46 | 7.79 | 4.51 |
| 5 runup | 841-914 | 7.46 | 3.67 | -1.5 |
| 6 finale | 914-1028 | 7.5 | 7.02 | -0.42 |

### Voice minus bed per narration line (speech band, while speaking)
| line | frames | level difference dB | text |
|---|---|---|---|
| 1 | 0-85 | 13.19 | Quicksand can't swallow you. Gus is stuck in it anyway. |
| 2 | 89-154 | 8.93 | He's waist deep, and sure he's going under. |
| 3 | 158-249 | 7.16 | His wife grabs his arms and pulls. He doesn't budge. |
| 4 | 253-396 | 8.26 | You see, quicksand is sand soaked with water. Cup for cup, it weighs t |
| 5 | 400-479 | 8.5 | So you float in it like a cork, and stop at the waist. |
| 6 | 483-592 | 8.02 | The trap is down below. The sand has packed tight around his legs. |
| 7 | 595-678 | 8.68 | To yank one foot out fast, she'd have to lift a car. |
| 8 | 682-762 | 9.24 | So Gus stops pulling, and wiggles his legs, slowly. |
| 9 | 766-838 | 7.68 | Water seeps back in, and the sand lets go. |
| 10 | 842-911 | 7.46 | He leans back, and floats up like a pool toy. |
| 11 | 915-1013 | 7.5 | So quicksand can't swallow Gus. It only kept his slippers. |

### Onset of every event in the SFX stem
err = detected onset minus the frame in shots.json, in frames. matched = cross-correlation with the cue rendered alone + its 10 % rise; blind = first strong band-energy rise within 3 frames (snr = largest rise over the local median; under 5 = not resolved). alive = share of the event's energy that sounds before the next dead cut or the end of the film.

| frame | event | matched onset | err | lag samples | blind onset | err | snr | alive |
|---|---|---|---|---|---|---|---|---|
| 0 | splat | 0.0 | +0.00 | 1 | -0.16 | -0.16 | 46.7 | 1.00 |
| 0-157 | amb_ocean_night | 0.1 | +0.10 | 2 | -0.16 | -0.16 | 40.8 | 1.00 |
| 0-88 | bubbling | 0.02 | +0.02 | 1 | -0.16 | -0.16 | 39.8 | 1.00 |
| 16 | oof | 16.07 | +0.07 | 2 | 16.1 | +0.10 | 7.1 | 1.00 |
| 45 | whoosh | 44.89 | -0.11 | 2 | 45.62 | +0.62 | 5.3 | 1.00 |
| 56 | oof | 56.04 | +0.04 | 2 | 56.18 | +0.18 | 5.9 | 1.00 |
| 70 | thud | 70.0 | +0.00 | 2 | 69.92 | -0.08 | 14.8 | 1.00 |
| 92 | drip | 92.0 | +0.00 | 1 | 91.94 | -0.06 | 33.1 | 1.00 |
| 121 | pop | 121.0 | +0.00 | 1 | 120.98 | -0.02 | 18.3 | 1.00 |
| 142 | gulp | 142.01 | +0.01 | -4 | 139.82 | -2.18 | 8.4 | 1.00 |
| 157-252 | amb_garden | 157.04 | +0.04 | 1 | - | - | 2.6 | 1.00 |
| 168 | push_whoosh | 168.01 | +0.01 | 2 | 167.96 | -0.04 | 6.4 | 1.00 |
| 200 | oof | 200.08 | +0.08 | 2 | 200.0 | +0.00 | 8.2 | 1.00 |
| 206 | squeak | 206.09 | +0.09 | 2 | 206.36 | +0.36 | 5.7 | 1.00 |
| 222 | boing | 222.01 | +0.01 | 1 | 221.96 | -0.04 | 11.8 | 1.00 |
| 236 | thud | 236.0 | +0.00 | 2 | 235.94 | -0.06 | 14.4 | 1.00 |
| 252 | whoosh | 252.03 | +0.03 | 2 | 252.08 | +0.08 | 14.5 | 1.00 |
| 280 | pop | 280.0 | +0.00 | 1 | 279.86 | -0.14 | 999.0 | 1.00 |
| 306 | drip | 306.0 | +0.00 | 1 | 305.84 | -0.16 | 999.0 | 1.00 |
| 331 | pop | 331.0 | +0.00 | 1 | 330.86 | -0.14 | 999.0 | 1.00 |
| 341 | pop | 341.0 | +0.00 | 1 | 340.88 | -0.12 | 999.0 | 1.00 |
| 367 | thud | 367.0 | +0.00 | 2 | 366.86 | -0.14 | 999.0 | 1.00 |
| 399 | whoosh | 398.94 | -0.06 | 2 | 398.66 | -0.34 | 49.4 | 1.00 |
| 405-420 | slide_whistle_up | 405.03 | +0.03 | 1 | 403.16 | -1.84 | 294.2 | 1.00 |
| 424 | cork_pop | 424.0 | +0.00 | 1 | 423.86 | -0.14 | 331.5 | 1.00 |
| 463 | ting | 463.0 | +0.00 | 2 | 462.86 | -0.14 | 999.0 | 1.00 |
| 496-520 | slide_whistle_down | 496.03 | +0.03 | 1 | 495.92 | -0.08 | 999.0 | 1.00 |
| 545 | thud | 545.0 | +0.00 | 2 | 544.88 | -0.12 | 999.0 | 1.00 |
| 556 | squeak | 556.09 | +0.09 | 2 | 555.98 | -0.02 | 999.0 | 1.00 |
| 595 | oof | 595.04 | +0.04 | 1 | 594.92 | -0.08 | 999.0 | 1.00 |
| 597 | arrow_pop | 597.0 | +0.00 | 1 | 597.02 | +0.02 | 999.0 | 1.00 |
| 623 | thud | 623.0 | +0.00 | 2 | 622.82 | -0.18 | 148.6 | 1.00 |
| 642 | whoosh | 642.01 | +0.01 | 2 | 641.66 | -0.34 | 47.0 | 1.00 |
| 655 | oof | 655.07 | +0.07 | 2 | 655.04 | +0.04 | 24.1 | 1.00 |
| 663 | car_horn | 663.03 | +0.03 | 1 | 663.08 | +0.08 | 17.6 | 1.00 |
| 681-765 | amb_ocean_night | 681.09 | +0.09 | 1 | 680.96 | -0.04 | 19.2 | 1.00 |
| 689 | ting | 689.0 | +0.00 | 2 | 689.0 | +0.00 | 42.7 | 1.00 |
| 722 | squeak | 722.09 | +0.09 | 2 | 722.24 | +0.24 | 9.1 | 1.00 |
| 737 | squeak | 737.09 | +0.09 | 2 | 737.24 | +0.24 | 9.5 | 1.00 |
| 752 | drip | 752.0 | +0.00 | 1 | 751.94 | -0.06 | 37.6 | 1.00 |
| 765-841 | bubbling | 765.01 | +0.01 | 1 | 763.7 | -1.30 | 13.2 | 1.00 |
| 771 | drip | 771.0 | +0.00 | 1 | 768.98 | -2.02 | 65.3 | 1.00 |
| 781 | drip | 781.0 | +0.00 | 1 | 780.86 | -0.14 | 66.2 | 1.00 |
| 790 | drip | 790.0 | +0.00 | 1 | 789.86 | -0.14 | 59.7 | 1.00 |
| 805 | power_down | 805.04 | +0.04 | 1 | 804.92 | -0.08 | 31.5 | 1.00 |
| 825 | cork_pop | 825.0 | +0.00 | 1 | 824.9 | -0.10 | 24.9 | 1.00 |
| 841-973 | amb_ocean_night | 841.06 | +0.06 | 2 | 838.4 | -2.60 | 10.9 | 1.00 |
| 842 | whoosh | 842.0 | +0.00 | 2 | 842.3 | +0.30 | 6.1 | 1.00 |
| 865-885 | slide_whistle_up | 865.03 | +0.03 | 1 | 865.04 | +0.04 | 13.8 | 1.00 |
| 897 | squeak | 897.09 | +0.09 | 2 | 897.2 | +0.20 | 9.6 | 1.00 |
| 933 | ding | 933.0 | +0.00 | 1 | 932.96 | -0.04 | 38.5 | 1.00 |
| 954 | question_blip | 954.01 | +0.01 | 1 | 954.02 | +0.02 | 13.5 | 1.00 |
| 973 | whoosh | 972.99 | -0.01 | 2 | 973.16 | +0.16 | 7.5 | 1.00 |
| 996 | pop | 996.0 | +0.00 | 1 | 995.84 | -0.16 | 541.0 | 1.00 |

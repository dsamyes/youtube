# roller-coaster-loop - soundtrack cue sheet

Written by `engine/toon/audio/build.py` from `shots.json`, `voice/` and `audio/score.json`; do not edit, rebuild. All sound is original and synthesized in numpy/scipy (no samples). The manual is `engine/toon/audio/README.md`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch); the master limiter is the only dynamics.

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 1,673,600 samples = 1046 frames at 30 fps = 34.867 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems with the mix's master gain and limiter gain (they sum to the mix) |
| `cues.md` | this sheet (the verification block at the end is written by the checks) |
| `verify.json` | every measurement and the result of every check, as data |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 1.2 LU, max momentary -9.8 LUFS, max short-term -13.1 LUFS
- Stems: voice -14.3 LUFS, music -23.8 LUFS, sfx -31.2 LUFS (master gain +5.39 dB on everything; the voice file itself is -18.9 LUFS)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 5.81 dB, active (>0.1 dB) on 27.13 % of samples, >0.5 dB on 14.66 %, >3 dB on 1.759 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.0 LUFS
  Loudness range:
    LRA:         1.2 LU
    Threshold: -34.1 LUFS
    LRA low:   -14.7 LUFS
    LRA high:  -13.5 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section | frames | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| 1 theme | 0-309 | -14.2 | -23.0 | -31.5 | -22.4 | 8.2 | 8.4 | 3.5 |
| 2 mystery | 309-493 | -14.3 | -25.2 | -31.7 | -24.4 | 10.1 | 10.2 | 5.8 |
| 3 silence | 493-572 | -14.0 | -56.0 | -29.2 | -29.2 | 15.2 | 15.8 | 11.0 |
| 4 theme | 572-670 | -13.9 | -22.7 | -29.2 | -21.9 | 8.0 | 7.5 | 3.5 |
| 5 mystery | 670-840 | -14.7 | -25.7 | -31.0 | -24.7 | 10.0 | 10.3 | 5.9 |
| 6 finale | 840-1046 | -14.3 | -23.2 | -33.0 | -22.8 | 8.5 | 8.4 | 4.9 |

## Music map (key G major, plan tempo 132 bpm, tune "hop", seed 3011)
The tune: `G- D E G- B A | A- E G F#- D | G A B- G E F# D | G-`. Music level per section, LU under the voice (after a -3 dB speech duck keyed from words.json): 1 theme -9.5, 2 mystery -11.5, 4 theme -9.5, 5 mystery -11.5, 6 finale -9.5. Applied section gains (dB): 1 theme -8.2, 2 mystery -10.2, 3 silence -7.0, 4 theme -7.0, 5 mystery -10.8, 6 finale -11.3.

| frame | time s | music |
|---|---|---|
| 0.0 | 0.00 | THEME: G major, swung, 139.8 bpm, 6 bars; clarinet tune, pizzicato boom-chick, brushes |
| 154.5 | 5.15 | theme bar 4: the tune lands on the home note, 'pom-pom' answer on beats 3 and 4 |
| 206.0 | 6.87 | second statement: tune doubled by marimba and glockenspiel |
| 283.2 | 9.44 | stop chord (dominant seventh): the band leaves the next two beats to the sound effects, vibes ring |
| 309.0 | 10.30 | MYSTERY: the tune at half speed in E minor (vibes), tick-tock woodblock + pizzicato, 157 bpm felt in two; soft |
| 401.0 | 13.37 | answering phrase a step higher |
| 447.0 | 14.90 | half cadence: the tick-tock slows and stops |
| 493.0 | 16.43 | (no music: silence, the ring before it is choked) |
| 572.0 | 19.07 | THEME: G major, swung, 146.9 bpm, 2 bars; clarinet tune, pizzicato boom-chick, brushes |
| 670.0 | 22.33 | MYSTERY: the tune at half speed in E minor (vibes), tick-tock woodblock + pizzicato, 169 bpm felt in two; soft |
| 755.0 | 25.17 | answering phrase a step higher |
| 797.5 | 26.58 | half cadence: the tick-tock slows and stops |
| 840.0 | 28.00 | FINALE: the tune comes home, G major, warm and a little faster (165.3 bpm): clarinet + glock + marimba, soft horns, pad |
| 1014.2 | 33.81 | tag: tutti home chord ('ta-da'), one low pizzicato dominant ... |
| 1036.0 | 34.53 | BUTTON: final home chord (pizzicato, marimba, glock, clarinet, soft timpani, triangle), choked to silence by the last frame |

## SFX cues (every event of shots.json, in frame order)
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive -6 dB (standard mix rule). BEDS are integrated loudness, not reduced. Both are then ducked -2 dB while the narrator speaks. 'mix LUFS' = the cue's level in the final mix before that duck (voice stem = -14.3 LUFS integrated). Reverb by place: aside = open, garden = open, loop = open, ride = open. No dead cuts.

| # | frame | to | time s | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 570 | 0.000 | amb_wind (bed) | wind: gusts with a wandering howl | -22.0 | -22.0 | -35.5 | +0.00 |
| 2 | 0 |  | 0.000 | whoosh_big | big deep whoosh (air band diving from bright to dark + sub swell): the car sweeps over the top of the loop | -2.0 | -8.0 | -21.5 | +0.00 |
| 3 | 16 |  | 0.533 | oof | 'oh': Gus yelps, upside down | -6.0 | -12.0 | -25.5 | +0.00 |
| 4 | 73 |  | 2.433 | crowd_gasp | crowd gasp: Gus screams | -6.0 | -12.0 | -25.5 | +0.00 |
| 5 | 105 |  | 3.500 | whoosh | quick whoosh (ease-out burst): cut to the whole loop | -10.0 | -16.0 | -29.5 | +0.00 |
| 6 | 111 |  | 3.700 | arrow_pop | card pops in: pop + tiny D6 blip | -8.0 | -14.0 | -27.5 | +0.00 |
| 7 | 135 | 160 | 4.500 | decel_whoosh | slowing down: air band + faint tone sinking in pitch and level | -10.0 | -16.0 | -29.5 | +0.00 |
| 8 | 180 |  | 6.000 | whoosh | quick whoosh (ease-out burst): cut to his wife | -10.0 | -16.0 | -29.5 | +0.00 |
| 9 | 195 |  | 6.500 | gulp | cartoon gulp: she sips her soda | -7.0 | -13.0 | -26.5 | +0.00 |
| 10 | 236 |  | 7.867 | twinkle | sparkle run of five tiny bells: the upside-down cup: not a drop | -9.0 | -15.0 | -28.5 | +0.00 |
| 11 | 257 |  | 8.567 | question_blip | '?': two soft blips, the second one bending up like a question (A5, C#6 -> E6) | -7.0 | -13.0 | -26.5 | +0.00 |
| 12 | 281 |  | 9.367 | pop | small bright pop: he pats his own chest | -8.0 | -14.0 | -27.5 | +0.00 |
| 13 | 293 |  | 9.767 | ting | triangle 'ting' (1568 Hz): not even Gus | -9.0 | -15.0 | -28.5 | +0.00 |
| 14 | 309 |  | 10.300 | whoosh | quick whoosh (ease-out burst): cut to the diagram | -10.0 | -16.0 | -29.5 | +0.00 |
| 15 | 343 |  | 11.433 | zip | 'zwip' pass-by: the ghost train flies straight on | -7.0 | -13.0 | -26.5 | +0.00 |
| 16 | 395 |  | 13.167 | arrow_pop | card pops in: pop + tiny D6 blip | -8.0 | -14.0 | -27.5 | +0.00 |
| 17 | 421 |  | 14.033 | whoosh | quick whoosh (ease-out burst): cut close on Gus | -10.0 | -16.0 | -29.5 | +0.00 |
| 18 | 428 |  | 14.267 | pop | small bright pop: the arrow from the seat | -8.0 | -14.0 | -27.5 | +0.00 |
| 19 | 445 |  | 14.833 | thud | heavy soft thud: the seat shoves him | -5.0 | -11.0 | -24.5 | +0.00 |
| 20 | 482 |  | 16.067 | ting | triangle 'ting' (1568 Hz): even at the top | -9.0 | -15.0 | -28.5 | +0.00 |
| 21 | 515 |  | 17.167 | pop | small bright pop: the speedometer pops in | -8.0 | -14.0 | -27.5 | +0.00 |
| 22 | 527 | 538 | 17.567 | slide_whistle_up | slide whistle rising 392 -> 1480 Hz over 11 frames: the needle climbs | -7.0 | -13.0 | -26.5 | +0.00 |
| 23 | 538 |  | 17.933 | timer_ding | kitchen-timer bell, rings about 1 s: twenty miles an hour | -4.0 | -10.0 | -23.5 | -0.15 |
| 24 | 572 |  | 19.067 | whoosh | quick whoosh (ease-out burst): cut to the hill | -10.0 | -16.0 | -29.5 | +0.00 |
| 25 | 579 |  | 19.300 | ding | friendly two-bell 'ding': the bicycle bell | -7.0 | -13.0 | -26.5 | +0.00 |
| 26 | 590 | 618 | 19.667 | timer_ticks | egg timer: 9 tick-tocks, one every 3.5 frames, last one on f618 | -14.0 | -20.0 | -33.5 | -0.15 |
| 27 | 621 | 755 | 20.700 | amb_wind (bed) | wind: gusts with a wandering howl | -22.0 | -22.0 | -35.5 | +0.00 |
| 28 | 633 |  | 21.100 | whoosh_big | big deep whoosh (air band diving from bright to dark + sub swell): the train whips over the top | -2.0 | -8.0 | -21.5 | +0.00 |
| 29 | 642 |  | 21.400 | flip_blip | flip: two-note 'bi-dup' (G6, D6) + a flick of air | -8.0 | -14.0 | -27.5 | +0.00 |
| 30 | 670 |  | 22.333 | whoosh | quick whoosh (ease-out burst): cut to the two of them | -10.0 | -16.0 | -29.5 | +0.00 |
| 31 | 707 |  | 23.567 | pop | small bright pop: the arrow from the seat | -8.0 | -14.0 | -27.5 | +0.00 |
| 32 | 716 |  | 23.867 | thud | heavy soft thud: the seat pushes him | -5.0 | -11.0 | -24.5 | +0.00 |
| 33 | 757 |  | 25.233 | whoosh | quick whoosh (ease-out burst): cut to the living room | -10.0 | -16.0 | -29.5 | +0.00 |
| 34 | 765 |  | 25.500 | boing | spring 'boing': he drops into the couch | -5.0 | -11.0 | -24.5 | +0.00 |
| 35 | 792 | 840 | 26.400 | amb_wind (bed) | wind: gusts with a wandering howl | -22.0 | -22.0 | -35.5 | +0.00 |
| 36 | 795 |  | 26.500 | twinkle | sparkle run of five tiny bells: the harness glints | -9.0 | -15.0 | -28.5 | +0.00 |
| 37 | 826 |  | 27.533 | click | click: he tugs the harness, it holds | -11.0 | -17.0 | -30.5 | +0.00 |
| 38 | 840 | 1046 | 28.000 | amb_garden (bed) | garden air: light breeze, sparrows | -25.0 | -25.0 | -38.5 | +0.00 |
| 39 | 879 |  | 29.300 | whoosh | quick whoosh (ease-out burst): the bucket goes over her head | -10.0 | -16.0 | -29.5 | +0.00 |
| 40 | 899 |  | 29.967 | whoosh | quick whoosh (ease-out burst): second turn | -10.0 | -16.0 | -29.5 | +0.00 |
| 41 | 919 |  | 30.633 | whoosh | quick whoosh (ease-out burst): third turn | -10.0 | -16.0 | -29.5 | +0.00 |
| 42 | 939 |  | 31.300 | whoosh | quick whoosh (ease-out burst): fourth turn | -10.0 | -16.0 | -29.5 | +0.00 |
| 43 | 959 |  | 31.967 | twinkle | sparkle run of five tiny bells: she is dry | -9.0 | -15.0 | -28.5 | +0.00 |
| 44 | 993 | 1012 | 33.100 | slide_whistle_up_slowing | slide whistle rising 587 -> 1568 Hz, slower and slower, fading to nothing by f1012 | -9.0 | -15.0 | -28.5 | +0.00 |
| 45 | 1018 |  | 33.933 | splash | plop + bubbles: the water lands on Gus | -5.0 | -11.0 | -24.5 | +0.00 |

## Verification (measured from the written WAV files; nobody listened)
- **Result: all checks passed**
  - note: the blind onset detector hears these events early or late, usually because a louder sound starts within 3 frames of them: gulp@195 -1.12 (snr 9.5)
- Files: `mix.wav` 1,673,600 samples, 48000 Hz, 2 ch, 24-bit, peak -1.21 dBFS, 0 clipped; `stem_voice.wav` 1,673,600 samples, 48000 Hz, 2 ch, 24-bit, peak -0.87 dBFS, 0 clipped; `stem_music.wav` 1,673,600 samples, 48000 Hz, 2 ch, 24-bit, peak -8.8 dBFS, 0 clipped; `stem_sfx.wav` 1,673,600 samples, 48000 Hz, 2 ch, 24-bit, peak -7.83 dBFS, 0 clipped
- Loudness of `mix.wav`: **-14.01 LUFS** integrated, true peak **-1.2 dBTP** (sample peak -1.21 dBFS), LRA 1.19 LU, max momentary -9.82 LUFS. Stems minus mix: -126.6 dB.
- Event onsets in `stem_sfx.wav` (45 events, tolerance 1 frame): matched 45/45 within tolerance (largest error 0.53 frame, largest lag 93 samples); blind band-flux detector resolved 44 of them, 43 within tolerance (largest error 1.12 frame). Not resolved blind (soft starts under louder sounds, placement confirmed by the matched test): amb_garden@840.
- Voice minus bed (music + sfx) in 300-3000 Hz while the narrator speaks: **8.25 dB** over 28.09 s of speech (400 ms windows: median 7.36, 10th percentile 1.57, 90th 12.88 dB). Minimum 6 dB overall, 4 dB per section.
- Silence gaps longer than 0.5 s (50 ms RMS): mix under -50 dBFS: none; score under -60 dBFS (frames): 494.7-571.8 (intended: the 'silence' sections); unintended: none; bed (music + sfx) under -60 dBFS: none.
- Spectrum of the mix: DC -67.7 dBFS, below 20 Hz -42.1 dB, above 12 kHz -45.0 dB of the total energy, centroid 823 Hz. Bands (dB of total): 0-20 Hz -42.1, 20-60 Hz -29.8, 60-300 Hz -3.8, 300-3000 Hz -3.0, 3000-8000 Hz -11.2, 8000-12000 Hz -24.1, 12000-16000 Hz -45.1, 16000-24000 Hz -68.3.
- Score landmarks: first sound at f0.0; 1 theme: onset at f0.0 (plan f0); 2 mystery: onset at f308.84 (plan f309); 3 silence f493-572: -240.0 dBFS; 4 theme: onset at f571.92 (plan f572); 5 mystery: onset at f669.98 (plan f670); 6 finale: onset at f839.96 (plan f840), button at f1035.86 (plan f1036); last 10 ms -78.2 dBFS.

### Voice minus bed per score section (speech band, while speaking)
| section | frames | level difference dB | median of 400 ms windows | 10th percentile |
|---|---|---|---|---|
| 1 theme | 0-309 | 7.48 | 6.57 | 0.68 |
| 2 mystery | 309-493 | 8.55 | 7.88 | 1.69 |
| 3 silence | 493-572 | 14.67 | 14.89 | 6.93 |
| 4 theme | 572-670 | 7.39 | 6.58 | 2.19 |
| 5 mystery | 670-840 | 9.17 | 7.65 | 0.99 |
| 6 finale | 840-1046 | 7.83 | 6.14 | 1.46 |

### Voice minus bed per narration line (speech band, while speaking)
| line | frames | level difference dB | text |
|---|---|---|---|
| 1 | 0-103 | 8.09 | You can't fall out of a roller coaster loop. Gus screams anyway. |
| 2 | 107-218 | 7.66 | He's upside down, high over the fairground. His wife sips her soda. |
| 3 | 222-307 | 6.7 | Not a drop spills. Nothing falls. Not even Gus. |
| 4 | 311-492 | 8.55 | You see, the train wants to fly straight on. The track bends it round, |
| 5 | 495-569 | 14.67 | And up there, it only takes twenty miles an hour. |
| 6 | 572-619 | 8.14 | That's a bike rolling down a hill. |
| 7 | 623-790 | 7.93 | Gus is going faster. So upside down, his seat pushes him almost as har |
| 8 | 793-839 | 10.17 | The harness is just the backup. |
| 9 | 842-972 | 7.73 | It's the bucket trick. Swing a bucket of water over your head, fast, a |
| 10 | 975-1031 | 8.05 | At home, Gus tries it. Too slow. |

### Onset of every event in the SFX stem
err = detected onset minus the frame in shots.json, in frames. matched = cross-correlation with the cue rendered alone + its 10 % rise; blind = first strong band-energy rise within 3 frames (snr = largest rise over the local median; under 5 = not resolved). alive = share of the event's energy that sounds before the next dead cut or the end of the film.

| frame | event | matched onset | err | lag samples | blind onset | err | snr | alive |
|---|---|---|---|---|---|---|---|---|
| 0 | whoosh_big | -0.43 | -0.43 | 1 | -0.16 | -0.16 | 66.1 | 1.00 |
| 0-570 | amb_wind | 0.02 | +0.02 | -1 | -0.16 | -0.16 | 21.2 | 1.00 |
| 16 | oof | 16.07 | +0.07 | 2 | 16.04 | +0.04 | 5.9 | 1.00 |
| 73 | crowd_gasp | 73.13 | +0.13 | 2 | 72.86 | -0.14 | 8.1 | 1.00 |
| 105 | whoosh | 105.04 | +0.04 | 2 | 105.02 | +0.02 | 10.9 | 1.00 |
| 111 | arrow_pop | 111.0 | +0.00 | 1 | 111.02 | +0.02 | 9.6 | 1.00 |
| 135-160 | decel_whoosh | 135.06 | +0.06 | 1 | 135.02 | +0.02 | 16.3 | 1.00 |
| 180 | whoosh | 179.93 | -0.07 | 2 | 179.96 | -0.04 | 9.7 | 1.00 |
| 195 | gulp | 195.02 | +0.02 | -4 | 193.88 | -1.12 | 9.5 | 1.00 |
| 236 | twinkle | 236.01 | +0.01 | 2 | 235.94 | -0.06 | 999.0 | 1.00 |
| 257 | question_blip | 257.01 | +0.01 | 1 | 256.94 | -0.06 | 30.1 | 1.00 |
| 281 | pop | 281.0 | +0.00 | 1 | 280.88 | -0.12 | 23.1 | 1.00 |
| 293 | ting | 293.0 | +0.00 | 2 | 292.88 | -0.12 | 171.0 | 1.00 |
| 309 | whoosh | 309.02 | +0.02 | 2 | 309.08 | +0.08 | 9.3 | 1.00 |
| 343 | zip | 342.64 | -0.36 | 1 | 342.8 | -0.20 | 14.0 | 1.00 |
| 395 | arrow_pop | 395.0 | +0.00 | 1 | 394.94 | -0.06 | 21.5 | 1.00 |
| 421 | whoosh | 420.85 | -0.15 | 2 | 420.92 | -0.08 | 8.2 | 1.00 |
| 428 | pop | 428.0 | +0.00 | 1 | 428.0 | +0.00 | 13.1 | 1.00 |
| 445 | thud | 445.0 | +0.00 | 2 | 444.86 | -0.14 | 16.3 | 1.00 |
| 482 | ting | 482.0 | +0.00 | 2 | 481.88 | -0.12 | 278.9 | 1.00 |
| 515 | pop | 515.0 | +0.00 | 1 | 515.0 | -0.00 | 21.3 | 1.00 |
| 527-538 | slide_whistle_up | 527.02 | +0.02 | 1 | 526.22 | -0.78 | 9.6 | 1.00 |
| 538 | timer_ding | 538.06 | +0.06 | 93 | 537.86 | -0.14 | 48.5 | 1.00 |
| 572 | whoosh | 571.92 | -0.08 | 2 | 571.82 | -0.18 | 15.3 | 1.00 |
| 579 | ding | 579.0 | +0.00 | 1 | 578.96 | -0.04 | 98.7 | 1.00 |
| 590-618 | timer_ticks | 590.0 | +0.00 | 2 | 589.88 | -0.12 | 49.3 | 1.00 |
| 621-755 | amb_wind | 621.14 | +0.14 | -2 | 621.08 | +0.08 | 8.1 | 1.00 |
| 633 | whoosh_big | 632.47 | -0.53 | 1 | 632.36 | -0.64 | 30.6 | 1.00 |
| 642 | flip_blip | 642.0 | +0.00 | 1 | 641.9 | -0.10 | 89.2 | 1.00 |
| 670 | whoosh | 669.93 | -0.07 | 2 | 670.04 | +0.04 | 9.1 | 1.00 |
| 707 | pop | 707.0 | +0.00 | 1 | 706.94 | -0.06 | 22.3 | 1.00 |
| 716 | thud | 716.0 | +0.00 | 2 | 715.88 | -0.12 | 16.4 | 1.00 |
| 757 | whoosh | 757.08 | +0.08 | 2 | 756.86 | -0.14 | 21.0 | 1.00 |
| 765 | boing | 765.02 | +0.02 | 1 | 764.9 | -0.10 | 15.0 | 1.00 |
| 792-840 | amb_wind | 792.08 | +0.08 | 0 | 791.9 | -0.10 | 19.4 | 1.00 |
| 795 | twinkle | 795.01 | +0.01 | 2 | 794.96 | -0.04 | 999.0 | 1.00 |
| 826 | click | 826.0 | +0.00 | 2 | 825.86 | -0.14 | 32.9 | 1.00 |
| 840-1046 | amb_garden | 840.07 | +0.07 | 1 | - | - | 2.7 | 1.00 |
| 879 | whoosh | 879.08 | +0.08 | 2 | 879.32 | +0.32 | 7.8 | 1.00 |
| 899 | whoosh | 899.07 | +0.07 | 2 | 899.06 | +0.06 | 7.0 | 1.00 |
| 919 | whoosh | 919.0 | -0.00 | 2 | 918.92 | -0.08 | 9.8 | 1.00 |
| 939 | whoosh | 939.06 | +0.06 | 2 | 939.08 | +0.08 | 9.4 | 1.00 |
| 959 | twinkle | 959.01 | +0.01 | 2 | 958.94 | -0.06 | 999.0 | 1.00 |
| 993-1012 | slide_whistle_up_slowing | 993.02 | +0.02 | 1 | 992.18 | -0.82 | 11.3 | 1.00 |
| 1018 | splash | 1018.0 | +0.00 | 1 | 1017.98 | -0.02 | 10.1 | 1.00 |

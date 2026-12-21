# Audio sources

Recordings are CC0 1.0 (public domain) unless the Licence column says CC-BY 4.0, which needs the credit shown here and on the in-game credits screen. All are from Freesound; the authors are credited here.
Each source was the Freesound HQ preview (MP3), so everything below is a re-encode of a lossy file. Every output exists twice, as
Opus in WebM (`.webm`, 64 kbps, played first) and AAC in MP4 (`.m4a`, 64 kbps, fallback). `src/audio.ts` picks one per file with `canPlayType`.

Processing: decoded to 48 kHz, high-passed at 18 Hz (25 Hz for the street), cut at the times below, level-flattened (loops), normalised, encoded.
Loops are made seamless by choosing the start and the length so the head of the loop matches the tail (normalised cross-correlation of the
low-passed signal), then crossfading the tail over the head (the "crossfade" column). Times are seconds in the source file.

| Output file | Source (Freesound) | Author | Licence | Source time range | Notes |
|---|---|---|---|---|---|
| `engine_idle` | [186935](https://freesound.org/s/186935/) diesel idle loop | ReadeOnly | CC0 | 1.125 to 5.744 | loop 4.369 s, crossfade 0.25 s. Firing 28.4 Hz (autocorrelation; the FFT peak at 56.7 Hz is its 2nd harmonic) |
| `engine_low` | [451373](https://freesound.org/s/451373/) "diesel engine" recorded in India | kyles | CC0 | 190.125 to 195.379 | loop 4.954 s, crossfade 0.3 s. Steady stretch 189 to 197 s. Firing 42.3 Hz |
| `engine_mid` | [451373](https://freesound.org/s/451373/) | kyles | CC0 | 269.450 to 274.851 | loop 5.101 s, crossfade 0.3 s. Steady stretch 269 to 277 s. Firing 54.3 Hz (FFT 54.0, autocorrelation 54.6) |
| `engine_high` | [637914](https://freesound.org/s/637914/) truck uphill, sustained rev | kyles | CC0 | 5.552 to 10.460 | loop 4.660 s, crossfade 0.25 s. The loud 5 to 11 s part of a pass-by; pitch holds at 84.7 Hz, level was flattened. Seam correlation only 0.57 (noisy), seam level dip under 1 dB |
| `airbrake_psst` | [504865](https://freesound.org/s/504865/) truck air-brake release | rabbydaw | CC0 | 0.000 to 2.400 | 3 ms fade in, 0.7 s fade out; the idle hum after 2.4 s is dropped |
| `parking_hiss` | [637921](https://freesound.org/s/637921/) truck brake, air release and reversing beeps | kyles | CC0 | 82.95 to 84.35 | high-passed at 2.5 kHz to strip the engine hum and a 1 kHz tone; 0.25 s fade out. The hiss in this file is brief and quiet, so it is the weakest clip |
| `amb_street` | [451524](https://freesound.org/s/451524/) Indian street ambience (rickshaws, trucks, honks) | kyles | CC0 | 59.0 to 72.0 + 75.0 to 91.0 | stereo, 26 s. The two pieces are joined with a 1 s crossfade (skipping a bang near 73 s), then a 2 s equal-power loop seam. Chosen for the least speech-like and least tonal content (see below) |
| `honk_truck` | [451524](https://freesound.org/s/451524/) | kyles | CC0 | 47.2 to 48.6 | harmonic stack near 775 Hz; high-passed at 300 Hz, 40 ms in, 120 ms out |
| `honk_beep` | [451524](https://freesound.org/s/451524/) | kyles | CC0 | 105.3 to 106.55 | two short beeps, fundamental near 485 Hz |
| `honk_two` | [451524](https://freesound.org/s/451524/) | kyles | CC0 | 116.95 to 117.95 | low two-tone horn, fundamental near 680 Hz |
| `honk_horn` | [451524](https://freesound.org/s/451524/) | kyles | CC0 | 137.45 to 138.4 | single horn, fundamental near 700 Hz |
| `horn_air` | [131930](https://freesound.org/s/131930/) Industrial Air Horn (air horn on an oil rig, Alberta) | mcpable | CC0 | 0.28 to 2.05 | Held horn. Loop 0.27 to 1.663 s of the file (found by correlation, 150 ms crossfade). The one non-South-Asian, non-truck horn: no CC0 deep air horn from India was found |
| `horn_pressure` | [451697](https://freesound.org/s/451697/) school bus truck int horn honk | kyles | CC0 | 3.62 to 6.30 | Held horn: a long steady blast. Loop 0.48 to 1.930 s. Recorded in the US or the Middle East, not India |
| `horn_bus` | [403981](https://freesound.org/s/403981/) Bus horn long (Kozhikode, Kerala, India) | arundasstp | CC-BY 4.0 | 0.55 to 3.40 | Held horn. Source is 16 kHz, so it is band-limited. Loop 0.40 to 2.498 s. Credit: "Bus horn long" by arundasstp, CC-BY 4.0 |
| `horn_musical` | [508540](https://freesound.org/s/508540/) -03 SE 4CH ATMO BUS sleeper melodic funny horn (India) | SoundEnsemble (Piotrek Zyla) | CC0 | 2.10 to 5.80 | Real multi-note horn of an Indian sleeper bus, recorded from inside the bus. High-passed at 350 Hz and run through a downward expander (gaps between notes drop 18 dB; the notes sit about 24 dB above the gaps in the built file). The tune is **unidentified** (nobody has listened): the owner has to check it is not a recognisable song. Plays whole, repeats while the key is held |
| `horn_cucaracha` | [388276](https://freesound.org/s/388276/) La cucaracha car Horn | csnmedia | CC0 | 0.00 to 2.75 | A car horn playing La Cucaracha (a traditional folk tune). Plays whole, repeats while held |
| `horn_telolet` | [371450](https://freesound.org/s/371450/) Klakson Telolet (Indonesian Big Bus Custom Horn), Sragen, Java | redafs | CC0 | 0.28 to 3.65 | A bus tune horn from Indonesia, not South Asia; the tune is unidentified. Plays whole, repeats while held |
| `relay_on`, `relay_off` | [629304](https://freesound.org/s/629304/) Indicator on and off | greatsoundstube | CC0 | 0.22 to 0.42 (on), 7.88 to 8.08 (off) | The two relay clicks; high-passed at 300 Hz |
| `sfx_cow` | [867553](https://freesound.org/s/867553/) COW_MOO | calebmills99 | CC0 | 0.00 to 2.15 | The `moose` hazard |
| `amb_rickshaw` | [121886](https://freesound.org/s/121886/) IND_RICKSHAW_TAILPIPE_ENGINE_RUN (Mumbai) | StephenSaldanha | CC-BY 4.0 | 2.1 to 5.2 | Auto-rickshaw putter, 0.5 s fades; played with a pan sweep as a pass-by. Credit: "IND_RICKSHAW_TAILPIPE_ENGINE_RUN" by StephenSaldanha, CC-BY 4.0 |
| `amb_bullet` | [158738](https://freesound.org/s/158738/) BulletJuneEdited192012 (Royal Enfield Bullet built in India, idling) | Calcuttan | CC-BY 4.0 | 8.0 to 11.2 | Motorcycle idle, 0.5 s fades; played with a pan sweep. Credit: "BulletJuneEdited192012" by Calcuttan, CC-BY 4.0 |
| `sfx_crash` | [592388](https://freesound.org/s/592388/) Car Crash (with Glass) | magnuswaker | CC0 | 0.00 to 1.70 | Collision (made from PC side-panels falling; judge by ear) |
| `sfx_coin` | [741886](https://freesound.org/s/741886/) Objects, Coin, Snap 9 | quatricise | CC0 | 0.00 to 0.30 | Coin pay-out clink (a coin recording; the Freesound search listed it as CC0) |
| `sfx_chime` | [442943](https://freesound.org/s/442943/) Level Up | qubodup | CC0 | 0.00 to 1.60 | `perfect`, `unlock` (pitched up) and `total` (pitched down). **Not a field recording**: the author made it with VSTs. Kept because no real chime recording was chosen; the owner may want to drop it |
| `sfx_thud` | [403842](https://freesound.org/s/403842/) 20 thud.wav | Alshred | CC0 | 0.15 to 0.70 | Speed-breaker bump (twice, front then rear axle), thunk, slam, dock |
| `rev_beep` | [449081](https://freesound.org/s/449081/) Back Up BEEP Only (construction truck backing up, Tascam DR-07) | Bon_Vivant_Pictures | CC0 | 3.05 to 3.70 | One beep period of a real backup beeper, repeated every 0.65 s while reversing. Replaces the synthesised nursery-tune jingle; no open recording of an Indian reversing jingle was found |

## Loop pitch references (used by `src/audio.ts`)

The game's engine is six cylinders, so the firing frequency is rpm / 20. Measured on the finished loops, not the source stretches. Each loop plays at `playbackRate = rpm / ref`, where `ref = 20 * firing Hz`.

| Loop | Firing Hz | Game rpm it plays unshifted | Crossfade centre rpm |
|---|---|---|---|
| `engine_idle` | 28.4 | 568 | 600 |
| `engine_low` | 42.3 | 846 | 900 |
| `engine_mid` | 54.3 | 1085 | 1250 |
| `engine_high` | 84.7 (42.3 is its half) | 1694 | 1800 |

## Checking by ear

Nobody has listened to these yet; they were picked from measurements (RMS, spectra, a voiced-pitch scan at 90 to 300 Hz, an envelope scan for 3 to 8 Hz syllable rhythm).
Worth a listen: the `amb_street` ranges 59 to 72 s and 75 to 91 s (voices?), the four honk ranges, and the `parking_hiss` range 82.95 to 84.35 s.

## Loudness, loops and the tool

All of the clips from `horn_air` down were cut, looped and levelled by `tools/make-audio.mjs` (settings in `tools/audio-clips.src.json`, results incl. loop points in `tools/audio-clips.json`). Target: **-14 LUFS integrated (EBU R128), peak at most -1.5 dBFS**, matching the existing honks (-12.4 to -15.1 LUFS; `airbrake_psst` -19.2 and `engine_*` about -20 sit lower on purpose). Clips under 0.4 s (relay, coin, thud, rev_beep) are set by peak instead. The three held horns carry a baked loop (see the tool's header): the loop end is crossfaded over the 150 ms before the loop start, 120 ms of the loop head follow the loop end, and `src/audio.ts` loops between the `ls` and `le` times it lists. Seams were measured on the decoded WebM and M4A: the step across the loop seam is at most 1.8 times a typical sample step, and the level 50 ms before and after the seam differs by about 1 dB. Nobody has listened to any of it.

New files, both formats: 572 KB (webm + m4a). Measured on the built files (integrated LUFS, gain applied, peak limit hit):

| Clip | LUFS | Gain dB | Peak-limited |
|---|---|---|---|
| horn_air / pressure / bus | -14.0 / -14.4 / -14.0 | -0.8 / +2.2 / +1.9 | no / yes / no |
| horn_musical / cucaracha / telolet | -14.3 / -14.0 / -14.0 | +16.3 / -4.2 / -7.0 | yes / no / no |
| sfx_cow, sfx_crash, sfx_chime | -15.0, -16.2, -19.3 | +8.5, -3.6, -6.9 | no, yes, no |
| amb_rickshaw, amb_bullet (traffic, quieter on purpose) | -21.0, -18.2 | -2.0, -1.1 | yes, yes |
| rev_beep | -19.2 (peak -8 dBFS) | -2.0 | no |
| relay_on/off, sfx_coin, sfx_thud | peak-set: -4, -6, -6, -2 dBFS | | |

Where a clip is peak-limited it ended up quieter than -14 LUFS.

## Engine per truck class

No new engine recordings. The four engine loops are pitched, filtered and levelled per class (`CLS_VOICE` in `src/audio.ts`): tempo +6 semitones, high-passed at 150 Hz and brighter; das +2; baara as recorded; trala a little deeper. The rpm crossfade is unchanged.

## Added in the sound2 pass (all via tools/make-audio.mjs; sources in ../CREDITS.md; Freesound licences confirmed on each sound's page)

Small-diesel engine set for the tempo (`engine_s_*`, firing Hz 27.1, 46.5, 59.7, 73.4; refs 542, 930, 1194, 1468 in `src/audio.ts`); mixed sources, so the rungs differ in tone. Effects: `fx_shift` (air chuff), `fx_wastegate` and `fx_turbo` (a spool-up sweep, played once per hard pull-away: no steady turbo-whistle loop was found), `sfx_siren`, `sfx_click`, `sfx_radio`, `sfx_tow`, `sfx_whoosh`. Ambience beds (40 kbps Opus, lazy): wind, road, gravel, birds, crows, dogs, dhaba crowd, kitchen, tractor, auto, bike, bell. The old `amb_rickshaw` / `amb_bullet` one-shots became the `amb_auto` / `amb_bike` loops.
Nobody has listened to any of it. Pre-screened by spectrogram only. Check by ear: `amb_dhaba` and `amb_kitchen` (voices), `sfx_tow` (cut by guess), `sfx_siren` (a generic electronic siren), `fx_*`.
Not found: a gurdwara or gurbani recording (skipped on purpose), an Indian reversing tune (generic beeper kept), a steady turbo whistle, on-load / off-load engine recordings.

## Still synthesised

Nothing. Sounds whose recording has not loaded are silent.

## Tractor engine (tractorfix pass, 18 Dec 2026; via tools/make-audio.mjs, source previews fetched from Freesound)

The three player tractors no longer play the small diesel pitched down; they have their own two-rung set (`tractor` in `src/audio.ts`), both recordings by kyles, CC0, recorded close to a real tractor (Sony PCM-D50 / Tascam / Zoom H2 per the author; the make and place are not stated):

| Output file | Source (Freesound) | Author | Licence | Source time range | Notes |
|---|---|---|---|---|---|
| `tractor_idle` | [637884](https://freesound.org/s/637884/) tractor idle engine motor close2 | kyles | CC0 | 2.0 to 9.0 | Steady 27.5 Hz firing (2nd harmonic 55.5). Loop 0.2 to 7.2708 s of the file, crossfade 0.2 s, high-pass 18 Hz so the idle thump is kept, -20 LUFS. Seam step 0.2 and 1.2 times a typical sample step (WebM, M4A) |
| `tractor_load` | [637882](https://freesound.org/s/637882/) tractor idle accelerate rev to fast speed, drive, ... | kyles | CC0 | 12.0 to 24.0 | The steady fast run (firing 79.5 Hz held), loop 0.3 to 12.0265 s, crossfade 0.2 s, high-pass 18 Hz, -20 LUFS. Seam step 0.2 and 1.2 times typical |

Pitch references in `src/audio.ts`: `ref` 880 for the idle and 2800 for the loaded run, crossfade centres 700 and 1800 game rpm. An Indian 45-55 HP tractor (Swaraj 744 FE, John Deere 5050 D, New Holland 3630: three cylinders, rated 2000-2300 rpm, per tractorjunction.com) fires at rpm / 40, so both loops are played pitched down to land near that (18.7 Hz at the game's 600 rpm idle, 64 Hz at the 2250 rpm governor). `amb_tractor` (the same file as `tractor_idle`) is no longer under the player's engine; it stays as the field and traffic ambience.


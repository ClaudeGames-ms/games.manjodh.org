# Audio sources

Recordings are CC0 1.0 (public domain) unless the Licence column says CC-BY 4.0, which needs the credit shown here and on the in-game credits screen. All are from Freesound, except the three menu sounds at the end (Kenney); the authors are credited here.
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
| `bus_shots`, whistle | [403979](https://freesound.org/s/403979/) Whistle sound from a bus station (India) | arundasstp | CC-BY 4.0 | 0.24 to 1.02 | The conductor's whistle in the bus mode. High-passed three times at 2 kHz to take the bus station out from under it. Credit: "Whistle sound from a bus station" by arundasstp, CC-BY 4.0 |
| `bus_shots`, open and shut | [520753](https://freesound.org/s/520753/) Bus Closing Door | am7 | CC0 | 1.86 to 2.86; 4.20 to 5.80 | The bus's doors. Both from one take of a city bus; not an Indian minibus |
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

## Added in the sound2 pass (all via tools/make-audio.mjs; sources in ../CREDITS.md; Freesound licences confirmed on each sound's page)

Small-diesel idle for the tempo and the forklift (`engine_s_idle`, 27.1 Hz). `engine_s_low`, `_mid` and `_high` were replaced by the van set on 30 Dec 2026 and removed. Effects: `fx_shift` (air chuff), `fx_wastegate` and `fx_turbo` (a spool-up sweep, played once per hard pull-away: no steady turbo-whistle loop was found), `sfx_siren`, `sfx_click`, `sfx_radio`, `sfx_tow`, `sfx_whoosh`. Ambience beds (40 kbps Opus, lazy): wind, road, gravel, birds, crows, dogs, dhaba crowd, kitchen, tractor, auto, bike, bell. The old `amb_rickshaw` / `amb_bullet` one-shots became the `amb_auto` / `amb_bike` loops.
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

Menu sounds, from "Interface Sounds (1.0)" by Kenney, https://kenney.nl/assets/interface-sounds (CC0 1.0, read in the pack's License.txt; pack downloaded from OpenGameArt). Not Freesound previews: the pack holds OGG files.
Lowered 4 dB, padded with a little silence, 48 kHz mono.

| Output file | Source file in the pack | Author | Licence | Notes |
|---|---|---|---|---|
| `ui_move` | click_005 | Kenney | CC0 | The lit line changes. Low-passed at 5 kHz |
| `ui_select` | select_002 | Kenney | CC0 | A line is chosen. Low-passed at 8 kHz |
| `ui_back` | back_002 | Kenney | CC0 | Back, or a locked line. Low-passed at 8 kHz |

## Driving layers and the world, 30 Dec 2026

Built by `tools/make-audio.mjs` from `tools/audio-clips.src.json` (source seconds, filters, loop points); one licence row for each is in `../CREDITS.md`. Every Freesound page was opened and its licence read on that day.

- `engine_pull` ([165168](https://freesound.org/s/165168/)): a lorry pulling hard through a gear, 28.6 to 37.6 s. Its firing note climbs from 63.5 to 85 Hz, measured every 0.7 s; the clip is varisped against that curve so it holds 70 Hz (1400 rpm in the game).
- `road_tyre` ([453589](https://freesound.org/s/453589/)): traffic on a fast road, energy around 1 kHz. Replaces `amb_road` as the tyre sound; `amb_road` has nothing above 250 Hz and stays as the low hum.
- `road_dirt` ([251661](https://freesound.org/s/251661/)): tyres on a gravel road. Replaces `amb_gravel`, which was nearly all below 250 Hz (removed).
- `body_rattle` and the clanks and crashes in `truck_shots` ([455823](https://freesound.org/s/455823/)): inside a nearly empty delivery truck on a bad road, with chains.
- `body_tarp` ([138981](https://freesound.org/s/138981/)), `rim_grind` ([452587](https://freesound.org/s/452587/)), `amb_pump` ([105291](https://freesound.org/s/105291/), a stationary diesel pump, not an Indian one), `amb_crickets` ([482687](https://freesound.org/s/482687/), recorded in India).
- `pass_heavy` ([437499](https://freesound.org/s/437499/)) and `pass_light` ([453589](https://freesound.org/s/453589/)): whole pass-bys; the vehicle is level with the microphone at 3.9 s and 2.62 s, which `src/audio-world.ts` lines up with the game's traffic.
- `truck_shots`: eighteen short sounds in one file; `src/audio-shots.ts` has the times.
- `amb_rain` (BigSoundBank #1293, "Rain on car roof", Joseph Sardin, CC0): rain on sheet metal, heard in the cab and out; `src/weather-sound.ts` sets the level from how hard it rains. Not judged by ear.

Judged by spectrum and level only, not by ear: listen for speech or birds in `road_tyre` and `amb_crickets`, and for the seam of `rim_grind` (1.3 s loop).

## An engine for every vehicle, mud, and the hour, 30 Dec 2026

Built by `tools/make-audio.mjs` from Freesound previews (high-quality MP3; the originals need a sign-in). Every page was opened and carries one licence. **Nobody has listened to any of these**: they were chosen by
their descriptions and checked by measurement (note, level, peaks, loop seams, spectrograms). Notes are firing notes of the finished files; `ref` in `src/audio-engines.ts` is note x 120 / cylinders.

| Files | Source | Author, licence | What it is | Note, Hz |
|---|---|---|---|---|
| `petrol_idle`, `_low`, `_mid` | [234902](https://freesound.org/s/234902/) | deleted_user_1995570, CC0 | a petrol 4x4 of 1965 warming up and driving off | 23.0, 47.0, 65.9 |
| `petrol_high`, `mud_spin` | [675266](https://freesound.org/s/675266/) | craigsmith, CC0 | a petrol car stuck in mud: the engine, and its spinning wheels above 600 Hz | 149.9 |
| `offroad_diesel_idle` | [379914](https://freesound.org/s/379914/) | Alex_hears_things, CC0 | a diesel 4x4 idling | 24.4 |
| `van_low`, `_mid`, `_high` | [425846](https://freesound.org/s/425846/) | Soundholder, CC-BY 3.0 | a turbo-diesel van run up to its limiter and let down | 59.8, 94.9, 142.0 |
| `single_low`, `_high` | [157822](https://freesound.org/s/157822/) | viertelnachvier, CC-BY 4.0 | a one-cylinder farm tractor of 1957 | 9.6, 12.4 |
| `medium_idle`, `_low` | [135208](https://freesound.org/s/135208/) | Syphon64, CC0 | a four-cylinder light truck's diesel | 20.2, 47.0 |
| `mud_squelch` | [207142](https://freesound.org/s/207142/) | ahill86, CC0 | five squelches in mud | |
| `rope_strain` | [145721](https://freesound.org/s/145721/) | Rmutt, CC0 | a mooring rope under load, four takes | |
| `water_splash` | [381698](https://freesound.org/s/381698/) | bengomori, CC0 | a car through a burst water main | |
| `winch_run` | [683806](https://freesound.org/s/683806/) | mpuffenbarger, CC0 | an electric actuator under load; stands in for a winch motor. No vehicle in the game has a winch yet, so it is never fetched | |
| `road_wet` | [555249](https://freesound.org/s/555249/) | Garuda1982, CC-BY 4.0 | a car on a wet country road (birds behind it) | |
| `tyre_howl` | [194438](https://freesound.org/s/194438/) | Zabuhailo, CC-BY 4.0 | the tyres of a big truck stuck and spinning | |
| `amb_dawn` | [690626](https://freesound.org/s/690626/) | Audiobaaz911, CC0 | birds in the north Indian countryside | |
| `amb_hill` | [429048](https://freesound.org/s/429048/) | Calcuttan, CC-BY 4.0 | the dawn chorus in the Himalayan foothills | |
| `amb_river` | [588180](https://freesound.org/s/588180/) | Auxide_Audio, CC0 | a large mountain river | |

Passed over: recordings of a Ludhiana village (861051, 861052, 861055, CC-BY): right place, but so quiet (about -62 dBFS) that the hiss would come up with them. Not found: a recording of a truck's
winch, of an exhaust brake, or of an Indian light truck under load; the big truck tyres in deep mud are a car's.

## An engine for every vehicle, 31 Dec 2026

No two vehicles share an engine recording any more. Cut by `tools/make-audio.mjs`; source seconds and measured notes in `tools/audio-clips.src.json`, credits in `../CREDITS.md`. Each page was opened and its one licence read that day.

- mini bus: `mini_*`, from 505519, a mini bus from inside; the 10-wheeler keeps `medium_*`
- trala: `trala_*`, from idle 435656, another make of heavy lorry; pulls 451935, a semi trailer
- Bhalu: `offroad_diesel_idle`, `hard_*`, from idle 379914 as before, pulls 675226, another old 4x4: no recording held both
- Dhakkad: `pickup_*`, from 443319, 443321, 443322: one V8 turbo diesel pickup, standing and driven past
- Kisan: `kisan_*`, from 34372, a 45 HP tractor of 1972
- Sardar: `tractor_*`, from unchanged
- Shera: `shera_*`, from 406808, a small three-cylinder tractor of the 1980s
- 75 HP tractor (voice `heavy`): `heavy_*`, from 425859, a tractor of about 90 HP
- Faulad, the short diesel 4x4: `faulad_*`, from 240201, one climbing a hill
- Nawab, the long V8 4x4: `nawab_*`, from idle 772826; pulls 760153, a V8 petrol pickup: no open recording of the car itself pulling was found
- Kohinoor, the compact SUV: `kohinoor_*`, all three from 521768 (gecop, CC0), a 1.9 litre turbo diesel car heard from inside: a stand-in, the look-alike's own 1.5 litre engine was not looked for

Horns of their own: `horn_van` (pickup, V8 4x4), `horn_old` (the older 4x4s), `horn_tractor` (tractors, rehra). Levers: `shift_lever`.
Not found under an open licence: gear whine, a steady turbo whistle, an exhaust brake, any Indian vehicle of these kinds under load. Nobody has listened to these; they were chosen by spectrogram and measured.

## A recording for every tractor, 1 Jan 2027

Until now the tractors of the farm borrowed: Bagga the Kisan's, Lambardar the Sardar's, Pehalwan and Jatha the Shera's, Bapu the ten-wheeler's and Zimidar the mini bus's (the last two are not even tractors). Now each of the eleven tractors (the rehra counted)
is cut from a recording no other vehicle uses; `tests/audio-engines.test.ts` compares the source numbers, so one recording cut twice under two names fails. Dara keeps `heavy_*`, Kisan, Sardar and Shera keep theirs.
Cut by `tools/make-audio.mjs` (clips named `<tractor>_idle` and `<tractor>_high`), 48 kbps, -20 LUFS. Each page was opened and its one licence read that day. From Freesound the openly served preview (HQ MP3) was used, as before, because the originals need a sign-in;
the files of Wikimedia Commons are the originals (Ogg Vorbis). Notes are firing notes measured on the finished files. Cylinders: "counted" means read off the comb (the engine's cycle is a third of the firing note in a three, a quarter in a four).

| Tractor | Source | Author, licence | What it is | Seconds used, idle and high | Note, Hz |
|---|---|---|---|---|---|
| Bagga, 28 HP, 3 cyl | [156828](https://freesound.org/s/156828/) | the_yura, CC0 | "Small tractor": make and cylinders not said | 6.4 to 9, 19.6 to 25.6 | 28.0, 72.8 |
| Bapu, 36 HP, 3 cyl | Commons, [engine](https://commons.wikimedia.org/wiki/File:WWS_TractorUrsusC342engine.ogg) and [driving](https://commons.wikimedia.org/wiki/File:WWS_TractorUrsusC342driving.ogg) | Work With Sounds / Museum of Municipal Engineering, CC-BY 4.0 | a Polish prototype tractor of the early 1960s; three cylinders, counted | 4 to 12, 72.4 to 76.7 | 16.5, 42.7 |
| Lambardar, 65 HP, 3 cyl | [72026](https://freesound.org/s/72026/) | cmusounddesign, CC-BY 4.0 | a Ford 4000 diesel in cold weather; three cylinders, counted | 0.4 to 3.9, 126.2 to 134.9 | 21.0, 35.3 |
| Zimidar, 75 HP, 3 cyl | Commons, [file](https://commons.wikimedia.org/wiki/File:WWS_JohnDeereTractor.ogg) | Work With Sounds / Werstas, CC-BY 4.0 | a turbo diesel tractor of 2003 to 2008, 4.5 litres, FOUR cylinders by its page: no open modern three was found | 11.4 to 15.4, 6.3 to 8.9 | 27.0, 39.5 |
| Pehalwan, 90 HP, 4 cyl | [277495](https://freesound.org/s/277495/) | Zabuhailo, CC-BY 4.0 | a tractor clearing a park; make not said, four cylinders, counted | 86.6 to 89.6, 78.6 to 85 | 29.1, 58.2 |
| Jatha, 50 HP, 3 cyl | [737779](https://freesound.org/s/737779/) | Vrymaa, CC0 | a tractor parked in a paved yard; three cylinders, counted | 16.1 to 20.8, 31.3 to 35 | 22.6, 28.3 |

Stretched most: the top loops of Jatha, Lambardar and Zimidar run at 1.5 to 1.8 times their own speed at full revs, because those tractors were not raced in front of the microphone. `zimidar_high` (2.0 s) is the shortest loop, listen for its repeat.
Passed over: 637892 (kyles, CC0; an old rattling tractor, by the recordist of `tractor_*` and perhaps the same machine), 696674 and 592655 (dibko; too far away), 440508 (a tractor idling only), the twin and single of the same museum, and BigSoundBank, whose robots.txt asks that programs do not fetch its sounds.
In the game's own mix the tractors measure -17.5 to -18.8 LUFS over a run up through the revs. On a small speaker the closest three idles are Kisan, Jatha and the Nawab, 2.0 dB apart over the bands: just at the floor the test asks for, so hear those first.
Nobody has listened to these either.

## The tourist van, 1 Jan 2027

Until now it borrowed the mini bus's `mini_*`. Now `tourvan_*`, all three from Commons, [WWS Forklifttruck](https://commons.wikimedia.org/wiki/File:WWS_Forklifttruck.ogg) (Work With Sounds / Werstas, recordist Aki Laulajainen, CC-BY 4.0 read on the page; the original, Ogg Vorbis).
It is a stand-in by body and a match by engine: a small diesel forklift, "15 diesel" on its page. That model line carries a four-cylinder diesel of 2.5 litres (lectura-specs.com, FD 15 K, 1999 to 2004); which year was recorded is not said. Four cylinders, counted off the comb (lines at 2.25, 2.5 and 3.25 times the note).

| File | Seconds used | Note, Hz | rpm |
|---|---|---|---|
| `tourvan_idle` | 49.5 to 56.7 | 23.7 | 711 |
| `tourvan_low` | 18.1 to 23.1 | 30.0 | 900 |
| `tourvan_high` | 38.8 to 41 | 55.0 | 1650 |

`tourvan_high` is a loop of 1.6 s, listen for its repeat; at full revs (2400) it runs 1.45 times its own speed. Nobody has listened to these.
Passed over: WWS Tarpan van (Commons, CC-BY 4.0; a real diesel van, but three cylinders by its comb), two car clips taken from YouTube (Commons, CC-BY 3.0; their licence review is still open). Commons files under CC BY-SA only were not considered.

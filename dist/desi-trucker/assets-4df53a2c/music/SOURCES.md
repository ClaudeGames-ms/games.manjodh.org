# Music sources

The cab radio's tracks (`src/radio.ts`), cut by `tools/make-music.mjs`: mixed to mono, turned to -18 LUFS (only a track that would pass -1.5 dB meets a limiter), tags removed. Each exists twice: Opus in WebM (48 kbps, played first) and AAC in MP4 (64 kbps). Nobody has listened to them yet: chosen by their pages, checked by measuring and with a speech recogniser, which found no words.

| Output file | Title | Author | Licence | Seconds | WebM / M4A, MB | Station |
|---|---|---|---|---|---|---|
| `jalandhar` | [Jalandhar](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Jalandhar.mp3) | Kevin MacLeod | CC-BY 4.0 | 248.9 | 1.67 / 2.04 | Sarson FM |
| `vadodora` | [Vadodora](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Vadodora.mp3) | Kevin MacLeod | CC-BY 4.0 | 222.7 | 1.64 / 1.82 | Sarson FM |
| `naraina` | [Naraina](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Naraina.mp3) | Kevin MacLeod | CC-BY 4.0 | 210.5 | 1.27 / 1.72 | Sarson FM |
| `dhaka` | [Dhaka](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Dhaka.mp3) | Kevin MacLeod | CC-BY 4.0 | 248.2 | 1.88 / 2.03 | Sarson FM |
| `bansuri` | [Bansuri sample E bass](https://commons.wikimedia.org/wiki/File:Bansuri_sample_E_bass.ogg) | Prithoo | Public domain | 99.3 | 0.68 / 0.81 | Sarson FM |
| `bama` | [Bama Country](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Bama%20Country.mp3) | Kevin MacLeod | CC-BY 4.0 | 211.8 | 1.43 / 1.73 | Dipper FM |
| `montauk` | [Montauk Point](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Montauk%20Point.mp3) | Kevin MacLeod | CC-BY 4.0 | 219.7 | 1.50 / 1.80 | Dipper FM |
| `hillbilly` | [Hillbilly Swing](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Hillbilly%20Swing.mp3) | Kevin MacLeod | CC-BY 4.0 | 167.2 | 1.23 / 1.36 | Dipper FM |
| `onmyway` | [On My Way](https://incompetech.com/music/royalty-free/mp3-royaltyfree/On%20My%20Way.mp3) | Kevin MacLeod | CC-BY 4.0 | 253.3 | 1.68 / 2.07 | Dipper FM |
| `porch` | [Porch Swing Days - faster](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Porch%20Swing%20Days%20-%20faster.mp3) | Kevin MacLeod | CC-BY 4.0 | 184.6 | 1.42 / 1.51 | Dipper FM |

## Where the licences were read

- **Kevin MacLeod** writes, plays and publishes these on his own site, incompetech.com. Its catalogue file states `https://creativecommons.org/licenses/by/4.0/` for every track used here; the site's licence page gives the wording of the credit. All were published between 2007 and 2019. They are studio pieces in the style of North India (Sarson FM) and of American country music (Dipper FM), not field recordings and not Punjabi folk.
- **Prithoo** uploaded their own playing of a bass bansuri to Wikimedia Commons as "own work" and released it into the public domain.

## Looked at and left out

- "DHOL BEAT.wav" (Johnny Kalsi, CC-BY 3.0 on Wikimedia Commons): came there from Freesound, which needs the owner's yes first.
- "Dhol Thap Punjab Folk.ogg" (Wikimedia Commons): CC BY-SA only.
- "Tabla Solo, Mayank Bedekar" (Ed Hanley, CC-BY 3.0): the recording is free, the compositions are credited to others.
- Samuel Corwin's street recordings from Rajasthan and Rishikesh (CC-BY 4.0): the tunes cannot be identified; they may be film or devotional songs.
- archive.org and bulk uploads elsewhere: film songs under false public-domain marks, and songs that look AI-made.

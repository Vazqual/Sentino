// FretboardState:
// { tuning: STANDARD, frets: [null, 3, 2, 0, 1, 0] }   // index 0 = low E ... index 5 = high E

import { pitchClass } from "./notes.js";

export const STANDARD = [40, 45, 50, 55, 59, 64];  // E2 A2 D3 G3 B3 E4 as MIDI numbers

export function soundingNotes(state) {
    // for each string that isn't null:
    // { string: i, fret, midi: tuning[i] + fret, pitchClass, name }
    // skip muted strings, keep low → high order
}

export function bassNote(state) {
    // the sounding note with the lowest midi, or null if nothing is played
}
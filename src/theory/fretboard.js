// FretboardState:
// { tuning: STANDARD, frets: [null, 3, 2, 0, 1, 0] }

import { noteName, pitchClass } from './notes.js'

export const STANDARD = [40, 45, 50, 55, 59, 64] // E2 A2 D3 G3 B3 E4 as MIDI numbers

export function soundingNotes(state) {
    let response = []
    for (let i = 0; i < state.frets.length; i++) {
        let fret = state.frets[i]

        if (fret !== undefined && fret !== null) {
            let midi = state.tuning[i] + fret
            let pc = pitchClass(midi)
            let name = noteName(pc)

            const note = {
                string: i,
                fret: fret,
                midi: midi,
                pitchClass: pitchClass(midi),
                name: name
            }
            response.push(note)
        }
    }

    return response
}

export function bassNote(state) {
    let notesList = soundingNotes(state)
    if (notesList.length === 0) return null

    let bs =  notesList[0]

    for (let i = 1; i < notesList.length; i++) {
        if (bs.midi > notesList[i].midi)
            bs = notesList[i]
    }

    return bs
}

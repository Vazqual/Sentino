import { interval } from './intervals.js'
import { bassNote, soundingNotes } from './fretboard.js'
import { CHORD_FORMULAS } from './chordFormulas.js'
import { noteName } from './notes.js'

export function intervalSet(notes, rootPc) {
    const pitchClasses = notes.map((n) => n.pitchClass)
    const uniquePitchClasses = [...new Set(pitchClasses)]
    const intervals = uniquePitchClasses.map((pc) => interval(rootPc, pc))
    return intervals.sort((a, b) => a - b)
}

export function nameChord(state) {
    const root = bassNote(state)
    const notes = soundingNotes(state)

    if (notes.length === 0) return null

    const intervals = intervalSet(notes, root.pitchClass)

    if (!intervals) return null

    const formula = CHORD_FORMULAS.find(
        (f) => f.intervals.join() === intervals.join(),
    )

    if (!formula) return null

    return noteName(root.pitchClass) + formula.suffix
}

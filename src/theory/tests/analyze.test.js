import { describe, expect, it } from 'vitest'
import { STANDARD, soundingNotes } from '../fretboard.js'
import { intervalSet, nameChord } from '../analyze.js'

// frets go low E → high E; null = muted (x), 0 = open
const shape = (frets) => ({ tuning: STANDARD, frets })

describe('intervalSet', () => {
    it('turns open C (C E G C E) into [0, 4, 7] from root C', () => {
        const notes = soundingNotes(shape([null, 3, 2, 0, 1, 0]))
        expect(intervalSet(notes, 0)).toEqual([0, 4, 7])
    })

    it('removes repeated notes in other octaves', () => {
        // E B E G# B E → only three different notes
        const notes = soundingNotes(shape([0, 2, 2, 1, 0, 0]))
        expect(intervalSet(notes, 4)).toEqual([0, 4, 7])
    })

    it('sorts the intervals as numbers, not as text', () => {
        // G7: G B D G B F → 10 must come after 4 and 7
        const notes = soundingNotes(shape([3, 2, 0, 0, 0, 1]))
        expect(intervalSet(notes, 7)).toEqual([0, 4, 7, 10])
    })

    it('returns an empty list when nothing sounds', () => {
        expect(intervalSet([], 0)).toEqual([])
    })
})

describe('nameChord: major chords', () => {
    it.each([
        ['C', [null, 3, 2, 0, 1, 0]],
        ['C#', [null, 4, 3, 1, 2, 1]],
        ['D', [null, null, 0, 2, 3, 2]],
        ['E', [0, 2, 2, 1, 0, 0]],
        ['F', [1, 3, 3, 2, 1, 1]],
        ['F#', [2, 4, 4, 3, 2, 2]],
        ['G', [3, 2, 0, 0, 0, 3]],
        ['G', [3, 2, 0, 0, 3, 3]],
        ['A', [null, 0, 2, 2, 2, 0]],
        ['A#', [null, 1, 3, 3, 3, 1]],
        ['B', [null, 2, 4, 4, 4, 2]],
    ])('names %s from %j', (expected, frets) => {
        expect(nameChord(shape(frets))).toBe(expected)
    })
})

describe('nameChord: minor chords', () => {
    it.each([
        ['Am', [null, 0, 2, 2, 1, 0]],
        ['Em', [0, 2, 2, 0, 0, 0]],
        ['Dm', [null, null, 0, 2, 3, 1]],
        ['Bm', [null, 2, 4, 4, 3, 2]],
    ])('names %s from %j', (expected, frets) => {
        expect(nameChord(shape(frets))).toBe(expected)
    })
})

describe('nameChord: seventh chords', () => {
    it.each([
        ['G7', [3, 2, 0, 0, 0, 1]],
        ['A7', [null, 0, 2, 0, 2, 0]],
        ['E7', [0, 2, 0, 1, 0, 0]],
        ['D7', [null, null, 0, 2, 1, 2]],
        ['Am7', [null, 0, 2, 0, 1, 0]],
        ['Em7', [0, 2, 2, 0, 3, 0]],
        ['Dm7', [null, null, 0, 2, 1, 1]],
        ['Bm7', [null, 2, 0, 2, 0, 2]],
        ['Cmaj7', [null, 3, 2, 0, 0, 0]],
        ['Fmaj7', [null, null, 3, 2, 1, 0]],
    ])('names %s from %j', (expected, frets) => {
        expect(nameChord(shape(frets))).toBe(expected)
    })
})

describe('nameChord: sus, dim and aug', () => {
    it.each([
        ['Dsus2', [null, null, 0, 2, 3, 0]],
        ['Dsus4', [null, null, 0, 2, 3, 3]],
        ['Asus2', [null, 0, 2, 2, 0, 0]],
        ['Asus4', [null, 0, 2, 2, 3, 0]],
        ['Bdim', [null, 2, 3, 4, 3, null]],
        ['Caug', [null, 3, 2, 1, 1, null]],
    ])('names %s from %j', (expected, frets) => {
        expect(nameChord(shape(frets))).toBe(expected)
    })
})

describe('nameChord: edge cases', () => {
    it('returns null when every string is muted', () => {
        expect(nameChord(shape([null, null, null, null, null, null]))).toBe(
            null,
        )
    })

    it('returns null for a single note', () => {
        expect(nameChord(shape([null, 0, null, null, null, null]))).toBe(null)
    })

    it('returns null for a shape that matches no formula', () => {
        // C C# D: a cluster no formula in v1 knows
        expect(nameChord(shape([null, 3, null, 6, 3, null]))).toBe(null)
    })
})

describe('nameChord: coming in Phase 5', () => {
    it.todo('names open C7 x32310, which has no fifth')
    it.todo('names the power chord C5 x355xx (root and fifth only)')
    it.todo('names the inversion C/E 032010 (bass is not the root)')
    it.todo('names x32210 as C6 and also offers Am7/C')
})

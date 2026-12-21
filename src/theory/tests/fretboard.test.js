import { describe, it, expect } from 'vitest'
import { STANDARD, soundingNotes, bassNote } from '../fretboard.js'

const DROP_D = [38, 45, 50, 55, 59, 64] // D2 A2 D3 G3 B3 E4

const openC = { tuning: STANDARD, frets: [null, 3, 2, 0, 1, 0] }
const openG = { tuning: STANDARD, frets: [3, 2, 0, 0, 0, 3] }
const fullOpenG = { tuning: STANDARD, frets: [3, 2, 0, 0, 3, 3] }

const names = (state) => soundingNotes(state).map((n) => n.name)

describe('fretboard', () => {
    it('turns open C into C E G C E', () => {
        const names = soundingNotes(openC).map((n) => n.name)
        expect(names).toEqual(['C', 'E', 'G', 'C', 'E'])
    })

    it('finds C as the bass of open C', () => {
        expect(bassNote(openC).name).toBe('C')
    })

    it('returns an empty list and null bass when every string is muted', () => {
        const silent = {
            tuning: STANDARD,
            frets: [null, null, null, null, null, null],
        }

        expect(soundingNotes(silent)).toEqual([])
        expect(bassNote(silent)).toBe(null)
        expect(bassNote(silent)).toBe(null)
    })
})

describe('soundingNotes', () => {
    it('builds the full note object for every played string', () => {
        expect(soundingNotes(openC)).toEqual([
            { string: 1, fret: 3, midi: 48, pitchClass: 0, name: 'C' },
            { string: 2, fret: 2, midi: 52, pitchClass: 4, name: 'E' },
            { string: 3, fret: 0, midi: 55, pitchClass: 7, name: 'G' },
            { string: 4, fret: 1, midi: 60, pitchClass: 0, name: 'C' },
            { string: 5, fret: 0, midi: 64, pitchClass: 4, name: 'E' },
        ])
    })

    it('reads both common open G shapes', () => {
        expect(names(openG)).toEqual(['G', 'B', 'D', 'G', 'B', 'G'])
        expect(names(fullOpenG)).toEqual(['G', 'B', 'D', 'G', 'D', 'G'])
    })

    it('reads the six open strings as E A D G B E', () => {
        const open = { tuning: STANDARD, frets: [0, 0, 0, 0, 0, 0] }
        expect(names(open)).toEqual(['E', 'A', 'D', 'G', 'B', 'E'])
        expect(soundingNotes(open).map((n) => n.midi)).toEqual(STANDARD)
    })

    it('keeps the real string index when strings in the middle are muted', () => {
        const outerStrings = {
            tuning: STANDARD,
            frets: [0, null, null, null, null, 0],
        }
        const strings = soundingNotes(outerStrings).map((n) => n.string)
        expect(strings).toEqual([0, 5])
    })

    it('stores the string index as a number, not as text', () => {
        expect(soundingNotes(openC)[0].string).toBe(1)
    })

    it('reads a slash chord shape: D/F#', () => {
        const dOverFSharp = { tuning: STANDARD, frets: [2, null, 0, 2, 3, 2] }
        expect(names(dOverFSharp)).toEqual(['F#', 'D', 'A', 'D', 'F#'])
    })

    it('reaches the 12th fret, one octave above the open string', () => {
        const twelfth = {
            tuning: STANDARD,
            frets: [12, null, null, null, null, null],
        }
        expect(soundingNotes(twelfth)[0]).toEqual({
            string: 0,
            fret: 12,
            midi: 52,
            pitchClass: 4,
            name: 'E',
        })
    })

    it('uses the tuning it is given (Drop D)', () => {
        const powerChord = {
            tuning: DROP_D,
            frets: [0, 0, 0, null, null, null],
        }
        expect(names(powerChord)).toEqual(['D', 'A', 'D'])
    })

    it('does not change the state it receives', () => {
        const state = { tuning: STANDARD, frets: [null, 3, 2, 0, 1, 0] }
        soundingNotes(state)
        expect(state).toEqual({
            tuning: STANDARD,
            frets: [null, 3, 2, 0, 1, 0],
        })
    })
})

describe('bassNote', () => {
    it('finds G as the bass of open G', () => {
        expect(bassNote(openG)).toEqual({
            string: 0,
            fret: 3,
            midi: 43,
            pitchClass: 7,
            name: 'G',
        })
    })

    it('finds F# as the bass of D/F#, even though the chord is D', () => {
        const dOverFSharp = { tuning: STANDARD, frets: [2, null, 0, 2, 3, 2] }
        expect(bassNote(dOverFSharp).name).toBe('F#')
    })

    it('picks the lowest pitch, not the lowest string', () => {
        // low E at fret 7 is B2 (47), but the open A string is A2 (45): lower
        const crossed = {
            tuning: STANDARD,
            frets: [7, 0, null, null, null, null],
        }
        expect(bassNote(crossed).name).toBe('A')
        expect(bassNote(crossed).string).toBe(1)
    })

    it('returns the only note when a single string is played', () => {
        const single = {
            tuning: STANDARD,
            frets: [null, null, null, null, null, 5],
        }
        expect(bassNote(single).name).toBe('A')
        expect(bassNote(single).midi).toBe(69) // A4, the 440 Hz A
    })

    it('follows the tuning: Drop D has a lower bass', () => {
        const powerChord = {
            tuning: DROP_D,
            frets: [0, 0, 0, null, null, null],
        }
        expect(bassNote(powerChord).name).toBe('D')
        expect(bassNote(powerChord).midi).toBe(38)
    })
})

import { describe, it, expect } from 'vitest'
import { NOTE_NAMES, pitchClass, noteName, midiToFrequency } from '../notes.js'

describe('notes', () => {
    it('has 12 note names starting at C', () => {
        expect(NOTE_NAMES.length).toBe(12)
        expect(NOTE_NAMES[0]).toBe('C')
    })

    it('reduces MIDI numbers to pitch classes', () => {
        expect(pitchClass(60)).toBe(0) // middle C
        expect(pitchClass(64)).toBe(4) // E
        expect(pitchClass(40)).toBe(4) // low E string, also E
    })

    it('names pitch classes', () => {
        expect(noteName(0)).toBe('C')
        expect(noteName(4)).toBe('E')
        expect(noteName(10)).toBe('A#')
    })

    it('lists the 12 notes in chromatic order, with sharps', () => {
        expect(NOTE_NAMES).toEqual([
            'C',
            'C#',
            'D',
            'D#',
            'E',
            'F',
            'F#',
            'G',
            'G#',
            'A',
            'A#',
            'B',
        ])
    })

    it('finds the pitch class of every open string in standard tuning', () => {
        expect(pitchClass(40)).toBe(4) // E
        expect(pitchClass(45)).toBe(9) // A
        expect(pitchClass(50)).toBe(2) // D
        expect(pitchClass(55)).toBe(7) // G
        expect(pitchClass(59)).toBe(11) // B
        expect(pitchClass(64)).toBe(4) // E
    })

    it('handles the edges of the octave', () => {
        expect(pitchClass(0)).toBe(0) // lowest MIDI note is a C
        expect(pitchClass(11)).toBe(11) // last note before the octave repeats
        expect(pitchClass(12)).toBe(0) // one octave up: C again
        expect(pitchClass(127)).toBe(7) // highest MIDI note is a G
    })

    it('gives the same pitch class to the same note in different octaves', () => {
        // A2, A3, A4 (the 440 Hz A) and A5
        expect(pitchClass(45)).toBe(9)
        expect(pitchClass(57)).toBe(9)
        expect(pitchClass(69)).toBe(9)
        expect(pitchClass(81)).toBe(9)
    })

    it('names MIDI notes when combined with pitchClass', () => {
        expect(noteName(pitchClass(61))).toBe('C#')
        expect(noteName(pitchClass(69))).toBe('A')
        expect(noteName(pitchClass(71))).toBe('B')
    })

    it('names MIDI notes when combined with pitchClass', () => {
        expect(midiToFrequency(69)).toBe(440)
        expect(midiToFrequency(81)).toBe(880)
        expect(midiToFrequency(57)).toBe(220)
        expect(midiToFrequency(40)).toBeCloseTo(82.41, 2)
        expect(midiToFrequency(64)).toBeCloseTo(329.63, 2)
    })
})

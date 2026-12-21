export const NOTE_NAMES = [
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
]

export function pitchClass(midi) {
    /* 60 → 0, 64 → 4, 40 → 4 */
    return midi % 12
}

export function noteName(pc) {
    /* 0 → 'C', 4 → 'E', 10 → 'A#' */
    return NOTE_NAMES[pc]
}

export function midiToFrequency(midi) {
    return 440 * 2 ** ((midi - 69) / 12)
}

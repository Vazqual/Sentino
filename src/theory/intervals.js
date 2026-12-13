export const INTERVAL_NAMES = [
    'R',
    'b2',
    '2',
    'b3',
    '3',
    '4',
    'b5',
    '5',
    '#5',
    '6',
    'b7',
    '7',
]

export function interval(rootPc, notePc) {
    return rootPc <= notePc ? notePc - rootPc : 12 + notePc - rootPc
}

export function intervalName(semitones) {
    return INTERVAL_NAMES[semitones]
}

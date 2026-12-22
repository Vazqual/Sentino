import { midiToFrequency } from '../theory/notes.js'

let ctx = null

function getContext() {
    if (!ctx) ctx = new AudioContext()

    return ctx
}

export function pluck(midi, delay = 0) {
    const ctx = getContext()
    const t = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.3, t + 0.005)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.5)

    osc.type = 'triangle'
    osc.frequency.value = midiToFrequency(midi)

    osc.start(t)
    osc.stop(t + 1.5)
}

export function mutedThunk(delay = 0) {
    const ctx = getContext()
    const t = ctx.currentTime + delay

    const gain = ctx.createGain()
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate)
    const source = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    const data = buffer.getChannelData(0)
    source.buffer = buffer

    source.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1
    }
    filter.type = 'lowpass'
    filter.frequency.value = 800

    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.5, t + 0.002)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05)

    source.start(t)
}

export function playString(tuning, stringIndex, fret) {
    if (fret === null) mutedThunk()
    else pluck(tuning[stringIndex] + fret)
}
export function strum(notes, direction, speed = 20) {
    let playedNotes = []

    if (direction === 'down') {
        playedNotes = notes
    } else if (direction === 'up') {
        playedNotes = [...notes].reverse()
    }

    playedNotes.forEach((note, i) => pluck(note.midi, i / speed))
}

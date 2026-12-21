export default function ChordDisplay({ chordName }) {
    return (
        <div className="chord-display">

            <strong style={{ fontSize: '4rem' }}>{chordName ?? '—'}</strong>

        </div>
    )
}

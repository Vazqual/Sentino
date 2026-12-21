import {mutedThunk, pluck} from '../audio/player.js'

const STRING_NAMES = ['Mizona', 'Lá', 'Ré', 'Sol', 'Si', 'Mizinha']

export default function NotesDisplay({ notes, bass }) {
    return (
        <ul>
            {STRING_NAMES.map((stringName, i) => {
                const note = notes.find((n) => n.string === i)

                if (!note) {
                    return (
                        <li key={i}>
                            {stringName}: X
                            <button onClick={() => mutedThunk()}>
                                ▶
                            </button>
                        </li>
                    )
                }
                if (note.string === bass.string) {
                    return (
                        <li key={i}>
                            {stringName}: <strong>{note.name}</strong>
                            <button onClick={() => pluck(note.midi)}>
                                ▶
                            </button>
                        </li>
                    )
                }
                return (
                    <li key={i}>
                        {stringName}: {note.name}
                        <button onClick={() => pluck(note.midi)}>
                            ▶
                        </button>
                    </li>
                )
            })}
        </ul>
    )
}

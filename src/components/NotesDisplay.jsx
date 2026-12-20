const STRING_NAMES = ['Mizona', 'Lá', 'Ré', 'Sol', 'Si', 'Mizinha']

export default function NotesDisplay({ notes, bass }) {
    return (
        <ul>
            {STRING_NAMES.map((stringName, i) => {
                const note = notes.find((n) => n.string === i)

                if (!note) {
                    return <li key={i}>{stringName}: X</li>
                }
                if (note.string === bass.string) {
                    return (
                        <li key={i}>
                            {stringName}: <strong>{note.name}</strong>
                        </li>
                    )
                }
                return (
                    <li key={i}>
                        {stringName}: {note.name}
                    </li>
                )
            })}
        </ul>
    )
}

function NoteList({
  notes,
  onDeleteNote,
  onEditNote,
  onSelectNote,
}) {
  return (
    <div>
      <h2>All Notes</h2>

      {notes.map((note) => (
        <div key={note.id}
        className="note-card">
          <div
            onClick={() => onSelectNote(note)}
            style={{ cursor: "pointer" }}
          >
            <h3>{note.title}</h3>

            <p>
              {note.content.substring(0, 60)}
            </p>
          </div>

          <button onClick={() => onEditNote(note)}>
            Edit
          </button>

          <button
            onClick={() => onDeleteNote(note.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default NoteList;
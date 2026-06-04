function NoteDetail({ selectedNote }) {
  if (!selectedNote) {
    return <h2>Select a note</h2>;
  }

  return (
    <div>
      <h2>Note Details</h2>

      <h3>{selectedNote.title}</h3>

      <p>{selectedNote.content}</p>

      <p>
        Created On: {selectedNote.createdAt}
      </p>
    </div>
  );
}

export default NoteDetail;
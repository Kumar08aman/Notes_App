import { useEffect, useState } from "react";

function NoteForm({ onAddNote, onUpdateNote, editingNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    }
  }, [editingNote]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title || !content) {
      return;
    }

    if (editingNote) {
      onUpdateNote(editingNote.id, {
        title,
        content,
      });
    } else {
      onAddNote({
        title,
        content,
      });
    }

    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingNote ? "Edit Note" : "Create Note"}</h2>

      <div>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <br />

      <div>
        <textarea
          placeholder="Enter content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
        />
      </div>

      <br />

      <button type="submit">
        {editingNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
}

export default NoteForm;
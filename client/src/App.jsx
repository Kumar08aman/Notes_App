import { useEffect, useState } from "react";
import axios from "axios";
import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";
import NoteDetail from "./components/NoteDetail";

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingNote, setEditingNote] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/notes"
      );

      setNotes(response.data);
      setError("");
    } catch (error) {
      setError("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  const addNote = async (noteData) => {
    try {
      await axios.post(
        "http://localhost:5000/api/notes",
        noteData
      );

      fetchNotes();
    } catch (error) {
      setError("Failed to create note");
    }
  };

  const updateNote = async (id, noteData) => {
    try {
      await axios.put(
        `http://localhost:5000/api/notes/${id}`,
        noteData
      );

      setEditingNote(null);
      fetchNotes();
    } catch (error) {
      setError("Failed to update note");
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/notes/${id}`
      );

      fetchNotes();
    } catch (error) {
      setError("Failed to delete note");
    }
  };

  const editNote = (note) => {
    setEditingNote(note);
  };

  const selectNote = (note) => {
    setSelectedNote(note);
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>Notes App</h1>

      <NoteForm
        onAddNote={addNote}
        onUpdateNote={updateNote}
        editingNote={editingNote}
      />

      <hr />

      <div className="notes-container">
        <NoteList
          notes={notes}
          onDeleteNote={deleteNote}
          onEditNote={editNote}
          onSelectNote={selectNote}
        />

        <NoteDetail selectedNote={selectedNote} />
      </div>
    </div>
  );
}

export default App;
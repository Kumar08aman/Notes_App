const fs = require("fs");
const path = require("path");

const notesFilePath = path.join(__dirname, "../data/notes.json");

const getAllNotes = (req, res) => {
  try {
    const notesData = fs.readFileSync(notesFilePath, "utf-8");
    const notes = JSON.parse(notesData);

    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({
      error: "Unable to fetch notes",
    });
  }
};

const getNoteById = (req, res) => {
  try {
    const noteId = Number(req.params.id);

    const notesData = fs.readFileSync(notesFilePath, "utf-8");
    const notes = JSON.parse(notesData);

    const note = notes.find((item) => item.id === noteId);

    if (!note) {
      return res.status(404).json({
        error: "Note not found",
      });
    }

    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({
      error: "Unable to fetch note",
    });
  }
};

const createNote = (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        error: "Title and content are required",
      });
    }

    const notesData = fs.readFileSync(notesFilePath, "utf-8");
    const notes = JSON.parse(notesData);

    const newNote = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toISOString().split("T")[0],
    };

    notes.push(newNote);

    fs.writeFileSync(notesFilePath, JSON.stringify(notes, null, 2));

    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({
      error: "Unable to create note",
    });
  }
};

const updateNote = (req, res) => {
  try {
    const noteId = Number(req.params.id);
    const { title, content } = req.body;

    const notesData = fs.readFileSync(notesFilePath, "utf-8");
    const notes = JSON.parse(notesData);

    const noteIndex = notes.findIndex((item) => item.id === noteId);

    if (noteIndex === -1) {
      return res.status(404).json({
        error: "Note not found",
      });
    }

    notes[noteIndex] = {
      ...notes[noteIndex],
      title,
      content,
    };

    fs.writeFileSync(notesFilePath, JSON.stringify(notes, null, 2));

    res.status(200).json(notes[noteIndex]);
  } catch (error) {
    res.status(500).json({
      error: "Unable to update note",
    });
  }
};

const deleteNote = (req, res) => {
  try {
    const noteId = Number(req.params.id);

    const notesData = fs.readFileSync(notesFilePath, "utf-8");
    const notes = JSON.parse(notesData);

    const noteIndex = notes.findIndex((item) => item.id === noteId);

    if (noteIndex === -1) {
      return res.status(404).json({
        error: "Note not found",
      });
    }

    notes.splice(noteIndex, 1);

    fs.writeFileSync(notesFilePath, JSON.stringify(notes, null, 2));

    res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: "Unable to delete note",
    });
  }
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
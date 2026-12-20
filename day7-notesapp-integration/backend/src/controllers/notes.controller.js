const NotesModel = require("../models/notes.model");

const notesController = async (req, res) => {
  try {
    let { title, description } = req.body;

    let newNote = await NotesModel.create({
      title,
      description,
    });

    return res.status(201).json({
      message: "Notes created successfully",
      data: newNote,
    });
  } catch (error) {
    console.log("error in creation", error);
  }
};

const getAllNotesController = async (req, res) => {
  try {
    const allNotes = await NotesModel.find();

    res.status(200).json({
      message: "All notes fetched",
      data: allNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
    });
  }
};

const getSingleNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;

    let note = await NotesModel.findById(noteId);

    res.status(200).json({
      message: "your single note fetched",
      data: note,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
    });
  }
};

const getUpdateNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;

    let updateNote = await NotesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });

    res.status(200).json({
      message: "your notes updated",
      data: updateNote,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
    });
  }
};

const singleEntityUpdateController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;

    let updateNote = await NotesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });

    res.status(200).json({
      message: "note update successfully",
      data: updateNote,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getDeleteNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;

    let deleteData = await NotesModel.findByIdAndDelete(noteId);

    res.status(200).json({
      message: "note deleted successfully",
      data: deleteData,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server delete note error",
    });
  }
};

module.exports = {
  notesController,
  getAllNotesController,
  getSingleNoteController,
  getUpdateNoteController,
  singleEntityUpdateController,
  getDeleteNoteController,
};

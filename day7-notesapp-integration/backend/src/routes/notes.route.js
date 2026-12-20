const express = require("express");
const {
  notesController,
  getAllNotesController,
  getSingleNoteController,
  getUpdateNoteController,
  getDeleteNoteController,
  singleEntityUpdateController,
} = require("../controllers/notes.controller");

const router = express.Router();

// CREATE
router.post("/create", notesController);

//Read
router.get("/allnotes", getAllNotesController);

//Read one
router.get("/:id", getSingleNoteController);

//update via put
router.put("/:id", getUpdateNoteController);

//update via patch
router.patch("/:id/single", singleEntityUpdateController);

//Delete
router.delete("/:id", getDeleteNoteController);

module.exports = router;

const express = require("express");
const {notesController, getAllNotesController, getSingleNoteController, getUpdateNoteController, getDeleteNoteController} = require("../controllers/notes.controller");

const router = express.Router();

//
router.post("/create", notesController);

//Read one
router.get("/allnotes", getAllNotesController)
router.get("/:id", getSingleNoteController)

//update via put
router.put("/:id", getUpdateNoteController)

//update via patch
router.patch("/:id/single", )

//Delete
router.delete("/:id", getDeleteNoteController)

module.exports = router;
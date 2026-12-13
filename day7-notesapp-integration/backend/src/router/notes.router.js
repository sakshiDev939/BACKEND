const express = require("express");

const router = express.Router();

const {
    createNotesController,
    getAllNotesController,
    getSingleNoteController,
    updatedNotesController,
    deleteNoteConroller,
} = require("../controllers/notes.controller");

router.post("/create", createNotesController);

router.get("/allNotes", getAllNotesController);

router.get("/:id", getSingleNoteController);

router.put("/:id", updatedNotesController);

router.delete("/:id", deleteNoteConroller);
module.exports = router;
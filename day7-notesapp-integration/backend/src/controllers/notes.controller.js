const NoteModel = require("../models/notes.model");

// CREATE NOTE
const createNotesController = async (req, res) => {
    try {
        let { title, description } = req.body;

        let newNote = await NoteModel.create({
            title,
            description,
        });

        return res.status(201).json({
            message: "Note created successfully",
            data: newNote,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error creating note",
            error: error.message,
        });
    }
};


// GET ALL NOTES
const getAllNotesController = async (req, res) => {
    try {
        const allNotes = await NoteModel.find();

        return res.status(200).json({
            message: "All notes fetched successfully",
            data: allNotes,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error fetching notes",
            error: error.message,
        });
    }
};


// GET SINGLE NOTE
const getSingleNoteController = async (req, res) => {
    try {
        let noteId = req.params.id;

        let note = await NoteModel.findById(noteId);

        if (!note) {
            return res.status(404).json({
                message: "Note not found",
            });
        }

        return res.status(200).json({
            message: "Note fetched successfully",
            data: note,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error fetching note",
            error: error.message,
        });
    }
};


// UPDATE NOTE
// UPDATE NOTE
const updatedNotesController = async (req, res) => {
    try {
        let noteId = req.params.id;
        let body = req.body;

        console.log("Update ID:", noteId);
        console.log("Update Body:", body);

        let updatedNote = await NoteModel.findByIdAndUpdate(
            noteId,
            body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        return res.status(200).json({
            message: "Note updated successfully",
            data: updatedNote
        });

    } catch (error) {
        console.log("Update error:", error);

        return res.status(500).json({
            message: "Error updating note",
            error: error.message
        });
    }
};


// DELETE NOTE
const deleteNoteConroller = async (req, res) => {
    try {
        let noteId = req.params.id;

        let deletedNote = await NoteModel.findByIdAndDelete(noteId);

        if (!deletedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        return res.status(200).json({
            message: "Note deleted successfully",
            data: deletedNote
        });

    } catch (error) {
        console.log("Delete error:", error);

        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};


module.exports = {
    createNotesController,
    getAllNotesController,
    getSingleNoteController,
    updatedNotesController,
    deleteNoteConroller,
};
const NoteModel = require("../models/notes.model");

const createNotesController = async(req, res) => {
    try{
        let { title, description} = req.body;

        let newNote = await NoteModel.create({
           
            title,
            description,
        });

        res.status(201).json({
            message: "Note created successfully",
            data: newNote,
        });

    } catch (error) {
      console.log("error in creation", error);
        }
}

const getAllNotesController = async (req, res) => {
    try{

        const allNotes = await NotesModel.find();
        res.status(200).json({
            message: "All notes fetched successfully",
            data: "allNotes",
        });
    } catch (error) {
        console.log("error in fetching all notes", error);
    }
}

const getSingleNoteController = async (req, res) => {
    try {
     let noteId = req.params.id;

     let note = await NoteModel.findById(noteId);
     
        res.status(200).json({
            message: "Note fetched successfully",
            data: note,
        })
    }catch(error){
        console.log("error in fetching note by id", error);
    }
}

const updatedNotesController = async (req, res) => {
try{
    let noteId = req.params.id;
    let body = req.body;

    let updatedNote = await NoteModel.findByIdAndUpdate(noteId, body, { new: true });
        

    return res.send(200).json({
        message: "Note updated successfully",
        data: updatedNote,
    })
}
catch(error){
    return res.status(500).json({
        message: "Internal server error",
    });
}
}

const deleteNoteConroller = async (req, res) => {
    try{
      let noteId = req.params.id;

      await NoteModel.findByIdAndDelete(noteId);

      return res.status(200).json({
        message: "Note deleted successfully",
      });
    }catch(error){
        return res.status(500).json({
            message: "Internal server error",

        });
    }
}


module.exports = {
    createNotesController,
getAllNotesController,
getSingleNoteController,
updatedNotesController,
deleteNoteConroller,
};
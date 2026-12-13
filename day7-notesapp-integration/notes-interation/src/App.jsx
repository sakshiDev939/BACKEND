import React, { useEffect, useState } from 'react';
import axios from "axios";
import NoteCard from './components/NoteCard';

const App = () => {

  const [formValues, setFormValues] = useState({
    title: "",
    description: "",
  });

  const [updateNoteId, setUpdateNoteId] = useState(null)

  const [allNotes, setAllNotes] = useState([]);

  // Handle Input Change
  const handleChange = (e) => {
    setFormValues(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  

  // Get All Notes
  const getAllNotes = async () => {
    try {
        let res = await axios.get(
            "http://localhost:3000/notes/allNotes"
        );

        console.log("API Response:", res.data);

        setAllNotes(res.data.data);

    } catch (error) {
        console.log("Error:", error);
    }
};

  // Fetch notes when component loads
  useEffect(() => {
    getAllNotes();
  }, []);


  // Create Note
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (updateNoteId) {
      // Update Note
      const res = await axios.put(
        `http://localhost:3000/notes/${updateNoteId}`,
        formValues
      );

      console.log("Note Updated:", res.data);
    } else {
      // Create Note
      const res = await axios.post(
        "http://localhost:3000/notes/create",
        formValues
      );

      console.log("Note Created:", res.data);
    }

    // Reset form
    setFormValues({
      title: "",
      description: "",
    });

    // Reset update ID
    setUpdateNoteId(null);

    // Fetch updated notes
    await getAllNotes();

  } catch (error) {
    console.log("Error submitting note:", error.response?.data || error.message);
  }
};
  let deleteNote = async (id) => {
    try{
      let res = await axios.delete(`http://localhost:3000/notes/${id}`);
      console.log(res);
      getAllNotes();
    }catch(error){
      console.log("error in delete note", error);
    }
  };

  let noteForUpdate = (note) => {
    console.log(note);
    setUpdateNoteId(note._id);
    setFormValues({
      title:note.title,
      description:note.description,
    })
  };

  return (
    <div className="min-h-screen p-5 flex flex-col gap-5 bg-gray-900 text-white">

      <h1 className="text-3xl font-semibold">Notes App</h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md gap-5 border border-white p-4 rounded-xl flex flex-col"
      >

        <input
          onChange={handleChange}
          name="title"
          value={formValues.title}
          required
          className="p-2 outline-none text-xl rounded border border-gray-400 bg-gray-800"
          type="text"
          placeholder="Title"
        />

        <input
          onChange={handleChange}
          name="description"
          value={formValues.description}
          required
          minLength={20}
          className="p-2 outline-none text-xl rounded border border-gray-400 bg-gray-800"
          placeholder="Description"
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg text-white font-semibold"
          type="submit"
        >
          Add Note
        </button>

      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        {allNotes.map((val) => (
          <NoteCard key={val._id} note={val} noteForUpdate={noteForUpdate} deleteNote={deleteNote} />
        ))}

      </div>

    </div>
  );
};

export default App;
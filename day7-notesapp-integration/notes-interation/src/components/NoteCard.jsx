import React from 'react';

const NoteCard = ({ note, deleteNote, noteForUpdate }) => {
  return (
    <div className="w-[30%] border border-white p-4 rounded-xl">

      <h1 className="text-xl font-semibold">
        {note.title}
      </h1>

      <p className="text-xs my-3">
        {note.description.length > 20
          ? note.description.substring(0, 20) + "..."
          : note.description}
      </p>

      <div className="flex justify-between">

        <button
          onClick={() => noteForUpdate(note)}
          className="bg-yellow-600 hover:bg-yellow-700 p-2 rounded-lg text-white"
          type="button"
        >
          Update
        </button>

        <button
          onClick={() => deleteNote(note._id)}
          className="bg-red-600 hover:bg-red-700 p-2 rounded-lg text-white"
          type="button"
        >
          Delete
        </button>

      </div>
    </div>
  );
};

export default NoteCard;
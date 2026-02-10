import React from "react";
import { useNavigate } from "react-router-dom";

const NoteCard = ({ note, onDelete }) => {
  const navigate = useNavigate();
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="font-bold text-xl">{note.title}</h2>
      <p className="mt-2">{note.content}</p>
      {note.imageUrl && <img src={note.imageUrl} alt="note" className="mt-2 max-h-40 w-full object-cover"/>}
      <div className="flex mt-4 justify-end gap-2">
        <button onClick={() => navigate(`/edit/${note._id}`)} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
        <button onClick={() => onDelete(note._id)} className="bg-red-500 px-2 py-1 rounded">Delete</button>
      </div>
    </div>
  );
};

export default NoteCard;

import React, { useEffect, useState } from "react";
import api from "../utils/api";
import Navbar from "../components/Navbar.jsx";
import NoteCard from "../components/NoteCard.jsx";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate();

  const fetchNotes = async () => {
    try {
      const { data } = await api.get("/notes/all");
      setNotes(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this note?")) {
      await api.delete(`/notes/delete/${id}`);
      fetchNotes();
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="flex items-center justify-center border-dashed border-2 rounded border-gray-400 hover:bg-gray-100 cursor-pointer" onClick={() => navigate("/new")}>
          <h2 className="text-xl font-bold">+ New Note</h2>
        </div>
        {notes.map(note => <NoteCard key={note._id} note={note} onDelete={handleDelete} />)}
      </div>
    </>
  );
};

export default Dashboard;

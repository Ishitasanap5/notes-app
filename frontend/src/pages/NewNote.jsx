import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

const NewNote = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/notes/create", { title, content });
    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">New Note</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="border p-2 rounded"/>
          <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} className="border p-2 rounded h-40"/>
          <button type="submit" className="bg-blue-600 text-white py-2 rounded">Save</button>
        </form>
      </div>
    </>
  );
};

export default NewNote;

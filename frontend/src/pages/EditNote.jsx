import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar.jsx";

const EditNote = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNote = async () => {
    const { data } = await api.get(`/notes/${id}`);
    setTitle(data.title);
    setContent(data.content);
  };

  useEffect(() => { fetchNote(); }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/notes/update/${id}`, { title, content });
    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Edit Note</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="border p-2 rounded"/>
          <textarea value={content} onChange={e => setContent(e.target.value)} className="border p-2 rounded h-40"/>
          <button type="submit" className="bg-yellow-500 py-2 rounded text-white">Update</button>
        </form>
      </div>
    </>
  );
};

export default EditNote;

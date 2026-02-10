import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-lg">Notes App</h1>
      <div>
        <Link to="/dashboard" className="mr-4">Dashboard</Link>
        <button onClick={handleLogout} className="bg-red-500 px-2 py-1 rounded">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;

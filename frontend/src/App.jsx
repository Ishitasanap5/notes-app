import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import NewNote from "./pages/NewNote.jsx";
import EditNote from "./pages/EditNote.jsx";
import PrivateRoute from "./routes/PrivateRoute.jsx";

const App = () => (
  <Router>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/new" element={<PrivateRoute><NewNote /></PrivateRoute>} />
      <Route path="/edit/:id" element={<PrivateRoute><EditNote /></PrivateRoute>} />
      <Route path="*" element={<Login />} />
    </Routes>
  </Router>
);

export default App;

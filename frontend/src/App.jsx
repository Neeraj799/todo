import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import EditTodo from "./pages/EditTodo";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import User from "./pages/User";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <div className="min-h-screen justify-between">
      <Navbar />

      <div className="flex justify-center py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddTodo />} />
          <Route path="/edit/:id" element={<EditTodo />} />
          <Route path="/user" element={<User />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;

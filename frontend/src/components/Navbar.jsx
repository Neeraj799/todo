import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) => {
    return isActive
      ? "text-blue-500 font-semibold"
      : "text-zinc-300 hover:text-white";
  };
  return (
    <div>
      <nav className="border-b border-zinc-800 bg-zinc-900">
        <div className="mx-auto flex justify-between items-center px-10 py-4">
          <Link to="/" className="flex text-2xl font-bold text-blue-600">
            Taskify
          </Link>

          <div className="flex gap-6">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>

            <NavLink to="/add" className={linkClass}>
              Add Todo
            </NavLink>

            <NavLink to="/user" className={linkClass}>
              Add User
            </NavLink>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;

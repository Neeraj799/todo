import React, { useEffect, useState } from "react";
import { deleteTodo, getAllTodos } from "../api/todoApi";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Home = () => {
  const [todo, setTodo] = useState([]);

  const fetchTodo = async () => {
    try {
      const res = await getAllTodos();
      console.log(res);

      setTodo(res.data.todo);
      toast.success("Todo fetched successfully");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message || "Failed to fetch todo");
    }
  };

  const handleDelete = async (id) => {
    const res = await deleteTodo(id);

    toast.success(res.data.message);
    fetchTodo();
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  return (
    <div className="w-1/2 bg-blue-100 p-4">
      <ul className="flex flex-col gap-4">
        {todo.map((todo) => (
          <li
            key={todo._id}
            className="flex items-center justify-between bg-blue-400 p-2"
          >
            <div className="flex flex-col">
              <div>{todo.title}</div>
              <div>{todo.description}</div>
            </div>

            <div className="flex justify-between gap-2">
              <Link
                to={`/edit/${todo._id}`}
                className="flex rounded-md bg-yellow-400 px-3 py-2"
              >
                edit
              </Link>
              <button
                onClick={() => handleDelete(todo._id)}
                className="flex rounded-md bg-red-600 px-3 py-2"
              >
                delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;

import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { getTodo, updateTodo } from "../api/todoApi";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const EditTodo = () => {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const fetchTodo = async (id) => {
    try {
      const res = await getTodo(id);

      setTitle(res.data.todo.title);
      setDescription(res.data.todo.description);
    } catch (error) {
      console.log(error);
      toast.error("Todo not found");
      navigate("/");
    }
  };

  useEffect(() => {
    fetchTodo(id);
  }, [id]);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();

      const res = await updateTodo(id, { title, description });

      toast.success("Todo created successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message || "Failed to update todo");
    }
  };

  return (
    <div className="w-1/2 bg-blue-300 p-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold mb-4">Edit todo</h2>

        <div className="flex flex-col gap-3">
          <label>Title</label>

          <input
            value={title}
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-md border border-blue-400"
            required
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="">Description</label>

          <textarea
            value={description}
            placeholder="Description"
            onChange={(e) => setDescription(e.target.value)}
            className="rounded-md border border-blue-400"
          ></textarea>
        </div>

        <button className="rounded-md bg-blue-400 py-2">Submit</button>
      </form>
    </div>
  );
};

export default EditTodo;

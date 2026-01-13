"use client";
import { useState, useEffect } from "react";
import axios from "axios";

const TodoUI = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setTodos(res.data.todos);
    } catch (error) {
      console.error("Error fetching todos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async () => {
    if (!input.trim()) return;
    try {
      setLoading(true);
      await axios.post(API_URL, { title: input });
      setInput("");
      fetchTodos();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTodo = async (id) => {
    const updatedText = prompt("Update todo:");
    if (!updatedText?.trim()) return;
    try {
      setLoading(true);
      await axios.put(`${API_URL}/${id}`, { text: updatedText });
      fetchTodos();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`${API_URL}/${id}`);
      fetchTodos();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          ✨ Todo App
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleAddTodo}
            className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition"
          >
            Add
          </button>
        </div>

        {/* Loader */}
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="h-10 w-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : (
          <ul className="space-y-3">
            {todos.length === 0 ? (
              <li className="text-center text-gray-400 py-10">
                No tasks yet 🚀
              </li>
            ) : (
              todos.map((todo) => (
                <li
                  key={todo._id}
                  className="flex justify-between items-center p-4 rounded-xl bg-gray-50 hover:bg-indigo-50 transition"
                >
                  <span className="text-gray-800 font-medium">
                    {todo.title}
                  </span>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleUpdateTodo(todo._id)}
                      className="text-indigo-600 hover:scale-110 transition"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDeleteTodo(todo._id)}
                      className="text-red-500 hover:scale-110 transition"
                    >
                      🗑️
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        )}

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-6">
          {todos.length} task{todos.length !== 1 && "s"}
        </p>
      </div>
    </div>
  );
};

export default TodoUI;

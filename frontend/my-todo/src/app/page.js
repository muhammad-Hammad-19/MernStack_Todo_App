"use client";
import { useState, useEffect } from "react";
import { supabase } from './lib/supabaseClient';
// Optional: If you use Lucide Icons, install them: npm install lucide-react
import { Trash2, Edit3, PlusCircle, CalendarClock } from "lucide-react";

const TodoUI = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Fetch Todos from Supabase
  const fetchTodos = async () => {
    try {
      setLoading(true);

      // Hum sirf simple integration kar rahe hain, is liye status ignore kar rahe hain CRUD mein
      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .order('id', { ascending: false }); 

      if (error) throw error;
      setTodos(data || []);
    } catch (error) {
      console.error("Error fetching todos:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // 2. Add New Todo
  const handleAddTodo = async () => {
    if (!input.trim()) return;
    try {
      setLoading(true);
      const { error } = await supabase
        .from('todos')
        .insert([{ title: input.trim() }]);

      if (error) throw error;

      setInput("");
      fetchTodos();
    } catch (error) {
      console.error("Error adding todo:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // 3. Update Todo (prompt used is fine for simplicity, just styling the list better)
  const handleUpdateTodo = async (id, currentTitle) => {
    const updatedText = prompt("Update your task:", currentTitle);
    if (!updatedText?.trim() || updatedText.trim() === currentTitle) return;

    try {
      setLoading(true);
      const { error } = await supabase
        .from('todos')
        .update({ title: updatedText.trim() })
        .eq('id', id);

      if (error) throw error;

      fetchTodos();
    } catch (error) {
      console.error("Error updating todo:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // 4. Delete Todo
  const handleDeleteTodo = async (id) => {
    try {
      setLoading(true);
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id);

      if (error) throw error;

      fetchTodos();
    } catch (error) {
      console.error("Error deleting todo:", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-[0_12px_60px_-15px_rgba(30,58,138,0.12)] p-10">

        
        {/* Header: Modern & Minimal */}
        <div className="flex items-center justify-between mb-10 pb-6 border-b border-neutral-100">
          <h1 className="text-4xl font-extrabold text-blue-950 tracking-tighter">
            Workspace
          </h1>
          <div className="flex items-center gap-3">
            <span className="p-3 bg-blue-50 text-blue-700 rounded-2xl">
              <CalendarClock className="w-6 h-6" />
            </span>
            <div>
              <p className="text-sm text-neutral-500">Today is</p>
              <p className="text-lg font-semibold text-neutral-800">1 Oct 2026</p>
            </div>
          </div>
        </div>

        {/* Input Section: Elegant & Compact */}
        <div className="relative mb-12 flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Define your next breakthrough..."
            // Pressing 'Enter' also adds the todo
            onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
            className="w-full pr-20 pl-6 py-5 rounded-2xl bg-neutral-100/60 text-lg text-neutral-800 placeholder:text-neutral-400 border border-transparent focus:bg-neutral-50 focus:border-blue-300 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
          />
          <button
            onClick={handleAddTodo}
            className="absolute right-3 p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-200 disabled:opacity-50"
            disabled={!input.trim() || loading}
          >
            <PlusCircle className="w-7 h-7" />
          </button>
        </div>

        {/* Task List Section */}
        {loading && todos.length === 0 ? (
          // Better Skeleton Loader
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-[92px] w-full bg-neutral-100 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <ul className="space-y-4">
            {todos.length === 0 ? (
              <li className="text-center text-neutral-400 py-16 bg-neutral-50 rounded-2xl border-2 border-dashed border-neutral-100">
                <p className="text-5xl mb-4">✨</p>
                <p className="text-xl font-medium text-neutral-600">All clear!</p>
                <p className="text-sm mt-1">What breakthrough is next?</p>
              </li>
            ) : (
              todos.map((todo) => (
                <li
                  key={todo.id}
                  className="group flex items-center gap-5 p-6 rounded-2xl bg-white border border-neutral-100/70 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.03)] hover:shadow-lg hover:shadow-blue-50/50 hover:border-blue-100 transition-all duration-300"
                >
                  {/* Visual Marker */}
                  <div className="w-1.5 h-14 bg-blue-100 rounded-full group-hover:bg-blue-300 transition-colors"></div>

                  <span className="flex-1 text-lg font-medium text-neutral-900 group-hover:text-blue-950 transition-colors">
                    {todo.title}
                  </span>
                  
                  <div className="flex gap-2.5">
                    <button
                      onClick={() => handleUpdateTodo(todo.id, todo.title)}
                      className="p-2.5 rounded-lg text-neutral-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all"
                      title="Edit task"
                    >
                      <Edit3 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteTodo(todo.id)}
                      className="p-2.5 rounded-lg text-neutral-400 group-hover:text-red-600 group-hover:bg-red-50 transition-all"
                      title="Delete task"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        )}

        {/* Footer: Clean & Integrated */}
        <p className="text-center text-sm font-semibold text-neutral-500 pt-8 mt-10 border-t border-neutral-100">
          Total focus items: {todos.length}
        </p>
      </div>
    </div>
  );
};

export default TodoUI;
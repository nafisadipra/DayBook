import React, { useState } from "react";
import type { TaskPriority } from "../types";

interface TaskFormProps {
  onAddTask: (title: string, priority: TaskPriority) => void;
  disabled?: boolean;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask, disabled }) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("Medium");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Task title cannot be empty.");
      return;
    }

    onAddTask(trimmedTitle, priority);
    setTitle("");
    setPriority("Medium");
    setError("");
  };

  return (
    <form className="flex flex-wrap gap-4 items-start bg-white p-5 rounded-xl shadow-sm border border-slate-100 mb-6" onSubmit={handleSubmit}>
      <div className="flex-1 min-w-[200px]">
        <input
          type="text"
          placeholder="e.g., Update Pyxis search indexing, Review Muyeed's PR..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-shadow ${
            error ? "border-red-500 focus:ring-red-500" : "border-slate-300 focus:ring-indigo-500 focus:border-indigo-500"
          } disabled:bg-slate-100 disabled:cursor-not-allowed`}
          disabled={disabled}
        />
        {error && <span className="text-red-500 text-xs mt-1 block">{error}</span>}
      </div>

      <div className="w-40">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as TaskPriority)}
          disabled={disabled}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer disabled:bg-slate-100 disabled:cursor-not-allowed"
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
      </div>

      <button 
        type="submit" 
        disabled={disabled}
        className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
      >
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;
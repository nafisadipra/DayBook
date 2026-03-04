import React, { useState } from "react";
import type { Task, TaskStatus } from "../types";

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
  onStatusChange: (id: string, newStatus: TaskStatus) => void;
}

const priorityColorMap: Record<string, string> = {
  Low: "bg-emerald-100 text-emerald-800",
  Medium: "bg-amber-100 text-amber-800",
  High: "bg-red-100 text-red-800",
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete, onEdit, onStatusChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleSave = () => {
    const trimmed = editTitle.trim();
    if (trimmed && trimmed !== task.title) {
      onEdit(task.id, trimmed);
    } else {
      setEditTitle(task.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditTitle(task.title);
      setIsEditing(false);
    }
  };

  return (
    <div className={`bg-white rounded-xl p-4 shadow-sm border-l-4 transition-all duration-200 hover:shadow-md ${
      task.status === "Done" ? "border-emerald-500 opacity-75" : "border-indigo-500"
    }`}>
      
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider ${priorityColorMap[task.priority]}`}>
          {task.priority}
        </span>
        <div className="flex gap-2">
          <button 
            className="text-xs font-semibold px-2 py-1 bg-amber-500 text-white rounded hover:bg-amber-600 disabled:opacity-50"
            onClick={() => setIsEditing(true)}
            disabled={isEditing}
          >
            Edit
          </button>
          <button 
            className="text-xs font-semibold px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            onClick={() => onDelete(task.id)}
          >
            X
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="mb-4">
        {isEditing ? (
          <input
            type="text"
            className="w-full px-3 py-2 border-2 border-indigo-500 rounded-lg outline-none text-slate-800"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <div className={`text-base font-semibold text-slate-800 break-words ${task.status === "Done" ? "line-through text-slate-400" : ""}`}>
            {task.title}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center">
        <select
          className="text-sm px-2 py-1 border-2 border-slate-200 rounded-lg bg-white outline-none cursor-pointer hover:border-indigo-500 focus:border-indigo-500 transition-colors"
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
        >
          <option value="Todo">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;
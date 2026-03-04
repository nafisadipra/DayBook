import React from "react";
import type { Task } from "../types";
import TaskCard from "./TaskCard"; 

interface TaskBoardProps {
  tasks: Task[];
  onStatusChange: (id: string, newStatus: any) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
}

const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, onStatusChange, onDelete, onEdit }) => {
  const todoTasks = tasks.filter((t) => t.status === "Todo");
  const inProgressTasks = tasks.filter((t) => t.status === "In Progress");
  const doneTasks = tasks.filter((t) => t.status === "Done");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0 overflow-hidden pb-4">
      {/* Todo Column */}
      <div className="bg-slate-200 rounded-xl p-4 flex flex-col gap-4 overflow-y-auto border border-slate-300 shadow-inner">
        <div className="flex justify-between items-center text-slate-700 font-bold uppercase tracking-wide text-sm px-1">
          <span>To Do</span>
          <span className="bg-slate-300 text-slate-700 py-0.5 px-2 rounded-full text-xs">{todoTasks.length}</span>
        </div>
        {todoTasks.map((task) => (
          <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} onDelete={onDelete} onEdit={onEdit} />
        ))}
      </div>

      {/* In Progress Column */}
      <div className="bg-slate-200 rounded-xl p-4 flex flex-col gap-4 overflow-y-auto border border-slate-300 shadow-inner">
        <div className="flex justify-between items-center text-slate-700 font-bold uppercase tracking-wide text-sm px-1">
          <span>In Progress</span>
          <span className="bg-slate-300 text-slate-700 py-0.5 px-2 rounded-full text-xs">{inProgressTasks.length}</span>
        </div>
        {inProgressTasks.map((task) => (
          <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} onDelete={onDelete} onEdit={onEdit} />
        ))}
      </div>

      {/* Done Column */}
      <div className="bg-slate-200 rounded-xl p-4 flex flex-col gap-4 overflow-y-auto border border-slate-300 shadow-inner">
        <div className="flex justify-between items-center text-slate-700 font-bold uppercase tracking-wide text-sm px-1">
          <span>Done</span>
          <span className="bg-slate-300 text-slate-700 py-0.5 px-2 rounded-full text-xs">{doneTasks.length}</span>
        </div>
        {doneTasks.map((task) => (
          <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} onDelete={onDelete} onEdit={onEdit} />
        ))}
      </div>
    </div>
  );
};

export default TaskBoard;
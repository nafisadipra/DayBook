import React from "react";

interface StatsPanelProps {
  stats: {
    total: number;
    completed: number;
    highPriority: number;
    completionRate: number;
  };
}

const StatsPanel: React.FC<StatsPanelProps> = ({ stats }) => {
  return (
    <div className="flex flex-wrap gap-3 mt-4">
      <span className="px-3 py-1 text-sm font-medium rounded-full bg-slate-200 text-slate-700">
        Total Tasks: {stats.total}
      </span>
      <span className="px-3 py-1 text-sm font-medium rounded-full bg-emerald-100 text-emerald-800">
        Completed: {stats.completed}
      </span>
      <span className="px-3 py-1 text-sm font-medium rounded-full bg-amber-100 text-amber-800">
        Completion: {stats.completionRate}%
      </span>
      <span className="px-3 py-1 text-sm font-medium rounded-full bg-red-100 text-red-800">
        High Priority: {stats.highPriority}
      </span>
    </div>
  );
};

export default StatsPanel;
import React from "react";
import type { Project } from "../types";

interface SidebarProps {
  projects: Project[];
  activeProjectId: string | null;
  onSelectProject: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ projects, activeProjectId, onSelectProject }) => {
  return (
    <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col h-full overflow-y-auto shrink-0">
      <h2 className="mb-6 text-xl font-bold text-indigo-300 tracking-wide uppercase text-sm">Projects</h2>
      <div className="flex flex-col gap-2">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
              project.id === activeProjectId
                ? "bg-slate-800 border-l-4 border-indigo-500"
                : "hover:bg-slate-800 border-l-4 border-transparent"
            }`}
            onClick={() => onSelectProject(project.id)}
          >
            <div className="font-semibold text-slate-100">{project.name}</div>
            <div className="text-xs text-slate-400 mt-1 line-clamp-2">
              {project.description}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
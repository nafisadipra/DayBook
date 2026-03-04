import React from "react";
import { useProjectData } from "./hooks/useProjectData";
import Sidebar from "./components/Sidebar";
import StatsPanel from "./components/StatsPanel";
import Filters from "./components/FilterBar"; 
import TaskBoard from "./components/TaskList"; 
import TaskForm from "./components/TaskForm";

const App: React.FC = () => {
  const {
    projects,
    activeProjectId,
    setActiveProjectId,
    displayedTasks,
    filters,
    setFilters,
    stats,
    updateTaskStatus,
    deleteTask,
    editTask,
    addTask,
  } = useProjectData();

  return (

    <div className="flex h-screen w-screen bg-slate-50 overflow-hidden font-sans">
      
      <Sidebar 
        projects={projects} 
        activeProjectId={activeProjectId} 
        onSelectProject={setActiveProjectId} 
      />

     
      <main className="flex-1 flex flex-col p-8 overflow-y-auto">
        <header className="mb-6 border-b border-slate-200 pb-4">
          <h1 className="text-3xl font-bold text-slate-900">Project Dashboard</h1>
          <StatsPanel stats={stats} />
        </header>
        
        <TaskForm onAddTask={addTask} disabled={!activeProjectId} />
        <Filters filters={filters} setFilters={setFilters} />
        
        <TaskBoard 
          tasks={displayedTasks} 
          onStatusChange={updateTaskStatus}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </main>
    </div>
  );
};

export default App;
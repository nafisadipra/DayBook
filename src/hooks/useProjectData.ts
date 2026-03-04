import { useState, useEffect, useMemo } from "react";
import type { Project, Task, FilterState, TaskStatus, TaskPriority } from "../types";
import projectsMock from "../data/projects.json";
import tasksMock from "../data/tasks.json";

export function useProjectData() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    priority: "All",
    status: "All"
  });

  // Initialize data (Simulating API fetch + LocalStorage)
  useEffect(() => {
    const storedTasks = localStorage.getItem("dashboard_tasks");
    
    // Cast the imported JSON to our TypeScript interfaces
    const loadedProjects = projectsMock as Project[];
    setProjects(loadedProjects);
    
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      setTasks(tasksMock as Task[]);
    }
    
    if (loadedProjects.length > 0) {
      setActiveProjectId(loadedProjects[0].id); // Auto-select first project
    }
  }, []);

  // Persist tasks to LocalStorage whenever they change
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("dashboard_tasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  // Derived State: Filtered Tasks
  const displayedTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesProject = t.projectId === activeProjectId;
      const matchesSearch = t.title.toLowerCase().includes(filters.search.toLowerCase());
      const matchesPriority = filters.priority === "All" || t.priority === filters.priority;
      const matchesStatus = filters.status === "All" || t.status === filters.status;
      
      return matchesProject && matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tasks, activeProjectId, filters]);

  // Derived State: Statistics
  const stats = useMemo(() => {
    const projectTasks = tasks.filter(t => t.projectId === activeProjectId);
    const total = projectTasks.length;
    const completed = projectTasks.filter(t => t.status === "Done").length;
    const highPriority = projectTasks.filter(t => t.priority === "High").length;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

    return { total, completed, highPriority, completionRate };
  }, [tasks, activeProjectId]);

  // --- ACTIONS ---

  // Update a task's status (e.g., moving from Todo to Done)
  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  // Add a new task to the currently active project
  const addTask = (title: string, priority: TaskPriority) => {
    if (!activeProjectId) return;
    
    const newTask: Task = {
      id: crypto.randomUUID(),
      projectId: activeProjectId,
      title,
      status: "Todo",
      priority,
      createdAt: new Date().toISOString(),
    };
    
    setTasks((prev) => [...prev, newTask]);
  };

  // Delete a task
  const deleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  // Edit a task title
  const editTask = (taskId: string, newTitle: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, title: newTitle } : t))
    );
  };

  // Return everything so App.tsx can use it!
  return {
    projects,
    activeProjectId,
    setActiveProjectId,
    displayedTasks,
    filters,
    setFilters,
    stats,
    updateTaskStatus,
    addTask,
    deleteTask,
    editTask
  };
}
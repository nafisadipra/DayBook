import { type Task, TaskPriority, TaskStatus } from "../types";

const priorityOrder: Record<TaskPriority, number> = {
  [TaskPriority.High]: 3,
  [TaskPriority.Medium]: 2,
  [TaskPriority.Low]: 1,
};

export function filterTasks(
  tasks: Task[],
  status: TaskStatus | "All"
): Task[] {
  if (status === "All") {
    return tasks;
  }
  return tasks.filter((task: Task) => task.status === status);
}

export function sortTasks(tasks: Task[], sortBy: "priority" | "date"): Task[] {
  const sorted = [...tasks];

  if (sortBy === "priority") {
    sorted.sort(
      (a: Task, b: Task) =>
        priorityOrder[b.priority] - priorityOrder[a.priority]
    );
  } else {
    sorted.sort(
      (a: Task, b: Task) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  return sorted;
}

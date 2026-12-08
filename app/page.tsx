"use client";

import { useState } from "react";

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

const TASKS = [
  { id: 1, title: "Task 1", isCompleted: false },
  { id: 2, title: "Task 2", isCompleted: false },
];

export default function Home() {
  const [newTask, setNewTask] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>(TASKS);

  const setTaskState = (taskId: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );
  };

  const addTask = () => {
    if (newTask.trim() === "") return;

    setTasks((prev) => [
      ...prev,
      { id: prev.length + 1, title: newTask, isCompleted: false },
    ]);
    setNewTask("");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="flex md:flex-row flex-col gap-20">
        <div>
          <h1 className="font-bold">Add task</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addTask();
            }}
          >
            <div className="flex">
              <label htmlFor="task">
                <input
                  id="task"
                  className="border border-gray-300 rounded"
                  placeholder="Enter task title"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                />
              </label>
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 rounded ml-2"
                onClick={addTask}
              >
                Add
              </button>
            </div>
          </form>
        </div>
        <div>
          <h2 className="font-bold">Tasks</h2>
          <ul>
            {tasks.map((task) => (
              <li key={task.id} className="mt-2">
                <span className={task.isCompleted ? "text-green-500" : ""}>
                  {task.title}
                </span>
                <button
                  className={`${task.isCompleted ? "bg-green-500" : "bg-yellow-500"} cursor-pointer text-white ml-2 px-4 rounded`}
                  onClick={() => setTaskState(task.id)}
                >
                  {task.isCompleted ? "Completed" : "Complete"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

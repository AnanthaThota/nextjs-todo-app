"use client";

import { useState } from "react";

type Task = {
  id: number;
  text: string;
};

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      text: task,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold mb-4 text-center">
        Todo App
      </h1>

      <div className="flex gap-2">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter Task"
          className="border p-2 flex-1 rounded"
        />

        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul className="mt-4">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center">
            No tasks added yet
          </p>
        ) : (
          tasks.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center border p-2 mt-2 rounded"
            >
              <span>{item.text}</span>

              <button
                onClick={() => deleteTask(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
// app/page.tsx
"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Task } from "../types/task";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const localtasks = localStorage?.getItem("tasks");
  console.log("localtasks", localtasks);

  // const [isLoaded, setIsLoaded] = useState(false);
  
  // ⭐ 初回レンダー時に localStorage から復元
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    console.log("savedTasks", savedTasks);
    const parsedTasks: Task[] = savedTasks ? JSON.parse(savedTasks) : [];
    // if(savedTasks)
    if (parsedTasks.length > 0) {
      setTasks(parsedTasks);
    }
    // setIsLoaded(true);
  }, []);
  console.log("tasks", tasks);


  // ⭐ tasks が更新されるたびに localStorage へ保存
  useEffect(() => {
    // if (isLoaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    // }
  }, [tasks]);

  // タスク追加
  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: Task = {
      id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
      title: newTitle.trim(),
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setNewTitle("");
  };

  // 完了切り替え
  const handleToggle = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 削除処理
  const handleDelete = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <main className="todo-container">
      <h1 className="todo-title">📝 ToDoリスト</h1>
      {/* 新規タスク追加フォーム */}
      <form onSubmit={handleAddTask} className="todo-form">
        <input
          type="text"
          placeholder="新しいタスクを入力..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="todo-input"
        />
        <button type="submit" className="todo-add-button">
          追加
        </button>
      </form>

      {/* タスク一覧 */}
      <ul className="todo-list">
        {tasks.map((task) => (
          <li key={task.id} className="todo-item">
            <label className="todo-item-left">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggle(task.id)}
                className="todo-checkbox"
              />
              <span
                className={
                  task.completed
                    ? "todo-text todo-text-completed"
                    : "todo-text"
                }
              >
                {task.title}
              </span>
            </label>

            <button
              onClick={() => handleDelete(task.id)}
              className="todo-delete-button"
            >
              削除
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

import React, { useState, useEffect } from "react";
import "./src/bai9.css";

function TodoList() {
 
  const [tasks, setTasks] = useState([]);

  const [newTask, setNewTask] = useState("");


  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  const handleAddTask = () => {
    const taskName = newTask.trim();

    if (taskName === "") {
      alert("Tên công việc không được để trống!");
      return;
    }

    if (tasks.some((task) => task.name === taskName)) {
      alert("Tên công việc không được trùng!");
      return;
    }

    const newTaskObj = { name: taskName, completed: false };
    setTasks([...tasks, newTaskObj]);
    setNewTask(""); 
  };


  const handleToggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

 
  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };


  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="todo-container">
      <h2>Danh sách công việc</h2>

      <div className="input-box">
        <input
          type="text"
          placeholder="Nhập tên công việc"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={handleAddTask}>Thêm</button>
      </div>

      <ul className="task-list">
        {tasks.map((task, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => handleToggleTask(index)}
            />
            <span className={task.completed ? "completed" : ""}>
              {task.name}
            </span>
            <button className="delete-btn" onClick={() => handleDeleteTask(index)}>
              🗑
            </button>
          </li>
        ))}
      </ul>

      <p>
        Công việc đã hoàn thành: {completedCount} / {tasks.length}
      </p>
    </div>
  );
}

export default TodoList;

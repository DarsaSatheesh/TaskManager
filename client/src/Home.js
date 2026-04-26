import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Low");

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!text) return;

    await axios.post("http://localhost:5000/tasks", {
      title: text,
      priority: priority
    });

    setText("");
    setPriority("Low");
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await axios.put(`http://localhost:5000/tasks/${task._id}`, {
      completed: !task.completed
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    fetchTasks();
  };

  const editTask = async (id) => {
    const newText = prompt("Edit task:");
    if (!newText) return;

    await axios.put(`http://localhost:5000/tasks/${id}`, {
      title: newText
    });
    fetchTasks();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>My Tasks</h2>

        <div className="inputBox">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter task..."
          />

          <select onChange={(e) => setPriority(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button onClick={addTask}>Add</button>
        </div>

        {tasks.map((task) => (
          <div key={task._id} className={`task ${task.completed ? "done" : ""}`}>

            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task)}
            />

            <span>{task.title}</span>

            <span className={`priority ${task.priority.toLowerCase()}`}>
              {task.priority}
            </span>

            <div>
              <button onClick={() => editTask(task._id)}>✏</button>
              <button onClick={() => deleteTask(task._id)}>🗑</button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
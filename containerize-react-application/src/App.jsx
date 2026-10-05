import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


const CATEGORIES = ["All", "Work", "Personal", "Health", "Learning"];
const PRIORITIES = ["Low", "Medium", "High"];

const priorityConfig = {
  Low: { color: "#22c55e", bg: "#dcfce7" },
  Medium: { color: "#f59e0b", bg: "#fef3c7" },
  High: { color: "#ef4444", bg: "#fee2e2" },
};

const categoryEmojis = { Work: "💼", Personal: "🏠", Health: "💪", Learning: "📚" };

const initialTasks = [
  { id: 1, text: "Design new landing page", category: "Work", priority: "High", completed: false },
  { id: 2, text: "Morning run — 5km", category: "Health", priority: "Medium", completed: true },
  { id: 3, text: "Read Atomic Habits", category: "Learning", priority: "Low", completed: false },
  { id: 4, text: "Grocery shopping", category: "Personal", priority: "Medium", completed: false },
];

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [showCompleted, setShowCompleted] = useState(true);
  const [nextId, setNextId] = useState(5);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: nextId, text: input.trim(), category, priority, completed: false }]);
    setNextId(nextId + 1);
    setInput("");
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const filteredTasks = tasks
    .filter((t) => (filter === "All" || t.category === filter) && (showCompleted || !t.completed))
    .sort((a, b) => {
      const p = { High: 0, Medium: 1, Low: 2 };
      return a.completed !== b.completed ? (a.completed ? 1 : -1) : p[a.priority] - p[b.priority];
    });

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", fontFamily: "Arial" }}>
      <h2>📝 Task Manager for this one</h2>
      <p>Progress: {progress}%</p>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter tasks..."
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {CATEGORIES.filter((c) => c !== "All").map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        {PRIORITIES.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>

      <button onClick={addTask}>Adds</button>

      <hr />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        {CATEGORIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <label style={{ marginLeft: "10px" }}>
        <input
          type="checkbox"
          checked={showCompleted}
          onChange={() => setShowCompleted(!showCompleted)}
        />
        Show Completed
      </label>

      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id} style={{ margin: "8px 0" }}>
            <span
              onClick={() => toggleTask(task.id)}
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer",
                color: priorityConfig[task.priority].color,
                backgroundColor: priorityConfig[task.priority].bg,
                padding: "2px 6px",
                borderRadius: "4px",
              }}
            >
              {categoryEmojis[task.category]} {task.text} ({task.priority})
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: "10px", cursor: "pointer" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


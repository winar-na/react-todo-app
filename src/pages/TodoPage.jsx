import { useNavigate } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";
import { useEffect, useState } from "react";
import "../styles/todo.css";

function TodoPage() {
  const navigate = useNavigate();
  const username = localStorage.getItem("loggedUsername");

  const {
    taskText,
    setTaskText,
    priority,
    setPriority,
    category,
    setCategory,
    reminder,
    setReminder,
    categoryFilter,
    setCategoryFilter,
    searchQuery,
    setSearchQuery,
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    filter,
    setFilter,
    editingTask,
    editText,
    setEditText,
    startEditing,
    saveEdit,
    cancelEdit
  } = useTasks(username);

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const logout = () => {
    localStorage.removeItem("loggedUser");
    localStorage.removeItem("loggedUsername");
    navigate("/");
  };

  const categoryOptions = [
    "all",
    "Work",
    "Personal",
    "School",
    "Shopping",
    "Health",
    "General"
  ];
  const statusOptions = ["all", "active", "completed"];

  const categoryColors = {
    Work: "#4caf50",
    Personal: "#2196f3",
    School: "#ff9800",
    Shopping: "#9c27b0",
    Health: "#e91e63",
    General: "#607d8b"
  };

  return (
    <div className="app-card">
      <header className="todo-header">
        <h2> A SIMPLE TODO APP </h2>

        <div>
          <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>

          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <input
        type="text"
        className="todo-search"
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="filter-row">
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          {categoryOptions.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <section className="task-list">
        <h3>My Tasks</h3>
        <ul>
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task)}
              />

              <div className="task-text">
                <div style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                  {task.text}
                </div>

                <div className="task-meta">
                  {new Date(task.createdAt).toLocaleString()} — {task.priority}
                  {task.category && (
                    <span
                      className="category-badge"
                      style={{ background: categoryColors[task.category] }}
                    >
                      {task.category}
                    </span>
                  )}
                  {task.reminder && (
                    <span style={{ marginLeft: "10px", color: "#ff5722" }}>
                      ⏰ {new Date(task.reminder).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              <button className="btn-edit" onClick={() => startEditing(task)}>
                Edit
              </button>

              <button className="btn-delete" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="add-task">
        <h3>Add New Task</h3>

        <div className="add-task-row">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="General">General</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="School">School</option>
            <option value="Shopping">Shopping</option>
            <option value="Health">Health</option>
          </select>

          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <input
            type="datetime-local"
            value={reminder}
            onChange={(e) => setReminder(e.target.value)}
          />

          <input
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            placeholder="Enter a task"
          />

          <button onClick={addTask}>Add Task</button>
        </div>
      </section>

      {editingTask && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Edit Task</h3>

            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />

            <button onClick={saveEdit} className="btn-edit">
              Save
            </button>
            <button onClick={cancelEdit} className="btn-delete">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoPage;

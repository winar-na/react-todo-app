import { useState, useEffect } from "react";

export function useTasks(username) {
  const API = "http://localhost:3001";

  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");
  const [priority, setPriority] = useState("low");
  const [category, setCategory] = useState("General");
  const [reminder, setReminder] = useState("");
  const [filter, setFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [editingTask, setEditingTask] = useState(null);
  const [editText, setEditText] = useState("");

  // for notification permission once
  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  // Loading tasks
  const refreshTasks = async () => {
    const res = await fetch(`${API}/tasks?username=${username}`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    let isMounted = true;

    const fetchTasks = async () => {
      try {
        const res = await fetch(`${API}/tasks?username=${username}`);
        const data = await res.json();
        if (isMounted) setTasks(data);
      } catch (err) {
        console.error("Failed to fetch tasks:", err);
      }
    };

    fetchTasks();

    return () => {
      isMounted = false;
    };
  }, [username]);

  // Add task with reminder
  const addTask = async () => {
    if (!taskText.trim()) return;

    const newTask = {
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString(),
      priority,
      category,
      reminder,
      username
    };

    setTasks([...tasks, { ...newTask, id: Date.now() }]);
    setTaskText("");
    setReminder("");

    try {
      await fetch(`${API}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask)
      });

      await refreshTasks();
    } catch (err) {
      console.error("Failed to save task:", err);
    }
  };

  // Toggle completion
  const toggleTask = async (task) => {
    const updatedTask = { ...task, completed: !task.completed };

    setTasks(tasks.map((t) => (t.id === task.id ? updatedTask : t)));

    try {
      await fetch(`${API}/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: updatedTask.completed })
      });

      await refreshTasks();
    } catch (err) {
      console.error("Failed to update task:", err);
    }
  };

  //  Delete task
  const deleteTask = async (id) => {
    setTasks(tasks.filter((task) => task.id !== id));

    try {
      await fetch(`${API}/tasks/${id}`, {
        method: "DELETE"
      });

      await refreshTasks();
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  //  Editing
  const startEditing = (task) => {
    setEditingTask(task);
    setEditText(task.text);
  };

  const saveEdit = async () => {
    if (!editText.trim()) return;

    const updatedTask = { ...editingTask, text: editText };

    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));

    try {
      await fetch(`${API}/tasks/${updatedTask.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: updatedTask.text })
      });

      await refreshTasks();
    } catch (err) {
      console.error("Failed to edit task:", err);
    }

    setEditingTask(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setEditText("");
  };

  //  Reminder checker
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      tasks.forEach((task) => {
        if (task.reminder && !task.completed) {
          const reminderTime = new Date(task.reminder);

          if (reminderTime <= now && !task.notified) {
            new Notification("Task Reminder", {
              body: task.text,
              icon: "/favicon.ico"
            });

            task.notified = true;
          }
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [tasks]);

  // Sorting
  const sortedTasks = [...tasks].sort((a, b) => {
    const order = { high: 3, medium: 2, low: 1 };
    return order[b.priority] - order[a.priority];
  });

  //  Filters
  const filteredByStatus = sortedTasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const filteredByCategory = filteredByStatus.filter((task) => {
    if (categoryFilter === "all") return true;
    return task.category === categoryFilter;
  });

  const finalTasks = filteredByCategory.filter((task) =>
    task.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return {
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
    tasks: finalTasks,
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
  };
}

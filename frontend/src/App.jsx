import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import { getTasks, addTask, editTask, changeStatus, removeTask } from "./api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const showError = (err, text) => {
    // use the message from backend if there is one
    setError(err.response?.data?.message || text);
  };

  const loadTasks = async (searchText) => {
    try {
      const res = await getTasks(searchText);
      setTasks(res.data);
    } catch (err) {
      showError(err, "Could not load tasks. Is the server running?");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadTasks("");
  }, []);

  const handleAdd = async (task) => {
    try {
      setError("");
      await addTask(task);
      setSearch("");
      await loadTasks("");
      return true;
    } catch (err) {
      showError(err, "Could not add the task");
      return false;
    }
  };

  const handleEdit = async (id, task) => {
    try {
      setError("");
      await editTask(id, task);
      await loadTasks(search);
      return true;
    } catch (err) {
      showError(err, "Could not update the task");
      return false;
    }
  };

  const handleStatus = async (task) => {
    const newStatus = task.status === "completed" ? "pending" : "completed";
    try {
      setError("");
      await changeStatus(task._id, newStatus);
      await loadTasks(search);
    } catch (err) {
      showError(err, "Could not change the status");
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await removeTask(id);
      await loadTasks(search);
    } catch (err) {
      showError(err, "Could not delete the task");
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    loadTasks(e.target.value);
  };

  return (
    <div className="container">
      <h1>My To-Do List</h1>

      <TaskForm onAdd={handleAdd} />

      <input
        className="search"
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={handleSearch}
      />

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={handleEdit}
              onStatus={handleStatus}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

import { useState } from "react";

function TaskItem({ task, onEdit, onStatus, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const startEdit = () => {
    setTitle(task.title);
    setDescription(task.description);
    setIsEditing(true);
  };

  const handleSave = async () => {
    const saved = await onEdit(task._id, { title, description });
    if (saved) {
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <li>
        <div className="task-text">
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <input value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <button onClick={handleSave}>Save</button>
        <button onClick={() => setIsEditing(false)}>Cancel</button>
      </li>
    );
  }

  return (
    <li>
      <input
        type="checkbox"
        checked={task.status === "completed"}
        onChange={() => onStatus(task)}
      />
      <div className={task.status === "completed" ? "task-text done" : "task-text"}>
        <strong>{task.title}</strong>
        <p>{task.description}</p>
      </div>
      <button onClick={startEdit}>Edit</button>
      <button className="delete" onClick={() => onDelete(task._id)}>Delete</button>
    </li>
  );
}

export default TaskItem;

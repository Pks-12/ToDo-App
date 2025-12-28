import { IoAddCircleOutline } from "react-icons/io5";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import { useState, useEffect } from "react";
import "./ToDo.css";

function ToDo() {
  const [task, setTask] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(null);

  // Load from LocalStorage FIRST time component loads
  useEffect(() => {
    const stored = localStorage.getItem("todoTasks");   // <-- FIX: Key updated
    if (stored) {
      setTask(JSON.parse(stored));
    }
  }, []);

  // Save to LocalStorage whenever task array changes
  useEffect(() => {
    localStorage.setItem("todoTasks", JSON.stringify(task));  // <-- FIX
  }, [task]);

  const addTask = () => {
    if (newTask.trim() === "") return;

    if (isEditing) {
      const updated = [...task];
      updated[currentIndex] = newTask;
      setTask(updated);
      setIsEditing(false);
      setCurrentIndex(null);
    } else {
      setTask([...task, newTask]);
    }
    setNewTask("");
  };

  const deleteTask = (index) => {
    const filtered = task.filter((_, i) => i !== index);
    setTask(filtered);
  };

  const editTask = (index) => {
    setNewTask(task[index]); 
    setIsEditing(true);
    setCurrentIndex(index);
  };


  return (
    <div className="Container">
      <h2>ToDo App</h2>

      <div className="input-field">
        <input
          type="text"
          placeholder="Enter Your Task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button className="add-button" onClick={addTask}>
          {isEditing ? "Update" : "Add"}
          <IoAddCircleOutline className="add-icon" />
        </button>
      </div>

      <ul>
        {task.map((item, index) => (
          <li key={index}>
            {item}
            <div className="actions">
              <CiEdit onClick={() => editTask(index)} />
              <MdDeleteOutline onClick={() => deleteTask(index)} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDo;

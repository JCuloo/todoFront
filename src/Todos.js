import { useState, useEffect } from "react";
import api from "./api/axios";
import "./Todos.css";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    try {
      const res = await api.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.error("Greška kod dohvaćanja todos:", err);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const res = await api.post("/todos", { title });
      setTodos([...todos, res.data]);
      setTitle("");
    } catch (err) {
      console.error("Greška kod dodavanja todo:", err);
    }
  };

  const toggleTodo = async (id, completed) => {
    try {
      const res = await api.patch(`/todos/${id}`, { completed: !completed });
      setTodos(todos.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      console.error("Greška kod updatea:", err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Greška kod brisanja:", err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="todos-container">
      <div className="todos-box">
        <h2>My Tasks</h2>

        <form className="todo-add" onSubmit={addTodo}>
          <input
            type="text"
            placeholder="Add new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <ul className="todo-list">
          {todos.map((t) => (
            <li key={t.id} className="todo-item">
              <label>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTodo(t.id, t.completed)}
                />
                <span className={t.completed ? "completed" : ""}>
                  {t.title}
                </span>
              </label>

              <button className="delete-btn" onClick={() => deleteTodo(t.id)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch todos
  useEffect(() => {
    fetch("http://localhost:5000/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  // Add or Update Todo
  const saveTodo = () => {
    if (editingId) {
      // Update
      fetch(`http://localhost:5000/todos/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      })
        .then((res) => res.json())
        .then((updatedTodo) => {
          setTodos(
            todos.map((todo) =>
              todo._id === updatedTodo._id ? updatedTodo : todo
            )
          );
          setEditingId(null);
          setTitle("");
        });
    } else {
      // Add
      fetch("http://localhost:5000/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      })
        .then((res) => res.json())
        .then((newTodo) => {
          setTodos([...todos, newTodo]);
          setTitle("");
        });
    }
  };

  // Edit todo
  const editTodo = (todo) => {
    setTitle(todo.title);
    setEditingId(todo._id);
  };

  // Toggle complete
  const toggleTodo = (todo) => {
    fetch(`http://localhost:5000/todos/${todo._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    })
      .then((res) => res.json())
      .then((updatedTodo) => {
        setTodos(
          todos.map((t) =>
            t._id === updatedTodo._id ? updatedTodo : t
          )
        );
      });
  };

  // Delete todo
  const deleteTodo = (id) => {
    fetch(`http://localhost:5000/todos/${id}`, {
      method: "DELETE",
    }).then(() => {
      setTodos(todos.filter((todo) => todo._id !== id));
    });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📝 Todo Application</h2>

      <div style={styles.inputBox}>
        <input
          type="text"
          placeholder="Enter todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <button onClick={saveTodo} style={styles.addBtn}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <ul style={styles.list}>
        {todos.map((todo) => (
          <li key={todo._id} style={styles.card}>
            <span
              onClick={() => toggleTodo(todo)}
              style={{
                ...styles.text,
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "gray" : "black",
              }}
            >
              {todo.title}
            </span>

            <div>
              <button
                onClick={() => editTodo(todo)}
                style={styles.editBtn}
              >
                Edit
              </button>
              <button
                onClick={() => deleteTodo(todo._id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Simple inline styles (no CSS file needed)
const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    background: "#f9f9f9",
    borderRadius: "8px",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    fontSize: "16px",
  },
  addBtn: {
    padding: "10px 16px",
    background: "#4CAF50",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
    padding: "12px",
    marginBottom: "10px",
    borderRadius: "6px",
  },
  text: {
    cursor: "pointer",
    fontSize: "16px",
  },
  editBtn: {
    marginRight: "8px",
    background: "#2196F3",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#f44336",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    cursor: "pointer",
  },
};

export default TodoApp;

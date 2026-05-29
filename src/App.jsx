import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import "./App.css";

/* Home Page */
function Home() {
  return (
    <div className="page">

      <h2>Welcome to Todo App</h2>

      <p>
        Organize your daily work and boost
        your productivity.
      </p>

      <div className="home-banner">

        <h3>Manage Tasks Easily</h3>

        <p>
          Add, edit, delete, and complete
          your tasks with a beautiful UI.
        </p>

      </div>

    </div>
  );
}

/* About Page */
function About() {
  return (
    <div className="page">

      <h2>About This App</h2>

      <p>
        This Todo Application is developed
        using React JS with modern UI/UX
        enhancements.
      </p>

      <ul>
        <li>✔ Add Tasks</li>
        <li>✔ Edit Tasks</li>
        <li>✔ Delete Tasks</li>
        <li>✔ Complete Tasks</li>
        <li>✔ Responsive Design</li>
        <li>✔ Interactive UI</li>
      </ul>

    </div>
  );
}

/* Tasks Page */
function Tasks({
  task,
  setTask,
  todos,
  addTodo,
  deleteTodo,
  toggleComplete,
  editTodo,
}) {
  return (
    <div className="todo-container">

      <h2 className="tasks-title">
        My Tasks
      </h2>

      {/* Input Section */}
      <div className="input-section">

        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTodo}>
          Add
        </button>

      </div>

      {/* Todo List */}
      <div className="todo-list">

        {todos.length === 0 ? (
          <p className="empty">
            No Tasks Available
          </p>
        ) : (
          todos.map((todo) => (
            <div
              className="todo-card"
              key={todo.id}
            >

              <div>

                <h3
                  className={
                    todo.completed
                      ? "completed"
                      : ""
                  }
                >
                  {todo.text}
                </h3>

                <p
                  className={
                    todo.completed
                      ? "completed-status"
                      : "active-status"
                  }
                >
                  {todo.completed
                    ? "Completed"
                    : "Active"}
                </p>

              </div>

              {/* Buttons */}
              <div className="buttons">

                <button
                  className="complete-btn"
                  onClick={() =>
                    toggleComplete(todo.id)
                  }
                >
                  {todo.completed
                    ? "Undo"
                    : "Complete"}
                </button>

                <button
                  className="edit-btn"
                  onClick={() =>
                    editTodo(todo.id)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTodo(todo.id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

function App() {

  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Add Todo
  const addTodo = () => {

    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  // Complete Todo
  const toggleComplete = (id) => {

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );
  };

  // Edit Todo
  const editTodo = (id) => {

    const updatedText =
      prompt("Edit Task");

    if (!updatedText) return;

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: updatedText,
            }
          : todo
      )
    );
  };

  return (
    <BrowserRouter>

      {/* Header */}
      <header className="header">

        {/* Logo */}
        <div className="logo-section">

          <img
            src="https://cdn-icons-png.flaticon.com/512/9068/9068676.png"
            alt="logo"
            className="logo"
          />

          <h1>Todo App</h1>

        </div>

        {/* Navigation */}
        <nav className="nav-buttons">

          <Link to="/">
            <button className="nav-btn">
              Home
            </button>
          </Link>

          <Link to="/about">
            <button className="nav-btn">
              About
            </button>
          </Link>

          <Link to="/tasks">
            <button className="nav-btn">
              Tasks
            </button>
          </Link>

        </nav>

      </header>

      {/* Main */}
      <div className="app">

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/tasks"
            element={
              <Tasks
                task={task}
                setTask={setTask}
                todos={todos}
                addTodo={addTodo}
                deleteTodo={deleteTodo}
                toggleComplete={toggleComplete}
                editTodo={editTodo}
              />
            }
          />

        </Routes>

      </div>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 Todo App | Created by Navyasri
        </p>
      </footer>

    </BrowserRouter>
  );
}

export default App;
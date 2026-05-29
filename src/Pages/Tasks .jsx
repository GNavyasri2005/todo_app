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

      {/* Input Section */}
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTodo}>Add</button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="empty">No Tasks Available</p>
        ) : (
          todos.map((todo) => (
            <div className="todo-card" key={todo.id}>

              <div>
                <h3
                  className={
                    todo.completed ? "completed" : ""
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

export default Tasks;
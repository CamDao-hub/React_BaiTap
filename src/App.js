import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Go to supermarket", done: false },
    { id: 2, text: "Do homework", done: false },
    { id: 3, text: "Play game", done: false },
    { id: 4, text: "Read novel", done: false },
  ]);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // ===== CREATE MODAL =====
  const [showModal, setShowModal] = useState(false);
  const [newTodo, setNewTodo] = useState("");
  const [error, setError] = useState(false);
  const inputRef = useRef(null);

  // ===== DELETE MODAL =====
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // ===== EDIT MODAL =====
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTodo, setEditTodo] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if ((showModal || showEditModal) && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showModal, showEditModal]);

  // ===== TOGGLE DONE =====
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  // ===== FILTER + SEARCH =====
  const filteredTodos = todos.filter((todo) => {
    if (filter === "done" && !todo.done) return false;
    if (filter === "in-progress" && todo.done) return false;

    if (
      search.trim() &&
      !todo.text.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  // ===== CREATE TODO =====
  const handleCreate = () => {
    if (newTodo.trim() === "") {
      setError(true);
      return;
    }

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: newTodo,
        done: false,
      },
    ]);

    setNewTodo("");
    setError(false);
    setShowModal(false);
  };

  // ===== DELETE TODO =====
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setTodos(todos.filter(todo => todo.id !== deleteId));
    setShowDeleteModal(false);
    setDeleteId(null);
  };

  // ===== EDIT TODO =====
  const openEditModal = (todo) => {
    setEditId(todo.id);
    setEditTodo(todo.text);
    setShowEditModal(true);
  };

  const confirmEdit = () => {
    if (editTodo.trim() === "") return;

    setTodos(
      todos.map(todo =>
        todo.id === editId ? { ...todo, text: editTodo } : todo
      )
    );

    setShowEditModal(false);
    setEditId(null);
    setEditTodo("");
  };

  return (
    <div className="big-box">
      <div className="box">
        <h1 className="title">TODO</h1>

        {/* Search + Create */}
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Input search key"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn-create" onClick={() => setShowModal(true)}>
            Create
          </button>
        </div>

        {/* Filters */}
        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "done" ? "active" : ""}
            onClick={() => setFilter("done")}
          >
            Done
          </button>
          <button
            className={filter === "in-progress" ? "active" : ""}
            onClick={() => setFilter("in-progress")}
          >
            In-progress
          </button>
        </div>

        {/* Todo list */}
        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <p className="no-result">No search found</p>
          ) : (
            filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className={`todo-item ${todo.done ? "done" : ""}`}
              >
                <span onClick={() => toggleTodo(todo.id)}>
                  {todo.text}
                </span>

                <div className="actions">
                  <button
  className="btn edit"
  onClick={() => openEditModal(todo)}
>
  <i className="bi bi-pencil-square"></i>
</button>

<button
  className="btn delete"
  onClick={() => openDeleteModal(todo.id)}
>
  <i className="bi bi-trash"></i>
</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ===== CREATE MODAL ===== */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Create new todo</h3>

            <input
              ref={inputRef}
              value={newTodo}
              onChange={(e) => {
                setNewTodo(e.target.value);
                setError(false);
              }}
              className={error ? "modal-input error" : "modal-input"}
              placeholder="Enter todo..."
            />

            {error && <p className="error-text">Please enter todo name!!</p>}

            <div className="modal-actions">
              <button className="btn-create" onClick={handleCreate}>
                Create
              </button>
              <button className="btn-close" onClick={() => setShowModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== EDIT MODAL ===== */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit todo</h3>

            <input
              ref={inputRef}
              value={editTodo}
              onChange={(e) => setEditTodo(e.target.value)}
              className="modal-input"
            />

            <div className="modal-actions">
              <button className="btn-create" onClick={confirmEdit}>
                Update
              </button>
              <button
                className="btn-close"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== DELETE MODAL ===== */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete this todo</h3>
            <p className="delete-text">
              Are you sure you want to delete this todo?
            </p>

            <div className="modal-actions">
              <button
                className="btn-delete-confirm"
                onClick={confirmDelete}
              >
                Delete
              </button>
              <button
                className="btn-close"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

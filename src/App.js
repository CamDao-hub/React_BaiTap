import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { text: "Go to supermarket", done: false },
    { text: "Do homework", done: true },
    { text: "Play game", done: false },
    { text: "Read novel", done: false },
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
  const [deleteIndex, setDeleteIndex] = useState(null);

  // ===== EDIT MODAL =====
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTodo, setEditTodo] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    if ((showModal || showEditModal) && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showModal, showEditModal]);

  // ===== TOGGLE DONE =====
  const toggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].done = !newTodos[index].done;
    setTodos(newTodos);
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
    setTodos([...todos, { text: newTodo, done: false }]);
    setNewTodo("");
    setError(false);
    setShowModal(false);
  };

  // ===== DELETE TODO =====
  const openDeleteModal = (index) => {
    setDeleteIndex(index);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setTodos(todos.filter((_, i) => i !== deleteIndex));
    setShowDeleteModal(false);
    setDeleteIndex(null);
  };

  // ===== UPDATE TODO =====
  const openEditModal = (index) => {
    setEditIndex(index);
    setEditTodo(todos[index].text);
    setShowEditModal(true);
  };

  const confirmEdit = () => {
    if (editTodo.trim() === "") return;
    const newTodos = [...todos];
    newTodos[editIndex].text = editTodo;
    setTodos(newTodos);
    setShowEditModal(false);
    setEditIndex(null);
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
            filteredTodos.map((todo, index) => (
              <div
                key={index}
                className={`todo-item ${todo.done ? "done" : ""}`}
              >
                <span onClick={() => toggleTodo(index)}>
                  {todo.text}
                </span>

                <div className="actions">
                  <button
                    className="btn edit"
                    onClick={() => openEditModal(index)}
                  >
                    <i className="bi bi-pencil-square"></i>
                  </button>

                  <button
                    className="btn delete"
                    onClick={() => openDeleteModal(index)}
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
              <button className="btn-close" onClick={() => setShowEditModal(false)}>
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
              <button className="btn-delete-confirm" onClick={confirmDelete}>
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

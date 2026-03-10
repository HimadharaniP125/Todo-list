import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  const addTodo = () => {
    if (input.trim() !== '') {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }])
      setInput('')
    }
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const editTodo = (id, text) => {
    setEditingId(id)
    setEditText(text)
  }

  const updateTodo = (id) => {
    if (editText.trim() !== '') {
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, text: editText } : todo
      ))
      setEditingId(null)
      setEditText('')
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditText('')
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  const handleEditKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      updateTodo(id)
    } else if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  const completedCount = todos.filter(todo => todo.completed).length

  return (
    <div className="app-container">
      <div className="container mt-5 mb-5">
        <div className="card shadow-lg todo-card">
          <div className="card-header bg-warning text-dark">
            <h1 className="mb-0">📝 My To-Do List</h1>
          </div>
          <div className="card-body">
            <div className="input-group mb-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a new task..."
                className="form-control form-control-lg"
              />
              <button onClick={addTodo} className="btn btn-warning btn-lg fw-bold">Add</button>
            </div>

            <div className="row mb-4">
              <div className="col-6">
                <div className="alert alert-info mb-0">
                  <strong>{todos.length}</strong> total
                </div>
              </div>
              <div className="col-6">
                <div className="alert alert-success mb-0">
                  <strong>{completedCount}</strong> completed
                </div>
              </div>
            </div>

            <div className="todos-section">
              {todos.length === 0 ? (
                <p className="text-center text-muted py-5">No tasks yet. Add one to get started! 🚀</p>
              ) : (
                <ul className="list-group">
                  {todos.map(todo => (
                    <li key={todo.id} className="list-group-item d-flex align-items-center justify-content-between flex-wrap gap-2">
                      {editingId === todo.id ? (
                        <div className="edit-section w-100">
                          <input
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            onKeyPress={(e) => handleEditKeyPress(e, todo.id)}
                            className="form-control mb-2"
                            autoFocus
                          />
                          <div className="edit-buttons d-flex gap-2">
                            <button
                              onClick={() => updateTodo(todo.id)}
                              className="btn btn-success btn-sm fw-bold"
                            >
                              ✓ Update
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="btn btn-secondary btn-sm fw-bold"
                            >
                              ✕ Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="form-check flex-grow-1">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={todo.completed}
                              onChange={() => toggleComplete(todo.id)}
                              id={`todo-${todo.id}`}
                            />
                            <label className={`form-check-label ${todo.completed ? 'text-decoration-line-through text-muted' : ''}`} htmlFor={`todo-${todo.id}`}>
                              {todo.text}
                            </label>
                          </div>
                          <div className="btn-group-actions d-flex gap-2">
                            <button
                              onClick={() => editTodo(todo.id, todo.text)}
                              className="btn btn-primary btn-sm fw-bold"
                            >
                              ✎ Edit
                            </button>
                            <button
                              onClick={() => deleteTodo(todo.id)}
                              className="btn btn-danger btn-sm"
                            >
                              ×
                            </button>
                          </div>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {completedCount > 0 && (
              <button onClick={clearCompleted} className="btn btn-warning w-100 mt-4 fw-bold">
                Clear Completed ({completedCount})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

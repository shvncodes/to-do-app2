import "./NewTodo.css";

export default function NewTodo() {
  return (
    <div className="new-todo-card">
      <div className="new-todo-header">
        <div>
          <h2 className="new-todo-title">New todo</h2>
          <p className="new-todo-subtitle">Add a short title and a few details.</p>
        </div>
        <button className="btn btn-ghost new-todo-close" aria-label="Close new todo">
          ×
        </button>
      </div>

      <div className="new-todo-body">
        <div className="new-todo-field">
          <label className="field-label" htmlFor="task">
            Task
          </label>
          <input
            type="text"
            id="task"
            placeholder="e.g. Buy groceries"
            className="input"
          />
        </div>

        <div className="new-todo-field">
          <label className="field-label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            placeholder="Optional details to remember…"
            className="textarea"
          />
        </div>
      </div>

      <div className="new-todo-footer">
        <div className="new-todo-footer-left">
          <label className="field-label" htmlFor="category">
            Category
          </label>
          <select id="category" className="select">
            <option value="personal">Personal</option>
            <option value="work">Work</option>
            <option value="finance">Finance</option>
          </select>
        </div>
        <button className="btn btn-primary">Save</button>
      </div>
    </div>
  );
}

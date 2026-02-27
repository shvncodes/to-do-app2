import TodoTask from "./todoTask";

export default function ToDo() {
  return (
    <div className="todo-card">
      <div className="todo-header-row">
        <div className="todo-search">
          <label htmlFor="search" className="field-label">
            Search
          </label>
          <input
            type="text"
            id="search"
            className="input todo-search-input"
            placeholder="Search tasks…"
          />
        </div>
        <button className="btn btn-primary todo-add-btn">Add todo</button>
      </div>

      <div className="todo-list-wrapper">
        <div className="todo-empty-state">No tasks yet. Add your first one.</div>
        <TodoTask />
      </div>
    </div>
  );
}

export default function TodoTask() {
  return (
    <div className="todo-task">
      <div className="todo-task-left">
        <label className="todo-task-checkbox-label" htmlFor="completeTask">
          <input type="checkbox" id="completeTask" className="todo-task-checkbox" />
        </label>
        <div className="todo-task-text">
          <p className="todo-task-title">Example task</p>
          <p className="todo-task-description">Short description about this todo.</p>
          <div className="todo-task-meta">
            <span className="todo-task-date">Today</span>
          </div>
        </div>
      </div>
      <div className="todo-task-right">
        <span className="pill">Personal</span>
        <div className="todo-task-actions">
          <button className="btn btn-ghost todo-task-action">Edit</button>
          <button className="btn btn-ghost todo-task-action">Remove</button>
        </div>
      </div>
    </div>
  );
}

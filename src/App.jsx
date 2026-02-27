import ToDo from "./ToDo";
import "./App.css";
import NewTodo from "./newTodo";

export default function App() {
  return (
    <div className="app-root">
      <div className="app-shell">
        <header className="app-header">
          <h1 className="app-title">Todo List</h1>
          <p className="app-subtitle">Keep track of what needs to get done.</p>
        </header>
        <main className="app-main">
          <section className="app-column">
            <ToDo />
          </section>
          <section className="app-column app-column-secondary">
            <NewTodo />
          </section>
        </main>
      </div>
    </div>
  );
}

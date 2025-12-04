import Todo from "./assets/components/todo";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Ma Todo App</h1>
      </header>

      <main className="main">
        <Todo />
      </main>

      <footer className="footer">© 2025 — TPreact</footer>
    </div>
  )
}

export default App
import { useState } from "react";

type TodoItem = {
  id: number;
  text: string;
  done: boolean;
};

export default function Todo() {
  const [items, setItems] = useState<TodoItem[]>([]);
  const [text, setText] = useState("");

  function addItem(e?: React.FormEvent) {
    e?.preventDefault();
    const value = text.trim();
    if (!value) return;

    const newItem: TodoItem = {
      id: Date.now(),
      text: value,
      done: false,
    };

    setItems((prev) => [newItem, ...prev]);
    setText("");
  }

  function removeItem(id: number) {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  function toggleDone(id: number) {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it))
    );
  }

  return (
    <div className="todo">
      <form className="todo-form" onSubmit={addItem}>
        <input
          aria-label="nouveau todo"
          placeholder="Écrire une tâche..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="todo-input"
        />
        <button type="submit" className="todo-add">
          Ajouter
        </button>
      </form>

      <ul className="todo-list">
        {items.length === 0 && <li className="empty">Aucune tâche — ajoutez en une.</li>}

        {items.map((item) => (
          <li key={item.id} className={`todo-item ${item.done ? "done" : ""}`}>
            <div className="item-main">
              <label className="item-label">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleDone(item.id)}
                />
                <span className="item-text">{item.text}</span>
              </label>
            </div>

            <div className="item-actions">
              <button className="remove" onClick={() => removeItem(item.id)}>
                supprimer
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(<TodoList />);

// eslint-disable-next-line react-refresh/only-export-components
function TodoList() {
  return (
    <div className="container">
      <ul className="list">
        <li className="list-item">
          <div className="item-text">
            <input type="checkbox" className="todo-checkbox" />
            <span>Faturaları öde</span>
          </div>

          <button>Remove</button>
        </li>
        <li className="list-item">
          <div className="item-text">
            <input type="checkbox" className="todo-checkbox" />
            <span>Kitap oku (20 sayfa)</span>
          </div>

          <button>Remove</button>
        </li>
        <li className="list-item">
          <div className="item-text">
            <input type="checkbox" className="todo-checkbox" />
            <span>30 dakika yürüyüş yap</span>
          </div>
          <button>Remove</button>
        </li>
      </ul>
    </div>
  );
}

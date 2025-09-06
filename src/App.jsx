import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([...todos, { text: input, completed: false }]);
    setInput("");
  };

  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const removeTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const clearAll = () => setTodos([]);

  return (
    <div className="container">
      <h1>🚀 Todo List</h1>
      <p className="slogan">“Plan your day, conquer your goals ✨”</p>

      {/* Input Section */}
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task..."
        />
        <button className="add" onClick={addTodo}>
          Add
        </button>
      </div>

      {/* Task List */}
      <ul>
        {todos.map((todo, index) => (
          <li
            key={index}
            className={todo.completed ? "completed" : ""}
            onClick={() => toggleComplete(index)}
          >
            <span>{todo.text}</span>
            <button className="delete" onClick={() => removeTodo(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Task Counter & Clear All */}
      <div className="task-counter">
        Pending Tasks: {todos.filter((todo) => !todo.completed).length}
      </div>
      {todos.length > 0 && (
        <button className="clear" onClick={clearAll}>
          Clear All
        </button>
      )}

      <footer>“Small daily improvements lead to big results 💪”</footer>
    </div>
  );
}

export default App;

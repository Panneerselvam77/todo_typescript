import { useState } from "react";
import type { Todo } from "./types";

export default function TodoComp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputs, setInputs] = useState<string>("");

  const addTodo = () => {
    if (!inputs.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: inputs,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputs("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div>
      <h1>My TODO List</h1>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <label htmlFor="inputLable">Todo task: </label>
        <input
          type="text"
          onChange={(e) => setInputs(e.target.value)}
          value={inputs}
          placeholder="Add task..."
        />
        <button onClick={addTodo}>Add Task:</button>
      </div>
      <div>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} onClick={() => toggleTodo(todo.id)}>
              <span
                style={{
                  cursor: "pointer",
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.text}
              </span>
              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

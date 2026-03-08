export default function TodoItem({ todo, toggleComplete, deleteTodo }) {
  return (
    <div className="todo-item">
      <span
        className={todo.completed ? "completed" : ""}
        onClick={() => toggleComplete(todo.id)}
        style={{ cursor: "pointer" }}
      >
        {todo.text}
      </span>

      <button onClick={() => deleteTodo(todo.id)}>
        ❌
      </button>
    </div>
  );
}
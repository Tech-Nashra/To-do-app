


function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? "todo-item done" : "todo-item"}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.text}</span>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        ✕
      </button>
    </li>
  );
}

export default TodoItem;


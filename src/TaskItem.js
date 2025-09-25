function TaskItem({ task, date, onDelete, index }) {
  return (
    <li className="task-item">
      <div>
        <span className="task-text">{task}</span>
        <span className="task-date">{date}</span>
      </div>
      <button className="delete-button" onClick={() => onDelete(index)}>
        Eliminar
      </button>
    </li>
  );
}

export default TaskItem;
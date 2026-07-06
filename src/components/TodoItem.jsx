import React from 'react';
function TodoItem({ task, onToggleComplete, onDeleteTask }) {
  const isOverdue = Overdue(task);
  return (
    <li 
      className={`todo-item ${task.isCompleted ? 'completed' : ''} 
      ${isOverdue ? 'overdue' :''}
      priority-${task.priority.toLowerCase()}`
    }>
      <div className="task-content" onClick={() => onToggleComplete(task.id)}>
        <span className="checkbox">
          {task.isCompleted ? '✓' : ''}
        </span>
        <div className="text-details">
          <span className="task-text">{task.text}</span>
          <div className="badges">
            <span className={`badge priority`}>{task.priority}</span>
            <span className="badge category">{task.category}</span>
            {task.dueDate && <span className="badge date">📅 {task.dueDate}</span>}
          </div>
        </div>
      </div>
      <button className="delete-btn" onClick={() => onDeleteTask(task.id)}>✕</button>
    </li>
  );
}

export default TodoItem;
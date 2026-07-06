import React, { useState } from 'react';

function TodoForm({ onAddTask }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAddTask({ text, priority, category, dueDate });
    setText('');
    setPriority('Medium');
    setCategory('Personal');
    setDueDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form-advanced">
      <div className="input-row">
        <input
          type="text"
          placeholder="Add a high-priority assignment or task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="todo-input"
        />
        <button type="submit" className="add-btn">Create</button>
      </div>
      
      <div className="metadata-row">
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
          <option value="Study">Study</option>
        </select>

        <input 
          type="date" 
          value={dueDate} 
          onChange={(e) => setDueDate(e.target.value)} 
        />
      </div>
    </form>
  );
}

export default TodoForm;
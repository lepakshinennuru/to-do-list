import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoControls from './components/TodoControls';
import Header from './components/Header';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('pro_workspace_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme_mode');
    return savedTheme ? savedTheme === 'dark' : false;
  });

  useEffect(() => {
    localStorage.setItem('pro_workspace_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('theme_mode', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [darkMode]);

  const addTask = ({ text, priority, category, dueDate }) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      priority,
      category,
      dueDate,
      isCompleted: false
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const toggleComplete = (id) => {
    setTasks((prev) => prev.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = 
      statusFilter === 'All' ? true :
      statusFilter === 'Completed' ? task.isCompleted : !task.isCompleted;
    const matchesCategory = categoryFilter === 'All' ? true : task.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="app-container">
      <div className="workspace-card">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <TodoControls 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
        />
        <TodoForm onAddTask={addTask} />
        <TodoList 
          tasks={filteredTasks} 
          onToggleComplete={toggleComplete} 
          onDeleteTask={deleteTask} 
        />
      </div>
    </div>
  );
}

export default App;
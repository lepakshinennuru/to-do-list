import React from 'react';

function Header({ darkMode, setDarkMode }) {
  return (
    <header className="app-header">
      <div>
        <h1>To-Do List</h1>
        <p className="subtitle">Manage your Tasks and Assignments.</p>
      </div>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? '☀️ Light' : '🌙 Dark'}
      </button>
    </header>
  );
}

export default Header;
import React from 'react';
import Dashboard from './pages/Dashboard';
import './styles/App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>Retail Sales Management System</h1>
        <p>TruEstate - SDE Intern Assignment</p>
      </header>
      <main>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
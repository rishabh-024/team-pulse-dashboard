import React from 'react';
import Dashboard from './pages/Dashboard';
import useIdleTimer from './hooks/useIdleTimer'
import './App.css'

function App() {
  useIdleTimer(600000);
  return (
    <>
      <div className="antialiased text-slate-900 bg-slate-50 dark:bg-slate-950">
        <Dashboard />
      </div>
    </>
  );
}

export default App

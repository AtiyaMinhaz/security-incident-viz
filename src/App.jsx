// src/App.jsx
import './App.css';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Security Incident Analytics Dashboard</h1>
        <p>
          An interactive visualization of incident trends by month, severity,
          and attack type, built with React and Recharts.
        </p>
      </header>

      <main>
        <Dashboard />
      </main>

      <footer className="app-footer">
        <p>Created by Atiya Minhaz Shaik · React · Recharts</p>
      </footer>
    </div>
  );
}

export default App;


import React, { useState, useEffect } from 'react';
import SystemResources from './components/SystemResources';
import DockerContainers from './components/DockerContainers';
import DatabaseStatus from './components/DatabaseStatus';
import './styles/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('system');
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Unraid Dashboard</h1>
        <span className="last-update">
          Last Update: {lastUpdate.toLocaleTimeString()}
        </span>
      </header>

      <nav className="app-nav">
        <button
          className={activeTab === 'system' ? 'active' : ''}
          onClick={() => setActiveTab('system')}
        >
          System Resources
        </button>
        <button
          className={activeTab === 'docker' ? 'active' : ''}
          onClick={() => setActiveTab('docker')}
        >
          Docker Services
        </button>
        <button
          className={activeTab === 'database' ? 'active' : ''}
          onClick={() => setActiveTab('database')}
        >
          Database
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'system' && <SystemResources key={lastUpdate} />}
        {activeTab === 'docker' && <DockerContainers key={lastUpdate} />}
        {activeTab === 'database' && <DatabaseStatus key={lastUpdate} />}
      </main>
    </div>
  );
}

export default App;

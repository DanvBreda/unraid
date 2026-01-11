import React, { useState, useEffect } from 'react';
import { fetchDockerContainers, controlContainer } from '../services/api';
import '../styles/DockerContainers.css';

function DockerContainers() {
  const [containers, setContainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadContainers();
  }, []);

  const loadContainers = async () => {
    try {
      setLoading(true);
      const data = await fetchDockerContainers();
      setContainers(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleContainerAction = async (id, action) => {
    try {
      await controlContainer(id, action);
      setTimeout(loadContainers, 1000);
    } catch (err) {
      alert(`Error performing ${action}: ${err.message}`);
    }
  };

  const formatBytes = (bytes) => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const getStateClass = (state) => {
    return state.toLowerCase();
  };

  if (loading) return <div className="loading">Loading Docker containers...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="docker-containers">
      <div className="containers-header">
        <h2>Docker Containers ({containers.length})</h2>
        <button onClick={loadContainers} className="refresh-btn">Refresh</button>
      </div>

      <div className="containers-grid">
        {containers.map((container) => (
          <div key={container.id} className={`container-card ${getStateClass(container.state)}`}>
            <div className="container-header">
              <h3>{container.name}</h3>
              <span className={`status-badge ${getStateClass(container.state)}`}>
                {container.state}
              </span>
            </div>

            <div className="container-info">
              <p><strong>Image:</strong> {container.image}</p>
              <p><strong>Status:</strong> {container.status}</p>

              {container.state === 'running' && (
                <>
                  <div className="resource-usage">
                    <div className="usage-item">
                      <span className="usage-label">CPU:</span>
                      <span className="usage-value">{container.cpu.toFixed(2)}%</span>
                    </div>
                    <div className="usage-item">
                      <span className="usage-label">Memory:</span>
                      <span className="usage-value">
                        {formatBytes(container.memory.usage)} / {formatBytes(container.memory.limit)}
                        <span className="usage-percent"> ({container.memory.percent.toFixed(1)}%)</span>
                      </span>
                    </div>
                  </div>

                  {container.ports && container.ports.length > 0 && (
                    <div className="ports">
                      <strong>Ports:</strong>
                      {container.ports.map((port, idx) => (
                        <span key={idx} className="port-badge">
                          {port.PublicPort ? `${port.PublicPort}:${port.PrivatePort}` : port.PrivatePort}
                        </span>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="container-actions">
              {container.state === 'running' ? (
                <>
                  <button
                    onClick={() => handleContainerAction(container.id, 'restart')}
                    className="action-btn restart"
                  >
                    Restart
                  </button>
                  <button
                    onClick={() => handleContainerAction(container.id, 'stop')}
                    className="action-btn stop"
                  >
                    Stop
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleContainerAction(container.id, 'start')}
                  className="action-btn start"
                >
                  Start
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DockerContainers;

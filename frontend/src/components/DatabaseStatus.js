import React, { useState, useEffect } from 'react';
import { fetchDatabaseStatus } from '../services/api';
import '../styles/DatabaseStatus.css';

function DatabaseStatus() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStatus();
  }, []);

  const loadStatus = async () => {
    try {
      setLoading(true);
      const data = await fetchDatabaseStatus();
      setStatus(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Checking database connection...</div>;

  return (
    <div className="database-status">
      <div className="status-card">
        <h2>MariaDB Database Connection</h2>

        {error ? (
          <div className="connection-status error">
            <div className="status-icon">✗</div>
            <div className="status-text">
              <h3>Connection Failed</h3>
              <p>{error}</p>
            </div>
          </div>
        ) : (
          <div className="connection-status success">
            <div className="status-icon">✓</div>
            <div className="status-text">
              <h3>Connected Successfully</h3>
              <p>Database is ready and accepting connections</p>
            </div>
          </div>
        )}

        <div className="connection-details">
          <h3>Connection Information</h3>
          <p><strong>Host:</strong> {process.env.REACT_APP_DB_HOST || 'mariadb'}</p>
          <p><strong>Port:</strong> {process.env.REACT_APP_DB_PORT || '3306'}</p>
          <p><strong>Database:</strong> {process.env.REACT_APP_DB_NAME || 'unraid_dashboard'}</p>
        </div>

        <button onClick={loadStatus} className="refresh-btn">
          Test Connection
        </button>
      </div>

      <div className="info-card">
        <h3>About Database Integration</h3>
        <p>
          This dashboard connects to an external MariaDB database. You can use this
          connection to store and retrieve data for your Unraid system.
        </p>
        <p>
          Configure the database connection using environment variables in the
          docker-compose.yml file.
        </p>
      </div>
    </div>
  );
}

export default DatabaseStatus;

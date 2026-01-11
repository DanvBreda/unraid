import React, { useState, useEffect } from 'react';
import { fetchSystemResources } from '../services/api';
import '../styles/SystemResources.css';

function SystemResources() {
  const [resources, setResources] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      setLoading(true);
      const data = await fetchSystemResources();
      setResources(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatBytes = (bytes) => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  if (loading) return <div className="loading">Loading system resources...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!resources) return null;

  return (
    <div className="system-resources">
      <div className="resource-card">
        <h2>CPU</h2>
        <div className="resource-info">
          <p><strong>Brand:</strong> {resources.cpu.brand}</p>
          <p><strong>Cores:</strong> {resources.cpu.cores} ({resources.cpu.physicalCores} physical)</p>
          <p><strong>Speed:</strong> {resources.cpu.speed} GHz</p>
          <div className="progress-bar">
            <div className="progress-label">Load: {resources.cpu.currentLoad.toFixed(2)}%</div>
            <div className="progress-track">
              <div
                className="progress-fill cpu"
                style={{ width: `${resources.cpu.currentLoad}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="resource-card">
        <h2>Memory</h2>
        <div className="resource-info">
          <p><strong>Total:</strong> {formatBytes(resources.memory.total)}</p>
          <p><strong>Used:</strong> {formatBytes(resources.memory.used)}</p>
          <p><strong>Free:</strong> {formatBytes(resources.memory.free)}</p>
          <div className="progress-bar">
            <div className="progress-label">Usage: {resources.memory.percentUsed}%</div>
            <div className="progress-track">
              <div
                className="progress-fill memory"
                style={{ width: `${resources.memory.percentUsed}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="resource-card full-width">
        <h2>Disk Usage</h2>
        <div className="disk-grid">
          {resources.disk.map((disk, index) => (
            <div key={index} className="disk-item">
              <p className="disk-mount"><strong>{disk.mount}</strong></p>
              <p className="disk-details">{disk.fs} ({disk.type})</p>
              <p className="disk-size">{formatBytes(disk.size)}</p>
              <div className="progress-bar">
                <div className="progress-label">Used: {disk.percentUsed.toFixed(1)}%</div>
                <div className="progress-track">
                  <div
                    className="progress-fill disk"
                    style={{ width: `${disk.percentUsed}%` }}
                  />
                </div>
              </div>
              <p className="disk-available">Available: {formatBytes(disk.available)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="resource-card full-width">
        <h2>Network</h2>
        <div className="network-grid">
          {resources.network.map((net, index) => (
            <div key={index} className="network-item">
              <h3>{net.iface}</h3>
              <p><strong>↓ RX:</strong> {formatBytes(net.rx_bytes)} ({formatBytes(net.rx_sec)}/s)</p>
              <p><strong>↑ TX:</strong> {formatBytes(net.tx_bytes)} ({formatBytes(net.tx_sec)}/s)</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SystemResources;

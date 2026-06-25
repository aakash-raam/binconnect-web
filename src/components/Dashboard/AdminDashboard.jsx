import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllReports } from '../../services/database';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      const reports = await getAllReports();
      const reportArray = Object.values(reports || {});
      setStats({
        total: reportArray.length,
        pending: reportArray.filter(r => r.status === 'Pending').length,
        inProgress: reportArray.filter(r => r.status === 'In Progress').length,
        resolved: reportArray.filter(r => r.status === 'Resolved').length
      });
    };
    fetchStats();
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Reports</h3>
          <p className="stat-number">{stats.total}</p>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <p className="stat-number pending">{stats.pending}</p>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <p className="stat-number progress">{stats.inProgress}</p>
        </div>
        <div className="stat-card">
          <h3>Resolved</h3>
          <p className="stat-number resolved">{stats.resolved}</p>
        </div>
      </div>
      <div className="action-grid">
        <Link to="/admin/reports" className="action-card">
          <h2>📋 Manage Reports</h2>
          <p>View and assign tasks</p>
        </Link>
        <Link to="/admin/heatmap" className="action-card">
          <h2>🗺️ Heat Map</h2>
          <p>View overflow zones</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;

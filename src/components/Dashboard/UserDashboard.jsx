import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../../services/auth';
import { getUserData } from '../../services/database';

const UserDashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = getCurrentUser();

        if (!user) {
          navigate('/login');
          return;
        }

        const data = await getUserData(user.uid);

        // ✅ IMPORTANT FIX: Redirect admin users
        if (data?.role === 'admin') {
          navigate('/admin-dashboard');
          return;
        }

        setUserData(data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  // ✅ Prevent dashboard from rendering before data loads
  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>Welcome back, {userData?.name}!</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Your Points</h3>
          <p className="stat-number">{userData?.points || 0}</p>
        </div>
      </div>

      <div className="action-grid">
        <Link to="/report" className="action-card">
          <h2>📍 Report Bin</h2>
          <p>Submit a new overflow report</p>
        </Link>

        <Link to="/leaderboard" className="action-card">
          <h2>🏆 Leaderboard</h2>
          <p>View top contributors</p>
        </Link>

        <Link to="/my-reports" className="action-card">
          <h2>📋 My Reports</h2>
          <p>Track your submissions</p>
        </Link>
      </div>
    </div>
  );
};

export default UserDashboard;

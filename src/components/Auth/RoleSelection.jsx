import React from 'react';
import { Link } from 'react-router-dom';

const RoleSelection = () => {
  return (
    <div className="role-selection-container">
      <div className="role-selection-content">
        <h1>Choose Your Role</h1>
        <p className="subtitle">Select how you want to use BinConnect</p>
        
        <div className="role-cards">
          <Link to="/signup" className="role-card user-card">
            <div className="role-icon">👤</div>
            <h2>I'm a Student/User</h2>
            <p>Report overflowing bins and help keep the campus clean</p>
            <ul>
              <li>✓ Report bin issues with photos</li>
              <li>✓ Track your reports in real-time</li>
              <li>✓ Earn points and climb leaderboard</li>
              <li>✓ Get WhatsApp notifications</li>
            </ul>
            <button className="role-button">Sign Up as User</button>
          </Link>

          <Link to="/admin-signup" className="role-card admin-card">
            <div className="role-icon">🛡️</div>
            <h2>I'm a Campus Admin</h2>
            <p>Manage reports and coordinate cleaning operations</p>
            <ul>
              <li>✓ View all campus reports</li>
              <li>✓ Assign cleaning tasks to staff</li>
              <li>✓ Track cleaning progress</li>
              <li>✓ View heat maps of problem areas</li>
            </ul>
            <button className="role-button admin-btn">Register as Admin</button>
          </Link>
        </div>

        <div className="login-prompt">
          <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;

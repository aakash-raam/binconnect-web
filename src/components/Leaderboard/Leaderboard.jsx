import React, { useState, useEffect } from 'react';
import { getLeaderboard } from '../../services/database';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const data = await getLeaderboard();
      setLeaders(data);
      setLoading(false);
    };
    fetchLeaderboard();
  }, []);

  const getBadge = (position) => {
    switch (position) {
      case 1: return { icon: '🥇', title: 'Eco Champion' };
      case 2: return { icon: '🥈', title: 'Clean Star' };
      case 3: return { icon: '🥉', title: 'Green Hero' };
      default: return null;
    }
  };

  if (loading) return <div className="loading">Loading leaderboard...</div>;

  return (
    <div className="leaderboard-container">
      <h2>Weekly Leaderboard</h2>
      <div className="leaderboard-list">
        {leaders.map((leader, index) => {
          const badge = getBadge(index + 1);
          return (
            <div key={leader.id} className={`leaderboard-item ${index < 3 ? 'top-three' : ''}`}>
              <div className="rank">{index + 1}</div>
              <div className="user-info">
                <h3>{leader.name}</h3>
                {badge && <span className="badge">{badge.icon} {badge.title}</span>}
              </div>
              <div className="points">{leader.points} pts</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Leaderboard;

import React, { useState, useEffect } from 'react';
import { getCurrentUser } from '../../services/auth';
import { getUserReports } from '../../services/database';
import ReportCard from './ReportCard';

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      const user = getCurrentUser();
      if (user) {
        const userReports = await getUserReports(user.uid);
        setReports(Object.entries(userReports || {}).map(([id, data]) => ({ id, ...data })));
      }
      setLoading(false);
    };
    fetchReports();
  }, []);

  if (loading) return <div className="loading">Loading reports...</div>;

  return (
    <div className="my-reports-container">
      <h2>My Reports</h2>
      {reports.length === 0 ? (
        <p className="empty-state">No reports submitted yet.</p>
      ) : (
        <div className="reports-grid">
          {reports.map(report => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReports;

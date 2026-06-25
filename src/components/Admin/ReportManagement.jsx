import React, { useState, useEffect } from 'react';
import { getAllReports, updateReportStatus } from '../../services/database';
import { sendWhatsAppNotification } from '../../services/whatsapp';

const ReportManagement = () => {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchReports = async () => {
      const allReports = await getAllReports();
      const reportArray = Object.entries(allReports || {}).map(([id, data]) => ({ id, ...data }));
      setReports(reportArray.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
    };
    fetchReports();
  }, []);

  const handleStatusUpdate = async (reportId, newStatus, phoneNumber) => {
    await updateReportStatus(reportId, newStatus);
    const message = newStatus === 'In Progress' 
      ? 'Your report has been accepted and cleaning is in progress.'
      : 'The reported bin has been cleaned. Thank you for your contribution!';
    await sendWhatsAppNotification(phoneNumber, message);
    window.location.reload();
  };

  const filteredReports = reports.filter(report => 
    filter === 'all' || report.status === filter
  );

  return (
    <div className="admin-reports-container">
      <h2>Report Management</h2>
      <div className="filter-buttons">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>
          All ({reports.length})
        </button>
        <button onClick={() => setFilter('Pending')} className={filter === 'Pending' ? 'active' : ''}>
          Pending ({reports.filter(r => r.status === 'Pending').length})
        </button>
        <button onClick={() => setFilter('In Progress')} className={filter === 'In Progress' ? 'active' : ''}>
          In Progress ({reports.filter(r => r.status === 'In Progress').length})
        </button>
        <button onClick={() => setFilter('Resolved')} className={filter === 'Resolved' ? 'active' : ''}>
          Resolved ({reports.filter(r => r.status === 'Resolved').length})
        </button>
      </div>
      <div className="admin-reports-grid">
        {filteredReports.map(report => (
          <div key={report.id} className="admin-report-card">
            <div className="report-info">
              <h3>{report.location}</h3>
              <p><strong>Zone:</strong> {report.zone}</p>
              <p><strong>Reporter:</strong> {report.userName}</p>
              <p><strong>Description:</strong> {report.description}</p>
              <p><strong>Time:</strong> {new Date(report.timestamp).toLocaleString()}</p>
              <p><strong>Status:</strong> <span className={`status-badge status-${report.status.toLowerCase().replace(' ', '-')}`}>{report.status}</span></p>
            </div>
            <img src={report.imageUrl} alt="Report" className="admin-report-image" />
            <div className="admin-actions">
              {report.status === 'Pending' && (
                <button onClick={() => handleStatusUpdate(report.id, 'In Progress', report.phoneNumber)} className="btn-accept">
                  Accept Report
                </button>
              )}
              {report.status === 'In Progress' && (
                <button onClick={() => handleStatusUpdate(report.id, 'Resolved', report.phoneNumber)} className="btn-resolve">
                  Mark as Cleaned
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportManagement;

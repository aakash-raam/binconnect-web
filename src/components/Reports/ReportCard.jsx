import React from 'react';

const ReportCard = ({ report }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'status-pending';
      case 'In Progress': return 'status-progress';
      case 'Resolved': return 'status-resolved';
      default: return '';
    }
  };

  return (
    <div className="report-card">
      <div className="report-header">
        <h3>{report.location}</h3>
        <span className={`status-badge ${getStatusColor(report.status)}`}>
          {report.status}
        </span>
      </div>
      <p className="report-description">{report.description}</p>
      <img src={report.imageUrl} alt="Bin overflow" className="report-image" />
      <div className="report-footer">
        <span className="report-date">
          {new Date(report.timestamp).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default ReportCard;

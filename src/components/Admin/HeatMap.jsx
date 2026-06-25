import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { getAllReports } from '../../services/database';
import 'leaflet/dist/leaflet.css';
import './MapFix.css';


// Fix for default markers
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png')
});

const HeatMap = () => {
  const [reports, setReports] = useState([]);
  const defaultCenter = [13.0827, 80.2707]; // Chennai coordinates - adjust to your campus

  useEffect(() => {
    const fetchReports = async () => {
      const allReports = await getAllReports();
      const reportArray = Object.values(allReports || {}).filter(r => 
        r.coordinates && 
        r.coordinates.lat && 
        r.coordinates.lng &&
        !isNaN(r.coordinates.lat) && 
        !isNaN(r.coordinates.lng)
      );
      setReports(reportArray);
    };
    fetchReports();
  }, []);

  const getColor = (status) => {
    switch (status) {
      case 'Pending': return '#ff0000';
      case 'In Progress': return '#ffa500';
      case 'Resolved': return '#00ff00';
      default: return '#808080';
    }
  };

  return (
    <div className="heatmap-container">
      <h2>Bin Overflow Heat Map</h2>
      {reports.length === 0 ? (
        <div className="empty-state">
          <p>No reports with location data available yet.</p>
          <p style={{ fontSize: '14px', color: '#666' }}>
            Reports submitted with location coordinates will appear on this map.
          </p>
        </div>
      ) : (
        <div style={{ position: 'relative', height: '600px', width: '100%' }}>
          <MapContainer 
            center={defaultCenter} 
            zoom={15} 
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
            dragging={true}
            doubleClickZoom={true}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {reports.map((report, index) => (
              <CircleMarker
                key={index}
                center={[report.coordinates.lat, report.coordinates.lng]}
                radius={20}
                fillColor={getColor(report.status)}
                color={getColor(report.status)}
                fillOpacity={0.7}
              >
                <Popup>
                  <div style={{ minWidth: '200px' }}>
                    <h4 style={{ margin: '0 0 10px 0' }}>{report.location}</h4>
                    <p><strong>Status:</strong> {report.status}</p>
                    <p><strong>Reporter:</strong> {report.userName}</p>
                    <p><strong>Date:</strong> {new Date(report.timestamp).toLocaleDateString()}</p>
                    <p style={{ marginBottom: 0 }}>{report.description}</p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      )}
      
      <div style={{ marginTop: '20px', padding: '20px', background: '#f5f5f5', borderRadius: '5px' }}>
        <h3>Legend</h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '20px', height: '20px', background: '#ff0000', borderRadius: '50%' }}></div>
            <span>Pending</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '20px', height: '20px', background: '#ffa500', borderRadius: '50%' }}></div>
            <span>In Progress</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '20px', height: '20px', background: '#00ff00', borderRadius: '50%' }}></div>
            <span>Resolved</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMap;

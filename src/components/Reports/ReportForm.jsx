import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../../services/auth';
import { submitReport, getUserData, updateUserPoints } from '../../services/database';
import { uploadImage } from '../../services/imgbb';
import { sendWhatsAppNotification } from '../../services/whatsapp';
import { moderateText } from '../../services/moderation';
import { getZoneFromLocation } from '../../utils/helpers';

const ReportForm = () => {
  const [formData, setFormData] = useState({
    location: '',
    description: '',
    image: null,
    coords: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const getLocation = () => {
    if (navigator.geolocation) {
      setFormData({ ...formData, location: 'Getting location...' });
      
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
            );
            const data = await response.json();
            
            // Extract meaningful location parts
            const address = data.address;
            let locationName = '';
            
            // Build location string from available data
            if (address.road) locationName += address.road + ', ';
            if (address.suburb) locationName += address.suburb + ', ';
            if (address.city || address.town || address.village) {
              locationName += (address.city || address.town || address.village) + ', ';
            }
            if (address.state) locationName += address.state;
            
            // If no detailed address, use display_name
            if (!locationName.trim()) {
              locationName = data.display_name;
            }
            
            setFormData({
              ...formData,
              location: locationName.replace(/, $/, ''), // Remove trailing comma
              coords: { lat, lng }
            });
          } catch (error) {
            // If reverse geocoding fails, just show coordinates
            console.error('Geocoding error:', error);
            setFormData({
              ...formData,
              location: `Near ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
              coords: { lat, lng }
            });
          }
        },
        (error) => {
          console.error('Location error:', error);
          setError('Location access denied. Please enable location in browser settings.');
          setFormData({ ...formData, location: '' });
        }
      );
    } else {
      setError('Geolocation is not supported by your browser');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size < 5242880) {
      setFormData({ ...formData, image: file });
    } else {
      setError('Image must be less than 5MB');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const isClean = await moderateText(formData.description);
      if (!isClean) {
        setError('Please use appropriate language in description');
        setLoading(false);
        return;
      }

      const user = getCurrentUser();
      const userData = await getUserData(user.uid);
      const imageUrl = await uploadImage(formData.image);
      const zone = getZoneFromLocation(formData.location);
      
      const reportData = {
        userId: user.uid,
        userName: userData.name,
        phoneNumber: userData.phoneNumber,
        location: formData.location,
        description: formData.description,
        imageUrl,
        coordinates: formData.coords,
        zone,
        status: 'Pending',
        timestamp: new Date().toISOString()
      };

      await submitReport(reportData);
      await updateUserPoints(user.uid, userData.points + 10);
      await sendWhatsAppNotification(userData.phoneNumber, 'Your bin overflow report has been submitted successfully!');
      
      navigate('/my-reports');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="report-form-container">
      <h2>Report Bin Overflow</h2>
      <form onSubmit={handleSubmit} className="report-form">
        {error && <div className="error-msg">{error}</div>}
        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            placeholder="e.g., Food Court, Library, Bus Stand"
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            required
          />
          <button type="button" onClick={getLocation} className="btn-secondary">
            📍 Use Current Location
          </button>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            placeholder="Describe the overflow situation"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            rows="4"
            required
          />
        </div>
        <div className="form-group">
          <label>Upload Photo (Required)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Report'}
        </button>
      </form>
    </div>
  );
};

export default ReportForm;

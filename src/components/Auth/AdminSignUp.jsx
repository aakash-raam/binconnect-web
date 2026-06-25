import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUser } from '../../services/auth';
import { saveUserData } from '../../services/database';

const AdminSignUp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    adminCode: '',
    phoneNumber: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.adminCode !== 'ADMIN2024') {
    setError('Invalid admin code. Please contact system administrator.');
    return;
  }

  try {
    const user = await createUser(formData.email, formData.password);

    const userData = {
      name: formData.name,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      points: 0,
      role: 'admin'
    };

    await saveUserData(user.uid, userData);

    // ✅ Save role immediately (IMPORTANT)
    localStorage.setItem("userRole", "admin");

    // ✅ Redirect based on role
    navigate('/admin-dashboard');

  } catch (err) {
    setError(err.message);
  }
};


  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Admin Registration</h2>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '1rem' }}>
          For authorized campus administrators only
        </p>
        {error && <div className="error-msg">{error}</div>}
        <input
          type="text"
          placeholder="Full Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
        <input
          type="email"
          placeholder="Official Email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
        />
        <input
          type="password"
          placeholder="Password (min 6 characters)"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          minLength="6"
          required
        />
        <input
          type="tel"
          placeholder="Phone Number (with country code)"
          value={formData.phoneNumber}
          onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
          pattern="^\+[0-9]{10,15}$"
          required
        />
        <input
          type="password"
          placeholder="Admin Access Code"
          value={formData.adminCode}
          onChange={(e) => setFormData({...formData, adminCode: e.target.value})}
          required
          style={{ borderColor: '#e74c3c' }}
        />
        <button type="submit" className="btn-primary">Register as Admin</button>
        
        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ marginBottom: '0.5rem' }}>
            Already registered as admin? <Link to="/login" style={{ color: '#e74c3c', fontWeight: 'bold' }}>Login here</Link>
          </p>
          <p style={{ fontSize: '14px', color: '#666' }}>
            Regular user? <Link to="/signup">Sign Up here</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default AdminSignUp;

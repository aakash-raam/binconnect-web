import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signInUser } from '../../services/auth';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInUser(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login to BinConnect</h2>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '1rem' }}>
          Sign in to your account (User or Admin)
        </p>
        {error && <div className="error-msg">{error}</div>}
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          required
        />
        <button type="submit" className="btn-primary">Login</button>
        
        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <p>Don't have an account? <Link to="/get-started">Get Started</Link></p>
          <p style={{ marginTop: '0.5rem', fontSize: '14px', color: '#666' }}>
            Need admin access? <Link to="/admin-signup" style={{ color: '#e74c3c' }}>Admin Registration</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;

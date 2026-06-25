import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUser } from '../../services/auth';
import { saveUserData } from '../../services/database';

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    studentId: '',
    phoneNumber: '',
    surveyCompleted: false
  });
  const [showSurvey, setShowSurvey] = useState(false);
  const [surveyAnswers, setSurveyAnswers] = useState({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const calculateSurveyPoints = () => {
    let points = 0;
    // Award points for each answered question
    Object.values(surveyAnswers).forEach(answer => {
      if (answer) points += 5;
    });
    return points;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await createUser(formData.email, formData.password);
      const surveyPoints = showSurvey ? calculateSurveyPoints() : 0;
      
      await saveUserData(user.uid, {
        name: formData.name,
        email: formData.email,
        studentId: formData.studentId,
        phoneNumber: formData.phoneNumber,
        points: surveyPoints,
        role: 'user',
        surveyData: showSurvey ? surveyAnswers : null
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Join BinConnect</h2>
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
          placeholder="Email"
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
          type="text"
          placeholder="Student ID"
          value={formData.studentId}
          onChange={(e) => setFormData({...formData, studentId: e.target.value})}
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
        
        <button 
          type="button" 
          className="btn-secondary" 
          onClick={() => setShowSurvey(!showSurvey)}
          style={{ marginBottom: '1rem' }}
        >
          {showSurvey ? '− Hide' : '+ Take'} Cleanliness Survey (Earn up to 25 points!)
        </button>
        
        {showSurvey && (
          <div className="survey" style={{ 
            background: '#f8f9fa', 
            padding: '1.5rem', 
            borderRadius: '8px',
            marginBottom: '1rem' 
          }}>
            <h3 style={{ marginBottom: '1rem', color: '#2ecc71' }}>
              🌱 Campus Cleanliness Survey
            </h3>
            
            <div className="survey-question">
              <p><strong>1. How often do you use campus bins?</strong></p>
              <select 
                value={surveyAnswers.q1} 
                onChange={(e) => setSurveyAnswers({...surveyAnswers, q1: e.target.value})}
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
              >
                <option value="">Select an answer</option>
                <option value="always">Always</option>
                <option value="often">Often</option>
                <option value="sometimes">Sometimes</option>
                <option value="rarely">Rarely</option>
              </select>
            </div>

            <div className="survey-question">
              <p><strong>2. Do you segregate waste before disposal?</strong></p>
              <select 
                value={surveyAnswers.q2} 
                onChange={(e) => setSurveyAnswers({...surveyAnswers, q2: e.target.value})}
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
              >
                <option value="">Select an answer</option>
                <option value="yes-always">Yes, always</option>
                <option value="yes-sometimes">Yes, sometimes</option>
                <option value="no">No</option>
                <option value="dont-know">Don't know how</option>
              </select>
            </div>

            <div className="survey-question">
              <p><strong>3. What do you usually do when you see an overflowing bin?</strong></p>
              <select 
                value={surveyAnswers.q3} 
                onChange={(e) => setSurveyAnswers({...surveyAnswers, q3: e.target.value})}
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
              >
                <option value="">Select an answer</option>
                <option value="find-another">Find another bin</option>
                <option value="report">Report to authorities</option>
                <option value="leave-beside">Leave waste beside it</option>
                <option value="take-back">Take waste back</option>
              </select>
            </div>

            <div className="survey-question">
              <p><strong>4. Which area needs more bins on campus?</strong></p>
              <select 
                value={surveyAnswers.q4} 
                onChange={(e) => setSurveyAnswers({...surveyAnswers, q4: e.target.value})}
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
              >
                <option value="">Select an answer</option>
                <option value="food-court">Food Court</option>
                <option value="library">Library</option>
                <option value="sports">Sports Complex</option>
                <option value="academic">Academic Buildings</option>
                <option value="hostel">Hostel Areas</option>
              </select>
            </div>

            <div className="survey-question">
              <p><strong>5. Would you participate in campus cleanliness drives?</strong></p>
              <select 
                value={surveyAnswers.q5} 
                onChange={(e) => setSurveyAnswers({...surveyAnswers, q5: e.target.value})}
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
              >
                <option value="">Select an answer</option>
                <option value="yes-regularly">Yes, regularly</option>
                <option value="yes-occasionally">Yes, occasionally</option>
                <option value="maybe">Maybe</option>
                <option value="no">No</option>
              </select>
            </div>

            <p style={{ fontSize: '14px', color: '#666', marginTop: '1rem' }}>
              <em>Complete all questions to earn 25 bonus points!</em>
            </p>
          </div>
        )}
        
        <button type="submit" className="btn-primary">Sign Up</button>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
};

export default SignUp;

import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import API from '../api';

export default function Register() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // 1. Core State Form Values
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    couponCode: '',
    referralCode: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // 2. AUTOMATED REFERRAL DETECTOR: Grabs '?ref=ABC123' straight out of the URL string!
  useEffect(() => {
    const refFromUrl = searchParams.get('ref');
    if (refFromUrl) {
      setFormData((prev) => ({ ...prev, referralCode: refFromUrl.toUpperCase() }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Form Submission Handler 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      // Fires registration engine directly at our backend pipeline
      const response = await API.post('/auth/register', formData);
      
      // Store the secure login session token locally in browser memory
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.role);

      setMessage('Account Activated! ₦400 Welcome Bonus Credited.');
      
      // Redirect straight to dashboard home page
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Check parameters.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', fontFamily: 'sans-serif' }}>
      <h2>JAR Hub Registration</h2>
      <p style={{ fontSize: '13px', color: '#666' }}>Plan 1 Premium Activation Required (₦3,000)</p>
      
      {message && <div style={{ color: 'green', marginBottom: '10px', fontWeight: 'bold' }}>{message}</div>}
      {error && <div style={{ color: 'red', marginBottom: '10px', fontWeight: 'bold' }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required style={{ width: '100%', marginBottom: '10px', padding: '8px', boxSizing: 'border-box' }} />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required style={{ width: '100%', marginBottom: '10px', padding: '8px', boxSizing: 'border-box' }} />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required style={{ width: '100%', marginBottom: '10px', padding: '8px', boxSizing: 'border-box' }} />
        
        {/* Coupon Field */}
        <input type="text" name="couponCode" placeholder="Coupon Code (JAR-XXXXXXXX)" value={formData.couponCode} onChange={handleChange} required style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        <p style={{ fontSize: '12px', marginTop: '4px', marginBottom: '15px' }}>
          Don't have a code? <a href="https://wa.me/your-admin-number" target="_blank" rel="noreferrer" style={{ color: '#25D366', fontWeight: 'bold', textDecoration: 'none' }}>Buy via WhatsApp Vendors</a>
        </p>

        {/* Auto-filled Referral Field */}
        <input type="text" name="referralCode" placeholder="Referral Code (Optional)" value={formData.referralCode} onChange={handleChange} style={{ width: '100%', marginBottom: '20px', padding: '8px', boxSizing: 'border-box' }} />

        <button type="submit" style={{ width: '100%', padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Activate Account & Register
        </button>
      </form>
    </div>
  );
}


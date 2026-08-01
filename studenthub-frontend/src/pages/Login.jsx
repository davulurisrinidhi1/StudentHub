import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, Mail, Loader2, AlertCircle } from 'lucide-react';
import { authService } from '../services/api';

const Login = ({ setToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const navigate = useNavigate();

  const validate = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Invalid email format';
    }
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setApiError('');

    try {
      await authService.login(email, password);
      setToast({ message: 'Welcome back! Login successful.', type: 'success' });
      navigate('/');
    } catch (err) {
      console.error(err);
      let errMsg = 'Invalid email or password';
      if (err.response && err.response.data && err.response.data.message) {
        errMsg = err.response.data.message;
      }
      setApiError(errMsg);
      setToast({ message: errMsg, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '1rem', backgroundColor: 'var(--bg-primary)' }}>
      {/* Background blur effects */}
      <div style={{ position: 'absolute', top: '25%', left: '25%', width: '384px', height: '384px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', bottom: '25%', right: '25%', width: '384px', height: '384px', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }}></div>

      <div className="animate-fade-in" style={{ width: '100%', maxWidth: '400px' }}>
        {/* Brand Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', boxShadow: 'var(--shadow-lg)' }}>
            <GraduationCap size={40} style={{ color: 'var(--primary)' }} />
          </div>
          <h1 className="title" style={{ fontSize: '1.875rem', fontWeight: '800', letterSpacing: '-0.025em', background: 'linear-gradient(to right, var(--primary), var(--accent-cyan))', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            StudentHub
          </h1>
          <p className="subtitle" style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Administrator Authentication Portal
          </p>
        </div>

        {/* Glassmorphic Login Form Container */}
        <div className="glass-card">
          <h2 className="title" style={{ fontSize: '1.25rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            Sign In to Dashboard
          </h2>

          {apiError && (
            <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', borderRadius: '8px', background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)', color: 'var(--accent-rose)', fontSize: '0.875rem' }}>
              <AlertCircle size={20} style={{ flexShrink: 0 }} />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Email Field */}
            <div className="form-group" style={{ position: 'relative', marginBottom: '0' }}>
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={20} style={{ position: 'absolute', left: '14px', top: '12px', color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  className="form-input"
                  style={{ paddingLeft: '44px', borderColor: errors.email ? 'var(--accent-rose)' : undefined }}
                  placeholder="admin@studenthub.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div className="form-group" style={{ position: 'relative', marginBottom: '0' }}>
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={20} style={{ position: 'absolute', left: '14px', top: '12px', color: 'var(--text-muted)' }} />
                <input
                  type="password"
                  className="form-input"
                  style={{ paddingLeft: '44px', borderColor: errors.password ? 'var(--accent-rose)' : undefined }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {errors.password && <p className="error-text">{errors.password}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px', marginTop: '0.5rem' }}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Authenticating...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>

        {/* Footer info */}
        <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2rem' }}>
          Demo Credentials: <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>admin@studenthub.com</span> / <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>admin123</span>
        </p>
      </div>
    </div>
  );
};

export default Login;


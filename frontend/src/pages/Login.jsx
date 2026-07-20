import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || '';

function Login({ setUser, setToken, adminMode = false }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, { email, password });
      const loggedInUser = res.data.user;
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      setToken(res.data.token);
      setUser(loggedInUser);
      navigate(loggedInUser.role === 'admin' ? '/dashboard' : '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className={`auth-shell ${adminMode ? 'auth-shell-admin' : 'auth-shell-user'}`}>
      <div className="auth-visual">
        <div className="auth-badge">{adminMode ? 'Secure Access' : 'Welcome Back'}</div>
        <h2>{adminMode ? 'Admin Login' : 'Sign In'}</h2>
        <p>{adminMode ? 'Manage inventory, orders, and customers from one place.' : 'Access your account and continue shopping with a smoother experience.'}</p>
      </div>

      <form className="form auth-card" onSubmit={handleSubmit}>
        <h3>{adminMode ? 'Admin Portal' : 'Login'}</h3>
        {error ? <div className="badge error-badge">{error}</div> : null}
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">{adminMode ? 'Enter Admin Panel' : 'Login'}</button>
        <p className="auth-note">{adminMode ? 'Use the admin demo account below.' : 'Admin demo:'} <strong>admin@example.com</strong> / <strong>admin123</strong></p>
        <p className="auth-link">{adminMode ? 'Need a customer account?' : 'New user?'} <Link to="/register">{adminMode ? 'Create one here' : 'Register'}</Link></p>
      </form>
    </div>
  );
}

export default Login;

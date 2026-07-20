import { Navigate, Route, Routes, Link, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';

const API_URL = import.meta.env.VITE_API_URL || '';

function App() {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  const authHeader = useMemo(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const refreshCartCount = async () => {
    if (!token) {
      setCartCount(0);
      return;
    }

    try {
      const res = await axios.get(`${API_URL}/api/cart`, { headers: { Authorization: `Bearer ${token}` } });
      const count = res.data.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(count);
    } catch {
      setCartCount(0);
    }
  };

  const logout = () => {
    const confirmed = window.confirm('Are you sure you want to log out?');
    if (!confirmed) return;

    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
    setCartCount(0);
    navigate('/login');
  };

  useEffect(() => {
    if (!token) return;
    axios.get(`${API_URL}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then(() => refreshCartCount())
      .catch(() => {
        logout();
      });
  }, [token]);

  return (
    <>
      <nav>
        <div className="container">
          <strong>Online ECommerce</strong>
          <div>
            <Link to="/">Home</Link>
            <Link to="/cart">Cart {cartCount > 0 ? `(${cartCount})` : ''}</Link>
            <Link to={user?.role === 'admin' ? '/dashboard' : '/admin-login'}>Admin</Link>
            {user ? <button className="secondary" onClick={logout}>Logout</button> : <Link to="/login">Login</Link>}
          </div>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home user={user} token={token} authHeader={authHeader} onCartUpdated={refreshCartCount} />} />
          <Route path="/login" element={user ? <Navigate to={user.role === 'admin' ? '/dashboard' : '/'} /> : <Login setUser={setUser} setToken={setToken} />} />
          <Route path="/admin-login" element={user ? (user.role === 'admin' ? <Navigate to="/dashboard" /> : <Navigate to="/" />) : <Login setUser={setUser} setToken={setToken} adminMode />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register setUser={setUser} setToken={setToken} />} />
          <Route path="/cart" element={user ? <Cart user={user} token={token} authHeader={authHeader} /> : <Navigate to="/login" />} />
          <Route path="/dashboard" element={user?.role === 'admin' ? <Dashboard user={user} token={token} authHeader={authHeader} /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;

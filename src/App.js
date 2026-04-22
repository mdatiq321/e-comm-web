import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Auth from './Auth';
import Products from './Products';
import Orders from './Orders';

// ================= NAVBAR =================
function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">FakeStore</div>

      <div className="nav-links">
        {user ? (
          <>
            <Link to="/products">Products</Link>
            <Link to="/orders">My Orders</Link>
            <span className="nav-user">Hi, {user.username}</span>
            <button className="btn-logout" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <Link to="/">Login / Register</Link>
        )}
      </div>
    </nav>
  );
}

// ================= MAIN APP =================
function App() {
  const navigate = useNavigate();

  // Persist user in localStorage
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('fakestore_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Handle Login
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('fakestore_user', JSON.stringify(userData));
    navigate('/products'); // redirect after login
  };

  // Handle Logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('fakestore_user');
    navigate('/');
  };

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />

      <div className="container">
        <Routes>
          <Route path="/" element={<Auth onLogin={handleLogin} />} />
          <Route path="/products" element={<Products user={user} />} />
          <Route path="/orders" element={<Orders user={user} />} />
        </Routes>
      </div>
    </>
  );
}

// ================= WRAPPER =================
export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
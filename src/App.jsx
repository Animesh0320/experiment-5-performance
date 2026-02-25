import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const ProductList = lazy(() => import('./pages/ProductList'));

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = {
    background: darkMode ? '#0f172a' : '#f4f6f9',
    sidebar: darkMode ? '#1e293b' : '#1e293b',
    text: darkMode ? '#ffffff' : '#1e293b',
    contentBg: darkMode ? '#111827' : '#ffffff'
  };

  return (
    <Router>
      <div style={{
        display: 'flex',
        minHeight: '100vh',
        background: theme.background,
        transition: 'all 0.3s ease'
      }}>

        {/* Sidebar */}
        <div style={{
          width: '240px',
          background: theme.sidebar,
          color: 'white',
          padding: '25px'
        }}>
          <h2 style={{ marginBottom: '40px' }}>⚡ Performance Panel</h2>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <NavLink
              to="/"
              style={({ isActive }) => ({
                color: isActive ? '#38bdf8' : 'white',
                textDecoration: 'none',
                fontWeight: '500'
              })}
            >
              📊 Dashboard
            </NavLink>

            <NavLink
              to="/products"
              style={({ isActive }) => ({
                color: isActive ? '#38bdf8' : 'white',
                textDecoration: 'none',
                fontWeight: '500'
              })}
            >
              📦 Products
            </NavLink>
          </nav>
        </div>

        {/* Main Section */}
        <div style={{ flex: 1 }}>

          {/* Top Navbar */}
          <div style={{
            height: '70px',
            background: theme.contentBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 30px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}>
            <h3 style={{ color: theme.text }}>Full Stack Performance System</h3>

            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                background: darkMode ? '#facc15' : '#1e293b',
                color: darkMode ? '#000' : '#fff'
              }}
            >
              {darkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>

          {/* Page Content */}
          <div style={{ padding: '30px' }}>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/products" element={<ProductList />} />
              </Routes>
            </Suspense>
          </div>

        </div>
      </div>
    </Router>
  );
}

export default App;
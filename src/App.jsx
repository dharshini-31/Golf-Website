import { Routes, Route, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminSignup from './pages/AdminSignup';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Subscribe from './pages/Subscribe';
import Charities from './pages/Charities';
import CharityDetail from './pages/CharityDetail';
import { api } from './lib/api';

function App() {
  const [user, setUser] = useState(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = async () => {
      const session = localStorage.getItem('auth_user');
      if (session) {
        const currentData = await api.getCurrentUser();
        if (currentData) {
          setUser(currentData);
          setIsHydrated(true);
          return;
        }
      }
      setUser(null);
      setIsHydrated(true);
    };

    checkSession();
    window.addEventListener('storage', checkSession);
    return () => window.removeEventListener('storage', checkSession);
  }, []);

  const handleLogin = (u) => {
    setUser(u);
    if (u.role === 'admin') navigate('/admin');
    else navigate('/dashboard');
  };

  const handleLogout = () => {
    api.logout();
    setUser(null);
    navigate('/');
  };

  if (!isHydrated) return null;

  return (
    <div className="page-wrapper">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="main-content fade-in">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={handleLogin} user={user} />} />
          <Route path="/signup" element={<Signup onLogin={handleLogin} user={user} />} />
          <Route path="/admin-signup" element={<AdminSignup onLogin={handleLogin} user={user} />} />
          <Route path="/dashboard" element={<Dashboard user={user} setUser={setUser} />} />
          <Route path="/admin" element={<AdminDashboard user={user} />} />
          <Route path="/subscribe" element={<Subscribe user={user} setUser={setUser} />} />
          <Route path="/charities" element={<Charities />} />
          <Route path="/charity/:id" element={<CharityDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
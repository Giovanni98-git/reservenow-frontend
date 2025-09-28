import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import Dashboard from './components/Dashboard';
import { Reservations } from './components/Reservation';
import { isAuthenticated, handleLogout } from './api/axios';
import MenuList from './components/Menu';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(isAuthenticated());

  // Met à jour l'état de connexion en cas de changement de stockage local (multi-onglets)
  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(isAuthenticated());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Navbar isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path='/menus' element= {<MenuList/>} />
          <Route
            path="/dashboard"
            element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;

// src/App.jsx
import React, { useState } from 'react';
import SignupPage from './pages/Register';
import LoginPage from './pages/login';
import HomePage from './pages/Home';

function App() {
  const [currentPage, setCurrentPage] = useState('signup');
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [users, setUsers] = useState([]);

  const handleSignupSuccess = (email, password) => {
    setUsers(prev => [...prev, { email, password }]);
    setCurrentPage('login');
  };

  const handleLoginSuccess = (email) => {
    // Set logged in user
    setLoggedInUser(email);
    // Redirect to home page
    setCurrentPage('home');
  };

  const handleLogout = () => {
    // Clear logged in user
    setLoggedInUser(null);
    // Redirect to login page
    setCurrentPage('login');
  };

  // Render home page if user is logged in
  if (currentPage === 'home' && loggedInUser) {
    return <HomePage userEmail={loggedInUser} onLogout={handleLogout} />;
  }

  // Render login page
  if (currentPage === 'login') {
    return (
      <LoginPage 
        onLoginSuccess={handleLoginSuccess}
        onSwitchToSignup={() => setCurrentPage('signup')}
        users={users}
      />
    );
  }

  // Render signup page (default)
  return (
    <SignupPage 
      onSignupSuccess={handleSignupSuccess}
      onSwitchToLogin={() => setCurrentPage('login')}
    />
  );
}

export default App;
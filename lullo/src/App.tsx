import React, { useState } from 'react';
import { LoginForm } from './components/LoginForm';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  const handleLogin = (user: string, pass: string) => {
    // Handle login logic here
    console.log('Login attempt:', { username: user, password: pass });
    setUsername(user);
    setIsLoggedIn(true);
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="mb-4">Welcome, {username}!</h2>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <LoginForm onLogin={handleLogin} />
    </div>
  );
}
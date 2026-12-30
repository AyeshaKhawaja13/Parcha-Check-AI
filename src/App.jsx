import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import ChatWorkspace from './components/ChatWorkspace';

export default function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <LoginScreen onLogin={setUser} />;
  }

  return <ChatWorkspace key={user.email} user={user} onLogout={handleLogout} />;
}

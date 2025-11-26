// frontend/src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import LostItems from './components/LostItems';
import FoundItems from './components/FoundItems';
import PostItem from './components/PostItem';
import ItemDetail from './components/ItemDetail';
import MyItems from './components/MyItems';
import Chats from './components/Chats';
import ChatWindow from './components/ChatWindow';
import QRGenerator from './components/QRGenerator';
import Profile from './components/Profile';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <div className="App">
        <Navbar user={user} logout={logout} />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/login" 
              element={user ? <Navigate to="/" /> : <Login login={login} />} 
            />
            <Route 
              path="/register" 
              element={user ? <Navigate to="/" /> : <Register login={login} />} 
            />
            <Route path="/lost" element={<LostItems />} />
            <Route path="/found" element={<FoundItems />} />
            <Route 
              path="/post" 
              element={user ? <PostItem /> : <Navigate to="/login" />} 
            />
            <Route path="/item/:id" element={<ItemDetail user={user} />} />
            <Route 
              path="/my-items" 
              element={user ? <MyItems /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/chats" 
              element={user ? <Chats /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/chat/:chatId" 
              element={user ? <ChatWindow /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/qr-generator" 
              element={user ? <QRGenerator /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/profile" 
              element={user ? <Profile user={user} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/report-found/:userId" 
              element={<PostItem />} 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
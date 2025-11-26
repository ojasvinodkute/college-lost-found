// frontend/src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ user, logout }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🔍 Lost & Found Hub
        </Link>
        
        <ul className="nav-menu">
          <li><Link to="/lost">Lost Items</Link></li>
          <li><Link to="/found">Found Items</Link></li>
          
          {user ? (
            <>
              <li><Link to="/post" className="btn-post">+ Post Item</Link></li>
              <li><Link to="/my-items">My Items</Link></li>
              <li><Link to="/chats">Messages</Link></li>
              <li><Link to="/qr-generator">QR Code</Link></li>
              <li><Link to="/profile">Profile</Link></li>
              <li><button onClick={logout} className="btn-logout">Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="btn-login">Login</Link></li>
              <li><Link to="/register" className="btn-register">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
// frontend/src/components/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>🎓 College Lost & Found Hub</h1>
        <p className="hero-subtitle">
          Never lose track of your belongings again. Connect with fellow students to recover lost items.
        </p>
        
        <div className="cta-buttons">
          <Link to="/lost" className="btn-cta primary">
            🔍 Browse Lost Items
          </Link>
          <Link to="/found" className="btn-cta secondary">
            ✨ Browse Found Items
          </Link>
        </div>
      </div>

      <div className="features-section">
        <h2>How It Works</h2>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Report Lost/Found</h3>
            <p>Create a detailed post about items you've lost or found with photos and descriptions.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔎</div>
            <h3>Search & Filter</h3>
            <p>Use powerful search and filters to find your lost belongings quickly.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Direct Chat</h3>
            <p>Connect directly with finders or owners through our secure messaging system.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Verified Users</h3>
            <p>All users are verified through college email with OTP authentication.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Helper Badges</h3>
            <p>Earn reputation points and badges for helping others recover their items.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>QR Code Tags</h3>
            <p>Generate QR codes for your belongings for quick identification and reporting.</p>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-card">
          <h3>Secure</h3>
          <p>College email verification ensures only students can access the platform</p>
        </div>
        
        <div className="stat-card">
          <h3>Fast</h3>
          <p>Direct messaging allows quick coordination between finders and owners</p>
        </div>
        
        <div className="stat-card">
          <h3>Trusted</h3>
          <p>Reputation system builds a community of helpful and trustworthy students</p>
        </div>
      </div>

      <div className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Join hundreds of students already using Lost & Found Hub</p>
        <Link to="/register" className="btn-cta large">
          Register Now - It's Free!
        </Link>
      </div>
    </div>
  );
}

export default Home;
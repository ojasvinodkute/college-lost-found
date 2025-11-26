// frontend/src/components/Profile.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

function Profile({ user }) {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({
    totalItems: 0,
    lostItems: 0,
    foundItems: 0,
    resolvedItems: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
    fetchStats();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_URL}/auth/profile`, {
        headers: { 'x-auth-token': token }
      });
      
      setProfile(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const currentUser = JSON.parse(localStorage.getItem('user'));

      // Get all items (include auth token in headers)
      const res = await axios.get(`${API_URL}/items`, {
        headers: { 'x-auth-token': token }
      });
      const myItems = res.data.filter(item => item.user._id === currentUser.id);
      
      setStats({
        totalItems: myItems.length,
        lostItems: myItems.filter(i => i.type === 'lost').length,
        foundItems: myItems.filter(i => i.type === 'found').length,
        resolvedItems: myItems.filter(i => i.status === 'resolved').length
      });
    } catch (err) {
      console.error(err);
    }
  };

  const getHelperBadge = (score) => {
    if (score >= 100) return { emoji: '🥇', name: 'Gold Helper', color: '#FFD700' };
    if (score >= 50) return { emoji: '🥈', name: 'Silver Helper', color: '#C0C0C0' };
    if (score >= 20) return { emoji: '🥉', name: 'Bronze Helper', color: '#CD7F32' };
    if (score > 0) return { emoji: '⭐', name: 'Rising Helper', color: '#4f46e5' };
    return { emoji: '🆕', name: 'New Member', color: '#6b7280' };
  };

  if (loading) return <div className="loading">Loading profile...</div>;
  if (!profile) return <div className="error">Profile not found</div>;

  const badge = getHelperBadge(profile.helperScore || 0);

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {profile.name?.charAt(0).toUpperCase()}
          </div>
          
          <div className="profile-info">
            <h1>{profile.name}</h1>
            <p className="profile-email">{profile.email}</p>
            <p className="profile-id">College ID: {profile.collegeId}</p>
            <p className="profile-phone">📞 {profile.phone}</p>
            
            {profile.isVerified && (
              <span className="verified-badge">✅ Verified Student</span>
            )}
          </div>
        </div>

        <div className="profile-reputation">
          <div className="reputation-badge" style={{ borderColor: badge.color }}>
            <span className="badge-emoji">{badge.emoji}</span>
            <span className="badge-name" style={{ color: badge.color }}>{badge.name}</span>
          </div>
          
          <div className="reputation-stats">
            <div className="rep-stat">
              <span className="rep-value">{profile.helperScore || 0}</span>
              <span className="rep-label">Helper Score</span>
            </div>
            <div className="rep-stat">
              <span className="rep-value">{profile.itemsReturned || 0}</span>
              <span className="rep-label">Items Returned</span>
            </div>
          </div>
        </div>

        <div className="profile-stats-section">
          <h2>Your Activity</h2>
          
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <span className="stat-number">{stats.totalItems}</span>
                <span className="stat-label">Total Posts</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🔍</div>
              <div className="stat-info">
                <span className="stat-number">{stats.lostItems}</span>
                <span className="stat-label">Lost Items</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">✨</div>
              <div className="stat-info">
                <span className="stat-number">{stats.foundItems}</span>
                <span className="stat-label">Found Items</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-info">
                <span className="stat-number">{stats.resolvedItems}</span>
                <span className="stat-label">Resolved</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <h2>Quick Actions</h2>
          
          <div className="action-buttons">
            <Link to="/post" className="action-btn primary">
              <span className="action-icon">📝</span>
              <span>Post New Item</span>
            </Link>

            <Link to="/my-items" className="action-btn">
              <span className="action-icon">📦</span>
              <span>My Items</span>
            </Link>

            <Link to="/chats" className="action-btn">
              <span className="action-icon">💬</span>
              <span>Messages</span>
            </Link>

            <Link to="/qr-generator" className="action-btn">
              <span className="action-icon">📱</span>
              <span>Generate QR Code</span>
            </Link>
          </div>
        </div>

        <div className="profile-help">
          <h3>💡 How to Increase Your Helper Score</h3>
          <ul>
            <li>Post found items and help return them to owners (+10 points each)</li>
            <li>Respond quickly to messages</li>
            <li>Provide accurate descriptions and clear photos</li>
            <li>Mark items as resolved when returned</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Profile;
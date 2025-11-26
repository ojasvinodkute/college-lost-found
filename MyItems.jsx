// frontend/src/components/MyItems.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

function MyItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchMyItems();
  }, []);

  const fetchMyItems = async () => {
    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));

      // Get all items
      const res = await axios.get(`${API_URL}/items`, {
        headers: { 'x-auth-token': token }
      });
      
      // Filter items posted by current user
      const myItems = res.data.filter(item => item.user._id === user.id);
      setItems(myItems);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };
  
  const handleDelete = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/items/${itemId}`, {
        headers: { 'x-auth-token': token }
      });
      
      setItems(items.filter(item => item._id !== itemId));
      alert('Item deleted successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to delete item');
    }
  };

  const handleMarkResolved = async (itemId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `${API_URL}/items/${itemId}/status`,
        { status: 'resolved' },
        { headers: { 'x-auth-token': token } }
      );
      
      // Update local state
      setItems(items.map(item => 
        item._id === itemId ? { ...item, status: 'resolved' } : item
      ));
      alert('Item marked as resolved!');
    } catch (err) {
      console.error(err);
      alert('Failed to update status');
    }
  };

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'active') return item.status === 'active';
    if (filter === 'resolved') return item.status === 'resolved';
    return item.type === filter;
  });

  if (loading) return <div className="loading">Loading your items...</div>;

  return (
    <div className="items-container">
      <div className="items-header">
        <h1>📦 My Items</h1>
        <p>Manage all items you've posted</p>
      </div>

      <div className="my-items-filters">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All ({items.length})
        </button>
        <button 
          className={filter === 'lost' ? 'active' : ''}
          onClick={() => setFilter('lost')}
        >
          Lost ({items.filter(i => i.type === 'lost').length})
        </button>
        <button 
          className={filter === 'found' ? 'active' : ''}
          onClick={() => setFilter('found')}
        >
          Found ({items.filter(i => i.type === 'found').length})
        </button>
        <button 
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilter('active')}
        >
          Active ({items.filter(i => i.status === 'active').length})
        </button>
        <button 
          className={filter === 'resolved' ? 'active' : ''}
          onClick={() => setFilter('resolved')}
        >
          Resolved ({items.filter(i => i.status === 'resolved').length})
        </button>
      </div>

      {filteredItems.length === 0 ? (
        <div className="no-items">
          <p>No items found.</p>
          <Link to="/post" className="btn-primary">Post Your First Item</Link>
        </div>
      ) : (
        <div className="items-grid">
          {filteredItems.map(item => (
            <div key={item._id} className="my-item-card">
              <Link to={`/item/${item._id}`} className="item-card-link">
                {item.images && item.images.length > 0 ? (
                  <img
                    src={`http://localhost:5000/uploads/${item.images[0]}`}
                    alt={item.title}
                    className="item-image"
                  />
                ) : (
                  <div className="item-image-placeholder">📷 No Image</div>
                )}
                
                <div className="item-content">
                  <div className="item-badges">
                    <span className={`type-badge ${item.type}`}>
                      {item.type === 'lost' ? '🔍 Lost' : '✨ Found'}
                    </span>
                    <span className={`status-badge ${item.status}`}>
                      {item.status}
                    </span>
                  </div>
                  
                  <h3>{item.title}</h3>
                  <p className="item-category">{item.category}</p>
                  <p className="item-description">
                    {item.description.substring(0, 100)}...
                  </p>
                  
                  <div className="item-details">
                    <span>📍 {item.location}</span>
                    <span>📅 {new Date(item.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>

              <div className="item-actions">
                {item.status === 'active' && (
                  <button 
                    onClick={() => handleMarkResolved(item._id)}
                    className="btn-resolve-small"
                  >
                    ✅ Mark Resolved
                  </button>
                )}
                <button 
                  onClick={() => handleDelete(item._id)}
                  className="btn-delete"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyItems;
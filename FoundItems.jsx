// frontend/src/components/FoundItems.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

function FoundItems() {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const categories = ['ID Card', 'Notes', 'Pendrive', 'Calculator', 'Books', 'Electronics', 'Clothing', 'Keys', 'Other'];

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_URL}/items?type=found&status=active`);
      setItems(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = items;

    if (categoryFilter) {
      filtered = filtered.filter(item => item.category === categoryFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  }, [searchTerm, categoryFilter, items]);

  if (loading) return <div className="loading">Loading found items...</div>;

  return (
    <div className="items-container">
      <div className="items-header">
        <h1>✨ Found Items</h1>
        <p>Browse items that students have found around campus</p>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by title, description, or location..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-filters">
          <button
            className={categoryFilter === '' ? 'active' : ''}
            onClick={() => setCategoryFilter('')}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={categoryFilter === cat ? 'active' : ''}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="no-items">
          <p>No found items matching your criteria.</p>
          <Link to="/post" className="btn-primary">Report a Found Item</Link>
        </div>
      ) : (
        <div className="items-grid">
          {filteredItems.map(item => (
            <Link to={`/item/${item._id}`} key={item._id} className="item-card">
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
                <span className="item-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p className="item-description">{item.description.substring(0, 100)}...</p>
                
                <div className="item-details">
                  <span>📍 {item.location}</span>
                  <span>📅 {new Date(item.date).toLocaleDateString()}</span>
                </div>
                
                <div className="item-user">
                  Found by: {item.user.name}
                  {item.user.helperScore > 0 && (
                    <span className="helper-badge">🏆 {item.user.helperScore}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default FoundItems;
// frontend/src/components/ItemDetail.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

function ItemDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await axios.get(`${API_URL}/items/${id}`);
        setItem(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleContactClick = async () => {
    if (!user) {
      alert('Please login to contact');
      navigate('/login');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${API_URL}/chat/create`,
        { itemId: item._id, receiverId: item.user?._id },
        { headers: { 'x-auth-token': token } }
      );
      navigate(`/chat/${res.data._id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to create chat');
    }
  };

  const handleMarkResolved = async () => {
    if (!window.confirm('Mark this item as resolved?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `${API_URL}/items/${item._id}/status`,
        { status: 'resolved' },
        { headers: { 'x-auth-token': token } }
      );
      alert('Item marked as resolved!');
      navigate(item.type === 'lost' ? '/lost' : '/found');
    } catch (err) {
      console.error(err);
      alert('Failed to update status');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!item) return <div className="error">Item not found</div>;

  const isOwner = user && user.id === item.user?._id;

  return (
    <div className="item-detail-container">
      <div className="item-detail-card">
        <div className="item-detail-images">
          {item.images?.length ? (
            <>
              <img
                src={`http://localhost:5000/uploads/${item.images[currentImageIndex]}`}
                alt={item.title}
                className="main-image"
              />
              {item.images.length > 1 && (
                <div className="image-thumbnails">
                  {item.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={`http://localhost:5000/uploads/${img}`}
                      alt={`Thumbnail ${idx + 1}`}
                      className={currentImageIndex === idx ? 'active' : ''}
                      onClick={() => setCurrentImageIndex(idx)}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="no-image-placeholder">
              <span>📷</span>
              <p>No images available</p>
            </div>
          )}
        </div>

        <div className="item-detail-content">
          <div className="item-detail-header">
            <span className={`type-badge ${item.type}`}>
              {item.type === 'lost' ? '🔍 LOST' : '✨ FOUND'}
            </span>
            <span className="category-badge">{item.category}</span>
          </div>

          <h1>{item.title}</h1>

          <div className="item-info">
            <div className="info-row">
              <span className="info-label">📍 Location:</span>
              <span className="info-value">{item.location}</span>
            </div>
            <div className="info-row">
              <span className="info-label">📅 Date:</span>
              <span className="info-value">
                {new Date(item.date).toLocaleDateString()}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">📝 Posted:</span>
              <span className="info-value">
                {new Date(item.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="description-section">
            <h3>Description</h3>
            <p>{item.description}</p>
          </div>

          <div className="user-info">
            <h3>{item.type === 'lost' ? 'Lost by:' : 'Found by:'}</h3>
            <div className="user-card">
              <div className="user-details">
                <p className="user-name">{item.user?.name}</p>
                <p className="user-email">{item.user?.email}</p>
                <p className="user-phone">📞 {item.user?.phone}</p>
              </div>
              {item.user?.helperScore > 0 && (
                <div className="helper-info">
                  <span className="helper-badge-large">
                    🏆 {item.user.helperScore}
                  </span>
                  <p className="helper-text">
                    {item.user.itemsReturned} items returned
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="action-buttons">
            {isOwner ? (
              <button onClick={handleMarkResolved} className="btn-resolve">
                ✅ Mark as Resolved
              </button>
            ) : (
              <button onClick={handleContactClick} className="btn-contact">
                💬 Contact {item.type === 'lost' ? 'Owner' : 'Finder'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;

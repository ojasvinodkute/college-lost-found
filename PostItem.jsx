// frontend/src/components/PostItem.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

function PostItem() {
  const navigate = useNavigate();
  const { userId } = useParams(); // For QR code scans
  const [formData, setFormData] = useState({
    type: 'lost',
    category: 'Other',
    title: '',
    description: '',
    location: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = ['ID Card', 'Notes', 'Pendrive', 'Calculator', 'Books', 'Electronics', 'Clothing', 'Keys', 'Other'];

  const { type, category, title, description, location, date } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onFileChange = e => {
    const files = Array.from(e.target.files);
    setImages(files);

    // Create previews
    const previewUrls = files.map(file => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login to post items');
      setLoading(false);
      return;
    }

    try {
      const data = new FormData();
      data.append('type', type);
      data.append('category', category);
      data.append('title', title);
      data.append('description', description);
      data.append('location', location);
      data.append('date', date);

      images.forEach(image => {
        data.append('images', image);
      });

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'x-auth-token': token
        }
      };

      await axios.post(`${API_URL}/items`, data, config);
      
      navigate(type === 'lost' ? '/lost' : '/found');
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to post item');
      setLoading(false);
    }
  };

  return (
    <div className="post-item-container">
      <div className="post-item-card">
        <h2>Report an Item</h2>
        {userId && <p className="qr-notice">📱 Reporting via QR Code Scan</p>}
        
        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label>Type</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="type"
                  value="lost"
                  checked={type === 'lost'}
                  onChange={onChange}
                />
                <span>Lost (I lost this item)</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="type"
                  value="found"
                  checked={type === 'found'}
                  onChange={onChange}
                />
                <span>Found (I found this item)</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" value={category} onChange={onChange} required>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              name="title"
              value={title}
              onChange={onChange}
              required
              placeholder="E.g., Black leather wallet"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={description}
              onChange={onChange}
              required
              rows="4"
              placeholder="Provide detailed description (color, brand, contents, etc.)"
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={location}
              onChange={onChange}
              required
              placeholder="E.g., Main Library, 2nd Floor"
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={date}
              onChange={onChange}
              required
              max={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="form-group">
            <label>Upload Images (Optional, max 5)</label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={onFileChange}
              max="5"
            />
            {previews.length > 0 && (
              <div className="image-previews">
                {previews.map((preview, idx) => (
                  <img key={idx} src={preview} alt={`Preview ${idx + 1}`} />
                ))}
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Posting...' : 'Post Item'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostItem;
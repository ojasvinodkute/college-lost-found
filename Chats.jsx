// frontend/src/components/Chats.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

function Chats() {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_URL}/chat/my-chats`, {
        headers: { 'x-auth-token': token }
      });
      
      setChats(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const getOtherParticipant = (chat) => {
    const currentUser = JSON.parse(localStorage.getItem('user'));
    return chat.participants.find(p => p._id !== currentUser.id);
  };

  const getLastMessage = (chat) => {
    if (chat.messages && chat.messages.length > 0) {
      return chat.messages[chat.messages.length - 1];
    }
    return null;
  };

  if (loading) return <div className="loading">Loading chats...</div>;

  return (
    <div className="chats-container">
      <div className="chats-header">
        <h1>💬 Messages</h1>
        <p>Your conversations about lost and found items</p>
      </div>

      {chats.length === 0 ? (
        <div className="no-chats">
          <div className="no-chats-icon">💬</div>
          <h3>No conversations yet</h3>
          <p>Start chatting by contacting someone about their lost or found items</p>
          <div className="no-chats-actions">
            <Link to="/lost" className="btn-primary">Browse Lost Items</Link>
            <Link to="/found" className="btn-secondary">Browse Found Items</Link>
          </div>
        </div>
      ) : (
        <div className="chats-list">
          {chats.map(chat => {
            const otherUser = getOtherParticipant(chat);
            const lastMessage = getLastMessage(chat);
            
            return (
              <Link 
                to={`/chat/${chat._id}`} 
                key={chat._id} 
                className="chat-item"
              >
                <div className="chat-avatar">
                  {otherUser?.name?.charAt(0).toUpperCase() || '?'}
                </div>
                
                <div className="chat-info">
                  <div className="chat-top">
                    <h3>{otherUser?.name || 'Unknown User'}</h3>
                    {lastMessage && (
                      <span className="chat-time">
                        {new Date(lastMessage.timestamp).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  
                  <div className="chat-item-title">
                    <span className={`item-type-badge ${chat.item?.type}`}>
                      {chat.item?.type === 'lost' ? '🔍' : '✨'}
                    </span>
                    <span>{chat.item?.title || 'Item'}</span>
                  </div>
                  
                  {lastMessage && (
                    <p className="chat-last-message">
                      {lastMessage.message.substring(0, 60)}
                      {lastMessage.message.length > 60 ? '...' : ''}
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Chats;
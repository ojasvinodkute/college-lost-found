// frontend/src/components/ChatWindow.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

function ChatWindow() {
  const { chatId } = useParams();
  const [chat, setChat] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);
  const currentUser = JSON.parse(localStorage.getItem('user'));

  const fetchChat = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_URL}/chat/${chatId}`, {
        headers: { 'x-auth-token': token }
      });
      
      setChat(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  }, [chatId]);

  useEffect(() => {
    fetchChat();
    // Poll for new messages every 3 seconds
    const interval = setInterval(fetchChat, 3000);
    return () => clearInterval(interval);
  }, [fetchChat]);

  useEffect(() => {
    scrollToBottom();
  }, [chat?.messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setSending(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${API_URL}/chat/${chatId}/message`,
        { message },
        { headers: { 'x-auth-token': token } }
      );
      
      setChat(res.data);
      setMessage('');
      setSending(false);
    } catch (err) {
      console.error(err);
      alert('Failed to send message');
      setSending(false);
    }
  };

  const getOtherParticipant = () => {
    return chat.participants.find(p => p._id !== currentUser.id);
  };

  if (loading) return <div className="loading">Loading chat...</div>;
  if (!chat) return <div className="error">Chat not found</div>;

  const otherUser = getOtherParticipant();

  return (
    <div className="chat-window-container">
      <div className="chat-window">
        <div className="chat-header">
          <div className="chat-header-user">
            <div className="chat-avatar-large">
              {otherUser?.name?.charAt(0).toUpperCase() || '?'}
            </div>
            <div className="chat-header-info">
              <h2>{otherUser?.name || 'Unknown User'}</h2>
              <p>{otherUser?.email}</p>
            </div>
          </div>
          
          <div className="chat-header-item">
            <Link to={`/item/${chat.item._id}`} className="item-link">
              <span className={`type-badge ${chat.item.type}`}>
                {chat.item.type === 'lost' ? '🔍 Lost' : '✨ Found'}
              </span>
              <span className="item-title">{chat.item.title}</span>
            </Link>
          </div>
        </div>

        <div className="chat-messages">
          {chat.messages && chat.messages.length > 0 ? (
            chat.messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`message ${msg.sender._id === currentUser.id ? 'sent' : 'received'}`}
              >
                <div className="message-bubble">
                  <p className="message-text">{msg.message}</p>
                  <span className="message-time">
                    {new Date(msg.timestamp).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-messages">
              <p>No messages yet. Start the conversation!</p>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={sendMessage} className="chat-input-form">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            disabled={sending}
            className="chat-input"
          />
          <button 
            type="submit" 
            disabled={sending || !message.trim()}
            className="chat-send-btn"
          >
            {sending ? '⏳' : '📤'} Send
          </button>
        </form>
      </div>

      <div className="chat-sidebar">
        <div className="sidebar-section">
          <h3>Item Details</h3>
          <div className="sidebar-item-info">
            <p><strong>Category:</strong> {chat.item.category}</p>
            <p><strong>Location:</strong> {chat.item.location}</p>
            <p><strong>Date:</strong> {new Date(chat.item.date).toLocaleDateString()}</p>
            <p><strong>Status:</strong> 
              <span className={`status-badge ${chat.item.status}`}>
                {chat.item.status}
              </span>
            </p>
          </div>
          <Link to={`/item/${chat.item._id}`} className="btn-view-item">
            View Full Details
          </Link>
        </div>

        <div className="sidebar-section">
          <h3>Contact Info</h3>
          <div className="sidebar-contact">
            <p><strong>Name:</strong> {otherUser?.name}</p>
            <p><strong>Email:</strong> {otherUser?.email}</p>
            <p><strong>Phone:</strong> {otherUser?.phone}</p>
          </div>
        </div>

        <div className="sidebar-tips">
          <h4>💡 Safety Tips</h4>
          <ul>
            <li>Meet in public places</li>
            <li>Verify item details before meeting</li>
            <li>Bring a friend if possible</li>
            <li>Report any suspicious behavior</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ChatWindow;
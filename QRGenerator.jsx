// frontend/src/components/QRGenerator.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function QRGenerator() {
  const [qrCode, setQrCode] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateQR();
  }, []);

  const generateQR = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_URL}/qr/generate`, {
        headers: { 'x-auth-token': token }
      });
      
      setQrCode(res.data.qrCode);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const downloadQR = () => {
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = 'my-qr-code.png';
    link.click();
  };

  const printQR = () => {
    const printWindow = window.open('', '', 'width=600,height=600');
    printWindow.document.write(`
      <html>
        <head>
          <title>Print QR Code</title>
          <style>
            body { 
              display: flex; 
              flex-direction: column;
              align-items: center; 
              justify-content: center; 
              height: 100vh;
              margin: 0;
              font-family: Arial, sans-serif;
            }
            img { 
              max-width: 400px; 
              margin: 20px;
            }
            h2 {
              text-align: center;
            }
            p {
              text-align: center;
              margin: 10px;
            }
          </style>
        </head>
        <body>
          <h2>Lost & Found QR Code</h2>
          <img src="${qrCode}" />
          <p>Scan this code to report a found item</p>
          <p>College Lost & Found Hub</p>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  if (loading) return <div className="loading">Generating QR Code...</div>;

  return (
    <div className="qr-container">
      <div className="qr-card">
        <h2>Your Personal QR Code</h2>
        <p className="qr-description">
          Stick this QR code on your belongings. If someone finds them, they can scan it to contact you directly!
        </p>

        <div className="qr-display">
          <img src={qrCode} alt="Your QR Code" className="qr-image" />
        </div>

        <div className="qr-actions">
          <button onClick={downloadQR} className="btn-download">
            📥 Download QR Code
          </button>
          <button onClick={printQR} className="btn-print">
            🖨️ Print QR Code
          </button>
        </div>

        <div className="qr-instructions">
          <h3>How to use:</h3>
          <ol>
            <li>Download or print your QR code</li>
            <li>Stick it on your ID card, pendrive, calculator, or other items</li>
            <li>If someone finds your item, they can scan the QR code</li>
            <li>They'll be redirected to a page where they can report finding it</li>
            <li>You'll get notified and can arrange to collect your item!</li>
          </ol>
        </div>

        <div className="qr-tips">
          <h4>💡 Pro Tips:</h4>
          <ul>
            <li>Print multiple copies for different items</li>
            <li>Use transparent tape to protect the QR code</li>
            <li>Make sure the QR code is visible and not covered</li>
            <li>Laminate for longer durability</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default QRGenerator;
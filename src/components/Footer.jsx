// src/components/Footer.js
import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <style>{`
        .footer {
          margin-top: 60px;
          background: #222;
          color: #ccc;
          text-align: center;
          padding: 40px 20px;
        }

        .footer p {
          margin: 10px 0;
          font-size: 14px;
        }

        .footer a {
          color: #ff6600;
          text-decoration: none;
        }

        .footer a:hover {
          text-decoration: underline;
        }
      `}</style>
      <p>&copy; {new Date().getFullYear()} ShopZone. All rights reserved.</p>
      <p>Built with ❤️ by <a >Karunya</a></p>
    </footer>
  );
}

export default Footer;

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <style>{`
        .sidebar {
          background: #f7f7f7;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          height: fit-content;
          position: sticky;
          top: 100px;
          width: 220px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .sidebar h3 {
          margin-bottom: 15px;
          color: #ff6600;
          font-size: 22px;
          text-align: center;
        }

        .sidebar ul {
          list-style: none;
          padding: 0;
        }

        .sidebar li {
          margin: 12px 0;
        }

        .sidebar a {
          color: #333;
          text-decoration: none;
          font-weight: 600;
          font-size: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-radius: 8px;
          transition: background 0.3s, color 0.3s;
          user-select: none;
        }

        .sidebar a:hover {
          background: #ff6600;
          color: white;
        }

        .sidebar a.active {
          background: #ff6600;
          color: white;
          box-shadow: 0 4px 10px rgba(255, 102, 0, 0.5);
        }
      `}</style>

      <h3>Categories</h3>
      <ul>
        <li>
          <Link to="/clothing" className={location.pathname === '/clothing' ? 'active' : ''}>
            👕 Clothing
          </Link>
        </li>
        <li>
          <Link to="/footwear" className={location.pathname === '/footwear' ? 'active' : ''}>
            👟 Footwear
          </Link>
        </li>
        <li>
          <Link to="/accessories" className={location.pathname === '/accessories' ? 'active' : ''}>
            👜 Accessories
          </Link>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;

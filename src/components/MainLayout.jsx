// src/components/MainLayout.js
import React from 'react';
import Header from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';

const MainLayout = ({ children }) => {
  return (
    <>
      <Header />
      <div className="layout-container">
        <style>{`
          .layout-container {
            display: flex;
            max-width: 1280px;
            margin: 0 auto;
            padding: 40px 20px;
            gap: 30px;
          }

          .main-content {
            flex: 3;
          }

          @media (max-width: 768px) {
            .layout-container {
              flex-direction: column;
            }
          }
        `}</style>

        <Sidebar />
        <main className="main-content">
          {children}
        </main>
      </div>
      <Footer />
    </>
  );
};

export default MainLayout;

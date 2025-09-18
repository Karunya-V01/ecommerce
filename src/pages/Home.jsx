import React from 'react';
import ProductCard from '../components/ProductCard';

const products = [
  { id: 1, title: 'Leather Jacket', price: 79, image: 'https://images.unsplash.com/photo-1602810318383-e65a2ab69b6f?auto=format&fit=crop&w=500&q=80' },
  { id: 2, title: 'Sneakers', price: 99, image: 'https://images.unsplash.com/photo-1528701800489-20be3c1c6a08?auto=format&fit=crop&w=500&q=80' },
  { id: 3, title: 'Backpack', price: 49, image: 'https://images.unsplash.com/photo-1598032894316-3c0d8e48d6c4?auto=format&fit=crop&w=500&q=80' },
  { id: 4, title: 'Smart Watch', price: 149, image: 'https://images.unsplash.com/photo-1519245659620-e859806a8bba?auto=format&fit=crop&w=500&q=80' },
  { id: 5, title: 'Headphones', price: 59, image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=500&q=80' },
  { id: 6, title: 'Sunglasses', price: 39, image: 'https://images.unsplash.com/photo-1582201942988-13e5e7bdb05a?auto=format&fit=crop&w=500&q=80' },
  { id: 7, title: 'Handbag', price: 89, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80' },
  { id: 8, title: 'Laptop', price: 899, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80' },
  { id: 9, title: 'Wireless Charger', price: 29, image: 'https://images.unsplash.com/photo-1585386959984-a4155224a20d?auto=format&fit=crop&w=500&q=80' },
  { id: 10, title: 'Denim Jeans', price: 69, image: 'https://images.unsplash.com/photo-1580927752452-89d86da3fa0c?auto=format&fit=crop&w=500&q=80' },
  { id: 11, title: 'Bluetooth Speaker', price: 45, image: 'https://images.unsplash.com/photo-1600267165301-57980b2ba4c6?auto=format&fit=crop&w=500&q=80' },
  { id: 12, title: 'Fitness Tracker', price: 99, image: 'https://images.unsplash.com/photo-1556909212-d9d53c2f7cf4?auto=format&fit=crop&w=500&q=80' },
  { id: 13, title: 'Camera', price: 499, image: 'https://images.unsplash.com/photo-1519183071298-a2962be96c65?auto=format&fit=crop&w=500&q=80' },
  { id: 14, title: 'Office Chair', price: 129, image: 'https://images.unsplash.com/photo-1598300053524-797fa3c0b6e3?auto=format&fit=crop&w=500&q=80' },
  { id: 15, title: 'Gaming Mouse', price: 39, image: 'https://images.unsplash.com/photo-1587202372775-98973d6b6c6f?auto=format&fit=crop&w=500&q=80' },
  { id: 16, title: 'Coffee Maker', price: 89, image: 'https://images.unsplash.com/photo-1536520002442-39764a41eab2?auto=format&fit=crop&w=500&q=80' },


];

function Home() {
  return (
    <div className="home-container">
      <style>{`
        body {
          background: linear-gradient(to right, #fdfbfb, #ebedee);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .home-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 40px 20px;
          animation: fadeIn 0.5s ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .section-title {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 40px;
          text-align: center;
          color: #ff6600;
          position: relative;
        }

        .section-title::after {
          content: '';
          display: block;
          width: 60px;
          height: 4px;
          background: #ff6600;
          margin: 12px auto 0;
          border-radius: 2px;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 30px;
        }

        .products-grid > * {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .products-grid > *:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        @media (max-width: 600px) {
          .section-title {
            font-size: 28px;
          }
        }
      `}</style>

      <h2 className="section-title">🛍️ Featured Products</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;

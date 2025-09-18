import React,  { useContext } from 'react';
import { CartContext } from "../context/CardContext";
import { useNavigate } from "react-router-dom";
function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();
    const handleAddToCart = () => {
        addToCart(product);
        navigate("/cart"); // ✅ navigate after adding
      };
  return (
    <div className="product-card">
      <style>{`
        .product-card {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 6px 12px rgba(0,0,0,0.1);
          padding: 15px;
          text-align: center;
          transition: transform 0.3s ease-in-out, box-shadow 0.3s;
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 18px rgba(0,0,0,0.15);
        }
        .product-img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 10px;
          margin-bottom: 12px;
        }
        .product-title {
          font-size: 18px;
          font-weight: bold;
          margin: 8px 0;
          color: #333;
        }
        .product-price {
          font-size: 16px;
          color: #28a745;
          font-weight: bold;
          margin-bottom: 10px;
        }
        .add-to-cart-btn {
          background: #ff6600;
          color: white;
          border: none;
          padding: 10px 15px;
          cursor: pointer;
          border-radius: 6px;
          font-size: 14px;
          transition: background 0.3s;
        }
        .add-to-cart-btn:hover {
          background: #e65c00;
        }
      `}</style>

      <img src={product.image} alt={product.title} className="product-img" />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-price">${product.price}</p>
      <button className="add-to-cart-btn" onClick={ handleAddToCart}>🛒 Add to Cart</button>
    </div>
  );
}

export default ProductCard;

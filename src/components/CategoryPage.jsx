import React ,{useContext} from 'react';
import { CartContext } from "../context/CardContext";
import { useNavigate } from "react-router-dom";

// Use the same products array or import from a separate file
const products = [
  { id: 1, title: 'Leather Jacket', price: 79, image: 'https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&h=350', category: 'Clothing' },
  { id: 10, title: 'Denim Jeans', price: 69, image: 'https://images.unsplash.com/photo-1580927752452-89d86da3fa0c?auto=format&fit=crop&w=500&q=80', category: 'Clothing' },
  { id: 2, title: 'Sneakers', price: 99, image: 'https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=350', category: 'Footwear' },
  { id: 3, title: 'Backpack', price: 49, image: 'https://images.unsplash.com/photo-1598032894316-3c0d8e48d6c4?auto=format&fit=crop&w=500&q=80', category: 'Accessories' },
  { id: 6, title: 'Sunglasses', price: 39, image: 'https://images.unsplash.com/photo-1582201942988-13e5e7bdb05a?auto=format&fit=crop&w=500&q=80', category: 'Accessories' },
  { id: 7, title: 'Handbag', price: 89, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80', category: 'Accessories' },
  { id: 5, title: 'Headphones', price: 59, image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=500&q=80', category: 'Accessories' },
  { id: 4, title: 'Smart Watch', price: 149, image: 'https://images.unsplash.com/photo-1519245659620-e859806a8bba?auto=format&fit=crop&w=500&q=80', category: 'Accessories' },
];

function CategoryPage({ category }) {
    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();

  const filteredProducts = products.filter(p => p.category === category);

  const handleAddToCart = (product) => {

    addToCart(product);
    navigate("/cart"); 
};

  return (
    <div className="category-page">
      <style>{`
        .category-page {
          padding: 20px;
          max-width: 900px;
          margin: 0 auto;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        h2 {
          color: #ff6600;
          margin-bottom: 25px;
          text-align: center;
        }

        .products {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }

        .product-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.08);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.2s ease;
        }

        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        }

        .product-image {
          width: 100%;
          height: 160px;
          object-fit: cover;
        }

        .product-info {
          padding: 15px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .product-title {
          font-weight: 700;
          font-size: 18px;
          margin-bottom: 8px;
          color: #333;
        }

        .product-price {
          font-size: 16px;
          color: #666;
          margin-bottom: 12px;
        }

        .add-btn {
          background: #ff6600;
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.3s ease;
          align-self: flex-start;
        }

        .add-btn:hover {
          background: #e05500;
        }

        .no-products {
          text-align: center;
          font-size: 18px;
          color: #999;
          margin-top: 50px;
        }
      `}</style>

      <h2>{category}</h2>

      {filteredProducts.length === 0 ? (
        <div className="no-products">No products found in this category.</div>
      ) : (
        <div className="products">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.title} className="product-image" />
              <div className="product-info">
                <div>
                  <div className="product-title">{product.title}</div>
                  <div className="product-price">${product.price.toFixed(2)}</div>
                </div>
                <button className="add-btn" onClick={() => handleAddToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryPage;

// src/pages/Checkout.jsx
import React, { useContext, useState } from "react";
import { CartContext } from "../context/CardContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart,cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    payment: "card",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!form.name || !form.email || !form.address) {
      alert("Please fill all fields!");
      return;
    }
  
    // Calculate total from cart
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  
    try {
      // Call your backend API to create payment link
      const response = await fetch("http://localhost:5000/api/auth/create-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          amount: total,
          address: form.address,
        }),
      });
  
      const data = await response.json();
  
      if (data.payment_url) {
        // Redirect user to Instamojo payment page
        window.location.href = data.payment_url;
      } else {
        alert("Failed to get payment URL");
      }
    } catch (error) {
      console.error(error);
      alert("Payment failed. Try again.");
    }
  };
  
 
  

  return (
    <div className="checkout-container">
      <h2>🛒 Checkout</h2>

      <form onSubmit={handleSubmit} className="checkout-form">
        <label>
          Full Name:
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Address:
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Payment Method:
          <select name="payment" value={form.payment} onChange={handleChange}>
            <option value="card">💳 Instamojo</option>
          </select>
        </label>

        <button type="submit" className="checkout-btn">
          ✅ Place Order
        </button>
      </form>

      <style>
        {`
        .checkout-container {
          max-width: 500px;
          margin: 30px auto;
          padding: 20px;
          border: 1px solid #ddd;
          border-radius: 10px;
          background: #fdfdfd;
        }
        .checkout-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .checkout-form label {
          display: flex;
          flex-direction: column;
          font-weight: bold;
          color: #333;
        }
        .checkout-form input,
        .checkout-form textarea,
        .checkout-form select {
          padding: 8px;
          border-radius: 5px;
          border: 1px solid #ccc;
          margin-top: 5px;
        }
        .checkout-btn {
          padding: 10px;
          background: #28a745;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 16px;
        }
        .checkout-btn:hover {
          background: #218838;
        }
        `}
      </style>
    </div>
  );
}

export default Checkout;

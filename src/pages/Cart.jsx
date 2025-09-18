// src/pages/Cart.jsx
import React, { useContext } from "react";
import { CartContext } from "../context/CardContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQty, total, clearCart } = useContext(CartContext);
  return (
    <div style={{ maxWidth: 960, margin: "40px auto", padding: 20 }}>
      <h2 style={{ color: "#ff6600", textAlign: "center", marginBottom: 20 }}>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <div style={{ textAlign: "center", padding: 40 }}>
          <p>Your cart is empty.</p>
          <Link to="/" style={{ color: "#ff6600", textDecoration: "none" }}>Continue shopping</Link>
        </div>
      ) : (
        <>
          <div style={{ background: "#fff", padding: 16, borderRadius: 8, boxShadow: "0 6px 12px rgba(0,0,0,0.06)" }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 0", borderBottom: "1px solid #eee" }}>
                <img src={item.image} alt={item.title} style={{ width: 90, height: 70, objectFit: "cover", borderRadius: 6 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{item.title}</div>
                  <div style={{ color: "#28a745", fontWeight: 700 }}>${item.price.toFixed(2)}</div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button onClick={() => updateQty(item.id, item.qty - 1)} style={qtyBtnStyle}>-</button>
                  <div style={{ minWidth: 28, textAlign: "center" }}>{item.qty}</div>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} style={qtyBtnStyle}>+</button>
                </div>

                <div style={{ width: 120, textAlign: "right", fontWeight: 700 }}>${(item.price * item.qty).toFixed(2)}</div>

                <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: 12, background: "#e53935", color: "#fff", border: "none", padding: "8px 10px", borderRadius: 6 }}>Remove</button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <button onClick={clearCart} style={{ background: "#999", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 6 }}>Clear Cart</button>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Total: ${total.toFixed(2)}</div>
              <Link to="/checkout" style={{ display: "inline-block", marginTop: 10, background: "#ff6600", color: "#fff", padding: "10px 16px", borderRadius: 6, textDecoration: "none" }}>
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const qtyBtnStyle = {
  background: "#eee",
  border: "1px solid #ddd",
  padding: "6px 8px",
  borderRadius: 4,
  cursor: "pointer"
};

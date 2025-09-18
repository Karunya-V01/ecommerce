// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      console.log(response)

      if (response.ok) {
        alert("Registration Successful 🎉");
        navigate("/login");
      } else {
        const errorData = await response.json();
        alert("Registration failed: " + (errorData.message || "Unknown error"));
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="brand">🛍️ Shopify</h1>
        <h2>Create Your Account</h2>
        <p className="subtitle">Join us and start shopping smarter ✨</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="text"
            name="username"
            placeholder="Enter your name"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Register</button>
          <p>
            Already have an account?{" "}
            <a href="/login" className="link">
              Login
            </a>
          </p>
        </form>
      </div>

      <style>
        {`
        .auth-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(135deg, #6EE7B7 0%, #3B82F6 100%);
          font-family: 'Poppins', sans-serif;
        }

        .auth-card {
          background: rgba(255, 255, 255, 0.85);
          padding: 40px;
          border-radius: 20px;
          width: 380px;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.25);
          text-align: center;
          animation: fadeIn 0.8s ease-in-out;
        }

        .brand {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 10px;
          background: linear-gradient(90deg, #16a34a, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .auth-card h2 {
          font-size: 22px;
          margin-bottom: 5px;
          color: #222;
        }

        .subtitle {
          font-size: 14px;
          color: #555;
          margin-bottom: 20px;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .auth-form input {
          padding: 12px;
          border-radius: 10px;
          border: 1px solid #ddd;
          outline: none;
          font-size: 15px;
          transition: all 0.3s;
        }

        .auth-form input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 5px rgba(59, 130, 246, 0.4);
        }

        .auth-form button {
          padding: 12px;
          background: linear-gradient(90deg, #16a34a, #3b82f6);
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-size: 16px;
          font-weight: 600;
          transition: transform 0.2s ease, background 0.3s;
        }

        .auth-form button:hover {
          transform: translateY(-2px);
          background: linear-gradient(90deg, #15803d, #2563eb);
        }

        .link {
          color: #3b82f6;
          text-decoration: none;
          font-weight: 500;
        }

        .link:hover {
          text-decoration: underline;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        `}
      </style>
    </div>
  );
}

export default Register;

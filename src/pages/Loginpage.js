// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add real auth here
    alert("Login Successful 🎉");
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>🔐 Login</h2>
        <form onSubmit={handleSubmit} className="auth-form">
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
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
          <p>
            Don’t have an account?{" "}
            <a href="/register" className="link">
              Register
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
          height: 80vh;
          background: linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%);
        }
        .auth-card {
          background: white;
          padding: 30px;
          border-radius: 12px;
          width: 350px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.2);
          text-align: center;
        }
        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-top: 20px;
        }
        .auth-form input {
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          outline: none;
        }
        .auth-form input:focus {
          border-color: #007bff;
        }
        .auth-form button {
          padding: 10px;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
          transition: background 0.3s;
        }
        .auth-form button:hover {
          background: #0056b3;
        }
        .link {
          color: #007bff;
          text-decoration: none;
        }
        .link:hover {
          text-decoration: underline;
        }
        `}
      </style>
    </div>
  );
}

export default Login;

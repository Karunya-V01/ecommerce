import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loginData = { email, password };

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      if (response.ok) {
        const data = await response.json();
        alert("Login successful! 🎉");
        navigate("/");
        localStorage.setItem('shopify_token',data.token)

      } else {
        const errorData = await response.json();
        alert("Login failed: " + (errorData.message || "Unknown error"));
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <>
      <style>
        {`
          body {
            background: linear-gradient(135deg, #6a11cb, #2575fc);
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          .login-container {
            max-width: 420px;
            margin: 80px auto;
            padding: 30px;
            background: #fff;
            border-radius: 14px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.2);
            text-align: center;
          }

          .brand-title {
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 10px;
            background: linear-gradient(135deg, #6a11cb, #2575fc);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .login-container h2 {
            margin-bottom: 20px;
            color: #333;
            font-size: 22px;
          }

          .login-container input {
            width: 100%;
            padding: 12px;
            margin: 10px 0;
            border-radius: 8px;
            border: 1px solid #ccc;
            outline: none;
            font-size: 15px;
          }

          .login-container input:focus {
            border-color: #2575fc;
            box-shadow: 0 0 6px rgba(37,117,252,0.5);
          }

          .login-container button {
            width: 100%;
            padding: 12px;
            margin-top: 15px;
            border: none;
            border-radius: 8px;
            background: linear-gradient(135deg, #6a11cb, #2575fc);
            color: #fff;
            font-size: 16px;
            cursor: pointer;
            transition: 0.3s ease;
          }

          .login-container button:hover {
            opacity: 0.95;
            transform: scale(1.02);
          }

          .extra-links {
            margin-top: 15px;
            font-size: 14px;
          }

          .extra-links a {
            color: #2575fc;
            text-decoration: none;
            margin: 0 5px;
            font-weight: 500;
          }

          .extra-links a:hover {
            text-decoration: underline;
          }
        `}
      </style>

      <div className="login-container">
        <div className="brand-title">Shopify</div>
        <h2>Login to Continue</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
        <div className="extra-links">
          <p>
            Don’t have an account? <a href="/register">Register</a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;

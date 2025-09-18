import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toastr from "toastr";
import "toastr/build/toastr.min.css";
const AdminPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const response = await fetch('http://localhost:5000/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        localStorage.setItem('auth-token', data.token);
        localStorage.setItem('admin', data.isAdmin);
        navigate('/dashboard');
        toastr.success('Login successful!', "Success");
      } else {
        toastr.error(data.message, "Error");
      }
    } catch (error) {
      console.error('Login error:', error);
      toastr.error('try again!', "Error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🔐 Admin Login</h2>
        <form onSubmit={handleLogin} noValidate>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          {errors.email && <div style={styles.error}>{errors.email}</div>}

          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
          {errors.password && <div style={styles.error}>{errors.password}</div>}

          <button type="submit" style={styles.button}>Login</button>


        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100vh',
    background: 'linear-gradient(to right, #4facfe, #00f2fe)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    background: '#fff',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
    width: '350px',
    textAlign: 'center',
  },
  title: {
    marginBottom: '25px',
    color: '#333',
  },
  label: {
    display: 'block',
    textAlign: 'left',
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#444',
    marginTop: '15px',
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    marginBottom: '8px',
    fontSize: '14px',
  },
  error: {
    color: 'red',
    fontSize: '12px',
    textAlign: 'left',
    marginTop: '-5px',
    marginBottom: '10px',
  },
  button: {
    width: '100%',
    padding: '12px',
    background: '#4facfe',
    border: 'none',
    borderRadius: '5px',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px',
  },
  registerLink: {
    marginTop: '20px',
    fontSize: '14px',
    color: '#555',
  },
  link: {
    color: '#4facfe',
    cursor: 'pointer',
    fontWeight: 'bold',
    textDecoration: 'underline',
    marginLeft: '5px',
  },
};

export default AdminPage;

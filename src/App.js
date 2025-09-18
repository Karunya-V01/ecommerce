import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from './pages/Login';
import Dashboard from './pages/dashboard';
import AdminPage from './pages/Adminpage';
import Register from './pages/Registers';
// import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./publicRoute";
import Home from './pages/Home';
import Cart from "./pages/Cart";
import OrderSuccess from "./pages/OrderSuccess";
import Checkout from "./pages/Checkout";
import MainLayout from "./components/MainLayout";
import CategoryPage from './components/CategoryPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
         <Route path="/cart" element={<MainLayout><Cart /></MainLayout> }/>
        <Route path="/order-success" element={<MainLayout><OrderSuccess/></MainLayout>} />
        <Route path="/checkout" element={<MainLayout><Checkout /></MainLayout>} />
        <Route path="/admin" element={<PublicRoute><AdminPage /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
        
        <Route path="/clothing" element={<MainLayout><CategoryPage category="Clothing" /></MainLayout>} />
          <Route path="/footwear" element={<MainLayout><CategoryPage category="Footwear" /></MainLayout>} />
          <Route path="/accessories" element={<MainLayout><CategoryPage category="Accessories" /></MainLayout>} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
};

export default App;

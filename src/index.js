import React from 'react';
import ReactDOM from 'react-dom/client'; // ✅ Correct import
import App from './App';
import { CartProvider } from "./context/CardContext";
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CartProvider><App /></CartProvider>);


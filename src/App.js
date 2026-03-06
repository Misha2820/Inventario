import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DashboardPage from './pages/DashboardPage';
import InventoryPage from './pages/InventoryPage';
import SupplierOrdersPage from './pages/SupplierOrdersPage';
import CustomerOrdersPage from './pages/CustomerOrdersPage';
import ProductManagementPage from './pages/ProductManagementPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

// Componente Guardián: Solo deja pasar si hay un usuario en localStorage


function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            
            <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/inventario" element={<ProtectedRoute><InventoryPage /></ProtectedRoute>} />
            <Route path="/pedidos-proveedor" element={<ProtectedRoute><SupplierOrdersPage /></ProtectedRoute>} />
            <Route path="/pedidos-clientes" element={<ProtectedRoute><CustomerOrdersPage /></ProtectedRoute>} />
            <Route path="/productos" element={<ProtectedRoute><ProductManagementPage /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

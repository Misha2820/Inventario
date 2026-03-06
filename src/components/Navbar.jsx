import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.clear(); // Limpia todo para seguridad total
    navigate('/login');
    window.location.reload(); 
  };

  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <Link to="/">🚀 Inventario Prototipo</Link>
      </div>

      {user && (
        <div className="navbar__content">
          <ul className="navbar__links">
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/inventario">Inventario</Link></li>
            <li><Link to="/productos">Catálogo</Link></li>
            <li><Link to="/pedidos-proveedor">Proveedores</Link></li>
            <li><Link to="/pedidos-clientes">Envíos</Link></li>
          </ul>

          <div className="navbar__user-section">
            <span className="user-name">👤 {user.nombre}</span>
            <button onClick={handleLogout} className="btn-logout">Salir</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const lastUpdate = "06/03/2026"; // Fecha de hoy según tu contexto

  return (
    <footer className="footer">
      <div className="footer__container">
        
        <div className="footer__section footer__section--info">
          
          <p className="footer__text">
            <strong>Maestría:</strong> Desarrollo de Aplicaciones en la Nube
          </p>
          <p className="footer__text">
            &copy; {currentYear} | Proyecto Final React
          </p>
        </div>

        <div className="footer__section footer__section--status">
          <div className="status-badge">
            <span className="status-badge__dot"></span>
            <span className="status-badge__label">Sistema: Operativo</span>
          </div>
          <p className="footer__meta">Versión: 1.2.0-estable</p>
          <p className="footer__meta">Último despliegue: {lastUpdate}</p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
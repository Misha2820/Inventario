import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LoginPage.css';

const LoginPage = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState(''); // Para mostrar mensajes de error
  const navigate = useNavigate();

  const handleLogin = (e) => {
    // Evita que la página se recargue
    e.preventDefault();
    setError('');

    // Validación de credenciales
    const emailValido = 'admin@prueba.com';
    const passValida = 'admin123';

    if (credentials.email === emailValido && credentials.password === passValida) {
      // Guardar la sesión en LocalStorage
      const userSession = { 
        nombre: 'Admin', 
        role: 'admin', 
        email: credentials.email,
        loginDate: new Date().toLocaleString() 
      };
      
      localStorage.setItem('user', JSON.stringify(userSession));
      
      // Redirigir
      navigate('/'); 
    } else {
      // Si fallan las credenciales
      setError('Correo o contraseña incorrectos. Intente de nuevo.');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <header className="login-form__header">
          <h2 className="login-form__title">Inventario Prototipo</h2>
          <p className="login-form__subtitle">Inicie sesión para gestionar el stock</p>
        </header>

        {/* Mensaje de error visual */}
        {error && (
          <div style={{ color: 'white', background: '#f44336', padding: '10px', borderRadius: '5px', marginBottom: '15px', fontSize: '0.9rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <div className="login-form__group">
          <label className="login-form__label">Correo Electrónico</label>
          <input 
            type="email" 
            className="login-form__input"
            placeholder="admin@prueba.com"
            value={credentials.email}
            onChange={(e) => setCredentials({...credentials, email: e.target.value})}
            required 
          />
        </div>

        <div className="login-form__group">
          <label className="login-form__label">Contraseña</label>
          <input 
            type="password" 
            className="login-form__input"
            placeholder="••••••••"
            value={credentials.password}
            onChange={(e) => setCredentials({...credentials, password: e.target.value})}
            required
          />
        </div>

        <button type="submit" className="login-form__button login-form__button--primary">
          Entrar al Sistema
        </button>

        <footer className="login-form__footer">
          <p className="login-form__text--small">
            <strong>Credenciales de prueba:</strong><br/>
            admin@prueba.com / admin123
          </p>
        </footer>
      </form>
    </div>
  );
};

export default LoginPage;
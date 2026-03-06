import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Revisamos si existe el usuario en el almacenamiento local
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    // Si no hay usuario, lo mandamos al Login
    return <Navigate to="/login" replace />;
  }

  // Si hay usuario, permitimos que vea la página (children)
  return children;
};

export default ProtectedRoute;
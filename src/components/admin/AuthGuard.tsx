import { Navigate, useLocation } from 'react-router-dom';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const location = useLocation();
  const isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';

  // Si on essaie d'accéder à une route admin sans être connecté
  if (location.pathname.startsWith('/admin') && !location.pathname.startsWith('/admin/login')) {
    if (!isAdminLoggedIn) {
      return <Navigate to="/admin/login" replace />;
    }
  }

  // Si on est déjà connecté et qu'on essaie d'aller sur la page de login
  if (location.pathname === '/admin/login' && isAdminLoggedIn) {
    return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
}

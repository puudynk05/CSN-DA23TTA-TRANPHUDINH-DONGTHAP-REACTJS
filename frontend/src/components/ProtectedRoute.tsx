import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-night/80">
        Đang tải thông tin...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/dang-nhap" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

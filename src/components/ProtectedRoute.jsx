import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

// For private pages (browse, profile)
export const ProtectedRoute = () => {
  const user = useSelector((store) => store.user);
  return user ? <Outlet /> : <Navigate to="/" replace />;
};

// For login/signup pages
export const PublicRoute = () => {
  const user = useSelector((store) => store.user);
  return user ? <Navigate to="/browse" replace /> : <Outlet />;
};
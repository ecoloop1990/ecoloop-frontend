import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

export function ProtectedRoute({ role }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role && user?.userType !== role) {
    const redirect = user?.userType === "seller" ? "/seller/dashboard" : "/buyer/dashboard";
    return <Navigate to={redirect} replace />;
  }
  return <Outlet />;
}

export function PublicOnlyRoute() {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Outlet />;
  const redirect = user?.userType === "seller" ? "/seller/dashboard" : "/buyer/dashboard";
  return <Navigate to={redirect} replace />;
}

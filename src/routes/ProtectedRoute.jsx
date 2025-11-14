import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  // Still checking localStorage / whoami → show loader
  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        marginTop: "80px",
        fontSize: "20px",
        fontWeight: "500"
      }}>
        Loading...
      </div>
    );
  }

  // After loading, if no user → redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Authenticated → allow access
  return <Outlet />;
}

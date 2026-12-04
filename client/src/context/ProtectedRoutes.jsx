import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { role, loading } = useAuth();

  // Hintayin munang matapos ang /api/auth/me bago mag-redirect
  if (loading) {
    return <p style={{ padding: 20 }}>Checking session...</p>;
  }

  if (!role) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Access Denied (403)</h2>
        <p>Hindi pwede ang role na &quot;{role}&quot; sa page na ito.</p>
      </div>
    );
  }

  return children;
}

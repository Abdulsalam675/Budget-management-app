import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoadingScreen() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-emerald-500 rounded-full animate-spin"></div>
        <p className="text-gray-500 text-sm">Loading...</p>
      </div>
    </div>
  );
}

// 1. Export named ProtectedRoute for private pages (Dashboard, Profile, etc.)
export function ProtectedRoute({ children }) {
  const location = useLocation();
  const { accessToken, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

// 2. Export named PublicRoute for authentication pages (Login, Signup, etc.)
export function PublicRoute({ children }) {
  const { accessToken, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  // If already logged in, redirect them away from Auth pages to the Dashboard
  if (accessToken) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';

/**
 * ProtectedRoute Component
 * Wraps routes that require authentication
 * Redirects to login if user is not authenticated
 */
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { currentUser, userRole } = useAuth();

  // Not logged in - redirect to login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Role required but user doesn't have it
  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Authenticated and authorized - render children
  return children;
};

export default ProtectedRoute;

/**
 * Usage Examples:
 * 
 * // Any authenticated user
 * <Route path="/profile" element={
 *   <ProtectedRoute>
 *     <ProfileView />
 *   </ProtectedRoute>
 * } />
 * 
 * // Only admin users
 * <Route path="/dashboard" element={
 *   <ProtectedRoute requiredRole="admin">
 *     <AdminDashboard />
 *   </ProtectedRoute>
 * } />
 * 
 * // Only voter users
 * <Route path="/vote" element={
 *   <ProtectedRoute requiredRole="voter">
 *     <VotingPage />
 *   </ProtectedRoute>
 * } />
 */
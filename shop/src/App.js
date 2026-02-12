import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Pages
import HomePage from './pages/common/HomePage';
import AboutPage from './pages/common/AboutPage';
import ContactPage from './pages/common/ContactPage';
import NotFoundPage from './pages/common/NotFoundPage';
import UnauthorizedPage from './pages/common/UnauthorizedPage';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

// User Pages
import UserDashboard from './pages/user/UserDashboard';
import CreateEwasteRequestPage from './pages/user/CreateEwasteRequestPage';
import MyRequestsPage from './pages/user/MyRequestsPage';
import RequestDetailsPage from './pages/user/RequestDetailsPage';
import UserProfilePage from './pages/user/UserProfilePage';

// Recycler Pages
import RecyclerDashboard from './pages/recycler/RecyclerDashboard';
import AssignedPickupsPage from './pages/recycler/AssignedPickupsPage';
import PickupDetailsPage from './pages/recycler/PickupDetailsPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsersPage from './pages/admin/ManageUsersPage';
import ManageEwasteRequestsPage from './pages/admin/ManageEwasteRequestsPage';
import ManageRecyclersPage from './pages/admin/ManageRecyclersPage';
import ReportsAnalyticsPage from './pages/admin/ReportsAnalyticsPage';

// Route Protection
import ProtectedRoute from './components/layout/ProtectedRoute';
import RoleBasedRoute from './components/layout/RoleBasedRoute';
import { ROLES } from './utils/constants';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* User Routes */}
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.USER]}>
                <UserDashboard />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-ewaste-request"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.USER]}>
                <CreateEwasteRequestPage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-requests"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.USER]}>
                <MyRequestsPage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/request-details/:id"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.USER]}>
                <RequestDetailsPage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/user-profile"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.USER]}>
                <UserProfilePage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* Recycler Routes */}
        <Route
          path="/recycler-dashboard"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.RECYCLER]}>
                <RecyclerDashboard />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/assigned-pickups"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.RECYCLER]}>
                <AssignedPickupsPage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/pickup-details/:id"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.RECYCLER]}>
                <PickupDetailsPage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        {/* Shortcut: /admin -> /admin-dashboard */}
        <Route path="/admin" element={<Navigate to="/admin-dashboard" replace />} />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.ADMIN]}>
                <AdminDashboard />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-users"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.ADMIN]}>
                <ManageUsersPage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-ewaste-requests"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.ADMIN]}>
                <ManageEwasteRequestsPage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-recyclers"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.ADMIN]}>
                <ManageRecyclersPage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports-analytics"
          element={
            <ProtectedRoute>
              <RoleBasedRoute requiredRoles={[ROLES.ADMIN]}>
                <ReportsAnalyticsPage />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        />

        {/* Unauthorized */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* 404 Page */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;

import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from '../components/layout/PublicLayout';
import ProtectedRoute from './ProtectedRoute';
import { ROLES } from '../utils/constants';

import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import ProjectsPage from '../pages/public/ProjectsPage';
import ProjectDetailsPage from '../pages/public/ProjectDetailsPage';
import ContactPage from '../pages/public/ContactPage';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';
import VerifyEmailPage from '../pages/auth/VerifyEmailPage';
import UnauthorizedPage from '../pages/auth/UnauthorizedPage';

import StudentDashboard from '../pages/student/StudentDashboard';
import CompanyDashboard from '../pages/company/CompanyDashboard';
import MentorDashboard from '../pages/mentor/MentorDashboard';
import AdminDashboard from '../pages/admin/AdminDashboard';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
      <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
      <Route path="/projects" element={<PublicLayout><ProjectsPage /></PublicLayout>} />
      <Route path="/projects/:projectId" element={<PublicLayout><ProjectDetailsPage /></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
      <Route path="/verify-email/:token" element={<VerifyEmailPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route path="/student/*" element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]}><StudentDashboard /></ProtectedRoute>} />
      <Route path="/company/*" element={<ProtectedRoute allowedRoles={[ROLES.COMPANY]}><CompanyDashboard /></ProtectedRoute>} />
      <Route path="/mentor/*" element={<ProtectedRoute allowedRoles={[ROLES.MENTOR]}><MentorDashboard /></ProtectedRoute>} />
      <Route path="/admin/*" element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]}><AdminDashboard /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

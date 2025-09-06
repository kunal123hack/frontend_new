import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Toast from './components/common/Toast';
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Student Components
import StudentDashboard from './components/student/StudentDashboard';
import StudentProfile from './components/student/StudentProfile';
import InternshipList from './components/student/InternshipList';
import ApplicationTracking from './components/student/ApplicationTracking';
import AITestSection from './components/student/AITestSection';

// Admin Components
import AdminDashboard from './components/admin/AdminDashboard';
import PostInternship from './components/admin/PostInternship';
import AdminInternshipList from './components/admin/AdminInternshipList';
import ApplicationManager from './components/admin/ApplicationManager';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Toast />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={
                <>
                  <Navbar />
                  <LandingPage />
                </>
              } />
              <Route path="/login" element={
                <>
                  <Navbar />
                  <LoginPage />
                </>
              } />
              <Route path="/register" element={
                <>
                  <Navbar />
                  <RegisterPage />
                </>
              } />

              {/* Student Routes */}
              <Route path="/student" element={
                <ProtectedRoute requiredType="student">
                  <DashboardLayout />
                </ProtectedRoute>
              }>
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="profile" element={<StudentProfile />} />
                <Route path="internships" element={<InternshipList />} />
                <Route path="applications" element={<ApplicationTracking />} />
                <Route path="tests" element={<AITestSection />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedRoute requiredType="admin">
                  <DashboardLayout />
                </ProtectedRoute>
              }>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="post" element={<PostInternship />} />
                <Route path="internships" element={<AdminInternshipList />} />
                <Route path="applications" element={<ApplicationManager />} />
              </Route>

              {/* Redirect Routes */}
              <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
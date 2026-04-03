import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import SchoolPublic from './pages/SchoolPublic';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import TeacherDashboard from './pages/dashboard/TeacherDashboard';
import StudentDashboard from './pages/dashboard/StudentDashboard';
import SuperAdminDashboard from './pages/dashboard/SuperAdminDashboard';

export default function App() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/school/:slug" element={<SchoolPublic />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={user ? <DashboardLayout user={user} setUser={setUser} /> : <Navigate to="/login" />}>
          <Route index element={<Navigate to={user?.role === 'superadmin' ? 'superadmin' : user?.role === 'school_admin' ? 'admin' : user?.role === 'teacher' ? 'teacher' : 'student'} />} />
          <Route path="superadmin" element={user?.role === 'superadmin' ? <SuperAdminDashboard /> : <Navigate to="/dashboard" />} />
          <Route path="admin" element={user?.role === 'school_admin' ? <AdminDashboard /> : <Navigate to="/dashboard" />} />
          <Route path="teacher" element={user?.role === 'teacher' ? <TeacherDashboard /> : <Navigate to="/dashboard" />} />
          <Route path="student" element={user?.role === 'student' ? <StudentDashboard /> : <Navigate to="/dashboard" />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

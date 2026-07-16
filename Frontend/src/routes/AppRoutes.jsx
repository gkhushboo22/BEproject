import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import ProtectedRoute from "./ProtectedRoute";

// Auth Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// Student Pages
import StudentDashboard from "../pages/student/Dashboard";
import StudentEvents from "../pages/student/Events";
import StudentUpload from "../pages/student/UploadCertificate";
import StudentCredits from "../pages/student/MyCredits";

// Mentor Pages
import MentorDashboard from "../pages/mentor/Dashboard";
import MentorGroup from "../pages/mentor/GroupStudents";
import MentorReview from "../pages/mentor/ReviewQueue";
import MentorAnalytics from "../pages/mentor/Analytics";

// HOD Pages
import HODDashboard from "../pages/hod/Dashboard";
import HODApproval from "../pages/hod/EventApproval";
import HODAnalytics from "../pages/hod/DepartmentAnalytics";
import HODEscalations from "../pages/hod/Escalations";

// Committee Pages
import CommitteeDashboard from "../pages/committee/Dashboard";
import CommitteeCreate from "../pages/committee/CreateEvent";
import CommitteeEvents from "../pages/committee/ManageEvents";

// Admin Pages
import AdminDashboard from "../pages/admin/Dashboard";
import AdminRubric from "../pages/admin/CreditRubric";
import AdminStructure from "../pages/admin/DepartmentStructure";
import AdminAudit from "../pages/admin/AuditLogs";

// 404
import NotFound from "../pages/NotFound";

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Default redirect to login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Student Protected Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="events" element={<StudentEvents />} />
        <Route path="upload" element={<StudentUpload />} />
        <Route path="credits" element={<StudentCredits />} />
      </Route>

      {/* Mentor Protected Routes */}
      <Route
        path="/mentor"
        element={
          <ProtectedRoute allowedRoles={["mentor"]}>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<MentorDashboard />} />
        <Route path="group" element={<MentorGroup />} />
        <Route path="review" element={<MentorReview />} />
        <Route path="analytics" element={<MentorAnalytics />} />
      </Route>

      {/* HOD Protected Routes */}
      <Route
        path="/hod"
        element={
          <ProtectedRoute allowedRoles={["hod"]}>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<HODDashboard />} />
        <Route path="approval" element={<HODApproval />} />
        <Route path="analytics" element={<HODAnalytics />} />
        <Route path="escalations" element={<HODEscalations />} />
      </Route>

      {/* Committee Protected Routes */}
      <Route
        path="/committee"
        element={
          <ProtectedRoute allowedRoles={["committee"]}>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<CommitteeDashboard />} />
        <Route path="create" element={<CommitteeCreate />} />
        <Route path="events" element={<CommitteeEvents />} />
      </Route>

      {/* Admin Protected Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="rubric" element={<AdminRubric />} />
        <Route path="structure" element={<AdminStructure />} />
        <Route path="audit" element={<AdminAudit />} />
      </Route>

      {/* Fallback Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;

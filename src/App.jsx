import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { GlobalStyle } from "./styles/GlobalStyles";
import Layout from "./components/layout";
import Landing from "./components/landing/landing";
import LoginContainer from "./components/auth/loginContainer";
import RegisterView from "./components/auth/registerView";
import VerifyEmailView from "./components/auth/verifyEmailView";
import VotingView from "./components/voting/votingView";
import AdminDashboard from "./components/admin/adminDashboard";
import ElectionsManager from "./components/admin/electionsManager";
import ElectionCreator from "./components/admin/electionCreator";
import ProfileView from "./components/profile/profileView";
import { useAuth } from "./context/authContext";
import { useAdminData } from "./hooks/useAdminData";
import AuditLogs from "./components/admin/auditLogs";
import ResultsAnalytics from "./components/admin/resultsAnalytics";
import fraudDetection from "./components/admin/fraudDetection";
// Auth pages (password reset + resend verification)
import { ResendVerificationView } from "./components/auth/ResendVerificationView";
import { ForgotPasswordView } from "./components/auth/ForgotPasswordView";
import { ResetPasswordView } from "./components/auth/ResetPasswordView";

const App = () => {
  const navigate = useNavigate();
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const [editingElection, setEditingElection] = useState(null);

  const {
    currentUser,
    userRole,
    registerForm,
    setRegisterForm,
    loading: authLoading,
    error: authError,
    setError: setAuthError,
    handleRegister,
    handleLogout,
  } = useAuth();

  const { statistics, flaggedActivities, results } = useAdminData(userRole);

  const handleCreateElection = () => {
    setEditingElection(null);
    setIsCreatorOpen(true);
  };
  const handleEditElection = (e) => {
    setEditingElection(e);
    setIsCreatorOpen(true);
  };
  const handleElectionSuccess = () => {
    setIsCreatorOpen(false);
    setEditingElection(null);
  };

  return (
    <>
      <GlobalStyle />
      <Routes>
        {/* ── Public routes (no layout) ─────────────────────────── */}
        <Route path="/" element={<Landing />} />

        <Route
          path="/login"
          element={
            currentUser ? (
              <Navigate
                to={userRole === "admin" ? "/dashboard" : "/vote"}
                replace
              />
            ) : (
              <LoginContainer />
            )
          }
        />

        <Route
          path="/register"
          element={
            currentUser ? (
              <Navigate
                to={userRole === "admin" ? "/dashboard" : "/vote"}
                replace
              />
            ) : (
              <RegisterView
                registerForm={registerForm}
                setRegisterForm={setRegisterForm}
                handleRegister={handleRegister}
                loading={authLoading}
                error={authError}
                setError={setAuthError}
              />
            )
          }
        />

        {/* Email verification */}
        <Route path="/verify-email" element={<VerifyEmailView />} />

        {/* Password reset flow */}
        <Route
          path="/resend-verification"
          element={<ResendVerificationView />}
        />
        <Route path="/forgot-password" element={<ForgotPasswordView />} />
        <Route path="/reset-password" element={<ResetPasswordView />} />

        {/* ── Protected voter routes ────────────────────────────── */}
        <Route
          path="/profile"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : (
              <Layout>
                <ProfileView />
              </Layout>
            )
          }
        />

        <Route
          path="/vote"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : userRole !== "voter" ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Layout>
                <VotingView
                  currentUser={currentUser}
                  handleLogout={handleLogout}
                />
              </Layout>
            )
          }
        />

        {/* ── Admin routes ──────────────────────────────────────── */}
        <Route
          path="/dashboard"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : userRole !== "admin" ? (
              <Navigate to="/vote" replace />
            ) : (
              <Layout>
                <AdminDashboard
                  statistics={statistics}
                  results={results}
                  flaggedActivities={flaggedActivities}
                  handleLogout={handleLogout}
                  onCreateElection={handleCreateElection}
                  onManageElections={() => navigate("/elections")}
                />
              </Layout>
            )
          }
        />

        <Route
          path="/elections"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : userRole !== "admin" ? (
              <Navigate to="/vote" replace />
            ) : (
              <Layout>
                <ElectionsManager
                  onCreateNew={handleCreateElection}
                  onEditElection={handleEditElection}
                />
                <ElectionCreator
                  isOpen={isCreatorOpen}
                  onClose={() => {
                    setIsCreatorOpen(false);
                    setEditingElection(null);
                  }}
                  onSuccess={handleElectionSuccess}
                  editingElection={editingElection}
                />
              </Layout>
            )
          }
        />

        {/* ── Placeholder routes ────────────────────────────────── */}
        <Route
          path="/results"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : (
              <Layout>
                <div style={{ padding: "2rem" }}>
                  <h1>Election Results</h1>
                  <p>Coming soon…</p>
                </div>
              </Layout>
            )
          }
        />

        <Route
          path="/fraud-detection"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : userRole !== "admin" ? (
              <Navigate to="/vote" replace />
            ) : (
              <Layout>
                <div style={{ padding: "2rem" }}>
                  <h1>Fraud Detection</h1>
                  <p>Coming soon…</p>
                </div>
              </Layout>
            )
          }
        />

        <Route
          path="/audit-logs"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : userRole !== "admin" ? (
              <Navigate to="/vote" replace />
            ) : (
              <Layout>
                <AuditLogs />
              </Layout>
            )
          }
        />

        <Route
          path="/resultsanalytics"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : userRole !== "admin" ? (
              <Navigate to="/vote" replace />
            ) : (
              <Layout>
                <ResultsAnalytics />
              </Layout>
            )
          }
        />

        <Route
          path="/settings"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : (
              <Layout>
                <div style={{ padding: "2rem" }}>
                  <h1>Settings</h1>
                  <p>Coming soon…</p>
                </div>
              </Layout>
            )
          }
        />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default App;

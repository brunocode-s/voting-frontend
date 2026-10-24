import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../service/api";
import { AuthContext } from "./authContext";

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  const [loginForm, setLoginForm] = useState({
    voter_id: "",
    email: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ── Helpers ───────────────────────────────────────────────────────────────

  /**
   * Decide where to send a freshly-logged-in user.
   *   admin          → /dashboard
   *   voter, no NIN  → /profile   (with a state flag so profile shows NIN prompt)
   *   voter, NIN ok  → /vote
   */
  const redirectAfterLogin = (user) => {
    if (user.role === "admin") {
      navigate("/dashboard");
    } else if (!user.nin_verified) {
      navigate("/profile", { state: { showNINPrompt: true } });
    } else {
      navigate("/vote");
    }
  };

  // ── Login ─────────────────────────────────────────────────────────────────

  const handleLogin = async () => {
    if (!loginForm.voter_id || !loginForm.email || !loginForm.password) {
      setError("Please enter Voter ID, email, and password");
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await api.login(
        loginForm.voter_id.trim().toUpperCase(),
        loginForm.email.trim().toLowerCase(),
        loginForm.password,
      );

      // Email must be verified before we let them in
      if (!data.user.is_verified) {
        setError(
          "Email not verified. Please check your inbox for the verification link.",
        );
        return null;
      }

      setCurrentUser(data.user);
      setUserRole(data.user.role);
      setLoginForm({ voter_id: "", email: "", password: "" });

      redirectAfterLogin(data.user);
      return data.user;
    } catch (err) {
      setError(err.message || "Invalid credentials");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // ── Biometric login ───────────────────────────────────────────────────────

  const handleBiometricLogin = async (identifier) => {
    setLoading(true);
    setError(null);

    try {
      const data = await api.biometricLogin(identifier);

      if (!data.user.is_verified) {
        setError(
          "Email not verified. Please check your inbox for the verification link.",
        );
        return null;
      }

      setCurrentUser(data.user);
      setUserRole(data.user.role);

      redirectAfterLogin(data.user);
      return data.user;
    } catch (err) {
      setError(err.message || "Biometric authentication failed");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // ── Register ──────────────────────────────────────────────────────────────

  /**
   * Called from RegisterView with the full registrationData object
   * (which may include nin + date_of_birth if the user opted in).
   * RegisterView passes the whole object; we just forward it to the API.
   */
  const handleRegister = async (registrationData) => {
    const { fullName, email, password, confirmPassword, phoneNumber } =
      registrationData || registerForm;

    if (!fullName || !email || !password || !confirmPassword) {
      setError("All required fields must be filled");
      return null;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return null;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        full_name: fullName,
        email,
        password,
        confirm_password: confirmPassword,
        phone_number: phoneNumber || null,
        // NIN fields — only sent when user opted in during registration
        nin: registrationData?.nin || null,
        date_of_birth: registrationData?.date_of_birth || null,
      };

      const data = await api.register(payload);

      setRegisterForm({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        phoneNumber: "",
      });

      return data;
    } catch (err) {
      setError(err.message || "Registration failed");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // ── Logout ────────────────────────────────────────────────────────────────

  const handleLogout = async () => {
    try {
      await api.logout();
      setCurrentUser(null);
      setUserRole(null);
      navigate("/");
      return true;
    } catch (err) {
      console.error("Logout failed:", err);
      return false;
    }
  };

  // ── Refresh user (call after NIN is verified so context stays in sync) ────

  const refreshCurrentUser = async () => {
    try {
      const data = await api.getProfile();
      if (data?.user) {
        setCurrentUser(data.user);
        setUserRole(data.user.role);
      }
    } catch (err) {
      console.error("Failed to refresh user:", err);
    }
  };

  // ── Context value ─────────────────────────────────────────────────────────

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userRole,
        setCurrentUser,
        setUserRole,
        loginForm,
        setLoginForm,
        registerForm,
        setRegisterForm,
        loading,
        error,
        setError,
        handleLogin,
        handleBiometricLogin,
        handleRegister,
        handleLogout,
        refreshCurrentUser, // ← new: call after NIN verified to update badges
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

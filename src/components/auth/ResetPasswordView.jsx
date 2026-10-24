/**
 * ResetPasswordView.jsx
 * Page at /reset-password?token=...
 */
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Mail,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  KeyRound,
} from "lucide-react";
import { api } from "../../service/api";
import { PageContainer, Card, Button } from "../../styles/StyledComponents";

export const ResetPasswordView = () => {
  const navigate = useNavigate();
  const [searchParams] =
    typeof useLocation === "function"
      ? [new URLSearchParams(useLocation().search)]
      : [new URLSearchParams(window.location.search)];

  // pull token from URL
  const token = new URLSearchParams(window.location.search).get("token") || "";

  const [form, setForm] = useState({ new_password: "", confirm_password: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async () => {
    if (!form.new_password || !form.confirm_password) {
      setError("Both fields are required");
      return;
    }
    if (form.new_password !== form.confirm_password) {
      setError("Passwords do not match");
      return;
    }
    if (form.new_password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await api.request("/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, ...form }),
      });
      setSuccess(true);
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      setError(err.message || "Reset failed. The link may have expired.");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <PageContainer>
        <Card>
          <CenterContent>
            <IconWrapper>
              <AlertCircle size={56} color="#ef4444" />
            </IconWrapper>
            <h2>Invalid Reset Link</h2>
            <p style={{ color: "#6b7280" }}>
              No token found in the URL. Please request a new reset link.
            </p>
            <Button
              onClick={() => navigate("/forgot-password")}
              style={{ marginTop: 20 }}
            >
              Request New Link
            </Button>
          </CenterContent>
        </Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Card>
        <CenterContent>
          {!success ? (
            <>
              <IconWrapper>
                <KeyRound size={56} color="#1e40af" />
              </IconWrapper>
              <h2 style={{ marginBottom: 8 }}>Set New Password</h2>
              <p style={{ color: "#6b7280", marginBottom: 24 }}>
                Choose a strong password for your account.
              </p>

              {error && (
                <AlertBox type="error">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </AlertBox>
              )}

              <FormGroup>
                <Label>New Password</Label>
                <Input
                  type={showPw ? "text" : "password"}
                  value={form.new_password}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, new_password: e.target.value }))
                  }
                  placeholder="At least 8 characters"
                  disabled={loading}
                />
              </FormGroup>

              <FormGroup>
                <Label>Confirm New Password</Label>
                <Input
                  type={showPw ? "text" : "password"}
                  value={form.confirm_password}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, confirm_password: e.target.value }))
                  }
                  placeholder="Re-enter your password"
                  disabled={loading}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                />
              </FormGroup>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: ".875rem",
                  color: "#6b7280",
                  marginBottom: 16,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={showPw}
                  onChange={() => setShowPw((p) => !p)}
                />
                Show password
              </label>

              <Button
                onClick={handleSubmit}
                disabled={loading}
                style={{ width: "100%", maxWidth: 380 }}
              >
                {loading ? (
                  <>
                    <Spinner size={18} /> Resetting…
                  </>
                ) : (
                  "Reset Password"
                )}
              </Button>
            </>
          ) : (
            <>
              <IconWrapper>
                <CheckCircle size={56} color="#10b981" />
              </IconWrapper>
              <h2 style={{ color: "#10b981" }}>Password Reset!</h2>
              <p style={{ color: "#6b7280" }}>
                Your password has been updated. Redirecting to login…
              </p>
              <Button
                onClick={() => navigate("/login")}
                style={{ marginTop: 20 }}
              >
                Log In Now
              </Button>
            </>
          )}
        </CenterContent>
      </Card>
    </PageContainer>
  );
};

// export default ResetPasswordView;

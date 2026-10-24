/**
 * ForgotPasswordView.jsx
 * Page at /forgot-password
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

export const ForgotPasswordView = () => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState(""); // email or voter_id
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!identifier.trim()) {
      setError("Email or Voter ID is required");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const isEmail = identifier.includes("@");
      await api.request("/forgot-password", {
        method: "POST",
        body: JSON.stringify(
          isEmail
            ? { email: identifier.trim().toLowerCase() }
            : { voter_id: identifier.trim().toUpperCase() },
        ),
      });
      setSuccess(true);
    } catch (err) {
      // Surface only generic errors; 200 with message is the normal path
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <Card>
        <CenterContent>
          {!success ? (
            <>
              <IconWrapper>
                <KeyRound size={56} color="#1e40af" />
              </IconWrapper>
              <h2 style={{ marginBottom: 8 }}>Forgot Password</h2>
              <p style={{ color: "#6b7280", marginBottom: 24, maxWidth: 360 }}>
                Enter your email address or Voter ID and we will send a reset
                link.
              </p>

              {error && (
                <AlertBox type="error">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </AlertBox>
              )}

              <FormGroup>
                <Label>Email or Voter ID</Label>
                <Input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="your@email.com or A7K9X2M5B3"
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  disabled={loading}
                />
              </FormGroup>

              <Button
                onClick={handleSubmit}
                disabled={loading}
                style={{ width: "100%", maxWidth: 380 }}
              >
                {loading ? (
                  <>
                    <Spinner size={18} /> Sending…
                  </>
                ) : (
                  "Send Reset Link"
                )}
              </Button>

              <LinkBtn onClick={() => navigate("/login")}>
                Back to Login
              </LinkBtn>
            </>
          ) : (
            <>
              <IconWrapper>
                <CheckCircle size={56} color="#10b981" />
              </IconWrapper>
              <h2 style={{ color: "#10b981", marginBottom: 8 }}>
                Check Your Email
              </h2>
              <p style={{ color: "#6b7280", maxWidth: 360 }}>
                If an account exists for <strong>{identifier}</strong>, a
                password reset link has been sent. It expires in{" "}
                <strong>1 hour</strong>.
              </p>
              <Button
                onClick={() => navigate("/login")}
                style={{ marginTop: 24 }}
              >
                Back to Login
              </Button>
            </>
          )}
        </CenterContent>
      </Card>
    </PageContainer>
  );
};

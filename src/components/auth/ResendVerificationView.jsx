/**
 * ResendVerificationView.jsx
 * Standalone page at /resend-verification
 * Also doubles as the forgot-password entry point if accessed via /forgot-password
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
import styled from "styled-components";

const CenterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
`;
const IconWrapper = styled.div`
  margin-bottom: 20px;
`;
const FormGroup = styled.div`
  width: 100%;
  max-width: 380px;
  margin-bottom: 16px;
  text-align: left;
`;
const Label = styled.label`
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`;
const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1.5px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  box-sizing: border-box;
  &:focus {
    outline: none;
    border-color: #065f46;
    box-shadow: 0 0 0 3px rgba(6, 95, 70, 0.1);
  }
`;
const AlertBox = styled.div`
  width: 100%;
  max-width: 380px;
  padding: 0.875rem 1rem;
  border-radius: 0.5rem;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.875rem;
  background: ${(p) => (p.type === "error" ? "#fef2f2" : "#f0fdf4")};
  color: ${(p) => (p.type === "error" ? "#b91c1c" : "#166534")};
  border-left: 3px solid ${(p) => (p.type === "error" ? "#ef4444" : "#10b981")};
`;
const Spinner = styled(RefreshCw)`
  animation: spin 1s linear infinite;
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
const LinkBtn = styled.button`
  background: none;
  border: none;
  color: #065f46;
  font-size: 0.875rem;
  cursor: pointer;
  text-decoration: underline;
  margin-top: 12px;
`;

export const ResendVerificationView = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await api.resendVerification(email.trim().toLowerCase());
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Failed to resend. Please try again.");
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
                <Mail size={56} color="#065f46" />
              </IconWrapper>
              <h2 style={{ marginBottom: 8 }}>Resend Verification Email</h2>
              <p style={{ color: "#6b7280", marginBottom: 24, maxWidth: 360 }}>
                Enter the email you registered with and we will send a new
                verification link.
              </p>

              {error && (
                <AlertBox type="error">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </AlertBox>
              )}

              <FormGroup>
                <Label>Email Address</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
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
                  "Send Verification Email"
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
              <h2 style={{ color: "#10b981", marginBottom: 8 }}>Email Sent!</h2>
              <p style={{ color: "#6b7280", maxWidth: 360 }}>
                If an account exists for <strong>{email}</strong>, a new
                verification link has been sent. Check your inbox (and spam
                folder).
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

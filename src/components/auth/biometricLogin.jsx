import React, { useState, useEffect } from "react";
import { Fingerprint, AlertCircle, RefreshCw, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import {
  PageContainer,
  Card,
  Title,
  Subtitle,
  Alert,
  FormGroup,
  Label,
  Input,
  Button,
  SpinningIcon,
  IconWrapper,
  DemoBox,
  DemoText,
} from "../../styles/StyledComponents";
import BiometricService from "../../service/biometricService";

const LoginHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const StyledLink = styled(Link)`
  color: #2563eb;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
`;

const InfoBox = styled.div`
  background: ${(props) =>
    props.type === "biometric" ? "#f0fdf4" : "#eff6ff"};
  border: 1px solid
    ${(props) => (props.type === "biometric" ? "#86efac" : "#bfdbfe")};
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
  align-items: start;
`;

const InfoText = styled.p`
  font-size: 0.8rem;
  color: ${(props) => (props.type === "biometric" ? "#166534" : "#1e40af")};
  margin: 0;
  line-height: 1.5;
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  text-align: center;
  margin: 1.5rem 0;

  &::before,
  &::after {
    content: "";
    flex: 1;
    border-bottom: 1px solid #e5e7eb;
  }

  span {
    padding: 0 1rem;
    color: #6b7280;
    font-size: 0.875rem;
  }
`;

const SecondaryButton = styled(Button)`
  background: white;
  color: #374151;
  border: 1px solid #d1d5db;

  &:hover:not(:disabled) {
    background: #f9fafb;
  }
`;

const BiometricLogin = ({ onLoginSuccess, onSwitchToPassword }) => {
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAvailable, setIsAvailable] = useState(false);
  const [biometricType, setBiometricType] = useState("");

  useEffect(() => {
    checkBiometricSupport();
  }, []);

  const checkBiometricSupport = async () => {
    try {
      const available =
        await BiometricService.isPlatformAuthenticatorAvailable();
      setIsAvailable(available);

      if (available) {
        const type = await BiometricService.getBiometricType();
        setBiometricType(type);
      }
    } catch (err) {
      console.error("Biometric check failed:", err);
      setIsAvailable(false);
    }
  };

  const handleBiometricLogin = async (e) => {
    e.preventDefault();

    if (!identifier.trim()) {
      setError("Please enter your Voter ID or email");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Use BiometricService to authenticate
      const result = await BiometricService.authenticate(identifier);

      if (result.success) {
        // Call parent success handler with user data
        onLoginSuccess(result.user);
      } else {
        setError(result.error || "Authentication failed");
      }
    } catch (err) {
      console.error("Biometric login error:", err);

      // Handle specific error types
      if (err.message.includes("not enabled")) {
        setError(
          "Biometric authentication not enabled for this account. Please use password login.",
        );
      } else if (err.message.includes("cancelled")) {
        setError("Authentication cancelled");
      } else if (err.message.includes("not found")) {
        setError("User not found. Please check your Voter ID or email.");
      } else if (err.message.includes("not available")) {
        setError("Biometric authentication is not available on this device.");
      } else {
        setError(err.message || "Authentication failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isAvailable) {
    return (
      <PageContainer>
        <Card>
          <LoginHeader>
            <IconWrapper>
              <AlertCircle size={48} color="#ef4444" />
            </IconWrapper>
            <Title>Biometric Not Available</Title>
            <Subtitle>
              This device doesn't support biometric authentication
            </Subtitle>
          </LoginHeader>

          <Alert type="error">
            <AlertCircle size={20} />
            <span>
              Your device doesn't support Face ID, Touch ID, or fingerprint
              authentication. Please use password login instead.
            </span>
          </Alert>

          <SecondaryButton onClick={onSwitchToPassword}>
            <Lock size={20} />
            Login with Password
          </SecondaryButton>
        </Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Card>
        <LoginHeader>
          <IconWrapper>
            <Fingerprint size={48} color="#10b981" />
          </IconWrapper>
          <Title>Biometric Login</Title>
          <Subtitle>Secure authentication with {biometricType}</Subtitle>
        </LoginHeader>

        {error && (
          <Alert type="error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </Alert>
        )}

        <InfoBox type="biometric">
          <Fingerprint
            size={16}
            style={{ color: "#10b981", marginTop: "2px", flexShrink: 0 }}
          />
          <InfoText type="biometric">
            <strong>Quick & Secure:</strong> Use {biometricType} for instant
            login. Your biometric data never leaves your device.
          </InfoText>
        </InfoBox>

        <form onSubmit={handleBiometricLogin}>
          <FormGroup>
            <Label>Voter ID or Email *</Label>
            <Input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Voter ID or email"
              disabled={loading}
              required
              autoFocus
            />
          </FormGroup>

          <Button type="submit" disabled={loading || !identifier.trim()}>
            {loading ? (
              <>
                <SpinningIcon>
                  <RefreshCw size={20} />
                </SpinningIcon>
                Authenticating...
              </>
            ) : (
              <>
                <Fingerprint size={20} />
                Login with {biometricType}
              </>
            )}
          </Button>
        </form>

        <Divider>
          <span>or</span>
        </Divider>

        <SecondaryButton onClick={onSwitchToPassword} disabled={loading}>
          <Lock size={20} />
          Login with Password
        </SecondaryButton>

        <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
          <StyledLink to="/register">
            Don't have an account? Register here
          </StyledLink>
        </div>

        <DemoBox>
          <DemoText>
            <Fingerprint size={16} />
            Your biometric data is processed securely on your device
          </DemoText>
        </DemoBox>
      </Card>
    </PageContainer>
  );
};

export default BiometricLogin;

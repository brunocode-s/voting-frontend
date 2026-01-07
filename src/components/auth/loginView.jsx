import React from "react";
import {
  AlertCircle,
  Vote,
  Lock,
  RefreshCw,
  User,
  Fingerprint,
  Shield,
} from "lucide-react";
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
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
  align-items: start;
`;

const InfoText = styled.p`
  font-size: 0.8rem;
  color: #1e40af;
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

const BiometricButton = styled(Button)`
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);

  &:hover:not(:disabled) {
    background: linear-gradient(135deg, #059669 0%, #047857 100%);
  }
`;

const LoginView = ({
  loginForm,
  setLoginForm,
  handleLogin,
  loading,
  error,
  biometricAvailable,
  onSwitchToBiometric,
}) => {
  return (
    <PageContainer>
      <Card>
        <LoginHeader>
          <IconWrapper>
            <Vote size={48} color="#2563eb" />
          </IconWrapper>
          <Title>Secure Voting System</Title>
          <Subtitle>ML-Powered Fraud Detection</Subtitle>
        </LoginHeader>

        {error && (
          <Alert type="error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </Alert>
        )}

        {/* Show biometric option if available */}
        {biometricAvailable && (
          <>
            <BiometricButton onClick={onSwitchToBiometric}>
              <Fingerprint size={20} />
              Login with Face ID / Touch ID
            </BiometricButton>

            <Divider>
              <span>or login with password</span>
            </Divider>
          </>
        )}

        <InfoBox>
          <User
            size={16}
            style={{ color: "#2563eb", marginTop: "2px", flexShrink: 0 }}
          />
          <InfoText>
            <strong>Login requires:</strong> Your Voter ID was sent to your
            email during registration. Please check your inbox if you don't have
            it.
          </InfoText>
        </InfoBox>

        <FormGroup>
          <Label>Email Address *</Label>
          <Input
            type="email"
            value={loginForm.email || ""}
            onChange={(e) =>
              setLoginForm({ ...loginForm, email: e.target.value })
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") handleLogin();
            }}
            placeholder="your.email@example.com"
            disabled={loading}
            required
            autoComplete="email"
          />
        </FormGroup>

        <FormGroup>
          <Label>Voter ID *</Label>
          <Input
            type="text"
            value={loginForm.voter_id || ""}
            onChange={(e) =>
              setLoginForm({
                ...loginForm,
                voter_id: e.target.value.toUpperCase(),
              })
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") handleLogin();
            }}
            placeholder="VID12345"
            disabled={loading}
            maxLength={20}
            required
            style={{ textTransform: "uppercase" }}
          />
        </FormGroup>

        <FormGroup>
          <Label>Password *</Label>
          <Input
            type="password"
            value={loginForm.password || ""}
            onChange={(e) =>
              setLoginForm({ ...loginForm, password: e.target.value })
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") handleLogin();
            }}
            placeholder="••••••••"
            disabled={loading}
            required
            autoComplete="current-password"
          />
        </FormGroup>

        <Button onClick={handleLogin} disabled={loading}>
          {loading ? (
            <>
              <SpinningIcon>
                <RefreshCw size={20} />
              </SpinningIcon>
              Logging in...
            </>
          ) : (
            <>
              <Lock size={20} />
              Login Securely
            </>
          )}
        </Button>

        <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
          <StyledLink to="/register">
            Don't have an account? Register here
          </StyledLink>
        </div>

        <DemoBox>
          <DemoText>
            <Shield size={16} />
            Your credentials are encrypted and secure
          </DemoText>
        </DemoBox>
      </Card>
    </PageContainer>
  );
};

export default LoginView;

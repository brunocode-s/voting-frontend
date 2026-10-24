import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import {
  CheckCircle,
  Mail,
  ArrowRight,
  Info,
  Copy,
  RotateCcw,
  AlertCircle,
  Clock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "../service/api";

// Scale-in animation
const scaleIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.9);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

// Overlay
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  padding: 1rem;
`;

// Modal container
const ModalContainer = styled.div`
  width: 100%;
  max-width: 28rem;
  border-radius: 2rem;
  background-color: #fff;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  animation: ${scaleIn} 0.3s ease-out;
  max-height: 90vh;
  overflow-y: auto;
`;

// Header with gradient
const Header = styled.div`
  background: #167eea;
  padding: 2rem;
  text-align: center;
`;

const HeaderIconWrapper = styled.div`
  margin: 0 auto 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 5rem;
  width: 5rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(5px);
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.5rem;
`;

const SubTitle = styled.p`
  font-size: 0.875rem;
  color: #ecfdf5;
`;

// Content
const Content = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

// Voter ID box
const VoterIDBox = styled.div`
  background: linear-gradient(135deg, #eff6ff, #e0e7ff);
  border: 2px solid #bfdbfe;
  border-radius: 1rem;
  padding: 1.5rem;
  text-align: center;
  position: relative;

  p:first-child {
    font-size: 0.875rem;
    font-weight: 500;
    color: #4b5563;
    margin-bottom: 0.5rem;
  }

  p:last-child {
    font-size: 1.875rem;
    font-weight: 700;
    color: #2563eb;
    letter-spacing: 0.05em;
    font-family: monospace;
    margin: 0;
    padding-right: 2rem;
  }
`;

const CopyButton = styled.button`
  position: absolue;
  // right: 1rem;
  // top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #2563eb;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &:hover {
    color: #1d4ed8;
    transform: translateY(-50%) scale(1.1);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const CopyFeedback = styled.span`
  font-size: 0.75rem;
  color: #10b981;
  font-weight: 600;
  position: absolute;
  top: 0.5rem;
  right: 1rem;
  opacity: ${(props) => (props.show ? 1 : 0)};
  transition: opacity 0.3s;
`;

// Notification boxes
const Notification = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 0.75rem;
  background-color: ${({ type }) => {
    switch (type) {
      case "warning":
        return "#fef3c7";
      case "error":
        return "#fee2e2";
      case "info":
      default:
        return "#f9fafb";
    }
  }};
  border: ${({ type }) => {
    if (type === "warning") return "1px solid #fcd34d";
    if (type === "error") return "1px solid #fecaca";
    return "none";
  }};

  svg {
    margin-top: 0.125rem;
    flex-shrink: 0;
    color: ${({ type }) => {
      switch (type) {
        case "warning":
          return "#b45309";
        case "error":
          return "#dc2626";
        default:
          return "#2563eb";
      }
    }};
    height: 1.25rem;
    width: 1.25rem;
  }

  p:first-child {
    font-size: 0.875rem;
    font-weight: ${({ type }) => (type === "warning" ? "500" : "400")};
    color: ${({ type }) => {
      switch (type) {
        case "warning":
          return "#b45309";
        case "error":
          return "#991b1b";
        default:
          return "#374151";
      }
    }};
    margin-bottom: 0.25rem;
  }

  p:last-child {
    font-size: 0.875rem;
    color: ${({ type }) => {
      switch (type) {
        case "warning":
          return "#78350f";
        case "error":
          return "#7f1d1d";
        default:
          return "#111827";
      }
    }};
    line-height: 1.25rem;
    word-break: break-word;
  }
`;

const StepsContainer = styled.div`
  background: #f9fafb;
  border-radius: 1rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Step = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
`;

const StepNumber = styled.div`
  background: linear-gradient(135deg, #167eea 0%, #164ba2);
  color: white;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.875rem;
  flex-shrink: 0;
`;

const StepContent = styled.div`
  flex: 1;

  p:first-child {
    font-size: 0.875rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0 0 0.25rem 0;
  }

  p:last-child {
    font-size: 0.75rem;
    color: #6b7280;
    margin: 0;
    line-height: 1.25rem;
  }
`;

// Button styles
const Button = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 1.75rem;
  background: ${(props) => {
    if (props.variant === "secondary") return "#e5e7eb";
    return " #167eea ";
  }};
  color: ${(props) => (props.variant === "secondary" ? "#374151" : "white")};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.875rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const ButtonWrapper = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const CountdownTimer = styled.p`
  font-size: 0.75rem;
  color: #ef4444;
  margin: 0;
  font-weight: 500;
  text-align: center;
`;

const EmailDisplay = styled.div`
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 0.75rem;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  p {
    margin: 0;
    font-size: 0.875rem;
    color: #1e40af;
    font-weight: 500;
    flex: 1;
    word-break: break-all;
  }
`;

const SuccessModal = ({ isOpen, onClose, email, voterID }) => {
  const navigate = useNavigate();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedVoterID, setCopiedVoterID] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  // Countdown timer for resend button
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(
        () => setResendCountdown(resendCountdown - 1),
        1000,
      );
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedVoterID(true);
      setTimeout(() => setCopiedVoterID(false), 2000);
    }
  };

  const handleResendEmail = async () => {
    setResendLoading(true);
    try {
      await api.resendVerification(email);
      setResendCountdown(60);
      alert("Verification email has been resent! Check your inbox.");
    } catch (error) {
      alert("Failed to resend email: " + error.message);
    } finally {
      setResendLoading(false);
    }
  };

  const handleGoToLogin = () => {
    onClose();
    navigate("/login");
  };

  if (!isOpen) return null;

  return (
    <Overlay>
      <ModalContainer>
        <Header>
          <HeaderIconWrapper>
            <CheckCircle strokeWidth={2.5} color="#fff" size={48} />
          </HeaderIconWrapper>
          <Title>Registration Successful!</Title>
          <SubTitle>Email verification required</SubTitle>
        </Header>

        <Content>
          {/* Voter ID Box */}
          {voterID && (
            <VoterIDBox>
              <p>Your Voter ID</p>
              <p>{voterID}</p>
              <CopyFeedback show={copiedVoterID}>Copied!</CopyFeedback>
              <CopyButton
                onClick={() => copyToClipboard(voterID, "voterID")}
                title="Copy Voter ID"
              >
                <Copy size={18} />
              </CopyButton>
            </VoterIDBox>
          )}

          {/* Email Confirmation */}
          <Notification>
            <Mail />
            <div style={{ flex: 1 }}>
              <p>Verification email sent to:</p>
              <EmailDisplay>
                <p>{email}</p>
                <CopyButton
                  onClick={() => copyToClipboard(email, "email")}
                  title="Copy email"
                >
                  <Copy size={16} />
                </CopyButton>
              </EmailDisplay>
            </div>
          </Notification>

          {/* Important Info Warning */}
          <Notification type="warning">
            <AlertCircle />
            <div>
              <p>Important: Verify Your Email</p>
              <p>
                You MUST verify your email to activate your account. Check your
                inbox (and spam folder) for the verification link. The link
                expires in 24 hours.
              </p>
            </div>
          </Notification>

          {/* Steps to Complete */}
          <StepsContainer>
            <Step>
              <StepNumber>1</StepNumber>
              <StepContent>
                <p>Check Your Email</p>
                <p>
                  Look for email from us with subject "Verify Your FUOYE Email"
                </p>
              </StepContent>
            </Step>

            <Step>
              <StepNumber>2</StepNumber>
              <StepContent>
                <p>Click Verification Link</p>
                <p>
                  Click the button in the email or copy the link into your
                  browser
                </p>
              </StepContent>
            </Step>

            <Step>
              <StepNumber>3</StepNumber>
              <StepContent>
                <p>Receive Your Voter ID</p>
                <p>
                  After verification, your Voter ID will be confirmed via email
                </p>
              </StepContent>
            </Step>

            <Step>
              <StepNumber>4</StepNumber>
              <StepContent>
                <p>Login & Vote</p>
                <p>Use your Voter ID and password to login and start voting</p>
              </StepContent>
            </Step>
          </StepsContainer>

          {/* Additional Info */}
          <Notification type="info">
            <Info />
            <div>
              <p>What if you don't receive the email?</p>
              <p>
                1. Check your spam/junk folder 2. Wait a few minutes and check
                again 3. Use the "Resend Email" button below
              </p>
            </div>
          </Notification>

          {/* Action Buttons */}
          <ButtonWrapper>
            <Button onClick={handleGoToLogin}>
              Go to Login <ArrowRight size={16} />
            </Button>
          </ButtonWrapper>

          {/* Resend Button */}
          <Button
            variant="secondary"
            onClick={handleResendEmail}
            disabled={resendLoading || resendCountdown > 0}
          >
            <RotateCcw size={16} />
            {resendLoading
              ? "Sending..."
              : resendCountdown > 0
                ? `Resend Email (${resendCountdown}s)`
                : "Resend Verification Email"}
          </Button>

          {resendCountdown > 0 && (
            <CountdownTimer>
              <Clock
                size={14}
                style={{ display: "inline", marginRight: "4px" }}
              />
              Wait {resendCountdown}s before resending
            </CountdownTimer>
          )}

          {/* Footer Text */}
          <p
            style={{
              fontSize: "0.75rem",
              color: "#9ca3af",
              textAlign: "center",
              margin: 0,
            }}
          >
            ✓ Save your Voter ID somewhere safe
            <br />✓ You'll need it to login after email verification
          </p>
        </Content>
      </ModalContainer>
    </Overlay>
  );
};

export default SuccessModal;

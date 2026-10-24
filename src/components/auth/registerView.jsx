import React, { useState } from "react";
import {
  AlertCircle,
  Eye,
  EyeOff,
  CheckCircle,
  Info,
  Shield,
  IdCard,
} from "lucide-react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
  PageContainer,
  Card,
  Title,
  Alert,
  FormGroup,
  Label,
  Input,
  Button,
} from "../../styles/StyledComponents";
import SuccessModal from "../successModal";

const StyledLink = styled(Link)`
  color: #2563eb;
  text-decoration: none;
  font-size: 0.875rem;
  &:hover {
    text-decoration: underline;
  }
`;

const PasswordInputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;
const PasswordToggle = styled.button`
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  display: flex;
  align-items: center;
  padding: 4px;
  z-index: 10;
  &:hover {
    color: #374151;
  }
  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const StyledPhoneInput = styled(PhoneInput)`
  .PhoneInputInput {
    padding: 12px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 1rem;
    width: 100%;
    &:focus {
      outline: none;
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
    &:disabled {
      background: #f3f4f6;
      cursor: not-allowed;
    }
  }
  .PhoneInputCountry {
    margin-right: 8px;
  }
  .PhoneInputCountrySelect {
    padding: 8px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    cursor: pointer;
    &:focus {
      outline: none;
      border-color: #2563eb;
    }
  }
`;

const PasswordStrengthBar = styled.div`
  height: 4px;
  background: #e5e7eb;
  border-radius: 2px;
  margin-top: 8px;
  overflow: hidden;
`;
const PasswordStrengthFill = styled.div`
  height: 100%;
  transition:
    width 0.3s ease,
    background-color 0.3s ease;
  width: ${(p) => p.strength}%;
  background-color: ${(p) => {
    if (p.strength < 33) return "#ef4444";
    if (p.strength < 66) return "#f59e0b";
    return "#10b981";
  }};
`;
const PasswordStrengthText = styled.p`
  font-size: 0.75rem;
  margin-top: 4px;
  color: ${(p) => {
    if (p.strength < 33) return "#ef4444";
    if (p.strength < 66) return "#f59e0b";
    return "#10b981";
  }};
`;

const InfoBox = styled.div`
  background: ${(p) =>
    p.type === "warning"
      ? "#fef3c7"
      : p.type === "success"
        ? "#f0fdf4"
        : "#eff6ff"};
  border: 1px solid
    ${(p) =>
      p.type === "warning"
        ? "#fde68a"
        : p.type === "success"
          ? "#86efac"
          : "#bfdbfe"};
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
  display: flex;
  gap: 12px;
  align-items: start;
`;
const InfoText = styled.div`
  font-size: 0.875rem;
  color: ${(p) =>
    p.type === "warning"
      ? "#92400e"
      : p.type === "success"
        ? "#166534"
        : "#1e40af"};
  line-height: 1.5;
`;

const SectionDivider = styled.div`
  display: flex;
  align-items: center;
  margin: 2rem 0 1.5rem;
  &::before {
    content: "";
    flex: 1;
    border-bottom: 2px solid #e5e7eb;
  }
  span {
    padding: 0 1rem;
    font-weight: 600;
    color: #374151;
    font-size: 0.875rem;
  }
  &::after {
    content: "";
    flex: 1;
    border-bottom: 2px solid #e5e7eb;
  }
`;

const RequiredBadge = styled.span`
  background: #fee2e2;
  color: #991b1b;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-left: 8px;
`;
const OptionalBadge = styled.span`
  background: #d1fae5;
  color: #065f46;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-left: 8px;
`;

const RegisterView = ({
  registerForm,
  setRegisterForm,
  handleRegister,
  loading,
  error,
  setError,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [validationErrors, setValidationErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedVoterID, setGeneratedVoterID] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [registeredEmail, setRegisteredEmail] = useState("");

  // NIN fields (optional at registration — required later to vote)
  const [ninNumber, setNinNumber] = useState("");

  const [includeNIN, setIncludeNIN] = useState(false);

  const calculatePasswordStrength = (pw) => {
    let s = 0;
    if (pw.length >= 8) s += 25;
    if (pw.length >= 12) s += 10;
    if (/[a-z]/.test(pw)) s += 15;
    if (/[A-Z]/.test(pw)) s += 15;
    if (/[0-9]/.test(pw)) s += 15;
    if (/[^a-zA-Z0-9]/.test(pw)) s += 20;
    return Math.min(s, 100);
  };

  const getStrengthLabel = (s) =>
    s < 33 ? "Weak" : s < 66 ? "Medium" : "Strong";

  const handlePasswordChange = (e) => {
    const pw = e.target.value;
    setRegisterForm({ ...registerForm, password: pw });
    setPasswordStrength(calculatePasswordStrength(pw));
    if (validationErrors.confirmPassword)
      setValidationErrors((p) => ({ ...p, confirmPassword: "" }));
  };

  const handleConfirmPasswordChange = (e) => {
    const pw = e.target.value;
    setRegisterForm({ ...registerForm, confirmPassword: pw });
    setValidationErrors((p) => ({
      ...p,
      confirmPassword:
        pw && pw !== registerForm.password ? "Passwords do not match" : "",
    }));
  };

  const handlePhoneChange = (value) => {
    setPhoneNumber(value || "");
    setRegisterForm({ ...registerForm, phoneNumber: value || "" });
  };

  const validateNIN = () => {
    if (!includeNIN || !ninNumber) return true;
    const errors = { ...validationErrors };
    if (!/^\d{11}$/.test(ninNumber)) {
      errors.nin = "NIN must be exactly 11 digits";
      setValidationErrors(errors);
      return false;
    }

    delete errors.nin;
    delete errors.dob;
    setValidationErrors(errors);
    return true;
  };

  const validateForm = () => {
    const e = {};
    if (!registerForm.fullName || registerForm.fullName.trim().length < 3)
      e.fullName = "Full name must be at least 3 characters";

    // Generic email — no domain restriction
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!registerForm.email) e.email = "Email is required";
    else if (!emailRegex.test(registerForm.email))
      e.email = "Please enter a valid email address";

    if (!registerForm.password) e.password = "Password is required";
    else if (registerForm.password.length < 8)
      e.password = "Password must be at least 8 characters";
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(registerForm.password))
      e.password = "Password must contain uppercase, lowercase, and a number";

    if (!registerForm.confirmPassword)
      e.confirmPassword = "Please confirm your password";
    else if (registerForm.password !== registerForm.confirmPassword)
      e.confirmPassword = "Passwords do not match";

    setValidationErrors(e);
    return Object.keys(e).length === 0 && validateNIN();
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const registrationData = {
      ...registerForm,
      nin: includeNIN && ninNumber ? ninNumber : null,
    };

    const result = await handleRegister(registrationData);

    if (result?.user?.voter_id) {
      setGeneratedVoterID(result.user.voter_id);
      setRegisteredEmail(result.user.email);
      setShowSuccess(true);
      setError(null);
    } else if (result?.voter_id) {
      setGeneratedVoterID(result.voter_id);
      setRegisteredEmail(registerForm.email);
      setShowSuccess(true);
      setError(null);
    }
  };

  return (
    <>
      <PageContainer>
        <Card>
          <Title style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            Voter Registration
          </Title>

          <InfoBox>
            <Info
              size={20}
              color="#2563eb"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <InfoText>
              <strong>Two steps to vote:</strong> (1) Verify your email after
              registering, then (2) verify your NIN in your profile. Both are
              required before you can cast a ballot.
            </InfoText>
          </InfoBox>

          {error && (
            <Alert type="error">
              <AlertCircle size={20} />
              <span>{error}</span>
            </Alert>
          )}

          {/* ── Full name ──────────────────────────────────────────── */}
          <FormGroup>
            <Label>Full Name *</Label>
            <Input
              type="text"
              value={registerForm.fullName}
              onChange={(e) =>
                setRegisterForm({ ...registerForm, fullName: e.target.value })
              }
              placeholder="Enter your full name"
              disabled={loading}
              style={{
                borderColor: validationErrors.fullName ? "#ef4444" : undefined,
              }}
            />
            {validationErrors.fullName && (
              <PasswordStrengthText strength={0}>
                {validationErrors.fullName}
              </PasswordStrengthText>
            )}
          </FormGroup>

          {/* ── Email ──────────────────────────────────────────────── */}
          <FormGroup>
            <Label>Email Address *</Label>
            <Input
              type="email"
              value={registerForm.email}
              onChange={(e) => {
                const email = e.target.value;
                setRegisterForm({ ...registerForm, email });
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                setValidationErrors((p) => ({
                  ...p,
                  email:
                    email && !emailRegex.test(email)
                      ? "Please enter a valid email address"
                      : "",
                }));
              }}
              placeholder="your@email.com"
              disabled={loading}
              style={{
                borderColor: validationErrors.email ? "#ef4444" : undefined,
              }}
            />
            {validationErrors.email && (
              <PasswordStrengthText strength={0}>
                {validationErrors.email}
              </PasswordStrengthText>
            )}
            <PasswordStrengthText
              strength={100}
              style={{ color: "#6b7280", marginTop: 4 }}
            >
              Used for account verification and recovery
            </PasswordStrengthText>
          </FormGroup>

          {/* ── Phone ──────────────────────────────────────────────── */}
          <FormGroup>
            <Label>
              Phone Number{" "}
              <span style={{ fontWeight: 400, color: "#6b7280" }}>
                (Optional — for account recovery)
              </span>
            </Label>
            <StyledPhoneInput
              international
              defaultCountry="NG"
              value={phoneNumber}
              onChange={handlePhoneChange}
              disabled={loading}
              placeholder="Enter phone number"
            />
          </FormGroup>

          {/* ── Password ───────────────────────────────────────────── */}
          <FormGroup>
            <Label>Password *</Label>
            <PasswordInputWrapper>
              <Input
                type={showPassword ? "text" : "password"}
                value={registerForm.password}
                onChange={handlePasswordChange}
                placeholder="Enter a strong password"
                disabled={loading}
                style={{
                  paddingRight: 45,
                  borderColor: validationErrors.password
                    ? "#ef4444"
                    : undefined,
                }}
              />
              <PasswordToggle
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </PasswordToggle>
            </PasswordInputWrapper>
            {registerForm.password && (
              <>
                <PasswordStrengthBar>
                  <PasswordStrengthFill strength={passwordStrength} />
                </PasswordStrengthBar>
                <PasswordStrengthText strength={passwordStrength}>
                  Password Strength: {getStrengthLabel(passwordStrength)}
                </PasswordStrengthText>
              </>
            )}
            {validationErrors.password && (
              <PasswordStrengthText strength={0}>
                {validationErrors.password}
              </PasswordStrengthText>
            )}
          </FormGroup>

          {/* ── Confirm password ───────────────────────────────────── */}
          <FormGroup>
            <Label>Confirm Password *</Label>
            <PasswordInputWrapper>
              <Input
                type={showConfirmPassword ? "text" : "password"}
                value={registerForm.confirmPassword || ""}
                onChange={handleConfirmPasswordChange}
                placeholder="Re-enter your password"
                disabled={loading}
                style={{
                  paddingRight: 45,
                  borderColor: validationErrors.confirmPassword
                    ? "#ef4444"
                    : undefined,
                }}
              />
              <PasswordToggle
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={loading}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </PasswordToggle>
            </PasswordInputWrapper>
            {validationErrors.confirmPassword && (
              <PasswordStrengthText strength={0}>
                {validationErrors.confirmPassword}
              </PasswordStrengthText>
            )}
            {registerForm.confirmPassword &&
              !validationErrors.confirmPassword &&
              registerForm.password === registerForm.confirmPassword && (
                <PasswordStrengthText strength={100}>
                  ✓ Passwords match
                </PasswordStrengthText>
              )}
          </FormGroup>

          {/* ── NIN section ────────────────────────────────────────── */}
          <SectionDivider>
            <span>Identity Verification</span>
          </SectionDivider>

          <InfoBox type="warning">
            <Shield
              size={20}
              style={{ color: "#d97706", flexShrink: 0, marginTop: 2 }}
            />
            <InfoText type="warning">
              <strong>NIN is required to vote.</strong> You can register now and
              verify your NIN later in your profile — but you won't be able to
              cast a ballot until it's verified. Verifying now speeds things up.
            </InfoText>
          </InfoBox>

          <FormGroup>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={includeNIN}
                onChange={(e) => setIncludeNIN(e.target.checked)}
                disabled={loading}
                style={{ marginRight: 8, cursor: "pointer" }}
              />
              <span style={{ fontSize: ".875rem", color: "#374151" }}>
                Verify my NIN now
                <OptionalBadge>Faster onboarding</OptionalBadge>
              </span>
            </label>
          </FormGroup>

          {includeNIN && (
            <>
              <FormGroup>
                <Label>
                  National Identification Number (NIN)
                  <RequiredBadge>Required to vote</RequiredBadge>
                </Label>
                <Input
                  type="text"
                  inputMode="numeric"
                  maxLength={11}
                  value={ninNumber}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    if (v.length <= 11) setNinNumber(v);
                  }}
                  placeholder="Enter your 11-digit NIN"
                  disabled={loading}
                  style={{
                    borderColor: validationErrors.nin ? "#ef4444" : undefined,
                  }}
                />
                {validationErrors.nin ? (
                  <PasswordStrengthText strength={0}>
                    {validationErrors.nin}
                  </PasswordStrengthText>
                ) : (
                  <PasswordStrengthText
                    strength={100}
                    style={{ color: "#6b7280", marginTop: 4 }}
                  >
                    {ninNumber.length}/11 digits • encrypted, never displayed
                  </PasswordStrengthText>
                )}
              </FormGroup>

              {/* <FormGroup>
                <Label>Date of Birth</Label>
                <Input
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  disabled={loading}
                  max={new Date().toISOString().split("T")[0]}
                  style={{
                    borderColor: validationErrors.dob ? "#ef4444" : undefined,
                  }}
                />
                {validationErrors.dob && (
                  <PasswordStrengthText strength={0}>
                    {validationErrors.dob}
                  </PasswordStrengthText>
                )}
                <PasswordStrengthText
                  strength={100}
                  style={{ color: "#6b7280", marginTop: 4 }}
                >
                  Must match your NIN records
                </PasswordStrengthText>
              </FormGroup> */}

              <InfoBox>
                <IdCard size={16} color="#2563eb" style={{ flexShrink: 0 }} />
                <InfoText style={{ fontSize: ".75rem" }}>
                  <strong>Why NIN?</strong> Ensures one person = one vote,
                  prevents duplicate accounts, and validates your identity
                  against government records.
                </InfoText>
              </InfoBox>
            </>
          )}

          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Registering…" : "Register"}
          </Button>

          <div style={{ marginTop: ".5rem", textAlign: "center" }}>
            <StyledLink to="/login">
              Already have an account? Login here
            </StyledLink>
          </div>
        </Card>
      </PageContainer>

      {showSuccess && (
        <SuccessModal
          isOpen={showSuccess}
          email={registeredEmail}
          voterId={generatedVoterID}
          onClose={() => setShowSuccess(false)}
        />
      )}
    </>
  );
};

export default RegisterView;

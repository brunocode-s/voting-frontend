import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff, CheckCircle, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import {
  PageContainer,
  Card,
  Title,
  Alert,
  FormGroup,
  Label,
  Input,
  Button,
} from '../../styles/StyledComponents';
import SuccessModal from '../successModal';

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
      background-color: #f3f4f6;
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
  transition: width 0.3s ease, background-color 0.3s ease;
  width: ${props => props.strength}%;
  background-color: ${props => {
    if (props.strength < 33) return '#ef4444';
    if (props.strength < 66) return '#f59e0b';
    return '#10b981';
  }};
`;

const PasswordStrengthText = styled.p`
  font-size: 0.75rem;
  margin-top: 4px;
  color: ${props => {
    if (props.strength < 33) return '#ef4444';
    if (props.strength < 66) return '#f59e0b';
    return '#10b981';
  }};
`;

const InfoBox = styled.div`
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
  display: flex;
  gap: 12px;
  align-items: start;
`;

const InfoIcon = styled(Info)`
  color: #2563eb;
  flex-shrink: 0;
  margin-top: 2px;
`;

const InfoText = styled.div`
  font-size: 0.875rem;
  color: #1e40af;
  line-height: 1.5;
`;

const RegisterView = ({ registerForm, setRegisterForm, handleRegister, loading, error, setError }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [validationErrors, setValidationErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedVoterID, setGeneratedVoterID] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [registeredEmail, setRegisteredEmail] = useState('');

  // Calculate password strength
  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 10;
    if (/[a-z]/.test(password)) strength += 15;
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 20;
    return Math.min(strength, 100);
  };

  const getPasswordStrengthLabel = (strength) => {
    if (strength < 33) return 'Weak';
    if (strength < 66) return 'Medium';
    return 'Strong';
  };

  const handlePasswordChange = (e) => {
    const password = e.target.value;
    setRegisterForm({...registerForm, password});
    setPasswordStrength(calculatePasswordStrength(password));
    
    // Clear password mismatch error when typing
    if (validationErrors.confirmPassword) {
      setValidationErrors({...validationErrors, confirmPassword: ''});
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const confirmPassword = e.target.value;
    setRegisterForm({...registerForm, confirmPassword});
    
    // Validate password match in real-time
    if (confirmPassword && confirmPassword !== registerForm.password) {
      setValidationErrors({...validationErrors, confirmPassword: 'Passwords do not match'});
    } else {
      setValidationErrors({...validationErrors, confirmPassword: ''});
    }
  };

  const handlePhoneChange = (value) => {
    setPhoneNumber(value || '');
    setRegisterForm({...registerForm, phoneNumber: value || ''});
  };

  const validateForm = () => {
    const errors = {};

    // Full name validation
    if (!registerForm.fullName || registerForm.fullName.trim().length < 3) {
      errors.fullName = 'Full name must be at least 3 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!registerForm.email) {
      errors.email = 'Email is required';
    } else if (!emailRegex.test(registerForm.email)) {
      errors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!registerForm.password) {
      errors.password = 'Password is required';
    } else if (registerForm.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(registerForm.password)) {
      errors.password = 'Password must contain uppercase, lowercase, and number';
    }

    // Confirm password validation
    if (!registerForm.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (registerForm.password !== registerForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
  
    const result = await handleRegister();
  
    // FIX: Check the correct response structure
    if (result && result.user && result.user.voter_id) {
      setGeneratedVoterID(result.user.voter_id);
      setRegisteredEmail(result.user.email);
      setShowSuccess(true);
      setError(null); // Clear any errors
    } else if (result && result.voter_id) {
      // Fallback in case voter_id is at top level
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
          <Title style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              Voter Registration
            </Title>

            <InfoBox>
              <InfoIcon size={20} />
              <InfoText>
                <strong>Email Verification Required:</strong> After registration, you'll receive a 
                verification email. Click the link to verify your FUOYE email address and activate your account.
              </InfoText>
            </InfoBox>

            {error && (
              <Alert type="error">
                <AlertCircle size={20} />
                <span>{error}</span>
              </Alert>
            )}

          <FormGroup>
            <Label>Full Name *</Label>
            <Input
              type="text"
              value={registerForm.fullName}
              onChange={(e) => setRegisterForm({...registerForm, fullName: e.target.value})}
              placeholder="Enter your full name"
              disabled={loading}
              style={{ borderColor: validationErrors.fullName ? '#ef4444' : undefined }}
            />
            {validationErrors.fullName && (
              <PasswordStrengthText strength={0}>{validationErrors.fullName}</PasswordStrengthText>
            )}
          </FormGroup>

          <FormGroup>
            <Label>Email Address *</Label>
            <Input
              type="email"
              value={registerForm.email}
              onChange={(e) => {
                const email = e.target.value;
                setRegisterForm({...registerForm, email});
                
                // Real-time domain validation
                if (email && !email.endsWith('@fuoye.edu.ng')) {
                  setValidationErrors({
                    ...validationErrors, 
                    email: 'Email must be @fuoye.edu.ng (FUOYE domain only)'
                  });
                } else {
                  setValidationErrors({...validationErrors, email: ''});
                }
              }}
              placeholder="your.email@fuoye.edu.ng"
              disabled={loading}
              style={{ borderColor: validationErrors.email ? '#ef4444' : undefined }}
            />
            {validationErrors.email && (
              <PasswordStrengthText strength={0}>{validationErrors.email}</PasswordStrengthText>
            )}
            <PasswordStrengthText strength={100} style={{ color: '#6b7280', marginTop: '4px' }}>
              ✓ Only FUOYE emails (@fuoye.edu.ng) are allowed
            </PasswordStrengthText>
          </FormGroup>

          <FormGroup>
            <Label>Phone Number (Optional)</Label>
            <StyledPhoneInput
              international
              defaultCountry="NG"
              value={phoneNumber}
              onChange={handlePhoneChange}
              disabled={loading}
              placeholder="Enter phone number"
            />
            <PasswordStrengthText strength={100} style={{ color: '#6b7280', marginTop: '4px' }}>
              Optional: For account recovery and notifications
            </PasswordStrengthText>
          </FormGroup>

          <FormGroup>
            <Label>Password *</Label>
            <PasswordInputWrapper>
              <Input
                type={showPassword ? 'text' : 'password'}
                value={registerForm.password}
                onChange={handlePasswordChange}
                placeholder="Enter a strong password"
                disabled={loading}
                style={{ 
                  paddingRight: '45px',
                  borderColor: validationErrors.password ? '#ef4444' : undefined 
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
                  Password Strength: {getPasswordStrengthLabel(passwordStrength)}
                </PasswordStrengthText>
              </>
            )}
            {validationErrors.password && (
              <PasswordStrengthText strength={0}>{validationErrors.password}</PasswordStrengthText>
            )}
            <PasswordStrengthText strength={100} style={{ color: '#6b7280', marginTop: '4px' }}>
              Must be at least 8 characters with uppercase, lowercase, and number
            </PasswordStrengthText>
          </FormGroup>

          <FormGroup>
            <Label>Confirm Password *</Label>
            <PasswordInputWrapper>
              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                value={registerForm.confirmPassword || ''}
                onChange={handleConfirmPasswordChange}
                placeholder="Re-enter your password"
                disabled={loading}
                style={{ 
                  paddingRight: '45px',
                  borderColor: validationErrors.confirmPassword ? '#ef4444' : undefined 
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
              <PasswordStrengthText strength={0}>{validationErrors.confirmPassword}</PasswordStrengthText>
            )}
            {registerForm.confirmPassword && !validationErrors.confirmPassword && 
             registerForm.password === registerForm.confirmPassword && (
              <PasswordStrengthText strength={100}>
                ✓ Passwords match
              </PasswordStrengthText>
            )}
          </FormGroup>

          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </Button>

          <div style={{ marginTop: '0.5rem', textAlign: 'center' }}>
            <StyledLink to="/login">
              Already have an account? Login here
            </StyledLink>
          </div>
        </Card>
      </PageContainer>

      {/* Success Modal */}
      {showSuccess && (
        <SuccessModal
          isOpen={showSuccess}
          email={registeredEmail}
          voterId={generatedVoterID}
          onClose={() => {
            setShowSuccess(false);
          }}
        />
      )}
    </>
  );
};

export default RegisterView;
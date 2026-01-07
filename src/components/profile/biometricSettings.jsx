import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Fingerprint, AlertCircle, Check, RefreshCw, Shield, Trash2 } from 'lucide-react';
import {
  Card,
  Title,
  Subtitle,
  Alert,
  Button,
  SpinningIcon
} from '../../styles/StyledComponents';
import BiometricService from '../../service/biometricService';

const SettingsSection = styled.div`
  margin-bottom: 2rem;
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${props => props.enabled ? '#f0fdf4' : '#f3f4f6'};
  border: 1px solid ${props => props.enabled ? '#86efac' : '#d1d5db'};
  border-radius: 0.5rem;
  color: ${props => props.enabled ? '#166534' : '#6b7280'};
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const InfoBox = styled.div`
  background: ${props => {
    if (props.type === 'success') return '#f0fdf4';
    if (props.type === 'warning') return '#fefce8';
    return '#eff6ff';
  }};
  border: 1px solid ${props => {
    if (props.type === 'success') return '#86efac';
    if (props.type === 'warning') return '#fde68a';
    return '#bfdbfe';
  }};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  gap: 0.75rem;
  align-items: start;
`;

const InfoText = styled.div`
  font-size: 0.875rem;
  color: ${props => {
    if (props.type === 'success') return '#166534';
    if (props.type === 'warning') return '#92400e';
    return '#1e40af';
  }};
  
  strong {
    display: block;
    margin-bottom: 0.25rem;
  }
`;

const ToggleSwitch = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: #f3f4f6;
  }
`;

const ToggleLabel = styled.div`
  flex: 1;
  
  p:first-child {
    font-weight: 600;
    margin-bottom: 0.25rem;
  }
  
  p:last-child {
    font-size: 0.875rem;
    color: #6b7280;
    margin: 0;
  }
`;

const ToggleInput = styled.input`
  appearance: none;
  width: 48px;
  height: 24px;
  background: #d1d5db;
  border-radius: 12px;
  position: relative;
  cursor: pointer;
  transition: background 0.2s;
  
  &:checked {
    background: #10b981;
  }
  
  &::before {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: white;
    top: 2px;
    left: 2px;
    transition: transform 0.2s;
  }
  
  &:checked::before {
    transform: translateX(24px);
  }
`;

const DevicesList = styled.div`
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const DeviceItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
`;

const DeviceInfo = styled.div`
  p:first-child {
    font-weight: 500;
    margin-bottom: 0.25rem;
  }
  
  p:last-child {
    font-size: 0.75rem;
    color: #6b7280;
    margin: 0;
  }
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  transition: color 0.2s;
  
  &:hover {
    color: #dc2626;
  }
`;

const BiometricSettings = () => {
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isAvailable, setIsAvailable] = useState(false);
  const [biometricType, setBiometricType] = useState('');
  const [status, setStatus] = useState(null);

  useEffect(() => {
    checkSupport();
    loadStatus();
  }, []);

  const checkSupport = async () => {
    const supported = BiometricService.isSupported();
    
    if (supported) {
      const available = await BiometricService.isPlatformAuthenticatorAvailable();
      setIsAvailable(available);
      
      if (available) {
        const type = await BiometricService.getBiometricType();
        setBiometricType(type);
      }
    }
  };

  const loadStatus = async () => {
    try {
      const data = await BiometricService.getStatus();
      setStatus(data);
    } catch (err) {
      console.error('Failed to load status:', err);
      setError('Failed to load biometric status');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    setEnrolling(true);
    setError('');
    setSuccess('');

    try {
      const result = await BiometricService.enroll();
      
      if (result.success) {
        setSuccess(`${biometricType} enrolled successfully!`);
        await loadStatus();
      } else {
        setError(result.error || 'Enrollment failed');
      }
    } catch (err) {
      if (err.message.includes('cancelled')) {
        setError('Enrollment cancelled');
      } else {
        setError(err.message || 'Enrollment failed');
      }
    } finally {
      setEnrolling(false);
    }
  };

  const handleToggleRequireForVoting = async () => {
    try {
      const response = await fetch('/api/biometric/settings/require-for-voting', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          require: !status.require_biometric_for_voting
        })
      });

      if (response.ok) {
        await loadStatus();
        setSuccess('Settings updated successfully');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError('Failed to update settings');
      }
    } catch {
      setError('Failed to update settings');
    }
  };

  if (loading) {
    return (
      <Card>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <SpinningIcon><RefreshCw size={32} /></SpinningIcon>
          <p style={{ marginTop: '1rem', color: '#6b7280' }}>Loading biometric settings...</p>
        </div>
      </Card>
    );
  }

  if (!isAvailable) {
    return (
      <Card>
        <Title>Biometric Authentication</Title>
        <InfoBox type="warning">
          <AlertCircle size={20} color="#ca8a04" style={{ flexShrink: 0 }} />
          <InfoText type="warning">
            <strong>Not Available</strong>
            Biometric authentication is not available on this device. 
            Please use a device with Face ID, Touch ID, or fingerprint sensor.
          </InfoText>
        </InfoBox>
      </Card>
    );
  }

  return (
    <Card>
      <Title>Biometric Authentication</Title>
      <Subtitle>Secure your account with {biometricType}</Subtitle>

      {error && (
        <Alert type="error">
          <AlertCircle size={20} />
          <span>{error}</span>
        </Alert>
      )}

      {success && (
        <Alert type="success">
          <Check size={20} />
          <span>{success}</span>
        </Alert>
      )}

      <SettingsSection>
        <StatusBadge enabled={status?.biometric_enabled}>
          <Fingerprint size={18} />
          {status?.biometric_enabled ? 'Enabled' : 'Not Enabled'}
        </StatusBadge>

        {!status?.biometric_enabled ? (
          <>
            <InfoBox>
              <Shield size={20} color="#2563eb" style={{ flexShrink: 0 }} />
              <InfoText>
                <strong>Why enable biometric authentication?</strong>
                Use {biometricType} for quick and secure login. Your biometric data 
                never leaves your device and is never stored on our servers.
              </InfoText>
            </InfoBox>

            <Button onClick={handleEnroll} disabled={enrolling}>
              {enrolling ? (
                <>
                  <SpinningIcon><RefreshCw size={20} /></SpinningIcon>
                  Enrolling...
                </>
              ) : (
                <>
                  <Fingerprint size={20} />
                  Enroll {biometricType}
                </>
              )}
            </Button>
          </>
        ) : (
          <>
            <InfoBox type="success">
              <Check size={20} color="#10b981" style={{ flexShrink: 0 }} />
              <InfoText type="success">
                <strong>Active</strong>
                You can now login and verify votes using {biometricType}.
              </InfoText>
            </InfoBox>

            {/* Toggle for requiring biometric on voting */}
            <ToggleSwitch>
              <ToggleLabel>
                <p>Require for Voting</p>
                <p>Always verify identity with biometric before casting votes</p>
              </ToggleLabel>
              <ToggleInput
                type="checkbox"
                checked={status?.require_biometric_for_voting || false}
                onChange={handleToggleRequireForVoting}
              />
            </ToggleSwitch>

            {/* List enrolled devices */}
            {status?.credentials && status.credentials.length > 0 && (
              <div style={{ marginTop: '1.5rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>
                  Enrolled Devices ({status.credentials.length})
                </h3>
                <DevicesList>
                  {status.credentials.map((cred, index) => (
                    <DeviceItem key={index}>
                      <DeviceInfo>
                        <p>Device {index + 1}</p>
                        <p>
                          Enrolled: {new Date(cred.created_at).toLocaleDateString()}
                          {cred.last_used && ` • Last used: ${new Date(cred.last_used).toLocaleDateString()}`}
                        </p>
                      </DeviceInfo>
                      <RemoveButton>
                        <Trash2 size={16} />
                        Remove
                      </RemoveButton>
                    </DeviceItem>
                  ))}
                </DevicesList>
              </div>
            )}
          </>
        )}
      </SettingsSection>

      {/* Privacy info */}
      <InfoBox>
        <Shield size={20} color="#2563eb" style={{ flexShrink: 0 }} />
        <InfoText>
          <strong>Privacy & Security</strong>
          <ul style={{ margin: '0.5rem 0 0 1rem', paddingLeft: 0 }}>
            <li>Your biometric data never leaves your device</li>
            <li>Only a secure credential is stored on our servers</li>
            <li>You can disable this feature anytime</li>
          </ul>
        </InfoText>
      </InfoBox>
    </Card>
  );
};

export default BiometricSettings;
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Key,
  Edit2,
  Save,
  X,
  Shield,
  AlertCircle,
  Check,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../../context/authContext';
import BiometricSettings from './biometricSettings';
import { api } from '../../service/api';

const Container = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const PageHeader = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const Subtitle = styled.p`
  color: #6b7280;
  font-size: 0.875rem;
`;

const Alert = styled.div`
  padding: 1rem;
  background: ${props => props.type === 'error' ? '#fef2f2' : '#f0fdf4'};
  border: 1px solid ${props => props.type === 'error' ? '#fecaca' : '#bbf7d0'};
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.type === 'error' ? '#b91c1c' : '#166534'};
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
`;

const ProfileGrid = styled.div`
  display: grid;
  gap: 1.5rem;
  
  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 1023px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e5e7eb;
  gap: 0.5rem;

  @media (max-width: 640px) {
    flex-wrap: wrap;
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 640px) {
    font-size: 1rem;
  }
`;

const InfoItem = styled.div`
  display: flex;
  align-items: start;
  gap: 0.75rem;
  padding: 0.75rem;
  background: #f9fafb;
  border-radius: 0.5rem;
  margin-bottom: 0.5rem;

  @media (max-width: 640px) {
    flex-wrap: wrap;
    gap: 0.5rem;
  }
`;

const InfoIcon = styled.div`
  color: #6b7280;
  margin-top: 0.125rem;
  flex-shrink: 0;
`;

const InfoContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const InfoLabel = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.25rem;
`;

const InfoValue = styled.div`
  font-size: 0.875rem;
  color: #1f2937;
  font-weight: 500;
  word-wrap: break-word;
  overflow-wrap: break-word;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  background: ${props => {
    if (props.$variant === 'success') return '#f0fdf4';
    if (props.$variant === 'warning') return '#fefce8';
    return '#eff6ff';
  }};
  color: ${props => {
    if (props.$variant === 'success') return '#166534';
    if (props.$variant === 'warning') return '#92400e';
    return '#1e40af';
  }};
  border: 1px solid ${props => {
    if (props.$variant === 'success') return '#86efac';
    if (props.$variant === 'warning') return '#fde68a';
    return '#bfdbfe';
  }};
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;

  @media (max-width: 640px) {
    width: 100%;
    justify-content: center;
  }
`;

const EditButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: white;
  color: #374151;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  
  &:hover {
    background: #f9fafb;
  }

  @media (max-width: 640px) {
    padding: 0.375rem 0.75rem;
    font-size: 0.8125rem;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  &:disabled {
    background: #f9fafb;
    cursor: not-allowed;
  }

  @media (max-width: 640px) {
    font-size: 0.8125rem;
    padding: 0.625rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

const Button = styled.button`
  flex: 1;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: 640px) {
    padding: 0.625rem 1rem;
    font-size: 0.8125rem;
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

const SpinningIcon = styled.div`
  animation: spin 1s linear infinite;
  display: flex;
  align-items: center;
  justify-content: center;

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const LoadingContainer = styled.div`
  text-align: center;
  padding: 3rem 2rem;

  p {
    margin-top: 1rem;
    color: #6b7280;
  }
`;

const InfoText = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 1rem;
  line-height: 1.5;

  @media (max-width: 640px) {
    font-size: 0.8125rem;
  }
`;

const ProfileView = () => {
  const { currentUser, handleLogout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [profile, setProfile] = useState(null);
  
  // Edit modes
  const [editingInfo, setEditingInfo] = useState(false);
  const [editingPassword, setEditingPassword] = useState(false);
  
  // Form states
  const [infoForm, setInfoForm] = useState({
    full_name: '',
    phone_number: '',
    address: ''
  });
  
  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const data = await api.getProfile();
      setProfile(data.user);
      setInfoForm({
        full_name: data.user.full_name || '',
        phone_number: data.user.phone_number || '',
        address: data.user.address || ''
      });
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateInfo = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await api.updateProfile(infoForm);
      setSuccess('Profile updated successfully');
      setEditingInfo(false);
      await loadProfile();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      setError('Passwords do not match');
      return;
    }

    if (passwordForm.new_password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await api.changePassword(passwordForm);
      setSuccess('Password changed successfully');
      setEditingPassword(false);
      setPasswordForm({
        current_password: '',
        new_password: '',
        confirm_password: ''
      });
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !profile) {
    return (
      <Container>
        <Card>
          <LoadingContainer>
            <SpinningIcon><RefreshCw size={32} /></SpinningIcon>
            <p>Loading profile...</p>
          </LoadingContainer>
        </Card>
      </Container>
    );
  }

  if (!profile) {
    return (
      <Container>
        <Card>
          <Alert type="error">
            <AlertCircle size={20} />
            <span>Failed to load profile</span>
          </Alert>
        </Card>
      </Container>
    );
  }

  return (
    <Container>
      <PageHeader>
        <Title>My Profile</Title>
        <Subtitle>Manage your account information and settings</Subtitle>
      </PageHeader>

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

      <ProfileGrid>
        {/* Left Column - Profile Info */}
        <div>
          {/* User Information */}
          <Card>
            <SectionHeader>
              <SectionTitle>
                <User size={20} />
                Profile Information
              </SectionTitle>
              {!editingInfo && (
                <EditButton onClick={() => setEditingInfo(true)}>
                  <Edit2 size={16} />
                  <span>Edit</span>
                </EditButton>
              )}
            </SectionHeader>

            {!editingInfo ? (
              <>
                <InfoItem>
                  <InfoIcon><User size={20} /></InfoIcon>
                  <InfoContent>
                    <InfoLabel>Full Name</InfoLabel>
                    <InfoValue>{profile.full_name}</InfoValue>
                  </InfoContent>
                </InfoItem>

                <InfoItem>
                  <InfoIcon><Shield size={20} /></InfoIcon>
                  <InfoContent>
                    <InfoLabel>Voter ID</InfoLabel>
                    <InfoValue>{profile.voter_id}</InfoValue>
                  </InfoContent>
                  <Badge $variant="success">
                    <Check size={12} />
                    Verified
                  </Badge>
                </InfoItem>

                <InfoItem>
                  <InfoIcon><Mail size={20} /></InfoIcon>
                  <InfoContent>
                    <InfoLabel>Email</InfoLabel>
                    <InfoValue>{profile.email}</InfoValue>
                  </InfoContent>
                  {profile.is_verified && (
                    <Badge $variant="success">
                      <Check size={12} />
                      Verified
                    </Badge>
                  )}
                </InfoItem>

                <InfoItem>
                  <InfoIcon><Phone size={20} /></InfoIcon>
                  <InfoContent>
                    <InfoLabel>Phone Number</InfoLabel>
                    <InfoValue>{profile.phone_number || 'Not provided'}</InfoValue>
                  </InfoContent>
                </InfoItem>

                <InfoItem>
                  <InfoIcon><MapPin size={20} /></InfoIcon>
                  <InfoContent>
                    <InfoLabel>Address</InfoLabel>
                    <InfoValue>{profile.address || 'Not provided'}</InfoValue>
                  </InfoContent>
                </InfoItem>

                <InfoItem>
                  <InfoIcon><Calendar size={20} /></InfoIcon>
                  <InfoContent>
                    <InfoLabel>Member Since</InfoLabel>
                    <InfoValue>
                      {new Date(profile.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </InfoValue>
                  </InfoContent>
                </InfoItem>
              </>
            ) : (
              <>
                <FormGroup>
                  <Label>Full Name</Label>
                  <Input
                    type="text"
                    value={infoForm.full_name}
                    onChange={(e) => setInfoForm({...infoForm, full_name: e.target.value})}
                    disabled={loading}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Phone Number</Label>
                  <Input
                    type="tel"
                    value={infoForm.phone_number}
                    onChange={(e) => setInfoForm({...infoForm, phone_number: e.target.value})}
                    placeholder="+234 XXX XXX XXXX"
                    disabled={loading}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Address</Label>
                  <Input
                    type="text"
                    value={infoForm.address}
                    onChange={(e) => setInfoForm({...infoForm, address: e.target.value})}
                    placeholder="Your address"
                    disabled={loading}
                  />
                </FormGroup>

                <ButtonGroup>
                  <Button onClick={handleUpdateInfo} disabled={loading}>
                    {loading ? (
                      <>
                        <SpinningIcon><RefreshCw size={20} /></SpinningIcon>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={20} />
                        Save Changes
                      </>
                    )}
                  </Button>
                  <SecondaryButton 
                    onClick={() => {
                      setEditingInfo(false);
                      setInfoForm({
                        full_name: profile.full_name || '',
                        phone_number: profile.phone_number || '',
                        address: profile.address || ''
                      });
                    }}
                    disabled={loading}
                  >
                    <X size={20} />
                    Cancel
                  </SecondaryButton>
                </ButtonGroup>
              </>
            )}
          </Card>

          {/* Change Password */}
          <Card style={{ marginTop: '1.5rem' }}>
            <SectionHeader>
              <SectionTitle>
                <Key size={20} />
                Security
              </SectionTitle>
            </SectionHeader>

            {!editingPassword ? (
              <>
                <InfoItem>
                  <InfoIcon><Key size={20} /></InfoIcon>
                  <InfoContent>
                    <InfoLabel>Password</InfoLabel>
                    <InfoValue>••••••••</InfoValue>
                  </InfoContent>
                  <EditButton onClick={() => setEditingPassword(true)}>
                    <Edit2 size={16} />
                    <span>Change</span>
                  </EditButton>
                </InfoItem>
              </>
            ) : (
              <>
                <FormGroup>
                  <Label>Current Password</Label>
                  <Input
                    type="password"
                    value={passwordForm.current_password}
                    onChange={(e) => setPasswordForm({...passwordForm, current_password: e.target.value})}
                    placeholder="Enter current password"
                    disabled={loading}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>New Password</Label>
                  <Input
                    type="password"
                    value={passwordForm.new_password}
                    onChange={(e) => setPasswordForm({...passwordForm, new_password: e.target.value})}
                    placeholder="Enter new password"
                    disabled={loading}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Confirm New Password</Label>
                  <Input
                    type="password"
                    value={passwordForm.confirm_password}
                    onChange={(e) => setPasswordForm({...passwordForm, confirm_password: e.target.value})}
                    placeholder="Confirm new password"
                    disabled={loading}
                  />
                </FormGroup>

                <ButtonGroup>
                  <Button onClick={handleChangePassword} disabled={loading}>
                    {loading ? (
                      <>
                        <SpinningIcon><RefreshCw size={20} /></SpinningIcon>
                        Changing...
                      </>
                    ) : (
                      <>
                        <Key size={20} />
                        Change Password
                      </>
                    )}
                  </Button>
                  <SecondaryButton 
                    onClick={() => {
                      setEditingPassword(false);
                      setPasswordForm({
                        current_password: '',
                        new_password: '',
                        confirm_password: ''
                      });
                    }}
                    disabled={loading}
                  >
                    <X size={20} />
                    Cancel
                  </SecondaryButton>
                </ButtonGroup>
              </>
            )}
          </Card>
        </div>

        {/* Right Column - Biometric Settings */}
        <div>
          <BiometricSettings />
        </div>
      </ProfileGrid>
    </Container>
  );
};

export default ProfileView;
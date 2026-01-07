import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginView from './loginView';
import BiometricLogin from './biometricLogin';
import BiometricService from "../../service/biometricService";
import { useAuth } from '../../context/authContext';

const LoginContainer = () => {
  const navigate = useNavigate();
  const { 
    loginForm, 
    setLoginForm, 
    handleLogin, 
    loading, 
    error,
    setError,
    setCurrentUser,
    setUserRole 
  } = useAuth();
  
  const [showBiometric, setShowBiometric] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);

  useEffect(() => {
    const checkAvailability = async () => {
      try {
        const available = await BiometricService.isPlatformAuthenticatorAvailable();
        setBiometricAvailable(available);
      } catch (err) {
        console.error('Failed to check biometric availability:', err);
        setBiometricAvailable(false);
      }
    };
    
    checkAvailability();
  }, []);
  
  const handleBiometricLoginSuccess = (user) => {
    setCurrentUser(user);
    setUserRole(user.role);
    
    // Navigate based on role
    if (user.role === 'admin') {
      navigate('/dashboard');
    } else {
      navigate('/vote');
    }
  };

  const switchToBiometric = () => {
    setError(null);
    setShowBiometric(true);
  };

  const switchToPassword = () => {
    setError(null);
    setShowBiometric(false);
  };

  if (showBiometric) {
    return (
      <BiometricLogin
        onLoginSuccess={handleBiometricLoginSuccess}
        onSwitchToPassword={switchToPassword}
      />
    );
  }

  return (
    <LoginView
      loginForm={loginForm}
      setLoginForm={setLoginForm}
      handleLogin={handleLogin}
      loading={loading}
      error={error}
      biometricAvailable={biometricAvailable}
      onSwitchToBiometric={switchToBiometric}
    />
  );
};

export default LoginContainer;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../service/api';
import { AuthContext } from './authContext';

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  const [loginForm, setLoginForm] = useState({
    voter_id: '',
    email: '',
    password: ''
  });

  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async () => {
    if (!loginForm.voter_id || !loginForm.email || !loginForm.password) {
      setError('Please enter Voter ID, email, and password');
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await api.login(
        loginForm.voter_id.trim().toUpperCase(),
        loginForm.email.trim().toLowerCase(),
        loginForm.password
      );

      if (!data.user.is_verified) {
        setError('Email not verified. Please check your email for the verification link.');
        return null;
      }

      setCurrentUser(data.user);
      setUserRole(data.user.role);
      setLoginForm({ voter_id: '', email: '', password: '' });

      if (data.user.role === 'admin') navigate('/dashboard');
      else navigate('/vote');

      return data.user;
    } catch (err) {
      setError(err.message || 'Invalid credentials');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricLogin = async (identifier) => {
    setLoading(true);
    setError(null);

    try {
      const data = await api.biometricLogin(identifier);

      if (!data.user.is_verified) {
        setError('Email not verified. Please check your email for the verification link.');
        return null;
      }

      setCurrentUser(data.user);
      setUserRole(data.user.role);

      if (data.user.role === 'admin') navigate('/dashboard');
      else navigate('/vote');

      return data.user;
    } catch (err) {
      setError(err.message || 'Biometric authentication failed');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    const { fullName, email, password, confirmPassword, phoneNumber } = registerForm;

    if (!fullName || !email || !password || !confirmPassword) {
      setError('All required fields must be filled');
      return null;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return null;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await api.register({
        full_name: fullName,
        email,
        password,
        confirm_password: confirmPassword,
        phone_number: phoneNumber || null
      });

      setRegisterForm({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phoneNumber: ''
      });

      return data;
    } catch (err) {
      setError(err.message || 'Registration failed');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.logout();
      setCurrentUser(null);
      setUserRole(null);
      navigate('/');
      return true;
    } catch (err) {
      console.error('Logout failed:', err);
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userRole,
        setCurrentUser,
        setUserRole,
        loginForm,
        setLoginForm,
        registerForm,
        setRegisterForm,
        loading,
        error,
        setError,
        handleLogin,
        handleBiometricLogin,
        handleRegister,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

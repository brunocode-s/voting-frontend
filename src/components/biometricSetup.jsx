import React, { useState, useEffect } from 'react';
import BiometricService from '../service/biometricService';

const BiometricSetup = () => {
  const [isSupported, setIsSupported] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);
  const [biometricType, setBiometricType] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    checkSupport();
    loadStatus();
  }, []);

  const checkSupport = async () => {
    const supported = BiometricService.isSupported();
    setIsSupported(supported);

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
    } catch {
      console.error('Failed to load status');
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
      setError(err.message || 'Enrollment failed');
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
        setSuccess('Settings updated');
      }
    } catch {
      setError('Failed to update settings');
    }
  };

  if (loading) {
    return <div className="text-center py-4">Loading...</div>;
  }

  if (!isSupported) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">
          Your browser doesn't support biometric authentication.
          Please use a modern browser like Safari, Chrome, or Edge.
        </p>
      </div>
    );
  }

  if (!isAvailable) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">
          Biometric authentication is not available on this device.
          Make sure you have Face ID, Touch ID, or fingerprint sensor enabled.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4">
          Biometric Authentication Setup
        </h2>

        {/* Status Display */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600">Available Method</p>
              <p className="text-lg font-semibold">{biometricType}</p>
            </div>
            <div className={`px-4 py-2 rounded-full ${
              status?.biometric_enabled 
                ? 'bg-green-100 text-green-800' 
                : 'bg-gray-100 text-gray-800'
            }`}>
              {status?.biometric_enabled ? '✓ Enabled' : 'Not Enabled'}
            </div>
          </div>

          {status?.biometric_enabled && (
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <strong>Enrolled:</strong>{' '}
                {new Date(status.enrolled_at).toLocaleDateString()}
              </p>
              <p>
                <strong>Credentials:</strong> {status.credentials_count}
              </p>
            </div>
          )}
        </div>

        {/* Error/Success Messages */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-800 rounded-lg p-3">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 bg-green-50 border border-green-200 text-green-800 rounded-lg p-3">
            {success}
          </div>
        )}

        {/* Enrollment Button */}
        {!status?.biometric_enabled ? (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800 mb-2">
                <strong>What is biometric authentication?</strong>
              </p>
              <p className="text-sm text-blue-700">
                Secure your account and verify your identity using {biometricType}.
                Your biometric data never leaves your device.
              </p>
            </div>

            <button
              onClick={handleEnroll}
              disabled={enrolling}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold 
                       py-3 px-6 rounded-lg transition disabled:opacity-50
                       disabled:cursor-not-allowed"
            >
              {enrolling ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" 
                            stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" 
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Enrolling...
                </span>
              ) : (
                `Enroll ${biometricType}`
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Settings */}
            <div className="border-t pt-4">
              <h3 className="font-semibold mb-3">Settings</h3>
              
              <label className="flex items-center justify-between p-3 bg-gray-50 
                              rounded-lg cursor-pointer hover:bg-gray-100">
                <div>
                  <p className="font-medium">Require for Voting</p>
                  <p className="text-sm text-gray-600">
                    Require biometric verification before casting votes
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={status?.require_biometric_for_voting || false}
                  onChange={handleToggleRequireForVoting}
                  className="w-5 h-5 text-blue-600 rounded"
                />
              </label>
            </div>

            {/* Enrolled Credentials */}
            {status?.credentials && status.credentials.length > 0 && (
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Enrolled Devices</h3>
                <div className="space-y-2">
                  {status.credentials.map((cred, index) => (
                    <div key={index} 
                         className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="text-sm font-medium">
                          Device {index + 1}
                        </p>
                        <p className="text-xs text-gray-600">
                          Enrolled: {new Date(cred.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {cred.transports?.join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Info */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
          <p className="font-semibold mb-2">🔒 Privacy & Security</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>Your biometric data never leaves your device</li>
            <li>Only a secure credential is stored on our servers</li>
            <li>Works with Face ID, Touch ID, and fingerprint sensors</li>
            <li>You can disable this anytime from your settings</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BiometricSetup;
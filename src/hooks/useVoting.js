import { useState, useEffect, useCallback } from 'react';
import { api } from '../service/api';
import BiometricService from '../service/biometricService'

export const useVoting = (
  currentView,
  electionId,
  positionId,
  hasVotedInitial = false
) => {
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [hasVoted, setHasVoted] = useState(hasVotedInitial);
  const [votingStartTime, setVotingStartTime] = useState(null);
  const [mouseMovements, setMouseMovements] = useState(0);
  const [keystrokes, setKeystrokes] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Biometric states
  const [requiresBiometric, setRequiresBiometric] = useState(false);
  const [biometricVerified, setBiometricVerified] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [verifyingBiometric, setVerifyingBiometric] = useState(false);

    // ✅ DEFINE CALLBACK FIRST
  const checkVotingRequirements = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/voting/check-requirements/${electionId}`,
        { credentials: 'include' }
      );

      if (response.ok) {
        const data = await response.json();
        setRequiresBiometric(data.requires_biometric);
        setBiometricVerified(data.biometric_verified_in_session);

        if (data.needs_biometric_setup) {
          setError(
            'Biometric authentication required. Please set it up in your profile.'
          );
        }
      }
    } catch (err) {
      console.error('Failed to check voting requirements:', err);
    }
  }, [electionId]);

  /* Load candidates and check voting requirements */
  useEffect(() => {
    if (currentView !== 'vote') return;

    loadCandidates();
    checkVotingRequirements();
    setVotingStartTime(Date.now());
  }, [currentView, checkVotingRequirements]);

  /* Track behavior only while voting */
  useEffect(() => {
    if (currentView !== 'vote' || hasVoted) return;

    const handleMouseMove = () =>
      setMouseMovements(prev => prev + 1);

    const handleKeyPress = () =>
      setKeystrokes(prev => prev + 1);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keypress', handleKeyPress);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keypress', handleKeyPress);
    };
  }, [currentView, hasVoted]);

  /* Load candidates and check voting requirements */
  useEffect(() => {
    if (currentView !== 'vote') return;

    loadCandidates();
    checkVotingRequirements();
    setVotingStartTime(Date.now());
  }, [checkVotingRequirements, currentView]);

  /* Check if biometric is available */
  useEffect(() => {
    checkBiometricAvailability();
  }, []);

  const checkBiometricAvailability = async () => {
    try {
      const available = await BiometricService.isPlatformAuthenticatorAvailable();
      setBiometricAvailable(available);
    } catch (err) {
      console.error('Biometric check failed:', err);
      setBiometricAvailable(false);
    }
  };


  const loadCandidates = async () => {
    try {
      const data = await api.getCandidates();
      setCandidates(data?.candidates || []);
    } catch {
      setError('Failed to load candidates');
    }
  };

  const handleBiometricVerification = async () => {
    if (!biometricAvailable) {
      setError('Biometric authentication not available on this device');
      return false;
    }

    setVerifyingBiometric(true);
    setError(null);

    try {
      const result = await BiometricService.verifyForVoting();
      
      if (result.success) {
        setBiometricVerified(true);
        return true;
      } else {
        setError(result.error || 'Biometric verification failed');
        return false;
      }
    } catch (err) {
      if (err.message.includes('cancelled')) {
        setError('Biometric verification cancelled. Please try again.');
      } else {
        setError(err.message || 'Biometric verification failed');
      }
      return false;
    } finally {
      setVerifyingBiometric(false);
    }
  };

  const handleVote = async () => {
    if (!selectedCandidate || hasVoted || loading) return;

    // Check if biometric verification is required
    if (requiresBiometric && !biometricVerified) {
      const verified = await handleBiometricVerification();
      if (!verified) {
        return; // Stop voting process if verification failed
      }
    }

    setLoading(true);
    setError(null);

    try {
      const sessionDuration = Date.now() - votingStartTime;

      const voteData = {
        election_id: electionId,
        position_id: positionId,
        candidate_id: selectedCandidate,

        session_duration: sessionDuration,
        mouse_movements: mouseMovements,
        keystroke_patterns: keystrokes,
        time_since_page_load: sessionDuration,
        device_fingerprint: crypto.randomUUID(),
      };

      const response = await api.castVote(voteData);

      setHasVoted(true);
      setBiometricVerified(false); // Reset for next vote

      if (response.fraud_check?.is_flagged) {
        alert(
          `Vote submitted but flagged for review.\n\n` +
          `Risk Level: ${response.fraud_check.risk_level}`
        );
      }
    } catch (err) {
      setError(err.message || 'Failed to cast vote');
    } finally {
      setLoading(false);
    }
  };

  const resetVoting = () => {
    setSelectedCandidate(null);
    setHasVoted(false);
    setMouseMovements(0);
    setKeystrokes(0);
    setVotingStartTime(null);
    setBiometricVerified(false);
  };

  return {
    candidates,
    selectedCandidate,
    setSelectedCandidate,
    hasVoted,
    handleVote,
    loading,
    error,
    resetVoting,
    // Biometric states
    requiresBiometric,
    biometricVerified,
    biometricAvailable,
    verifyingBiometric,
    handleBiometricVerification,
  };
};
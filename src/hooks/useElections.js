import { useState, useEffect } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export const useElections = () => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchElections = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/elections`, {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch elections');
      }

      const data = await response.json();
      setElections(data.elections || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getElectionDetails = async (electionId) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/elections/${electionId}`, {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch election details');
      }

      const data = await response.json();
      return data.election;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const createElection = async (electionData) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/elections`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(electionData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create election');
      }

      const data = await response.json();
      await fetchElections(); // Refresh elections list
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateElection = async (electionId, updates) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/elections/${electionId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to update election');
      }

      await fetchElections(); // Refresh elections list
      return true;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createPosition = async (positionData) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/positions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(positionData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create position');
      }

      const data = await response.json();
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createCandidate = async (candidateData) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/candidates`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(candidateData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create candidate');
      }

      const data = await response.json();
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchElections();
  }, []);

  return {
    elections,
    loading,
    error,
    fetchElections,
    getElectionDetails,
    createElection,
    updateElection,
    createPosition,
    createCandidate,
  };
};
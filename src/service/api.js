const API_BASE_URL = import.meta.env.VITE_API_URL;

export const api = {
  async request(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }

    return data;
  },

  // ==================== AUTH ====================
  login: (voterId, email, password) =>
    api.request('/login', {
      method: 'POST',
      body: JSON.stringify({ 
        voter_id: voterId, 
        email: email, 
        password: password 
      }),
    }),

  register: (userData) =>
    api.request('/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  logout: () =>
    api.request('/logout', { method: 'POST' }),

  // ==================== PROFILE ====================
  getProfile: () =>
    api.request('/profile'),

  updateProfile: (profileData) =>
    api.request('/profile/update', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),

  changePassword: (passwordData) =>
    api.request('/profile/change-password', {
      method: 'POST',
      body: JSON.stringify(passwordData),
    }),

  // ==================== BIOMETRIC ====================
  getBiometricStatus: () =>
    api.request('/biometric/status'),

  startBiometricEnrollment: () =>
    api.request('/biometric/enrollment/start', { method: 'POST' }),

  completeBiometricEnrollment: (credentialData) =>
    api.request('/biometric/enrollment/complete', {
      method: 'POST',
      body: JSON.stringify(credentialData),
    }),

  toggleBiometricForVoting: (require) =>
    api.request('/biometric/settings/require-for-voting', {
      method: 'POST',
      body: JSON.stringify({ require }),
    }),

  removeBiometricCredential: (credentialId) =>
    api.request(`/biometric/credentials/${credentialId}`, {
      method: 'DELETE',
    }),

  // ==================== ELECTIONS ====================
  getElections: (activeOnly = false) =>
    api.request(`/elections${activeOnly ? '?active_only=true' : ''}`),

  getElectionDetails: (electionId) =>
    api.request(`/elections/${electionId}`),

  // ==================== CANDIDATES ====================
  getCandidates: () =>
    api.request('/candidates'),

  // ==================== VOTING ====================
  castVote: (voteData) =>
    api.request('/vote', {
      method: 'POST',
      body: JSON.stringify(voteData),
    }),

  verifyBiometricForVoting: (assertionData) =>
    api.request('/voting/verify-biometric', {
      method: 'POST',
      body: JSON.stringify(assertionData),
    }),

  // ==================== RESULTS ====================
  getResults: (electionId) =>
    api.request(`/results/${electionId}`),

  // ==================== ADMIN ====================
  getFlaggedActivities: (electionId = null) =>
    api.request(
      electionId
        ? `/fraud-dashboard?election_id=${electionId}`
        : '/fraud-dashboard'
    ),
  
  getStatistics: (electionId = null) =>
    api.request(
      electionId
        ? `/statistics?election_id=${electionId}`
        : '/statistics'
    ),
    
  // ==================== EMAIL VERIFICATION ====================
  verifyEmail: (token) =>
    api.request('/verify-email', {
      method: 'POST',
      body: JSON.stringify({ token }),
    }),

  resendVerification: (email) =>
    api.request('/resend-verification', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
};
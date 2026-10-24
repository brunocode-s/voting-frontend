const API_BASE_URL = import.meta.env.VITE_API_URL;

export const api = {
  async request(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Request failed");
    }

    return data;
  },

  // ==================== AUTH ====================
  login: (voterId, email, password) =>
    api.request("/login", {
      method: "POST",
      body: JSON.stringify({ voter_id: voterId, email, password }),
    }),

  register: (userData) =>
    api.request("/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),

  logout: () => api.request("/logout", { method: "POST" }),

  biometricLogin: (identifier) =>
    api.request("/biometric/auth/verify", {
      method: "POST",
      body: JSON.stringify({ identifier }),
    }),

  // ==================== PROFILE ====================
  getProfile: () => api.request("/profile"),

  updateProfile: (profileData) =>
    api.request("/profile/update", {
      method: "PUT",
      body: JSON.stringify(profileData),
    }),

  changePassword: (passwordData) =>
    api.request("/profile/change-password", {
      method: "POST",
      body: JSON.stringify(passwordData),
    }),

  // ==================== EMAIL VERIFICATION ====================
  verifyEmail: (token) =>
    api.request("/verify-email", {
      method: "POST",
      body: JSON.stringify({ token }),
    }),

  resendVerification: (email) =>
    api.request("/resend-verification", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  // ==================== NIN VERIFICATION ====================
  getNINStatus: () => api.request("/nin/status"),

  verifyNIN: (ninData) =>
    api.request("/nin/verify", {
      method: "POST",
      body: JSON.stringify(ninData),
      // ninData shape: { nin, date_of_birth, selfie? }
    }),

  checkNINDuplicate: (nin) =>
    api.request("/nin/check-duplicate", {
      method: "POST",
      body: JSON.stringify({ nin }),
    }),

  // ==================== BIOMETRIC ====================
  getBiometricStatus: () => api.request("/biometric/status"),

  startBiometricEnrollment: () =>
    api.request("/biometric/enrollment/start", { method: "POST" }),

  completeBiometricEnrollment: (credentialData) =>
    api.request("/biometric/enrollment/complete", {
      method: "POST",
      body: JSON.stringify(credentialData),
    }),

  startBiometricAuth: (identifier) =>
    api.request("/biometric/auth/start", {
      method: "POST",
      body: JSON.stringify({ voter_id: identifier }),
    }),

  verifyBiometricAuth: (verificationData) =>
    api.request("/biometric/auth/verify", {
      method: "POST",
      body: JSON.stringify(verificationData),
    }),

  toggleBiometricForVoting: (require) =>
    api.request("/biometric/settings/require-for-voting", {
      method: "POST",
      body: JSON.stringify({ require }),
    }),

  removeBiometricCredential: (credentialId) =>
    api.request(`/biometric/credentials/${credentialId}`, {
      method: "DELETE",
    }),

  // ==================== ELECTIONS ====================
  getElections: (activeOnly = false) =>
    api.request(`/elections${activeOnly ? "?active_only=true" : ""}`),

  getElectionDetails: (electionId) => api.request(`/elections/${electionId}`),

  createElection: (electionData) =>
    api.request("/elections", {
      method: "POST",
      body: JSON.stringify(electionData),
    }),

  updateElection: (electionId, updates) =>
    api.request(`/elections/${electionId}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    }),

  deleteElection: (electionId) =>
    api.request(`/elections/${electionId}`, { method: "DELETE" }),

  // ==================== POSITIONS & CANDIDATES ====================
  createPosition: (positionData) =>
    api.request("/positions", {
      method: "POST",
      body: JSON.stringify(positionData),
    }),

  createCandidate: (candidateData) =>
    api.request("/candidates", {
      method: "POST",
      body: JSON.stringify(candidateData),
    }),

  getCandidates: () => api.request("/candidates"),

  // ==================== VOTING ====================
  checkVotingRequirements: (electionId) =>
    api.request(`/voting/check-requirements/${electionId}`),

  // Fixed: endpoint is /voting/submit not /vote
  castVote: (voteData) =>
    api.request("/voting/submit", {
      method: "POST",
      body: JSON.stringify(voteData),
    }),

  verifyBiometricForVoting: (assertionData) =>
    api.request("/voting/verify-biometric", {
      method: "POST",
      body: JSON.stringify(assertionData),
    }),

  // ==================== RESULTS ====================
  getResults: (electionId) => api.request(`/results/${electionId}`),

  getResultsSummary: (electionId) =>
    api.request(`/results/${electionId}/summary`),

  getBlockchainStats: (electionId) =>
    api.request(`/results/${electionId}/blockchain-stats`),

  // ==================== ADMIN ====================
  getUsers: () => api.request("/users"),

  updateUser: (userId, data) =>
    api.request(`/users/${userId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  getFlaggedActivities: (electionId = null) =>
    api.request(
      electionId
        ? `/fraud-dashboard?election_id=${electionId}`
        : "/fraud-dashboard",
    ),

  resolveFlag: (activityId, notes) =>
    api.request(`/flagged-activities/${activityId}/resolve`, {
      method: "POST",
      body: JSON.stringify({ notes }),
    }),

  getAuditLogs: (action = null) =>
    api.request(action ? `/audit-logs?action=${action}` : "/audit-logs"),

  getConfig: () => api.request("/config"),

  updateConfig: (key, value, type = "string", description = "") =>
    api.request("/config", {
      method: "POST",
      body: JSON.stringify({ key, value, type, description }),
    }),

  getStatistics: (electionId = null) =>
    api.request(
      electionId ? `/statistics?election_id=${electionId}` : "/statistics",
    ),

  // Admin NIN management
  getNINUnverifiedUsers: () => api.request("/nin/admin/unverified"),

  getNINVerifiedUsers: () => api.request("/nin/admin/verified"),

  revokeNIN: (userId, reason) =>
    api.request(`/nin/admin/revoke/${userId}`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    }),
};

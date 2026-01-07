import React, { useState, useEffect } from "react";
import styled from "styled-components";
import {
  AlertCircle,
  Shield,
  RefreshCw,
  Vote as VoteIcon,
  Calendar,
  Users,
  ChevronRight,
  ArrowLeft,
  Fingerprint,
  CheckCircle,
  Clock,
  Award,
} from "lucide-react";
import CandidateCard from "./candidateCard";
import VoteSuccessMessage from "./voteSuccessMessage";
import BiometricService from "../../service/biometricService";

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
  display: flex;
  align-items: center;
  gap: 0.75rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const Subtitle = styled.p`
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.5;
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  color: #374151;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 1.5rem;
  transition: all 0.2s;

  &:hover {
    background: #f9fafb;
    border-color: #d1d5db;
    transform: translateX(-2px);
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 1.5rem;
    border-radius: 0.75rem;
  }
`;

const Alert = styled.div`
  padding: 1rem 1.25rem;
  background: ${(props) => (props.type === "error" ? "#fef2f2" : "#f0fdf4")};
  border-left: 4px solid
    ${(props) => (props.type === "error" ? "#ef4444" : "#10b981")};
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: ${(props) => (props.type === "error" ? "#b91c1c" : "#166534")};
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
`;

const BiometricPrompt = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 1rem;
  padding: 2.5rem 2rem;
  margin-bottom: 2rem;
  color: white;
  text-align: center;
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.1) 0%,
      transparent 70%
    );
    animation: pulse 3s ease-in-out infinite;
  }

  @keyframes pulse {
    0%,
    100% {
      transform: scale(1);
      opacity: 0.5;
    }
    50% {
      transform: scale(1.1);
      opacity: 0.8;
    }
  }
`;

const BiometricIcon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
`;

const BiometricButton = styled.button`
  padding: 1rem 2.5rem;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ElectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ElectionCard = styled.div`
  background: white;
  border: 2px solid #f3f4f6;
  border-radius: 1rem;
  padding: 1.75rem;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    transform: scaleX(0);
    transition: transform 0.3s;
  }

  &:hover {
    border-color: #667eea;
    box-shadow: 0 8px 16px rgba(102, 126, 234, 0.15);
    transform: translateY(-4px);

    &::before {
      transform: scaleX(1);
    }
  }
`;

const ElectionTitle = styled.h3`
  font-size: 1.375rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.75rem;
  line-height: 1.3;
`;

const ElectionDescription = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 1.25rem;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ElectionMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid #f3f4f6;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  font-size: 0.875rem;
  color: #6b7280;

  svg {
    flex-shrink: 0;
    color: #9ca3af;
  }
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.875rem;
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  color: #166534;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
`;

const PositionSection = styled.div`
  margin-bottom: 3rem;
  padding: 2rem;
  background: linear-gradient(to bottom, #f9fafb 0%, white 100%);
  border-radius: 1rem;
  border: 1px solid #f3f4f6;

  &:last-child {
    margin-bottom: 0;
  }
`;

const PositionHeader = styled.div`
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #e5e7eb;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 60px;
    height: 2px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
`;

const PositionTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    font-size: 1.375rem;
  }
`;

const PositionDescription = styled.p`
  font-size: 0.9375rem;
  color: #6b7280;
  line-height: 1.6;
  max-width: 800px;
`;

const CandidateGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 1.125rem 1.5rem;
  background: ${(props) =>
    props.disabled
      ? "#e5e7eb"
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"};
  color: ${(props) => (props.disabled ? "#9ca3af" : "white")};
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 1rem;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;
  transition: all 0.3s;
  box-shadow: ${(props) =>
    props.disabled ? "none" : "0 4px 12px rgba(102, 126, 234, 0.3)"};

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  }
`;

const SpinningIcon = styled.div`
  animation: spin 1s linear infinite;
  display: flex;
  align-items: center;
  justify-content: center;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;

const InfoBox = styled.div`
  margin-top: 2rem;
  padding: 1.25rem;
  background: ${(props) => (props.type === "warning" ? "#fefce8" : "#eff6ff")};
  border-left: 4px solid
    ${(props) => (props.type === "warning" ? "#eab308" : "#3b82f6")};
  border-radius: 0.75rem;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
`;

const InfoContent = styled.div`
  font-size: 0.875rem;
  color: ${(props) => (props.type === "warning" ? "#854d0e" : "#1e40af")};
  line-height: 1.6;

  p:first-child {
    font-weight: 600;
    margin-bottom: 0.375rem;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #6b7280;

  svg {
    margin: 0 auto 1.5rem;
    opacity: 0.3;
  }

  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.75rem;
  }

  p {
    font-size: 0.9375rem;
    line-height: 1.6;
  }
`;

const SectionHeader = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
`;

const ClickToVoteBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  margin-top: 0.75rem;
`;

const ProgressIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background: #f0fdf4;
  border-left: 4px solid #10b981;
  border-radius: 0.5rem;
  margin-bottom: 2rem;
  font-size: 0.875rem;
  color: #166534;
  font-weight: 500;
`;

const VotingView = ({ currentUser }) => {
  const [elections, setElections] = useState([]);
  const [selectedElection, setSelectedElection] = useState(null);
  const [electionDetails, setElectionDetails] = useState(null);
  const [selectedCandidates, setSelectedCandidates] = useState({});
  const [votedPositions, setVotedPositions] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [votingStartTime, setVotingStartTime] = useState(null);

  // Biometric states
  const [requiresBiometric, setRequiresBiometric] = useState({});
  const [biometricVerified, setBiometricVerified] = useState({});
  const [verifyingBiometric, setVerifyingBiometric] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [electionRequiresBiometric, setElectionRequiresBiometric] = useState(
    {}
  );

  useEffect(() => {
    loadActiveElections();
    checkBiometricAvailability();
  }, []);

  useEffect(() => {
    if (selectedElection) {
      loadElectionDetails(selectedElection);
      checkVotingRequirements(selectedElection);
    }
  }, [selectedElection]);

  const checkBiometricAvailability = async () => {
    try {
      const available =
        await BiometricService.isPlatformAuthenticatorAvailable();
      setBiometricAvailable(available);
    } catch (err) {
      console.error("Biometric check failed:", err);
      setBiometricAvailable(false);
    }
  };

  const checkVotingRequirements = async (electionId) => {
    try {
      const response = await fetch(
        `http://localhost:5001/api/voting/check-requirements/${electionId}`,
        { credentials: "include" }
      );

      if (response.ok) {
        const data = await response.json();
        setRequiresBiometric((prev) => ({
          ...prev,
          [electionId]: data.requires_biometric,
        }));
        setElectionRequiresBiometric((prev) => ({
          ...prev,
          [electionId]: data.election_requires_biometric,
        }));
        if (data.needs_biometric_setup) {
          setError(
            "Biometric authentication required. Please set it up in your profile."
          );
        }
      }
    } catch (err) {
      console.error("Failed to check voting requirements:", err);
    }
  };

  const handleBiometricVerification = async () => {
    if (!biometricAvailable) {
      setError("Biometric authentication not available on this device");
      return false;
    }

    setVerifyingBiometric(true);
    setError(null);

    try {
      const result = await BiometricService.verifyForVoting();

      if (result.success) {
        setBiometricVerified((prev) => ({
          ...prev,
          [selectedElection]: true,
        }));
        return true;
      } else {
        setError(result.error || "Biometric verification failed");
        return false;
      }
    } catch (err) {
      if (err.message.includes("cancelled")) {
        setError("Biometric verification cancelled. Please try again.");
      } else {
        setError(err.message || "Biometric verification failed");
      }
      return false;
    } finally {
      setVerifyingBiometric(false);
    }
  };

  const loadActiveElections = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "http://localhost:5001/api/elections?active_only=true",
        { credentials: "include" }
      );

      if (!response.ok) throw new Error("Failed to load elections");

      const data = await response.json();
      setElections(data.elections || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadElectionDetails = async (electionId) => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:5001/api/elections/${electionId}`,
        { credentials: "include" }
      );

      if (!response.ok) throw new Error("Failed to load election details");

      const data = await response.json();
      setElectionDetails(data.election);
      setVotingStartTime(Date.now());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCandidateSelect = (positionId, candidateId) => {
    setSelectedCandidates((prev) => ({
      ...prev,
      [positionId]: candidateId,
    }));
    setError("");
  };

  const handleVoteSubmit = async (positionId) => {
    const candidateId = selectedCandidates[positionId];

    if (!candidateId || votedPositions.has(positionId)) return;

    if (
      requiresBiometric[selectedElection] &&
      !biometricVerified[selectedElection]
    ) {
      const verified = await handleBiometricVerification();
      if (!verified) return;
    }

    setSubmitting(true);
    setError("");

    try {
      const sessionDuration = votingStartTime
        ? Date.now() - votingStartTime
        : 0;

      const voteData = {
        election_id: selectedElection,
        position_id: positionId,
        candidate_id: candidateId,
        session_duration: sessionDuration,
        mouse_movements: 0,
        keystroke_patterns: 0,
        time_since_page_load: sessionDuration,
        device_fingerprint: crypto.randomUUID(),
      };

      const response = await fetch("http://localhost:5001/api/voting/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(voteData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to cast vote");
      }

      const result = await response.json();

      setVotedPositions((prev) => new Set([...prev, positionId]));
      setBiometricVerified((prev) => ({
        ...prev,
        [selectedElection]: false,
      }));
      setSuccess(
        `Vote cast successfully for ${
          electionDetails.positions.find((p) => p.id === positionId)?.title
        }!`
      );
      setTimeout(() => setSuccess(""), 3000);

      if (result.fraud_check?.is_flagged) {
        alert(
          `Vote submitted but flagged for review.\n\nRisk Level: ${result.fraud_check.risk_level}`
        );
      }
    } catch (err) {
      setError(err.message || "Failed to cast vote");
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackToElections = () => {
    setSelectedElection(null);
    setElectionDetails(null);
    setSelectedCandidates({});
    setVotedPositions(new Set());
    setError("");
    setSuccess("");
    setVotingStartTime(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTotalPositions = () => electionDetails?.positions?.length || 0;
  const getVotedPositionsCount = () => votedPositions.size;

  // Election Selection View
  if (!selectedElection) {
    return (
      <Container>
        <PageHeader>
          <Title>
            <VoteIcon size={32} />
            Cast Your Vote
          </Title>
          <Subtitle>
            Welcome back, {currentUser?.full_name || "Voter"}! Select an
            election to participate in.
          </Subtitle>
        </PageHeader>

        <Card>
          {error && (
            <Alert type="error">
              <AlertCircle size={20} />
              <span>{error}</span>
            </Alert>
          )}

          {loading ? (
            <EmptyState>
              <SpinningIcon>
                <RefreshCw size={48} />
              </SpinningIcon>
              <h3>Loading Elections...</h3>
              <p>Please wait while we fetch available elections</p>
            </EmptyState>
          ) : elections.length === 0 ? (
            <EmptyState>
              <VoteIcon size={64} />
              <h3>No Active Elections</h3>
              <p>
                There are currently no elections available for voting. Please
                check back later or contact your administrator.
              </p>
            </EmptyState>
          ) : (
            <>
              <SectionHeader>
                <SectionTitle>Available Elections</SectionTitle>
                <Subtitle>
                  Click on any election to view positions and cast your vote
                </Subtitle>
              </SectionHeader>
              <ElectionGrid>
                {elections.map((election) => (
                  <ElectionCard
                    key={election.id}
                    onClick={() => setSelectedElection(election.id)}
                  >
                    <StatusBadge>
                      <Clock size={12} />
                      Active
                    </StatusBadge>
                    <ElectionTitle>{election.title}</ElectionTitle>
                    <ElectionDescription>
                      {election.description || "No description provided"}
                    </ElectionDescription>
                    <ElectionMeta>
                      <MetaItem>
                        <Calendar size={16} />
                        <span>Ends: {formatDate(election.end_date)}</span>
                      </MetaItem>
                      <MetaItem>
                        <Users size={16} />
                        <span>
                          {election.positions_count || 0} Positions Available
                        </span>
                      </MetaItem>
                    </ElectionMeta>
                    <ClickToVoteBadge>
                      <span>Click to Vote</span>
                      <ChevronRight size={16} />
                    </ClickToVoteBadge>
                  </ElectionCard>
                ))}
              </ElectionGrid>
            </>
          )}
        </Card>
      </Container>
    );
  }

  // Voting View
  return (
    <Container>
      <BackButton onClick={handleBackToElections}>
        <ArrowLeft size={18} />
        Back to Elections
      </BackButton>

      <PageHeader>
        <Title>
          <VoteIcon size={32} />
          {electionDetails?.title || "Loading..."}
        </Title>
        <Subtitle>{electionDetails?.description || ""}</Subtitle>
      </PageHeader>

      {electionDetails && getTotalPositions() > 0 && (
        <ProgressIndicator>
          <Award size={20} />
          <span>
            Progress: {getVotedPositionsCount()} of {getTotalPositions()}{" "}
            positions voted
          </span>
        </ProgressIndicator>
      )}

      <Card>
        {error && (
          <Alert type="error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </Alert>
        )}

        {success && (
          <Alert type="success">
            <CheckCircle size={20} />
            <span>{success}</span>
          </Alert>
        )}

        {requiresBiometric[selectedElection] &&
          !biometricVerified[selectedElection] && (
            <BiometricPrompt>
              <BiometricIcon>
                <Fingerprint size={40} />
              </BiometricIcon>
              <h3
                style={{
                  marginBottom: "0.75rem",
                  fontSize: "1.75rem",
                  fontWeight: 700,
                }}
              >
                Biometric Verification Required
              </h3>
              <p
                style={{
                  opacity: 0.95,
                  marginBottom: "0.5rem",
                  fontSize: "1rem",
                }}
              >
                {electionRequiresBiometric[selectedElection]
                  ? "This election requires biometric authentication for all voters."
                  : "You have enabled biometric verification for enhanced security."}
              </p>
              <BiometricButton
                onClick={handleBiometricVerification}
                disabled={verifyingBiometric}
              >
                {verifyingBiometric ? (
                  <>
                    <SpinningIcon>
                      <RefreshCw size={20} />
                    </SpinningIcon>
                    Verifying...
                  </>
                ) : (
                  <>
                    <Fingerprint size={20} />
                    Verify Identity
                  </>
                )}
              </BiometricButton>
            </BiometricPrompt>
          )}

        {loading ? (
          <EmptyState>
            <SpinningIcon>
              <RefreshCw size={48} />
            </SpinningIcon>
            <h3>Loading Positions...</h3>
            <p>Fetching election details and candidates</p>
          </EmptyState>
        ) : !electionDetails?.positions ||
          electionDetails.positions.length === 0 ? (
          <EmptyState>
            <VoteIcon size={64} />
            <h3>No Positions Available</h3>
            <p>
              This election has no positions configured yet. Please check back
              later.
            </p>
          </EmptyState>
        ) : (
          <>
            {electionDetails.positions.map((position) => {
              const hasVoted = votedPositions.has(position.id);
              const selectedCandidate = selectedCandidates[position.id];

              return (
                <PositionSection key={position.id}>
                  <PositionHeader>
                    <PositionTitle>
                      {position.title}
                      {hasVoted && (
                        <StatusBadge style={{ fontSize: "0.875rem" }}>
                          <CheckCircle size={14} />
                          Voted
                        </StatusBadge>
                      )}
                    </PositionTitle>
                    {position.description && (
                      <PositionDescription>
                        s{position.description}
                      </PositionDescription>
                    )}
                  </PositionHeader>

                  {hasVoted ? (
                    <VoteSuccessMessage />
                  ) : (
                    <>
                      {position.candidates && position.candidates.length > 0 ? (
                        <>
                          <CandidateGrid>
                            {position.candidates.map((candidate) => (
                              <CandidateCard
                                key={candidate.id}
                                candidate={candidate}
                                selected={selectedCandidate === candidate.id}
                                disabled={submitting}
                                onClick={() =>
                                  !submitting &&
                                  handleCandidateSelect(
                                    position.id,
                                    candidate.id
                                  )
                                }
                              />
                            ))}
                          </CandidateGrid>

                          <Button
                            onClick={() => handleVoteSubmit(position.id)}
                            disabled={
                              !selectedCandidate ||
                              submitting ||
                              (requiresBiometric[selectedElection] &&
                                !biometricVerified[selectedElection])
                            }
                          >
                            {submitting ? (
                              <>
                                <SpinningIcon>
                                  <RefreshCw size={24} />
                                </SpinningIcon>
                                Submitting Vote...
                              </>
                            ) : requiresBiometric[selectedElection] &&
                              !biometricVerified[selectedElection] ? (
                              <>
                                <Shield size={20} />
                                Verify Biometric First
                              </>
                            ) : (
                              <>
                                <VoteIcon size={20} />
                                Submit Vote for {position.title}
                              </>
                            )}
                          </Button>
                        </>
                      ) : (
                        <EmptyState>
                          <Users size={48} />
                          <p>No candidates available for this position</p>
                        </EmptyState>
                      )}
                    </>
                  )}
                </PositionSection>
              );
            })}

            <InfoBox type="warning">
              <Shield size={20} color="#ca8a04" style={{ flexShrink: 0 }} />
              <InfoContent type="warning">
                <p>Security Notice</p>
                <p>
                  Your voting activity is being monitored by our ML-based fraud
                  detection system to ensure election integrity. All votes are
                  encrypted and securely stored.
                </p>
              </InfoContent>
            </InfoBox>
          </>
        )}
      </Card>
    </Container>
  );
};

export default VotingView;

import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import {
  BarChart3,
  Download,
  RefreshCw,
  TrendingUp,
  Users,
  Award,
  AlertCircle,
  Calendar,
} from "lucide-react";

const Container = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
`;

const Select = styled.select`
  padding: 0.625rem 2.5rem 0.625rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  background: white;
  cursor: pointer;
  min-width: 220px;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const Button = styled.button`
  padding: 0.625rem 1.25rem;
  background: ${(props) =>
    props.variant === "outline" ? "transparent" : "#2563eb"};
  color: ${(props) => (props.variant === "outline" ? "#2563eb" : "white")};
  border: ${(props) =>
    props.variant === "outline" ? "1px solid #2563eb" : "none"};
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const StatisticsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StatInfo = styled.div`
  p:first-child {
    font-size: 0.875rem;
    color: #6b7280;
    margin-bottom: 0.25rem;
  }

  p:last-child {
    font-size: 1.875rem;
    font-weight: 700;
    color: ${(props) => props.color || "#1f2937"};
  }
`;

const Section = styled.div`
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const PositionBlock = styled.div`
  margin-bottom: 2rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const PositionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #e5e7eb;
`;

const PositionTitle = styled.h3`
  font-size: 1.0625rem;
  font-weight: 700;
  color: #1f2937;
`;

const PositionMeta = styled.span`
  font-size: 0.8125rem;
  color: #6b7280;
`;

const ResultRow = styled.div`
  margin-bottom: 1.25rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const ResultHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.4rem;
  gap: 0.75rem;
`;

const CandidateName = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: #1f2937;
  font-size: 0.9375rem;
`;

const WinnerBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.125rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.6875rem;
  font-weight: 700;
  background: #fef9c3;
  color: #854d0e;
`;

const ResultParty = styled.span`
  font-size: 0.8125rem;
  color: #6b7280;
  font-weight: 400;
`;

const VoteCount = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
  white-space: nowrap;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 0.625rem;
  background: #e5e7eb;
  border-radius: 9999px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: ${(props) => (props.$isLeader ? "#2563eb" : "#93c5fd")};
  border-radius: 9999px;
  transition: width 0.5s ease;
  width: ${(props) => props.$width}%;
`;

const EmptyState = styled.div`
  padding: 3rem;
  text-align: center;
  color: #6b7280;
`;

const Alert = styled.div`
  padding: 1rem;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #b91c1c;
  margin-bottom: 1.5rem;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem;

  &::after {
    content: "";
    width: 40px;
    height: 40px;
    border: 4px solid #e5e7eb;
    border-top-color: #2563eb;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const API_BASE = "http://localhost:5001/api";

const ResultsAnalytics = () => {
  const [elections, setElections] = useState([]);
  const [selectedElectionId, setSelectedElectionId] = useState("");
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchElections();
  }, []);

  useEffect(() => {
    if (selectedElectionId) {
      fetchAnalytics(selectedElectionId);
    }
  }, [selectedElectionId]);

  const fetchElections = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/elections`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch elections");
      const data = await res.json();
      const list = data.elections || [];
      setElections(list);
      if (list.length > 0) {
        setSelectedElectionId(String(list[0].id));
      } else {
        setLoading(false);
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const fetchAnalytics = async (electionId, isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/elections/${electionId}/results`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch results");
      const data = await res.json();
      setAnalytics(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleExport = () => {
    if (!analytics) return;
    const rows = [["Position", "Candidate", "Party", "Votes", "Percentage"]];
    (analytics.positions || []).forEach((position) => {
      position.candidates.forEach((candidate) => {
        rows.push([
          position.title,
          candidate.name,
          candidate.party || "Independent",
          candidate.vote_count,
          `${candidate.percentage}%`,
        ]);
      });
    });
    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `election-${selectedElectionId}-results.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const overallStats = useMemo(() => {
    if (!analytics) return null;
    return {
      totalVotes: analytics.total_votes || 0,
      totalVoters: analytics.eligible_voters || 0,
      turnout: analytics.turnout_percentage || 0,
      positionsCount: (analytics.positions || []).length,
    };
  }, [analytics]);

  return (
    <Container>
      <Header>
        <Title>Results &amp; Analytics</Title>
        <HeaderActions>
          <Select
            value={selectedElectionId}
            onChange={(e) => setSelectedElectionId(e.target.value)}
          >
            {elections.length === 0 && <option value="">No elections</option>}
            {elections.map((election) => (
              <option key={election.id} value={election.id}>
                {election.title}
              </option>
            ))}
          </Select>
          <Button
            variant="outline"
            onClick={() => fetchAnalytics(selectedElectionId, true)}
            disabled={!selectedElectionId || refreshing}
          >
            <RefreshCw size={16} />
            Refresh
          </Button>
          <Button onClick={handleExport} disabled={!analytics}>
            <Download size={16} />
            Export CSV
          </Button>
        </HeaderActions>
      </Header>

      {error && (
        <Alert>
          <AlertCircle size={20} />
          {error}
        </Alert>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : !selectedElectionId ? (
        <Section>
          <EmptyState>No elections available to analyze</EmptyState>
        </Section>
      ) : (
        <>
          <StatisticsGrid>
            <StatCard>
              <StatInfo>
                <p>Total Votes Cast</p>
                <p>{overallStats?.totalVotes ?? 0}</p>
              </StatInfo>
              <Users size={40} color="#3b82f6" />
            </StatCard>
            <StatCard>
              <StatInfo color="#2563eb">
                <p>Eligible Voters</p>
                <p>{overallStats?.totalVoters ?? 0}</p>
              </StatInfo>
              <Users size={40} color="#93c5fd" />
            </StatCard>
            <StatCard>
              <StatInfo color="#16a34a">
                <p>Voter Turnout</p>
                <p>{overallStats?.turnout ?? 0}%</p>
              </StatInfo>
              <TrendingUp size={40} color="#22c55e" />
            </StatCard>
            <StatCard>
              <StatInfo>
                <p>Positions</p>
                <p>{overallStats?.positionsCount ?? 0}</p>
              </StatInfo>
              <Award size={40} color="#a855f7" />
            </StatCard>
          </StatisticsGrid>

          <Section>
            <SectionHeader>
              <SectionTitle>
                <BarChart3 size={22} />
                Results by Position
              </SectionTitle>
            </SectionHeader>

            {analytics?.positions && analytics.positions.length > 0 ? (
              analytics.positions.map((position) => {
                const maxVotes = Math.max(
                  ...position.candidates.map((c) => c.vote_count),
                  1,
                );
                return (
                  <PositionBlock key={position.id}>
                    <PositionHeader>
                      <PositionTitle>{position.title}</PositionTitle>
                      <PositionMeta>
                        {position.candidates.length} candidates •{" "}
                        {position.total_votes || 0} votes
                      </PositionMeta>
                    </PositionHeader>

                    {position.candidates
                      .slice()
                      .sort((a, b) => b.vote_count - a.vote_count)
                      .map((candidate, idx) => (
                        <ResultRow key={candidate.id}>
                          <ResultHeader>
                            <CandidateName>
                              {candidate.name}
                              <ResultParty>
                                {candidate.party || "Independent"}
                              </ResultParty>
                              {idx === 0 && candidate.vote_count > 0 && (
                                <WinnerBadge>
                                  <Award size={11} />
                                  Leading
                                </WinnerBadge>
                              )}
                            </CandidateName>
                            <VoteCount>
                              {candidate.vote_count} votes (
                              {candidate.percentage}%)
                            </VoteCount>
                          </ResultHeader>
                          <ProgressBar>
                            <ProgressFill
                              $isLeader={idx === 0}
                              $width={(candidate.vote_count / maxVotes) * 100}
                            />
                          </ProgressBar>
                        </ResultRow>
                      ))}
                  </PositionBlock>
                );
              })
            ) : (
              <EmptyState>
                No results available for this election yet
              </EmptyState>
            )}
          </Section>

          {analytics?.timeline && (
            <Section>
              <SectionHeader>
                <SectionTitle>
                  <Calendar size={22} />
                  Voting Activity Timeline
                </SectionTitle>
              </SectionHeader>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "0.5rem",
                  height: "160px",
                }}
              >
                {analytics.timeline.map((point, idx) => {
                  const max = Math.max(
                    ...analytics.timeline.map((p) => p.votes),
                    1,
                  );
                  return (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.25rem",
                      }}
                      title={`${point.label}: ${point.votes} votes`}
                    >
                      <div
                        style={{
                          width: "100%",
                          background: "#2563eb",
                          borderRadius: "0.25rem 0.25rem 0 0",
                          height: `${(point.votes / max) * 120}px`,
                          minHeight: "2px",
                        }}
                      />
                      <span style={{ fontSize: "0.6875rem", color: "#6b7280" }}>
                        {point.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Section>
          )}
        </>
      )}
    </Container>
  );
};

export default ResultsAnalytics;

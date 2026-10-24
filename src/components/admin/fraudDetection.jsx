import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import {
  ShieldAlert,
  AlertTriangle,
  RefreshCw,
  Search,
  CheckCircle2,
  Activity,
  Percent,
  AlertCircle,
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
  min-width: 200px;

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
  margin-bottom: 1.5rem;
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

const CapNotice = styled.p`
  font-size: 0.75rem;
  color: #9ca3af;
  margin: -0.75rem 0 1rem;
`;

const FilterBar = styled.div`
  background: white;
  padding: 1.25rem 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 1.5rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
`;

const SearchInput = styled.div`
  flex: 1;
  min-width: 220px;
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.625rem 1rem 0.625rem 2.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const SearchIcon = styled(Search)`
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ActivityCard = styled.div`
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.25rem 1.5rem;
  border-left: 4px solid
    ${(props) => {
      switch (props.$level) {
        case "HIGH":
          return "#ef4444";
        case "MEDIUM":
          return "#eab308";
        default:
          return "#22c55e";
      }
    }};
`;

const ActivityHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ActivityInfo = styled.div`
  p:first-child {
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.25rem;
  }

  p:last-child {
    font-size: 0.8125rem;
    color: #6b7280;
  }
`;

const BadgeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const RiskBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 700;
  background: ${(props) => {
    switch (props.$level) {
      case "HIGH":
        return "#fef2f2";
      case "MEDIUM":
        return "#fefce8";
      default:
        return "#f0fdf4";
    }
  }};
  color: ${(props) => {
    switch (props.$level) {
      case "HIGH":
        return "#dc2626";
      case "MEDIUM":
        return "#ca8a04";
      default:
        return "#16a34a";
    }
  }};
`;

const StatusBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${(props) => (props.$resolved ? "#f0fdf4" : "#f3f4f6")};
  color: ${(props) => (props.$resolved ? "#166534" : "#4b5563")};
`;

const ActivityDetails = styled.div`
  font-size: 0.875rem;
  margin-bottom: 0.75rem;

  p {
    color: #6b7280;
    margin-bottom: 0.25rem;
  }

  p.label {
    font-weight: 600;
    color: #374151;
    margin-top: 0.5rem;
    margin-bottom: 0.25rem;
  }

  ul {
    list-style-type: disc;
    padding-left: 1.5rem;
  }

  li {
    color: #6b7280;
  }
`;

const ResolutionNote = styled.div`
  font-size: 0.8125rem;
  color: #166534;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 0.375rem;
  padding: 0.5rem 0.75rem;
  margin-bottom: 0.75rem;
`;

const NotesInput = styled.input`
  flex: 1;
  padding: 0.4rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.8125rem;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

const CardActions = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.5rem;
`;

const SmallButton = styled.button`
  padding: 0.4rem 0.85rem;
  background: ${(props) => (props.$done ? "#f3f4f6" : "#f0fdf4")};
  color: ${(props) => (props.$done ? "#6b7280" : "#16a34a")};
  border: none;
  border-radius: 0.375rem;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.375rem;
  white-space: nowrap;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const EmptyState = styled.div`
  padding: 3rem;
  text-align: center;
  color: #6b7280;
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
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

// Matches routes/admin.py:
//   GET  /api/fraud-dashboard?election_id=<optional>
//       -> { flagged_activities: [...], summary: { total_flagged, high_risk, medium_risk, resolved } }
//   POST /api/flagged-activities/<id>/resolve   body: { notes }
const FraudDetection = () => {
  const [elections, setElections] = useState([]);
  const [selectedElectionId, setSelectedElectionId] = useState("");
  const [activities, setActivities] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [riskFilter, setRiskFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [resolvingId, setResolvingId] = useState(null);
  const [noteDrafts, setNoteDrafts] = useState({});

  useEffect(() => {
    fetchElections();
    fetchDashboard();
  }, []);

  const fetchElections = async () => {
    try {
      const res = await fetch(`${API_BASE}/elections`, {
        credentials: "include",
      });
      if (!res.ok) return;
      const data = await res.json();
      setElections(data.elections || []);
    } catch {
      // Election filter is a nice-to-have; ignore failures here.
    }
  };

  const fetchDashboard = async (electionId = "", isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError("");
    try {
      const url = electionId
        ? `${API_BASE}/fraud-dashboard?election_id=${electionId}`
        : `${API_BASE}/fraud-dashboard`;
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch fraud dashboard");
      const data = await res.json();
      setActivities(data.flagged_activities || []);
      setSummary(data.summary || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleElectionChange = (value) => {
    setSelectedElectionId(value);
    fetchDashboard(value);
  };

  const resolveActivity = async (activityId) => {
    setResolvingId(activityId);
    try {
      const res = await fetch(
        `${API_BASE}/flagged-activities/${activityId}/resolve`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ notes: noteDrafts[activityId] || "" }),
        },
      );
      if (!res.ok) throw new Error("Failed to resolve activity");
      setActivities((prev) =>
        prev.map((a) =>
          a.id === activityId
            ? {
                ...a,
                resolved: true,
                resolution_notes: noteDrafts[activityId] || "",
              }
            : a,
        ),
      );
      setSummary((prev) =>
        prev ? { ...prev, resolved: (prev.resolved || 0) + 1 } : prev,
      );
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(""), 3000);
    } finally {
      setResolvingId(null);
    }
  };

  // The dashboard endpoint caps results at 100 most-recent flagged activities,
  // so this average is over the fetched page, not the all-time total.
  const avgScore = useMemo(() => {
    if (activities.length === 0) return 0;
    return (
      (activities.reduce((sum, a) => sum + (a.anomaly_score || 0), 0) /
        activities.length) *
      100
    ).toFixed(1);
  }, [activities]);

  const filteredActivities = activities.filter((activity) => {
    const matchesSearch =
      !searchTerm ||
      activity.voter_id?.toString().includes(searchTerm) ||
      activity.ip_address?.includes(searchTerm);
    const matchesRisk =
      riskFilter === "all" || activity.risk_level === riskFilter;
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "resolved" && activity.resolved) ||
      (statusFilter === "pending" && !activity.resolved);
    return matchesSearch && matchesRisk && matchesStatus;
  });

  return (
    <Container>
      <Header>
        <Title>Fraud Detection</Title>
        <HeaderActions>
          <Select
            value={selectedElectionId}
            onChange={(e) => handleElectionChange(e.target.value)}
          >
            <option value="">All Elections</option>
            {elections.map((election) => (
              <option key={election.id} value={election.id}>
                {election.title}
              </option>
            ))}
          </Select>
          <Button
            variant="outline"
            onClick={() => fetchDashboard(selectedElectionId, true)}
            disabled={refreshing}
          >
            <RefreshCw size={16} />
            Refresh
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
      ) : (
        <>
          <StatisticsGrid>
            <StatCard>
              <StatInfo>
                <p>Total Flagged</p>
                <p>{summary?.total_flagged ?? 0}</p>
              </StatInfo>
              <ShieldAlert size={40} color="#3b82f6" />
            </StatCard>
            <StatCard>
              <StatInfo color="#dc2626">
                <p>High Risk</p>
                <p>{summary?.high_risk ?? 0}</p>
              </StatInfo>
              <AlertTriangle size={40} color="#ef4444" />
            </StatCard>
            <StatCard>
              <StatInfo color="#ca8a04">
                <p>Medium Risk</p>
                <p>{summary?.medium_risk ?? 0}</p>
              </StatInfo>
              <Activity size={40} color="#eab308" />
            </StatCard>
            <StatCard>
              <StatInfo color="#16a34a">
                <p>Resolved</p>
                <p>{summary?.resolved ?? 0}</p>
              </StatInfo>
              <CheckCircle2 size={40} color="#22c55e" />
            </StatCard>
            <StatCard>
              <StatInfo>
                <p>Avg. Anomaly Score</p>
                <p>{avgScore}%</p>
              </StatInfo>
              <Percent size={40} color="#a855f7" />
            </StatCard>
          </StatisticsGrid>
          <CapNotice>
            Showing the {activities.length} most recent flagged activities
            (server caps this list at 100). Totals above reflect all flagged
            activity, not just what's listed below.
          </CapNotice>

          <FilterBar>
            <SearchInput>
              <SearchIcon size={18} />
              <Input
                type="text"
                placeholder="Search by voter ID or IP address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchInput>
            <Select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
            >
              <option value="all">All Risk Levels</option>
              <option value="HIGH">High Risk</option>
              <option value="MEDIUM">Medium Risk</option>
              <option value="LOW">Low Risk</option>
            </Select>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
            </Select>
          </FilterBar>

          {filteredActivities.length === 0 ? (
            <EmptyState>
              {activities.length === 0
                ? "No suspicious activities detected"
                : "No activities match your filters"}
            </EmptyState>
          ) : (
            <ActivityList>
              {filteredActivities.map((activity) => (
                <ActivityCard key={activity.id} $level={activity.risk_level}>
                  <ActivityHeader>
                    <ActivityInfo>
                      <p>Voter ID: {activity.voter_id}</p>
                      <p>{new Date(activity.timestamp).toLocaleString()}</p>
                    </ActivityInfo>
                    <BadgeRow>
                      <RiskBadge $level={activity.risk_level}>
                        {activity.risk_level} RISK
                      </RiskBadge>
                      <StatusBadge $resolved={activity.resolved}>
                        {activity.resolved ? "Resolved" : "Pending"}
                      </StatusBadge>
                    </BadgeRow>
                  </ActivityHeader>
                  <ActivityDetails>
                    <p style={{ fontWeight: 600, color: "#374151" }}>
                      Anomaly Score: {(activity.anomaly_score * 100).toFixed(1)}
                      %
                    </p>
                    <p>IP: {activity.ip_address}</p>
                    <p className="label">Detected Issues:</p>
                    <ul>
                      {(activity.reasons || []).map((reason, idx) => (
                        <li key={idx}>{reason}</li>
                      ))}
                    </ul>
                  </ActivityDetails>
                  {activity.resolved && activity.resolution_notes && (
                    <ResolutionNote>
                      Resolution note: {activity.resolution_notes}
                    </ResolutionNote>
                  )}
                  <CardActions>
                    {!activity.resolved && (
                      <NotesInput
                        type="text"
                        placeholder="Resolution notes (optional)"
                        value={noteDrafts[activity.id] || ""}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({
                            ...prev,
                            [activity.id]: e.target.value,
                          }))
                        }
                      />
                    )}
                    <SmallButton
                      $done={activity.resolved}
                      disabled={
                        activity.resolved || resolvingId === activity.id
                      }
                      onClick={() => resolveActivity(activity.id)}
                    >
                      <CheckCircle2 size={14} />
                      {activity.resolved
                        ? "Resolved"
                        : resolvingId === activity.id
                          ? "Resolving..."
                          : "Mark Resolved"}
                    </SmallButton>
                  </CardActions>
                </ActivityCard>
              ))}
            </ActivityList>
          )}
        </>
      )}
    </Container>
  );
};

export default FraudDetection;

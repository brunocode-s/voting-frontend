import React, { useState, useEffect } from "react";
import styled from "styled-components";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Users,
  ToggleLeft,
  ToggleRight,
  AlertCircle,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const Container = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const Button = styled.button`
  padding: 0.625rem 1.25rem;
  background: ${(props) => {
    if (props.variant === "primary") return "#2563eb";
    if (props.variant === "danger") return "#ef4444";
    if (props.variant === "success") return "#10b981";
    return "transparent";
  }};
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

const FilterBar = styled.div`
  background: white;
  padding: 1.5rem;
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
  min-width: 250px;
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.625rem 1rem 0.625rem 2.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  transition: all 0.2s;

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

const Select = styled.select`
  padding: 0.625rem 2.5rem 0.625rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  background: white;
  cursor: pointer;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const ElectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
`;

const ElectionCard = styled.div`
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.2s;

  &:hover {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const CardHeader = styled.div`
  padding: 1.5rem;
  background: linear-gradient(135deg, #167eea 0%, #164ba2 100%);
  color: white;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${(props) => (props.active ? "#10b981" : "#6b7280")};
`;

const CardDescription = styled.p`
  font-size: 0.875rem;
  opacity: 0.9;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const CardBody = styled.div`
  padding: 1.5rem;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: #6b7280;
`;

const InfoLabel = styled.span`
  font-weight: 500;
  color: #4b5563;
  min-width: 80px;
`;

const InfoValue = styled.span`
  color: #1f2937;
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin: 1rem 0;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 0.5rem;
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
`;

const StatLabel = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
  margin-top: 0.25rem;
`;

const CardActions = styled.div`
  display: flex;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  background: #f9fafb;
  border-top: 1px solid #e5e7eb;
`;

const ActionButton = styled.button`
  flex: 1;
  padding: 0.5rem;
  background: ${(props) => {
    if (props.variant === "danger") return "#fef2f2";
    if (props.variant === "success") return "#f0fdf4";
    return "#eff6ff";
  }};
  color: ${(props) => {
    if (props.variant === "danger") return "#dc2626";
    if (props.variant === "success") return "#16a34a";
    return "#2563eb";
  }};
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const EmptyStateIcon = styled.div`
  display: inline-flex;
  padding: 1rem;
  background: #eff6ff;
  border-radius: 9999px;
  margin-bottom: 1rem;
`;

const EmptyStateTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.5rem;
`;

const EmptyStateText = styled.p`
  color: #6b7280;
  margin-bottom: 1.5rem;
`;

const Alert = styled.div`
  padding: 1rem;
  background: ${(props) => (props.type === "error" ? "#fef2f2" : "#f0fdf4")};
  border: 1px solid
    ${(props) => (props.type === "error" ? "#fecaca" : "#bbf7d0")};
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${(props) => (props.type === "error" ? "#b91c1c" : "#166534")};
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

const ExpandButton = styled.button`
  width: 100%;
  padding: 0.5rem;
  background: none;
  border: none;
  color: #2563eb;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  transition: all 0.2s;

  &:hover {
    background: #eff6ff;
  }
`;

const PositionsList = styled.div`
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
`;

const PositionItem = styled.div`
  padding: 0.75rem;
  background: white;
  border-radius: 0.375rem;
  margin-bottom: 0.5rem;
  border: 1px solid #e5e7eb;
`;

const PositionTitle = styled.div`
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
`;

const PositionMeta = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
`;

const ElectionsManager = ({ onCreateNew, onEditElection }) => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [expandedCards, setExpandedCards] = useState({});

  useEffect(() => {
    fetchElections();
  }, []);

  const fetchElections = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("http://localhost:5001/api/elections", {
        credentials: "include",
      });

      if (!response.ok) throw new Error("Failed to fetch elections");

      const data = await response.json();
      setElections(data.elections || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleElectionStatus = async (electionId, currentStatus) => {
    try {
      const response = await fetch(
        `http://localhost:5001/api/elections/${electionId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ is_active: !currentStatus }),
        }
      );

      if (!response.ok) throw new Error("Failed to update election status");

      setSuccess(
        `Election ${!currentStatus ? "activated" : "deactivated"} successfully`
      );
      setTimeout(() => setSuccess(""), 3000);
      fetchElections();
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(""), 3000);
    }
  };

  const deleteElection = async (electionId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this election? This action cannot be undone."
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5001/api/elections/${electionId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (!response.ok) throw new Error("Failed to delete election");

      setSuccess("Election deleted successfully");
      setTimeout(() => setSuccess(""), 3000);
      fetchElections();
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(""), 3000);
    }
  };

  const toggleCardExpanded = (electionId) => {
    setExpandedCards((prev) => ({
      ...prev,
      [electionId]: !prev[electionId],
    }));
  };

  const filteredElections = elections.filter((election) => {
    const matchesSearch =
      election.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      election.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "active" && election.is_active) ||
      (filterStatus === "inactive" && !election.is_active);
    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Container>
      <Header>
        <Title>Elections Management</Title>
        <HeaderActions>
          <Button variant="outline" onClick={fetchElections}>
            <Filter size={18} />
            Refresh
          </Button>
          <Button variant="primary" onClick={onCreateNew}>
            <Plus size={18} />
            Create Election
          </Button>
        </HeaderActions>
      </Header>

      {error && (
        <Alert type="error">
          <AlertCircle size={20} />
          {error}
        </Alert>
      )}

      {success && (
        <Alert type="success">
          <AlertCircle size={20} />
          {success}
        </Alert>
      )}

      <FilterBar>
        <SearchInput>
          <SearchIcon size={18} />
          <Input
            type="text"
            placeholder="Search elections..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchInput>

        <Select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Elections</option>
          <option value="active">Active Only</option>
          <option value="inactive">Inactive Only</option>
        </Select>
      </FilterBar>

      {filteredElections.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>
            <Calendar size={32} color="#2563eb" />
          </EmptyStateIcon>
          <EmptyStateTitle>No Elections Found</EmptyStateTitle>
          <EmptyStateText>
            {searchTerm || filterStatus !== "all"
              ? "Try adjusting your search or filters"
              : "Get started by creating your first election"}
          </EmptyStateText>
          {!searchTerm && filterStatus === "all" && (
            <Button variant="primary" onClick={onCreateNew}>
              <Plus size={18} />
              Create First Election
            </Button>
          )}
        </EmptyState>
      ) : (
        <ElectionGrid>
          {filteredElections.map((election) => (
            <ElectionCard key={election.id}>
              <CardHeader>
                <CardTitle>
                  {election.title}
                  <StatusBadge active={election.is_active}>
                    {election.is_active ? "Active" : "Inactive"}
                  </StatusBadge>
                </CardTitle>
                <CardDescription>
                  {election.description || "No description provided"}
                </CardDescription>
              </CardHeader>

              <CardBody>
                <InfoRow>
                  <Calendar size={16} />
                  <div style={{ flex: 1 }}>
                    <InfoLabel>Start:</InfoLabel>
                    <InfoValue>{formatDate(election.start_date)}</InfoValue>
                  </div>
                </InfoRow>

                <InfoRow>
                  <Calendar size={16} />
                  <div style={{ flex: 1 }}>
                    <InfoLabel>End:</InfoLabel>
                    <InfoValue>{formatDate(election.end_date)}</InfoValue>
                  </div>
                </InfoRow>

                <StatsRow>
                  <StatItem>
                    <StatValue>{election.positions_count || 0}</StatValue>
                    <StatLabel>Positions</StatLabel>
                  </StatItem>
                  <StatItem>
                    <StatValue>{election.total_votes || 0}</StatValue>
                    <StatLabel>Total Votes</StatLabel>
                  </StatItem>
                </StatsRow>

                {expandedCards[election.id] && (
                  <PositionsList>
                    <InfoLabel style={{ marginBottom: "0.5rem" }}>
                      Positions:
                    </InfoLabel>
                    {election.positions && election.positions.length > 0 ? (
                      election.positions.map((position, idx) => (
                        <PositionItem key={idx}>
                          <PositionTitle>{position.title}</PositionTitle>
                          <PositionMeta>
                            {position.candidates?.length || 0} candidates • Max
                            selections: {position.max_candidates_to_select}
                          </PositionMeta>
                        </PositionItem>
                      ))
                    ) : (
                      <PositionMeta
                        style={{ padding: "0.5rem", textAlign: "center" }}
                      >
                        No positions created yet
                      </PositionMeta>
                    )}
                  </PositionsList>
                )}

                <ExpandButton onClick={() => toggleCardExpanded(election.id)}>
                  {expandedCards[election.id] ? (
                    <>
                      <ChevronUp size={16} />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown size={16} />
                      Show More
                    </>
                  )}
                </ExpandButton>
              </CardBody>

              <CardActions>
                <ActionButton
                  onClick={() =>
                    toggleElectionStatus(election.id, election.is_active)
                  }
                >
                  {election.is_active ? (
                    <ToggleLeft size={16} />
                  ) : (
                    <ToggleRight size={16} />
                  )}
                  {election.is_active ? "Deactivate" : "Activate"}
                </ActionButton>
                <ActionButton onClick={() => onEditElection?.(election)}>
                  <Edit size={16} />
                  Edit
                </ActionButton>
                <ActionButton
                  onClick={() =>
                    (window.location.href = `/elections/${election.id}`)
                  }
                >
                  <Eye size={16} />
                  View
                </ActionButton>
                <ActionButton
                  variant="danger"
                  onClick={() => deleteElection(election.id)}
                >
                  <Trash2 size={16} />
                </ActionButton>
              </CardActions>
            </ElectionCard>
          ))}
        </ElectionGrid>
      )}
    </Container>
  );
};

export default ElectionsManager;

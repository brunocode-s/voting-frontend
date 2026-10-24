import React from "react";
import styled from "styled-components";
import { Plus, AlertTriangle, TrendingUp, Eye, FileText } from "lucide-react";

const Container = styled.div`
  padding: 2rem;
  max-width: 1600px;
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

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const Subtitle = styled.p`
  color: #6b7280;
  font-size: 0.875rem;
`;

const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const QuickActionCard = styled.button`
  background: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 2px solid transparent;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s;

  &:hover {
    border-color: #667eea;
    transform: translateY(-2px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
`;

const ActionIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 0.5rem;
  background: #167eea;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 1rem;
`;

const ActionTitle = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
`;

const ActionDescription = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
`;

const StatisticsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const StatHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
`;

const StatIcon = styled.div`
  color: #9ca3af;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
`;

const StatChange = styled.div`
  font-size: 0.75rem;
  color: ${(props) => (props.$positive ? "#10b981" : "#ef4444")};
  margin-top: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const Section = styled.div`
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Thead = styled.thead`
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
`;

const Th = styled.th`
  padding: 0.75rem 1rem;
  text-align: left;
  font-size: 0.875rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const Tbody = styled.tbody``;

const Tr = styled.tr`
  border-bottom: 1px solid #e5e7eb;

  &:hover {
    background: #f9fafb;
  }
`;

const Td = styled.td`
  padding: 1rem;
  font-size: 0.875rem;
  color: #1f2937;
`;

const Badge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${(props) => {
    switch (props.$variant) {
      case "high":
        return "#fef2f2";
      case "medium":
        return "#fefce8";
      case "low":
        return "#f0fdf4";
      default:
        return "#f3f4f6";
    }
  }};
  color: ${(props) => {
    switch (props.$variant) {
      case "high":
        return "#b91c1c";
      case "medium":
        return "#92400e";
      case "low":
        return "#166534";
      default:
        return "#1f2937";
    }
  }};
`;

const EmptyState = styled.div`
  padding: 3rem;
  text-align: center;
  color: #6b7280;
`;

const AdminDashboard = ({
  statistics,
  results,
  flaggedActivities,
  onCreateElection,
  onManageElections,
}) => {
  return (
    <Container>
      <PageHeader>
        <Title>Election Monitoring Dashboard</Title>
        <Subtitle>Real-time fraud detection and analytics</Subtitle>
      </PageHeader>

      <QuickActions>
        <QuickActionCard onClick={onCreateElection}>
          <ActionIcon>
            <Plus size={24} />
          </ActionIcon>
          <ActionTitle>Create Election</ActionTitle>
          <ActionDescription>
            Start a new election with positions and candidates
          </ActionDescription>
        </QuickActionCard>

        <QuickActionCard onClick={onManageElections}>
          <ActionIcon>
            <FileText size={24} />
          </ActionIcon>
          <ActionTitle>Manage Elections</ActionTitle>
          <ActionDescription>View and edit all elections</ActionDescription>
        </QuickActionCard>

        <QuickActionCard>
          <ActionIcon>
            <AlertTriangle size={24} />
          </ActionIcon>
          <ActionTitle>Review Flags</ActionTitle>
          <ActionDescription>Check suspicious activities</ActionDescription>
        </QuickActionCard>

        <QuickActionCard>
          <ActionIcon>
            <Eye size={24} />
          </ActionIcon>
          <ActionTitle>Live Monitoring</ActionTitle>
          <ActionDescription>Real-time voting activity</ActionDescription>
        </QuickActionCard>
      </QuickActions>

      <StatisticsGrid>
        <StatCard>
          <StatHeader>
            <StatLabel>Total Votes Cast</StatLabel>
            <StatIcon>
              <TrendingUp size={20} />
            </StatIcon>
          </StatHeader>
          <StatValue>{statistics?.total_votes || 0}</StatValue>
          <StatChange $positive>↑ 12% from last hour</StatChange>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatLabel>Active Voters</StatLabel>
            <StatIcon>
              <TrendingUp size={20} />
            </StatIcon>
          </StatHeader>
          <StatValue>{statistics?.active_voters || 0}</StatValue>
          <StatChange $positive>↑ 8% from yesterday</StatChange>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatLabel>Flagged Activities</StatLabel>
            <StatIcon>
              <AlertTriangle size={20} />
            </StatIcon>
          </StatHeader>
          <StatValue>{statistics?.flagged_activities || 0}</StatValue>
          <StatChange>Monitoring</StatChange>
        </StatCard>
        <StatCard>
          <StatHeader>
            <StatLabel>Voter Turnout</StatLabel>
            <StatIcon>
              <TrendingUp size={20} />
            </StatIcon>
          </StatHeader>
          <StatValue>{statistics?.turnout_percentage || 0}%</StatValue>
          <StatChange $positive>↑ 5% from target</StatChange>
        </StatCard>
      </StatisticsGrid>

      <Section>
        <SectionTitle>Live Results</SectionTitle>
        {results && results.length > 0 ? (
          <Table>
            <Thead>
              <Tr>
                <Th>Candidate</Th>
                <Th>Party</Th>
                <Th>Position</Th>
                <Th>Votes</Th>
                <Th>Percentage</Th>
              </Tr>
            </Thead>
            <Tbody>
              {results.map((result, index) => (
                <Tr key={index}>
                  <Td>{result.candidate_name}</Td>
                  <Td>{result.party || "Independent"}</Td>
                  <Td>{result.position}</Td>
                  <Td>{result.vote_count}</Td>
                  <Td>{result.percentage}%</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        ) : (
          <EmptyState>No results available yet</EmptyState>
        )}
      </Section>

      <Section>
        <SectionTitle>Flagged Activities</SectionTitle>
        {flaggedActivities && flaggedActivities.length > 0 ? (
          <Table>
            <Thead>
              <Tr>
                <Th>Timestamp</Th>
                <Th>Activity Type</Th>
                <Th>Risk Level</Th>
                <Th>Description</Th>
                <Th>Status</Th>
              </Tr>
            </Thead>
            <Tbody>
              {flaggedActivities.map((activity, index) => (
                <Tr key={index}>
                  <Td>{new Date(activity.timestamp).toLocaleString()}</Td>
                  <Td>{activity.activity_type}</Td>
                  <Td>
                    <Badge $variant={activity.risk_level?.toLowerCase()}>
                      {activity.risk_level}
                    </Badge>
                  </Td>
                  <Td>{activity.description}</Td>
                  <Td>
                    <Badge $variant={activity.resolved ? "low" : "medium"}>
                      {activity.resolved ? "Resolved" : "Pending"}
                    </Badge>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        ) : (
          <EmptyState>No flagged activities</EmptyState>
        )}
      </Section>
    </Container>
  );
};

export default AdminDashboard;

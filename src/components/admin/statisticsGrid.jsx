import React from 'react';
import styled from 'styled-components';
import { Users, AlertTriangle, Activity, Shield } from 'lucide-react';

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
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
    font-weight: bold;
    color: ${props => props.color || '#1f2937'};
  }
`;

const StatisticsGrid = ({ statistics }) => {
  if (!statistics) return null;

  return (
    <StatsGrid>
      <StatCard>
        <StatInfo>
          <p>Total Votes</p>
          <p>{statistics.total_votes}</p>
        </StatInfo>
        <Users size={48} color="#3b82f6" />
      </StatCard>

      <StatCard>
        <StatInfo color="#dc2626">
          <p>Flagged Activities</p>
          <p>{statistics.flagged_activities}</p>
        </StatInfo>
        <AlertTriangle size={48} color="#ef4444" />
      </StatCard>

      <StatCard>
        <StatInfo color="#16a34a">
          <p>Detection Rate</p>
          <p>{statistics.detection_rate}%</p>
        </StatInfo>
        <Activity size={48} color="#22c55e" />
      </StatCard>

      <StatCard>
        <StatInfo color="#2563eb">
          <p>Voter Turnout</p>
          <p>{statistics.voter_turnout}%</p>
        </StatInfo>
        <Shield size={48} color="#3b82f6" />
      </StatCard>
    </StatsGrid>
  );
};

export default StatisticsGrid;
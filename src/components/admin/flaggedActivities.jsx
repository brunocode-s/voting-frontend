import React from 'react';
import styled from 'styled-components';
import { Eye } from 'lucide-react';

const DashboardCard = styled.div`
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ActivityCard = styled.div`
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 1rem;
`;

const ActivityHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
`;

const ActivityInfo = styled.div`
  p:first-child {
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.25rem;
  }
  
  p:last-child {
    font-size: 0.875rem;
    color: #6b7280;
  }
`;

const RiskBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  background: ${props => {
    switch(props.level) {
      case 'HIGH': return '#fef2f2';
      case 'MEDIUM': return '#fefce8';
      default: return '#f0fdf4';
    }
  }};
  color: ${props => {
    switch(props.level) {
      case 'HIGH': return '#dc2626';
      case 'MEDIUM': return '#ca8a04';
      default: return '#16a34a';
    }
  }};
`;

const ActivityDetails = styled.div`
  font-size: 0.875rem;
  
  p {
    color: #6b7280;
    margin-bottom: 0.25rem;
  }
  
  p.label {
    font-weight: 600;
    color: #374151;
    margin-top: 0.5rem;
  }
  
  ul {
    list-style-type: disc;
    padding-left: 1.5rem;
    margin-top: 0.25rem;
  }
  
  li {
    color: #6b7280;
  }
`;

const EmptyState = styled.p`
  text-align: center;
  color: #6b7280;
  padding: 2rem 0;
`;

const FlaggedActivities = ({ flaggedActivities }) => {
  return (
    <DashboardCard>
      <SectionTitle>
        <Eye size={24} />
        Flagged Activities
      </SectionTitle>
      {flaggedActivities.length === 0 ? (
        <EmptyState>No suspicious activities detected</EmptyState>
      ) : (
        <ActivityList>
          {flaggedActivities.map((activity) => (
            <ActivityCard key={activity.id}>
              <ActivityHeader>
                <ActivityInfo>
                  <p>Voter ID: {activity.voter_id}</p>
                  <p>{new Date(activity.timestamp).toLocaleString()}</p>
                </ActivityInfo>
                <RiskBadge level={activity.risk_level}>
                  {activity.risk_level} RISK
                </RiskBadge>
              </ActivityHeader>
              <ActivityDetails>
                <p style={{ fontWeight: 600, color: '#374151' }}>
                  Anomaly Score: {(activity.anomaly_score * 100).toFixed(1)}%
                </p>
                <p>IP: {activity.ip_address}</p>
                <p className="label">Detected Issues:</p>
                <ul>
                  {activity.reasons.map((reason, idx) => (
                    <li key={idx}>{reason}</li>
                  ))}
                </ul>
              </ActivityDetails>
            </ActivityCard>
          ))}
        </ActivityList>
      )}
    </DashboardCard>
  );
};

export default FlaggedActivities;
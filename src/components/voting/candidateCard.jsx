import React from 'react';
import styled from 'styled-components';
import { CheckCircle } from 'lucide-react';

const CardContainer = styled.div`
  border: 2px solid ${props => props.selected ? '#3b82f6' : '#e5e7eb'};
  background: ${props => props.selected ? '#eff6ff' : 'white'};
  border-radius: 0.75rem;
  padding: 1.5rem;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s;
  opacity: ${props => props.disabled ? '0.5' : '1'};
  
  &:hover {
    border-color: ${props => props.disabled ? '#e5e7eb' : '#93c5fd'};
    box-shadow: ${props => props.disabled ? 'none' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'};
  }
`;

const CardContent = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CandidateImage = styled.div`
  font-size: 4rem;
`;

const CandidateInfo = styled.div`
  flex: 1;
`;

const CandidateName = styled.h3`
  font-size: 1.25rem;
  font-weight: bold;
  color: #1f2937;
`;

const CandidateParty = styled.p`
  color: #6b7280;
`;

const CandidateCard = ({ candidate, selected, disabled, onClick }) => {
  return (
    <CardContainer
      selected={selected}
      disabled={disabled}
      onClick={onClick}
    >
      <CardContent>
        <CandidateImage>{candidate.image_url}</CandidateImage>
        <CandidateInfo>
          <CandidateName>{candidate.name}</CandidateName>
          <CandidateParty>{candidate.party}</CandidateParty>
        </CandidateInfo>
        {selected && (
          <CheckCircle size={32} color="#3b82f6" />
        )}
      </CardContent>
    </CardContainer>
  );
};

export default CandidateCard;
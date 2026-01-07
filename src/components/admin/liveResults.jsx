import React from 'react';
import styled from 'styled-components';
import { BarChart3 } from 'lucide-react';

const ResultsContainer = styled.div`
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 2rem;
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

const ResultItem = styled.div`
  margin-bottom: 1.5rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ResultHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  
  span:first-child {
    font-weight: 600;
    color: #374151;
  }
  
  span:last-child {
    color: #6b7280;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 0.75rem;
  background: #e5e7eb;
  border-radius: 9999px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: #2563eb;
  border-radius: 9999px;
  transition: width 0.5s ease;
  width: ${props => props.width}%;
`;

const LiveResults = ({ results }) => {
  if (!results) return null;

  return (
    <ResultsContainer>
      <SectionTitle>
        <BarChart3 size={24} />
        Live Results
      </SectionTitle>
      <div>
        {results.results.map((result) => (
          <ResultItem key={result.id}>
            <ResultHeader>
              <span>{result.name}</span>
              <span>{result.votes} votes ({result.percentage}%)</span>
            </ResultHeader>
            <ProgressBar>
              <ProgressFill width={result.percentage} />
            </ProgressBar>
          </ResultItem>
        ))}
      </div>
    </ResultsContainer>
  );
};

export default LiveResults;
import React from 'react';
import styled from 'styled-components';
import { CheckCircle } from 'lucide-react';
import { Title, Subtitle } from '../../styles/StyledComponents';

const SuccessContainer = styled.div`
  text-align: center;
  padding: 3rem 0;
`;

const SuccessIcon = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;
  color: #22c55e;
`;

const VoteSuccessMessage = () => {
  return (
    <SuccessContainer>
      <SuccessIcon>
        <CheckCircle size={80} />
      </SuccessIcon>
      <Title style={{ marginBottom: '0.5rem' }}>Vote Submitted Successfully!</Title>
      <Subtitle>Thank you for participating in the democratic process.</Subtitle>
    </SuccessContainer>
  );
};

export default VoteSuccessMessage;
import React from 'react';
import styled from 'styled-components';
import Sidebar from './sideBar';

const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f9fafb;
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 280px;
  transition: margin-left 0.3s ease;
  overflow-x: hidden;

  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const ContentWrapper = styled.div`
  padding: 2rem;
  max-width: 1600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 1rem;
    padding-top: 5rem; /* Account for mobile menu button */
  }
`;

const Layout = ({ children, user, onLogout }) => {
  return (
    <LayoutContainer>
      <Sidebar user={user} onLogout={onLogout} />
      <MainContent>
        <ContentWrapper>
          {children}
        </ContentWrapper>
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;
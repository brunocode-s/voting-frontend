import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { User, LogOut, Vote, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/authContext';

const NavBar = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
`;

const NavBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: #2563eb;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const NavButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${props => props.primary ? '#2563eb' : 'transparent'};
  color: ${props => props.primary ? 'white' : '#374151'};
  border: ${props => props.primary ? 'none' : '1px solid #d1d5db'};
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${props => props.primary ? '#1d4ed8' : '#f9fafb'};
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #f3f4f6;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  color: #374151;

  svg {
    width: 18px;
    height: 18px;
    color: #6b7280;
  }
`;

/**
 * Navigation Component for Voting Page
 * Shows: Vote | Profile | Logout
 */
export const VoterNav = () => {
  const navigate = useNavigate();
  const { currentUser, handleLogout } = useAuth();

  return (
    <NavBar>
      <NavBrand>
        <Vote size={24} />
        FUOYE Voting System
      </NavBrand>

      <NavLinks>
        <UserInfo>
          <User size={18} />
          {currentUser?.full_name}
        </UserInfo>

        <NavButton onClick={() => navigate('/vote')}>
          <Vote size={18} />
          Vote
        </NavButton>

        <NavButton onClick={() => navigate('/profile')}>
          <User size={18} />
          Profile
        </NavButton>

        <NavButton onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </NavButton>
      </NavLinks>
    </NavBar>
  );
};

/**
 * Navigation Component for Admin Dashboard
 * Shows: Dashboard | Elections | Profile | Logout
 */
export const AdminNav = () => {
  const navigate = useNavigate();
  const { currentUser, handleLogout } = useAuth();

  return (
    <NavBar>
      <NavBrand>
        <BarChart3 size={24} />
        Admin Dashboard
      </NavBrand>

      <NavLinks>
        <UserInfo>
          <User size={18} />
          {currentUser?.full_name}
        </UserInfo>

        <NavButton onClick={() => navigate('/dashboard')}>
          <BarChart3 size={18} />
          Dashboard
        </NavButton>

        <NavButton onClick={() => navigate('/elections')}>
          <Vote size={18} />
          Elections
        </NavButton>

        <NavButton onClick={() => navigate('/profile')}>
          <User size={18} />
          Profile
        </NavButton>

        <NavButton onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </NavButton>
      </NavLinks>
    </NavBar>
  );
};

/**
 * Simple Profile Navigation Button
 * Use this if you already have a nav bar and just need to add profile link
 */
export const ProfileNavButton = () => {
  const navigate = useNavigate();

  return (
    <NavButton onClick={() => navigate('/profile')}>
      <User size={18} />
      Profile
    </NavButton>
  );
};

// Export individual components
export default { VoterNav, AdminNav, ProfileNavButton };
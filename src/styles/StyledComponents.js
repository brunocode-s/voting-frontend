import styled from 'styled-components';
import { spin } from './animations';

export const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(to bottom right, #eff6ff, #e0e7ff);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
`;

export const Card = styled.div`
  background: white;
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  padding: 2rem;
  width: 100%;
  max-width: ${props => props.maxWidth || '28rem'};
`;

export const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: bold;
  color: #1f2937;
`;

export const Subtitle = styled.p`
  color: #6b7280;
  margin-top: 0.5rem;
`;

export const Alert = styled.div`
  margin-bottom: 1rem;
  padding: 0.75rem;
  background: ${props => props.type === 'error' ? '#fef2f2' : props.type === 'warning' ? '#fefce8' : '#f0fdf4'};
  border: 1px solid ${props => props.type === 'error' ? '#fecaca' : props.type === 'warning' ? '#fde68a' : '#bbf7d0'};
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.type === 'error' ? '#b91c1c' : props.type === 'warning' ? '#92400e' : '#166534'};
`;

export const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

export const Label = styled.label`
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.2s;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  &:disabled {
    background: #f3f4f6;
    cursor: not-allowed;
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 0.75rem 1rem;
  background: ${props => props.disabled ? '#9ca3af' : props.variant === 'secondary' ? 'transparent' : '#2563eb'};
  color: ${props => props.variant === 'secondary' ? '#2563eb' : 'white'};
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 1rem;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background 0.2s;
  
  &:hover {
    background: ${props => props.disabled ? '#9ca3af' : props.variant === 'secondary' ? 'transparent' : '#1d4ed8'};
    text-decoration: ${props => props.variant === 'secondary' ? 'underline' : 'none'};
  }
`;

export const SpinningIcon = styled.div`
  animation: ${spin} 1s linear infinite;
  display: flex;
  align-items: center;
`;

export const TextButton = styled.button`
  background: none;
  border: none;
  color: #2563eb;
  cursor: pointer;
  font-size: 0.875rem;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
  
  &:disabled {
    color: #9ca3af;
    cursor: not-allowed;
  }
`;

export const IconWrapper = styled.div`
  display: inline-block;
  padding: 0.75rem;
  background: #dbeafe;
  border-radius: 9999px;
  margin-bottom: 1rem;
`;

export const DemoBox = styled.div`
  margin-top: 1.5rem;
  padding: 1rem;
  background: #dbeafe;
  border-radius: 0.5rem;
  text-align: center;
`;

export const DemoText = styled.p`
  font-size: 0.75rem;
  color: #4b5563;
  line-height: 1.5;
  
  svg {
    display: inline;
    margin-right: 0.25rem;
    vertical-align: middle;
  }
`;

export const DashboardContainer = styled.div`
  min-height: 100vh;
  background: #f9fafb;
  padding: 1.5rem;
`;

export const MaxWidthContainer = styled.div`
  max-width: 80rem;
  margin: 0 auto;
`;
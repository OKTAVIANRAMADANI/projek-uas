'use client';
import styled, { css } from 'styled-components';

export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.2s ease-in-out;
  text-align: center;
  
  ${props => props.$variant === 'outline' ? css`
    background: transparent;
    border: 2px solid var(--color-primary-dark);
    color: var(--color-primary-dark);
    
    &:hover {
      background: var(--color-primary-dark);
      color: white;
    }
  ` : css`
    background: var(--color-primary);
    color: var(--color-text);
    border: 2px solid var(--color-primary);
    
    &:hover {
      background: var(--color-primary-dark);
      border-color: var(--color-primary-dark);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(244, 180, 0, 0.3);
    }
  `}

  ${props => props.$fullWidth && css`
    width: 100%;
  `}
`;

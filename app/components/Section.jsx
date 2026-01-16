'use client';
import styled from 'styled-components';

export const Section = styled.section`
  padding: 100px 0;
  background-color: ${props => props.$bg === 'alt' ? 'var(--color-bg-alt)' : 'var(--color-bg)'};
  position: relative;
  overflow: hidden;
`;

export const SectionSubtitle = styled.span`
  display: inline-block;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 0.75rem;
  position: relative;
  
  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 30px;
    height: 2px;
    background: var(--color-primary);
    transform: translateY(-50%);
  }
  
  &::before {
    left: -45px;
  }
  
  &::after {
    right: -45px;
  }
`;

export const SectionTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 700;
  color: var(--color-secondary);
  margin-bottom: 1rem;
  line-height: 1.2;
  
  span {
    background: var(--gradient-gold);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

export const SectionDescription = styled.p`
  font-size: 1.1rem;
  color: var(--color-text-light);
  max-width: 600px;
  line-height: 1.8;
  margin: 0 auto;
`;

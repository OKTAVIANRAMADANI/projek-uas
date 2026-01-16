'use client';
import styled, { keyframes } from 'styled-components';
import { Container } from './Container';
import { Section, SectionTitle, SectionSubtitle } from './Section';

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-top: 3rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.div`
  position: relative;
  background: white;
  padding: 2.5rem 2rem;
  border-radius: var(--radius-lg);
  text-align: center;
  box-shadow: var(--shadow-md);
  transition: all 0.4s ease;
  border: 1px solid transparent;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--gradient-gold);
    transform: scaleX(0);
    transition: transform 0.4s ease;
  }
  
  &:hover {
    transform: translateY(-12px);
    box-shadow: var(--shadow-xl);
    border-color: rgba(244, 180, 0, 0.2);
    
    &::before {
      transform: scaleX(1);
    }
  }
  
  &:hover .icon-wrapper {
    animation: ${float} 1s ease-in-out infinite;
  }
`;

const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  background: linear-gradient(135deg, rgba(244, 180, 0, 0.15), rgba(244, 180, 0, 0.05));
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  transition: all 0.3s ease;
`;

const Title = styled.h3`
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
  color: var(--color-secondary);
`;

const Description = styled.p`
  color: var(--color-text-light);
  font-size: 0.95rem;
  line-height: 1.7;
`;

const features = [
  {
    icon: '🌱',
    title: 'Higienis & Alami',
    desc: 'Bahan kedelai 100% alami tanpa pengawet buatan berbahaya.'
  },
  {
    icon: '🏭',
    title: 'Produksi Harian',
    desc: 'Dibuat segar setiap pagi untuk menjaga kualitas terbaik.'
  },
  {
    icon: '📊',
    title: 'Stok Real-Time',
    desc: 'Cek ketersediaan tahu langsung dari website kami.'
  },
  {
    icon: '💳',
    title: 'Bayar Online',
    desc: 'Mudah dan aman dengan berbagai metode pembayaran.'
  }
];

const HeaderWrapper = styled.div`
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
`;

export default function Features() {
  return (
    <Section $bg="alt">
      <Container>
        <HeaderWrapper>
          <SectionSubtitle>Mengapa Kami</SectionSubtitle>
          <SectionTitle>Keunggulan TahuKu</SectionTitle>
        </HeaderWrapper>
        <FeaturesGrid>
          {features.map((f, index) => (
            <FeatureCard key={index}>
              <IconWrapper className="icon-wrapper">{f.icon}</IconWrapper>
              <Title>{f.title}</Title>
              <Description>{f.desc}</Description>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </Container>
    </Section>
  );
}

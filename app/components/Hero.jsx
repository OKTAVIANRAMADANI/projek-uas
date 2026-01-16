'use client';
import styled, { keyframes } from 'styled-components';
import { Container } from './Container';

const float = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(2deg); }
`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(244, 180, 0, 0.4); }
  50% { box-shadow: 0 0 0 20px rgba(244, 180, 0, 0); }
`;

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(60px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const gradientMove = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 120px 0 80px;
  overflow: hidden;
  background: linear-gradient(135deg, #fefefe 0%, #fff9e6 50%, #fef3c7 100%);
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 80%;
    height: 140%;
    background: radial-gradient(circle, rgba(244, 180, 0, 0.08) 0%, transparent 70%);
    pointer-events: none;
  }
`;

const HeroContainer = styled(Container)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 3rem;
  }
`;

const ContentWrapper = styled.div`
  z-index: 2;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: linear-gradient(135deg, rgba(244, 180, 0, 0.15), rgba(244, 180, 0, 0.05));
  border: 1px solid rgba(244, 180, 0, 0.3);
  color: var(--color-primary-dark);
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  backdrop-filter: blur(10px);
  opacity: 0;
  animation: ${fadeInUp} 0.8s ease forwards;
  
  &::before {
    content: '✨';
    font-size: 1rem;
  }
`;

const Title = styled.h1`
  font-size: clamp(2.8rem, 5vw, 4.5rem);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  color: var(--color-secondary);
  opacity: 0;
  animation: ${fadeInUp} 0.8s ease 0.2s forwards;

  .highlight {
    position: relative;
    display: inline-block;
    background: linear-gradient(135deg, #F4B400 0%, #FFD54F 50%, #C79100 100%);
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: ${gradientMove} 3s ease infinite;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 5px;
      left: 0;
      width: 100%;
      height: 12px;
      background: rgba(244, 180, 0, 0.2);
      z-index: -1;
      transform: skewX(-5deg);
      border-radius: 4px;
    }
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: var(--color-text-light);
  margin-bottom: 2.5rem;
  line-height: 1.8;
  max-width: 500px;
  opacity: 0;
  animation: ${fadeInUp} 0.8s ease 0.4s forwards;
  
  @media (max-width: 968px) {
    margin-left: auto;
    margin-right: auto;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  opacity: 0;
  animation: ${fadeInUp} 0.8s ease 0.6s forwards;
  
  @media (max-width: 968px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 18px 36px;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--color-secondary);
  background: var(--gradient-gold);
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-gold);
  transition: all 0.3s ease;
  animation: ${pulse} 2s ease infinite;
  
  &:hover {
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 20px 50px rgba(244, 180, 0, 0.4);
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 18px 36px;
  font-weight: 600;
  font-size: 1.05rem;
  color: var(--color-secondary);
  background: transparent;
  border: 2px solid var(--color-secondary);
  border-radius: var(--radius-full);
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--color-secondary);
    color: white;
    transform: translateY(-4px);
    box-shadow: 0 15px 40px rgba(26, 26, 46, 0.2);
  }
`;

const VisualWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  animation: ${slideInRight} 1s ease 0.4s forwards;

  @media (max-width: 968px) {
    order: -1;
    max-width: 450px;
    margin: 0 auto;
  }
`;

const MainCard = styled.div`
  position: relative;
  width: 100%;
  max-width: 480px;
  aspect-ratio: 4/5;
  background: linear-gradient(145deg, #ffffff, #f5f5f5);
  border-radius: var(--radius-xl);
  padding: 20px;
  box-shadow: var(--shadow-xl);
  animation: ${float} 6s ease-in-out infinite;
  
  &::before {
    content: '';
    position: absolute;
    inset: -3px;
    background: var(--gradient-gold);
    border-radius: calc(var(--radius-xl) + 3px);
    z-index: -1;
    opacity: 0.6;
  }
`;

const MainImage = styled.div`
  width: 100%;
  height: 100%;
  background-image: url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop');
  background-size: cover;
  background-position: center;
  border-radius: calc(var(--radius-xl) - 8px);
`;

const FloatingCard = styled.div`
  position: absolute;
  background: white;
  border-radius: var(--radius-lg);
  padding: 16px 20px;
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(10px);
  animation: ${float} 5s ease-in-out infinite;
  animation-delay: ${props => props.$delay || '0s'};
  
  &.stats {
    bottom: 20px;
    left: -40px;
    display: flex;
    align-items: center;
    gap: 12px;
    
    @media (max-width: 968px) {
      left: -10px;
      bottom: 10px;
    }
  }
  
  &.quality {
    top: 40px;
    right: -30px;
    
    @media (max-width: 968px) {
      right: -10px;
      top: 20px;
    }
  }
`;

const StatIcon = styled.div`
  width: 48px;
  height: 48px;
  background: var(--gradient-gold);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
`;

const StatContent = styled.div`
  .number {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--color-secondary);
    line-height: 1;
  }
  
  .label {
    font-size: 0.85rem;
    color: var(--color-text-light);
    margin-top: 2px;
  }
`;

const QualityBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  
  .icon {
    font-size: 1.5rem;
  }
  
  .text {
    font-weight: 700;
    color: var(--color-secondary);
    font-size: 0.95rem;
  }
`;

export default function Hero() {
  return (
    <HeroSection id="home">
      <HeroContainer>
        <ContentWrapper>
          <Badge>Kualitas Terbaik Sejak 2010</Badge>
          <Title>
            Kelezatan Tahu<br />
            <span className="highlight">Asli & Segar</span>
          </Title>
          <Subtitle>
            Rasakan tekstur lembut dan rasa gurih alami dari tahu pilihan.
            Diproses higienis setiap pagi untuk menjaga kualitas nutrisi terbaik
            bagi keluarga Anda.
          </Subtitle>
          <ButtonGroup>
            <PrimaryButton href="/dashboard">
              Pesan Sekarang
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </PrimaryButton>
            <SecondaryButton href="#stock">
              Cek Stok Hari Ini
            </SecondaryButton>
          </ButtonGroup>
        </ContentWrapper>

        <VisualWrapper>
          <MainCard>
            <MainImage />
          </MainCard>

          <FloatingCard className="stats" $delay="0.5s">
            <StatIcon>📦</StatIcon>
            <StatContent>
              <div className="number">10,000+</div>
              <div className="label">Pcs Terjual/Hari</div>
            </StatContent>
          </FloatingCard>

          <FloatingCard className="quality" $delay="1s">
            <QualityBadge>
              <span className="icon">🌿</span>
              <span className="text">100% Alami</span>
            </QualityBadge>
          </FloatingCard>
        </VisualWrapper>
      </HeroContainer>
    </HeroSection>
  );
}

'use client';
import styled, { keyframes } from 'styled-components';
import { Container } from './Container';
import { ButtonVariant } from 'ultima-ui';

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const CTASection = styled.section`
  position: relative;
  padding: 100px 0;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  text-align: center;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 80%, rgba(244, 180, 0, 0.15) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(244, 180, 0, 0.1) 0%, transparent 40%);
    pointer-events: none;
  }
`;

const CTAContainer = styled(Container)`
  position: relative;
  z-index: 1;
`;

const Title = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  color: white;
  margin-bottom: 1rem;
  
  span {
    background: var(--gradient-gold);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const Subtitle = styled.p`
  font-size: 1.15rem;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 2.5rem;
  max-width: 550px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.8;
`;

const ButtonWrapper = styled.div`
  display: inline-flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 18px 40px;
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--color-secondary);
  background: var(--gradient-gold);
  background-size: 200% auto;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-gold);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 50px rgba(244, 180, 0, 0.4);
    animation: ${shimmer} 1.5s linear infinite;
  }
`;

const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 18px 40px;
  font-weight: 600;
  font-size: 1.1rem;
  color: white;
  background: transparent;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: var(--radius-full);
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-4px);
  }
`;

const FloatingEmoji = styled.div`
  position: absolute;
  font-size: 3rem;
  opacity: 0.15;
  animation: ${float} 4s ease-in-out infinite;
  
  &.left {
    left: 10%;
    top: 30%;
    animation-delay: 0s;
  }
  
  &.right {
    right: 10%;
    bottom: 30%;
    animation-delay: 1s;
  }
`;

export default function CTA() {
  return (
    <CTASection id="order">
      <FloatingEmoji className="left">🥢</FloatingEmoji>
      <FloatingEmoji className="right">🍜</FloatingEmoji>

      <CTAContainer>
        <Title>
          Siap Merasakan <span>Kelezatan TahuKu</span>?
        </Title>
        <Subtitle>
          Jangan sampai kehabisan! Pesan sekarang untuk kebutuhan harian
          atau usaha kuliner Anda. Pengiriman cepat dalam 2 jam.
        </Subtitle>
        <ButtonWrapper>
          <PrimaryBtn href="#">
            Pesan & Bayar Online
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </PrimaryBtn>
          <SecondaryBtn href="https://wa.me/6281234567890" target="_blank">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat WhatsApp
          </SecondaryBtn>
        </ButtonWrapper>
      </CTAContainer>
    </CTASection>
  );
}

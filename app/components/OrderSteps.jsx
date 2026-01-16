'use client';
import styled from 'styled-components';
import { Container } from './Container';
import { Section, SectionTitle, SectionSubtitle } from './Section';

const HeaderWrapper = styled.div`
  text-align: center;
  max-width: 600px;
  margin: 0 auto 3rem;
`;

const StepsWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  position: relative;
  
  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Connector = styled.div`
  position: absolute;
  top: 55px;
  left: 15%;
  right: 15%;
  height: 3px;
  background: linear-gradient(90deg, 
    var(--color-primary) 0%, 
    var(--color-primary-light) 50%, 
    var(--color-primary) 100%
  );
  z-index: 0;
  
  @media (max-width: 968px) {
    display: none;
  }
`;

const StepCard = styled.div`
  position: relative;
  background: white;
  padding: 2.5rem 1.5rem;
  border-radius: var(--radius-lg);
  text-align: center;
  z-index: 1;
  box-shadow: var(--shadow-md);
  transition: all 0.4s ease;
  border: 1px solid transparent;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow-xl);
    border-color: rgba(244, 180, 0, 0.3);
  }
`;

const StepNumber = styled.div`
  width: 60px;
  height: 60px;
  background: var(--gradient-gold);
  color: var(--color-secondary);
  font-weight: 800;
  font-size: 1.5rem;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  box-shadow: var(--shadow-gold);
  transition: all 0.3s ease;
  
  ${StepCard}:hover & {
    transform: scale(1.1) rotate(5deg);
  }
`;

const StepTitle = styled.h4`
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  color: var(--color-secondary);
  margin-bottom: 0.75rem;
`;

const StepDescription = styled.p`
  font-size: 0.95rem;
  color: var(--color-text-light);
  line-height: 1.7;
`;

const steps = [
  { id: 1, title: 'Pilih Produk', desc: 'Pilih tahu yang Anda inginkan dari katalog produk kami.' },
  { id: 2, title: 'Isi Detail', desc: 'Tentukan jumlah dan jadwal pengambilan/pengiriman.' },
  { id: 3, title: 'Bayar Online', desc: 'Lakukan pembayaran via Transfer atau E-Wallet.' },
  { id: 4, title: 'Selesai', desc: 'Pesanan diproses dan siap dikirim/diambil.' }
];

export default function OrderSteps() {
  return (
    <Section $bg="alt">
      <Container>
        <HeaderWrapper>
          <SectionSubtitle>Mudah & Cepat</SectionSubtitle>
          <SectionTitle>Cara <span>Pemesanan</span></SectionTitle>
        </HeaderWrapper>

        <StepsWrapper>
          <Connector />
          {steps.map(step => (
            <StepCard key={step.id}>
              <StepNumber>{step.id}</StepNumber>
              <StepTitle>{step.title}</StepTitle>
              <StepDescription>{step.desc}</StepDescription>
            </StepCard>
          ))}
        </StepsWrapper>
      </Container>
    </Section>
  );
}

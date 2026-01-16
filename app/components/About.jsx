'use client';
import styled, { keyframes } from 'styled-components';
import { Container } from './Container';
import { Section, SectionTitle, SectionSubtitle } from './Section';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  
  @media (max-width: 968px) {
    order: -1;
    max-width: 500px;
    margin: 0 auto;
  }
`;

const ImageCard = styled.div`
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-xl);
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, transparent 50%, rgba(244, 180, 0, 0.1) 100%);
    z-index: 1;
  }
`;

const Image = styled.div`
  width: 100%;
  height: 450px;
  background-image: url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800&auto=format&fit=crop');
  background-size: cover;
  background-position: center;
  transition: transform 0.5s ease;
  
  ${ImageCard}:hover & {
    transform: scale(1.05);
  }
`;

const ExperienceCard = styled.div`
  position: absolute;
  bottom: -30px;
  right: -30px;
  background: white;
  padding: 24px 32px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  text-align: center;
  z-index: 2;
  
  @media (max-width: 968px) {
    right: 20px;
    bottom: -20px;
    padding: 16px 24px;
  }
  
  .number {
    font-family: 'Playfair Display', serif;
    font-size: 2.5rem;
    font-weight: 800;
    background: var(--gradient-gold);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;
  }
  
  .label {
    font-size: 0.9rem;
    color: var(--color-text-light);
    margin-top: 4px;
  }
`;

const Content = styled.div`
  h3 {
    font-family: 'Playfair Display', serif;
    font-size: 1.8rem;
    color: var(--color-secondary);
    margin-bottom: 1.5rem;
    
    span {
      color: var(--color-primary-dark);
    }
  }
  
  p {
    font-size: 1.05rem;
    color: var(--color-text-light);
    line-height: 1.9;
    margin-bottom: 1.5rem;
  }
`;

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 16px 20px;
  background: linear-gradient(135deg, rgba(244, 180, 0, 0.08), transparent);
  border-radius: var(--radius-md);
  border-left: 4px solid var(--color-primary);
  transition: all 0.3s ease;
  
  &:hover {
    background: linear-gradient(135deg, rgba(244, 180, 0, 0.15), transparent);
    transform: translateX(8px);
  }
  
  .icon {
    width: 44px;
    height: 44px;
    background: var(--gradient-gold);
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
    flex-shrink: 0;
  }
  
  .text {
    font-weight: 600;
    color: var(--color-secondary);
    font-size: 0.95rem;
  }
`;

const features = [
  { icon: '🌱', text: 'Bahan kedelai 100% organik pilihan' },
  { icon: '🏭', text: 'Proses produksi modern & higienis' },
  { icon: '🚚', text: 'Pengiriman cepat dalam 2 jam' },
];

export default function About() {
  return (
    <Section id="about">
      <Container>
        <Grid>
          <ImageWrapper>
            <ImageCard>
              <Image />
            </ImageCard>
            <ExperienceCard>
              <div className="number">14+</div>
              <div className="label">Tahun Pengalaman</div>
            </ExperienceCard>
          </ImageWrapper>

          <Content>
            <SectionSubtitle>Tentang Kami</SectionSubtitle>
            <h3>Dedikasi untuk <span>Kualitas</span> Terbaik</h3>
            <p>
              TahuKu adalah UMKM pabrik tahu lokal yang berdiri sejak tahun 2010.
              Kami berkomitmen untuk menyediakan produk tahu berkualitas tinggi yang
              diproses secara higienis menggunakan kedelai pilihan terbaik.
            </p>
            <p>
              Setiap harinya, kami memproduksi ribuan potong tahu segar tanpa bahan
              pengawet berbahaya. Dengan menggabungkan resep tradisional dan teknologi
              modern, kami menjamin rasa yang autentik dan tekstur yang sempurna.
            </p>

            <FeatureList>
              {features.map((feature, idx) => (
                <FeatureItem key={idx}>
                  <div className="icon">{feature.icon}</div>
                  <div className="text">{feature.text}</div>
                </FeatureItem>
              ))}
            </FeatureList>
          </Content>
        </Grid>
      </Container>
    </Section>
  );
}

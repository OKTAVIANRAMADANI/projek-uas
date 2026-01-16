'use client';
import styled from 'styled-components';
import { Container } from './Container';
import { Section, SectionTitle, SectionSubtitle } from './Section';
import { ButtonVariant } from 'ultima-ui';
import { CardVariant } from 'styled-danz-ui';

const HeaderWrapper = styled.div`
  text-align: center;
  max-width: 600px;
  margin: 0 auto 3rem;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  background: #111827; /* Rich dark color */
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08); /* Subtle border */
  transition: all 0.4s ease;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
  color: #F3F4F6; /* Ensure text inside is light/white on dark bg */

  &:hover {
    transform: translateY(-8px);
    border-color: rgba(244, 180, 0, 0.5); /* Gold accent on hover */
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
  }

  /* Force override potential global styles for inner elements */
  h3, h4, p, span, div {
    color: inherit;
  }
  
  /* Reset for specific elements we want to control manually */
  .badge { color: initial; }
`;

const CardFooter = styled.div`
  padding: 1.5rem;
  background: #111827; /* Same seamless dark bg */
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-top: -1px; /* Ensure no gap */
  z-index: 2;
`;

const PriceRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Price = styled.div`
  font-size: 1.4rem;
  font-weight: 800;
  color: #FCD34D; /* Bright Gold/Amber-300 for high contrast on dark bg */
  display: flex;
  align-items: baseline;
  gap: 4px;
  
  span {
    font-size: 0.9rem;
    font-weight: 500;
    color: #E5E7EB; /* Gray-200 Light Gray */
  }
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  
  background: ${props => {
        switch (props.$status) {
            case 'Tersedia': return 'rgba(16, 185, 129, 0.15)';
            case 'Terbatas': return 'rgba(245, 158, 11, 0.15)';
            case 'Habis': return 'rgba(239, 68, 68, 0.15)';
            default: return 'rgba(107, 114, 128, 0.15)';
        }
    }};
  
  color: ${props => {
        switch (props.$status) {
            case 'Tersedia': return '#34d399';
            case 'Terbatas': return '#fbbf24';
            case 'Habis': return '#f87171';
            default: return '#9ca3af';
        }
    }};
  
  border: 1px solid ${props => {
        switch (props.$status) {
            case 'Tersedia': return 'rgba(16, 185, 129, 0.2)';
            case 'Terbatas': return 'rgba(245, 158, 11, 0.2)';
            case 'Habis': return 'rgba(239, 68, 68, 0.2)';
            default: return 'rgba(107, 114, 128, 0.2)';
        }
    }};
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const Divider = styled.div`
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: 0.5rem 0;
`;

const products = [
    {
        id: 1,
        name: 'Tahu Putih Premium',
        description: 'Tekstur lembut dan padat, cocok untuk goreng atau sup.',
        price: 5000,
        unit: 'bungkus',
        status: 'Tersedia',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600'
    },
    {
        id: 2,
        name: 'Tahu Kuning Bandung',
        description: 'Aroma khas kunyit alami, gurih tanpa perlu dibumbui lagi.',
        price: 6000,
        unit: 'bungkus',
        status: 'Terbatas',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600'
    },
    {
        id: 3,
        name: 'Tahu Goreng Segitiga',
        description: 'Renyah di luar, lembut di dalam. Siap santap langsung.',
        price: 500,
        unit: 'pcs',
        status: 'Tersedia',
        image: 'https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?w=600'
    },
    {
        id: 4,
        name: 'Tahu Sutra (Silken)',
        description: 'Sangat lembut, melting di mulut. Premium quality.',
        price: 7000,
        unit: 'boks',
        status: 'Habis',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600'
    }
];

const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};

export default function Products() {
    return (
        <Section id="products" $bg="alt">
            <Container>
                <HeaderWrapper>
                    <SectionSubtitle>Produk Kami</SectionSubtitle>
                    <SectionTitle>Pilihan Tahu <span>Terbaik</span></SectionTitle>
                </HeaderWrapper>

                <ProductGrid>
                    {products.map(product => (
                        <CardWrapper key={product.id}>
                            {/* CardVariant rendering top part */}
                            <div style={{ flex: 1 }}>
                                <CardVariant
                                    variant="dark"
                                    image={product.image}
                                    title={product.name}
                                    description={product.description}
                                    price=""
                                    rating=""
                                // We override styles indirectly via wrapper, assuming CardVariant is transparent/dark
                                />
                            </div>

                            {/* Custom Footer rendering seamless bottom part */}
                            <CardFooter>
                                <PriceRow>
                                    <Price>
                                        {formatRupiah(product.price)} <span>/ {product.unit}</span>
                                    </Price>
                                    <Badge $status={product.status}>{product.status}</Badge>
                                </PriceRow>

                                <ButtonRow>
                                    <a href="/dashboard" style={{ flex: 1, textDecoration: 'none', pointerEvents: product.status === 'Habis' ? 'none' : 'auto' }}>
                                        <ButtonVariant
                                            variant="primary"
                                            fullWidth
                                            disabled={product.status === 'Habis'}
                                            style={{ borderRadius: '8px', fontWeight: '600', width: '100%' }}
                                        >
                                            {product.status === 'Habis' ? 'Stok Habis' : 'Pesan'}
                                        </ButtonVariant>
                                    </a>
                                    {product.status !== 'Habis' && (
                                        <ButtonVariant
                                            variant="outline"
                                            style={{ width: 'auto', padding: '0 12px', borderRadius: '8px' }}
                                        >
                                            🛒
                                        </ButtonVariant>
                                    )}
                                </ButtonRow>
                            </CardFooter>
                        </CardWrapper>
                    ))}
                </ProductGrid>
            </Container>
        </Section>
    );
}

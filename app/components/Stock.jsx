'use client';
import styled, { keyframes } from 'styled-components';
import { Container } from './Container';
import { Section, SectionTitle, SectionSubtitle } from './Section';

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const HeaderWrapper = styled.div`
  text-align: center;
  max-width: 600px;
  margin: 0 auto 3rem;
`;

const StockContainer = styled.div`
  background: white;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
`;

const TableWrapper = styled.div`
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 20px 24px;
    text-align: left;
  }
  
  th {
    font-weight: 600;
    font-size: 0.85rem;
    color: var(--color-text-light);
    text-transform: uppercase;
    letter-spacing: 1px;
    background: linear-gradient(135deg, #f8f9fa, #f1f3f4);
    border-bottom: 2px solid rgba(244, 180, 0, 0.2);
  }
  
  td {
    border-bottom: 1px solid #f0f0f0;
    vertical-align: middle;
  }
  
  tbody tr {
    transition: all 0.3s ease;
    
    &:hover {
      background: linear-gradient(135deg, rgba(244, 180, 0, 0.05), transparent);
    }
    
    &:last-child td {
      border-bottom: none;
    }
  }
`;

const ProductName = styled.div`
  font-weight: 600;
  color: var(--color-secondary);
  font-size: 1rem;
`;

const StockAmount = styled.div`
  font-weight: 700;
  font-size: 1.1rem;
  
  background: ${props => {
    if (props.$count > 50) return 'linear-gradient(135deg, #28a745, #20c997)';
    if (props.$count > 0) return 'linear-gradient(135deg, #ffc107, #fd7e14)';
    return 'linear-gradient(135deg, #dc3545, #e83e8c)';
  }};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: 0.85rem;
  
  background: ${props => {
    if (props.$count > 50) return 'rgba(40, 167, 69, 0.1)';
    if (props.$count > 0) return 'rgba(255, 193, 7, 0.15)';
    return 'rgba(220, 53, 69, 0.1)';
  }};
  
  color: ${props => {
    if (props.$count > 50) return '#28a745';
    if (props.$count > 0) return '#e67e00';
    return '#dc3545';
  }};
  
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
    animation: ${props => props.$count === 0 ? 'none' : pulse} 2s ease-in-out infinite;
  }
`;

const UpdateInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background: linear-gradient(135deg, rgba(244, 180, 0, 0.08), transparent);
  border-top: 1px solid rgba(244, 180, 0, 0.1);
  
  @media (max-width: 600px) {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
`;

const UpdateText = styled.span`
  font-size: 0.9rem;
  color: var(--color-text-light);
  
  strong {
    color: var(--color-primary-dark);
  }
`;

const LiveIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #28a745;
  
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #28a745;
    animation: ${pulse} 1.5s ease-in-out infinite;
  }
`;

const mockStock = [
  { name: 'Tahu Putih Premium', stock: 120, unit: 'Bungkus' },
  { name: 'Tahu Kuning Bandung', stock: 45, unit: 'Bungkus' },
  { name: 'Tahu Goreng Segitiga', stock: 500, unit: 'Pcs' },
  { name: 'Tahu Mentah Sutra', stock: 0, unit: 'Boks' },
];

export default function Stock() {
  return (
    <Section id="stock">
      <Container>
        <HeaderWrapper>
          <SectionSubtitle>Ketersediaan</SectionSubtitle>
          <SectionTitle>Info Stok <span>Hari Ini</span></SectionTitle>
        </HeaderWrapper>

        <StockContainer>
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <th>Nama Produk</th>
                  <th>Stok Tersedia</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {mockStock.map((item, idx) => (
                  <tr key={idx}>
                    <td>
                      <ProductName>{item.name}</ProductName>
                    </td>
                    <td>
                      <StockAmount $count={item.stock}>
                        {item.stock} {item.unit}
                      </StockAmount>
                    </td>
                    <td>
                      <StatusBadge $count={item.stock}>
                        {item.stock > 50 ? 'Tersedia' : item.stock > 0 ? 'Terbatas' : 'Habis'}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </TableWrapper>

          <UpdateInfo>
            <UpdateText>
              Update terakhir: <strong>1 menit yang lalu</strong>
            </UpdateText>
            <LiveIndicator>Live Update</LiveIndicator>
          </UpdateInfo>
        </StockContainer>
      </Container>
    </Section>
  );
}

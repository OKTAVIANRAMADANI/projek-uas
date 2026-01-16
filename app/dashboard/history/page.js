'use client';
import styled from 'styled-components';

const PageTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #1e293b;
`;

const HistoryCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 1.25rem;
    text-align: left;
    border-bottom: 1px solid #f1f5f9;
  }
  
  th {
    background: #f8fafc;
    font-weight: 600;
    color: #475569;
    font-size: 0.9rem;
    text-transform: uppercase;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
  
  tr:hover {
    background: #f8fafc;
  }
`;

const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 99px;
  font-size: 0.85rem;
  font-weight: 600;
  
  ${props => props.$status === 'sukses' && `
    background: #dcfce7;
    color: #166534;
  `}
  
  ${props => props.$status === 'pending' && `
    background: #fef9c3;
    color: #854d0e;
  `}
  
  ${props => props.$status === 'batal' && `
    background: #fee2e2;
    color: #991b1b;
  `}
`;

const mockHistory = [
    { id: '#THK-8821', date: '14 Jan 2026', items: 'Tahu Putih (10)', total: 'Rp 50.000', status: 'pending' },
    { id: '#THK-8819', date: '12 Jan 2026', items: 'Tahu Kuning (5)', total: 'Rp 30.000', status: 'sukses' },
    { id: '#THK-8720', date: '05 Jan 2026', items: 'Tahu Goreng (50)', total: 'Rp 25.000', status: 'sukses' },
    { id: '#THK-8902', date: '01 Jan 2026', items: 'Tahu Kuning (20)', total: 'Rp 120.000', status: 'batal' },
];

export default function HistoryPage() {
    return (
        <div>
            <PageTitle>Riwayat Pesanan</PageTitle>

            <HistoryCard>
                <div style={{ overflowX: 'auto' }}>
                    <Table>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Tanggal</th>
                                <th>Item</th>
                                <th>Total</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockHistory.map((order) => (
                                <tr key={order.id}>
                                    <td style={{ fontWeight: '600', color: '#1e293b' }}>{order.id}</td>
                                    <td>{order.date}</td>
                                    <td>{order.items}</td>
                                    <td style={{ fontWeight: '600' }}>{order.total}</td>
                                    <td>
                                        <StatusBadge $status={order.status}>
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </StatusBadge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            </HistoryCard>
        </div>
    );
}

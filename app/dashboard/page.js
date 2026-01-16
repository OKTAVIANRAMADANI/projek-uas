'use client';
import styled from 'styled-components';

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #1e293b;
`;

const Card = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const WelcomeText = styled.p`
  font-size: 1.1rem;
  color: #64748b;
  line-height: 1.6;
`;

export default function DashboardPage() {
    return (
        <div>
            <Title>Selamat Datang di TahuKu Dashboard</Title>

            <Card>
                <WelcomeText>
                    Halo! Silakan pilih menu <strong>"Pesanan Baru"</strong> di samping untuk mulai memesan tahu segar kami.
                    Di sini Anda juga dapat melihat status pesanan terbaru dan riwayat transaksi Anda.
                </WelcomeText>
            </Card>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <Card>
                    <h3 style={{ marginBottom: '0.5rem', color: '#0F172A' }}>Status Pesanan</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#F59E0B' }}>Sedang Proses</div>
                    <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#64748b' }}>Order ID: #THK-8821</p>
                </Card>

                <Card>
                    <h3 style={{ marginBottom: '0.5rem', color: '#0F172A' }}>Total Pengeluaran</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10B981' }}>Rp 150.000</div>
                    <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#64748b' }}>Bulan Ini</p>
                </Card>
            </div>
        </div>
    );
}

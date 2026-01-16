'use client';
import styled from 'styled-components';
import { ButtonVariant } from 'ultima-ui';

const PageTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #1e293b;
`;

const FormCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  max-width: 800px;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: #475569;
  }
  
  input, select, textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    font-size: 1rem;
    transition: all 0.2s;
    
    &:focus {
      outline: none;
      border-color: #F59E0B;
      box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1);
    }
  }
`;

const productOptions = [
    { id: 1, name: 'Tahu Putih Premium', price: 5000 },
    { id: 2, name: 'Tahu Kuning Bandung', price: 6000 },
    { id: 3, name: 'Tahu Goreng Segitiga', price: 500 },
];

export default function OrderPage() {
    return (
        <div>
            <PageTitle>Buat Pesanan Baru</PageTitle>

            <FormCard>
                <FormGroup>
                    <label>Pilih Produk</label>
                    <select>
                        <option value="">-- Pilih Tahu --</option>
                        {productOptions.map(p => (
                            <option key={p.id} value={p.id}>
                                {p.name} - Rp {p.price}
                            </option>
                        ))}
                    </select>
                </FormGroup>

                <FormGroup>
                    <label>Jumlah Pesanan (Bungkus/Pcs)</label>
                    <input type="number" min="1" placeholder="Masukkan jumlah..." />
                </FormGroup>

                <FormGroup>
                    <label>Catatan Tambahan (Opsional)</label>
                    <textarea rows="3" placeholder="Contoh: Tolong dibungkus rapi..."></textarea>
                </FormGroup>

                <FormGroup>
                    <label>Alamat Pengiriman</label>
                    <textarea rows="3" placeholder="Alamat lengkap penerima..."></textarea>
                </FormGroup>

                <div style={{ marginTop: '2rem' }}>
                    <ButtonVariant
                        variant="primary"
                        style={{ fontWeight: 'bold', padding: '12px 24px', borderRadius: '8px' }}
                    >
                        Konfirmasi Pesanan
                    </ButtonVariant>
                </div>
            </FormCard>
        </div>
    );
}

'use client';
import styled from 'styled-components';
import { ButtonVariant } from 'ultima-ui';

const PageTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #1e293b;
`;

const ProfileContainer = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProfileCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const Avatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #f1f5f9;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #94a3b8;
  border: 4px solid white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;

const ContentCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: #475569;
  }
  
  input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    font-size: 1rem;
    
    &:focus {
      outline: none;
      border-color: #F59E0B;
    }
  }
`;

export default function ProfilePage() {
    return (
        <div>
            <PageTitle>Profil Saya</PageTitle>

            <ProfileContainer>
                <ProfileCard>
                    <Avatar>👤</Avatar>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', color: '#1e293b' }}>Pelanggan Setia</h2>
                    <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Member sejak 2024</p>

                    <div style={{ marginTop: '1.5rem', textAlign: 'left' }}>
                        <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', marginBottom: '0.5rem' }}>
                            <small style={{ color: '#94a3b8' }}>Status Member</small>
                            <div style={{ fontWeight: '600', color: '#F59E0B' }}>Gold Member 🌟</div>
                        </div>
                    </div>
                </ProfileCard>

                <ContentCard>
                    <h3 style={{ marginBottom: '1.5rem', color: '#1e293b' }}>Edit Informasi</h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <FormGroup>
                            <label>Nama Depan</label>
                            <input type="text" defaultValue="Pelanggan" />
                        </FormGroup>
                        <FormGroup>
                            <label>Nama Belakang</label>
                            <input type="text" defaultValue="Setia" />
                        </FormGroup>
                    </div>

                    <FormGroup>
                        <label>Email</label>
                        <input type="email" defaultValue="user@tahuku.com" disabled style={{ background: '#f8fafc' }} />
                    </FormGroup>

                    <FormGroup>
                        <label>Nomor Telepon</label>
                        <input type="tel" defaultValue="0812-3456-7890" />
                    </FormGroup>

                    <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                        <ButtonVariant
                            variant="primary"
                            style={{ fontWeight: 'bold', padding: '10px 20px', borderRadius: '8px' }}
                        >
                            Simpan Perubahan
                        </ButtonVariant>
                        <ButtonVariant
                            variant="outline"
                            style={{ fontWeight: 'bold', padding: '10px 20px', borderRadius: '8px' }}
                        >
                            Batal
                        </ButtonVariant>
                    </div>
                </ContentCard>
            </ProfileContainer>
        </div>
    );
}

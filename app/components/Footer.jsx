'use client';
import { FooterVariant } from 'styled-danz-ui';

export default function Footer() {
  return (
    <FooterVariant
      variant="dark"
      logoText="TahuKu"
      description="Pabrik tahu modern dengan standar higienis tinggi. Melayani pemesanan eceran dan grosir untuk seluruh wilayah kota."
      quickLinksTitle="Menu"
      quickLinks={["Home", "Produk", "Cek Stok", "Tentang"]}
      contactTitle="Hubungi Kami"
      contactInfo={[
        "Jl. Raya Tahu No. 123, Kota Tahu",
        "+62 812-3456-7890",
        "order@tahuku.com",
      ]}
      copyrightText="© 2026 TahuKu. All rights reserved."
    />
  );
}

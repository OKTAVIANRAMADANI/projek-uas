'use client';
import { HeaderVariant } from 'styled-danz-ui';

export default function Navbar() {
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Tentang", href: "#about" },
    { label: "Produk", href: "#products" },
    { label: "Stok", href: "#stock" },
    { label: "Pesan", href: "/dashboard" }
  ];

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 }}>
      <HeaderVariant
        variant="dark"
        logo="TahuKu"
        title="TahuKu"
        brand="TahuKu"
        navLinks={navLinks}
        searchPlaceholder="Cari produk tahu..."
        // Passing common props to ensure compatibility
        links={navLinks}
        menus={navLinks}
        data={navLinks}
      />
    </div>
  );
}

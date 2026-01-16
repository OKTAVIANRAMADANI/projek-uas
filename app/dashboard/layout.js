'use client';
import { SidebarVariant } from 'styled-danz-ui';
import styled from 'styled-components';
import { usePathname, useRouter } from 'next/navigation';

const DashboardContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #f3f4f6;
`;

const MainContent = styled.main`
  flex: 1;
  padding: 2rem;
  margin-left: 280px;
  
  @media (max-width: 768px) {
    margin-left: 0;
    padding-top: 80px; 
  }
`;

const SidebarWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 280px;
  z-index: 100;

  /* Style tweaks specifically for the visual sidebar */
  h1, h2, h3, h4, span, p, a, div, .brand, .logo-text {
     color: #000000 !important;
     text-shadow: none !important;
  }
  
  /* Ensure logo/brand area forces black */
  [class*="brand"], [class*="title"], [class*="logo"] {
     color: #000000 !important;
  }

  svg {
     color: #000000 !important;
  }
`;

// Helper component to create an clickable overlay area
const NavOverlay = styled.div`
  position: absolute;
  top: 100px; /* Approximate start of menu items */
  left: 0;
  width: 100%;
  padding: 0 10px;
  display: flex;
  flex-direction: column;
  gap: 10px; /* Adjust gap to match sidebar items */
  z-index: 200; /* Must be higher than sidebar wrapper */
`;

const InvisibleLink = styled.div`
  height: 50px; /* Approximate height of a menu item */
  width: 100%;
  cursor: pointer;
  /* background: rgba(255, 0, 0, 0.2); Debug: Un-comment to see click zones */
  background: transparent; 
  border-radius: 8px;
  
  &:hover {
    background: rgba(0,0,0,0.05); /* Slight visual feedback */
  }
`;

export default function DashboardLayout({ children }) {
    const pathname = usePathname();
    const router = useRouter();

    const handleNavigation = (path) => {
        router.push(path);
    };

    // Data for Visuals (passed to Styled-Danz Sidebar)
    const sidebarMenu = [
        { title: "Dashboard", icon: "🏠", path: "/dashboard", href: "/dashboard", active: pathname === "/dashboard" },
        { title: "Buat Pesanan", icon: "🛒", path: "/dashboard/order", href: "/dashboard/order", active: pathname === "/dashboard/order" },
        { title: "Riwayat Pesanan", icon: "📜", path: "/dashboard/history", href: "/dashboard/history", active: pathname.includes("/dashboard/history") },
        { title: "Profil Saya", icon: "�", path: "/dashboard/profile", href: "/dashboard/profile", active: pathname === "/dashboard/profile" },
        { title: "Kembali ke Web", icon: "⬅️", path: "/", href: "/" },
    ];

    return (
        <DashboardContainer>
            <SidebarWrapper>
                {/* 1. Visual Sidebar (Behind) */}
                <SidebarVariant
                    variant="colorful"
                    title="TahuKu Dashboard"
                    logo="TahuKu"
                    brand="TahuKu"
                    isOpen={true}
                    menuItems={sidebarMenu}
                    menus={sidebarMenu}
                    items={sidebarMenu}
                    links={sidebarMenu}
                    user={{ name: "Pelanggan", email: "user@tahuku.com", avatar: "S" }}
                />

                {/* 2. Functional Overlay (In Front) - Manual Navigation Control */}
                <NavOverlay>
                    {sidebarMenu.map((item, index) => (
                        <InvisibleLink
                            key={index}
                            onClick={() => handleNavigation(item.path)}
                            title={`Go to ${item.title}`}
                        />
                    ))}
                </NavOverlay>
            </SidebarWrapper>

            <MainContent>
                {children}
            </MainContent>
        </DashboardContainer>
    );
}

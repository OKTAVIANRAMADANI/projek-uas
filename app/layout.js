import { Geist, Geist_Mono } from "next/font/google";
import StyledComponentsRegistry from "./components/Registry";
import GlobalStyles from "./components/GlobalStyles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "TahuKu - Pabrik Tahu Segar",
  description: "Pusat Tahu Segar Langsung dari Pabrik",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <StyledComponentsRegistry>
          <GlobalStyles />
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}

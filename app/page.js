import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Products from './components/Products';
import Stock from './components/Stock';
import OrderSteps from './components/OrderSteps';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Products />
      <Stock />
      <OrderSteps />
      <CTA />
      <Footer />
    </main>
  );
}

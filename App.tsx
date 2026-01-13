import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ProductSection } from './components/ProductSection';
import { TrustSection } from './components/TrustSection';
import { LoginPage } from './pages/LoginPage';
import { CartPage } from './pages/CartPage';
import { AboutPage } from './pages/AboutPage';
import { SnsPage } from './pages/SnsPage';
import { SupportersPage } from './pages/SupportersPage';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <ProductSection />
      <TrustSection />
    </>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <main className="bg-black min-h-screen text-white selection:bg-purple-900 selection:text-white flex flex-col">
          <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-black via-purple-600 to-black z-50 opacity-80" />
          
          <Navbar />
          
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/sns" element={<SnsPage />} />
              <Route path="/supporters" element={<SupportersPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/cart" element={<CartPage />} />
            </Routes>
          </div>
          
          <Footer />
        </main>
      </Router>
    </CartProvider>
  );
};

export default App;
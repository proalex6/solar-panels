import { useEffect, useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Services from './components/Services';
import Gallery from './components/Gallery';
import About from './components/About';
import Testimonials from './components/Testimonials';
import QuoteForm from './components/QuoteForm';
import Footer from './components/Footer';

function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;

    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [mounted]);

  return (
    <>
      <div className="site-background" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-glow bg-glow-one" />
        <div className="bg-glow bg-glow-two" />
        <div className="bg-network" />
        <div className="bg-particles">
          <span className="particle p1" />
          <span className="particle p2" />
          <span className="particle p3" />
          <span className="particle p4" />
          <span className="particle p5" />
          <span className="particle p6" />
          <span className="particle p7" />
          <span className="particle p8" />
        </div>
      </div>
      <Navbar />
      <Hero />
      <Products />
      <Services />
      <Gallery />
      <About />
      <Testimonials />
      <QuoteForm />
      <Footer />
      <a
        href="https://wa.me/2348094285907"
        target="_blank"
        rel="noopener"
        className="whatsapp-fab"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.85.5 3.58 1.36 5.07L2 22l5.2-1.44a9.87 9.87 0 0 0 4.84 1.28h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2zm0 17.9a8.2 8.2 0 0 1-4.15-1.14l-.3-.18-3.09.85.83-3.02-.19-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.5 3.66-8.16 8.17-8.16 4.5 0 8.16 3.66 8.16 8.16 0 4.5-3.66 8.16-8.17 8.16z" />
        </svg>
      </a>
    </>
  );
}

export default App;

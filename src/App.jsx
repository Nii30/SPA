import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Benefits from './components/Benefits';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Services />
        <Benefits />
        <Reviews />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <a
        className="whatsapp-float"
        href="https://wa.me/919916484999"
        target="_blank"
        rel="noreferrer"
        aria-label="Book via WhatsApp"
      >
        <span className="whatsapp-icon">💬</span>
        <span>Book</span>
      </a>
    </div>
  );
}

export default App;

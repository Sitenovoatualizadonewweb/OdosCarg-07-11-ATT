import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Services from './components/Services';
import Differentials from './components/Differentials';
import PortOperation from './components/PortOperation';
import HowWeWork from './components/HowWeWork';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'ODOS Cargo',
      description:
        'Transporte rodoviário e operações no Porto de Santos. Fretes rodoviários com planejamento, transparência e velocidade.',
      url: window.location.href,
      telephone: '+5513988386564',
      email: 'contato@odoscargo.com.br',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'R. Quintino Bocaiúva, 3, sala 196',
        addressLocality: 'Santos',
        addressRegion: 'SP',
        postalCode: '11060-230',
        addressCountry: 'BR',
      },
    });
    document.head.appendChild(script);

    const localBusinessScript = document.createElement('script');
    localBusinessScript.type = 'application/ld+json';
    localBusinessScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'ODOS Cargo',
      image: 'https://i.ibb.co/Y6bCmck/Logo-2.png',
      telephone: '+5513988386564',
      email: 'contato@odoscargo.com.br',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'R. Quintino Bocaiúva, 3, sala 196',
        addressLocality: 'Santos',
        addressRegion: 'SP',
        postalCode: '11060-230',
        addressCountry: 'BR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -23.96533,
        longitude: -46.33371,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    });
    document.head.appendChild(localBusinessScript);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustBar />
      <About />
      <Gallery />
      <Services />
      <Differentials />
      <PortOperation />
      <HowWeWork />
      <FAQ />
      <FinalCTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;

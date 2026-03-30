import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Program from './components/Program';
import Features from './components/Features';
import InfoGrid from './components/InfoGrid';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />
      <Hero />
      <About />
      <Program />
      <Features />
      <InfoGrid />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
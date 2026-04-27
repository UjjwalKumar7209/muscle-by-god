
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Transformations from './components/Transformations';
import About from './components/About';
import LeadQualification from './components/LeadQualification';
import StickyCTA from './components/StickyCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-text selection:bg-accent selection:text-white pt-20">
      <Navbar />
      <Hero />
      <Problem />
      <Services />
      <Pricing />
      <Transformations />
      <About />
      <LeadQualification />
      <Footer />
      <StickyCTA />
    </div>
  );
}

export default App;

import { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkshopDetails from './components/WorkshopDetails';
import LearningOutcomes from './components/LearningOutcomes';
import FAQ from './components/FAQ';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';

function App() {
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-paper">
      <Navbar onEnrollClick={scrollToForm} />
      <Hero onEnrollClick={scrollToForm} />
      <WorkshopDetails />
      <LearningOutcomes />
      <FAQ />
      <RegistrationForm ref={formRef} />
      <Footer />
    </div>
  );
}

export default App;

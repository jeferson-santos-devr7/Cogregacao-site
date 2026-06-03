// Forçando atualização de cache do linter
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Fundador from './components/Fundador';
import Objetivos from './components/Objetivos';
import Impacto from './components/Impacto';
import Contato from './components/Contato';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sobre />
      <Fundador />
      <Objetivos />
      {/* Seções indesejadas removidas daqui com sucesso */}
      <Impacto />
      <Contato />
      <Footer />
    </>
  );
}
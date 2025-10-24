import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Poles from './sections/Poles';
import Lab from './sections/Lab';
import Academy from './sections/Academy';
import Consulting from './sections/Consulting';
import Projects from './sections/Projects';
import Blog from './sections/Blog';
import Contact from './sections/Contact';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <About />
          <Poles />
          <Lab />
          <Academy />
          <Consulting />
          <Projects />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;

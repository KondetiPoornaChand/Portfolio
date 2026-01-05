import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Tools from './sections/Tools';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Footer from './sections/Footer';

function App() {
  return (
    <div style={{ backgroundColor: 'var(--bg-color)', minHeight: '100vh', overflow: 'hidden' }}>
      <Hero />
      <About />
      <Skills />
      <Tools />
      <Projects />
      <Education />
      <Footer />
    </div>
  );
}

export default App;

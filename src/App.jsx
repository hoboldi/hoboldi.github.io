import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ParticleField } from './components/ParticleField';
import { Projects } from './components/Projects';
import { Publications } from './components/Publications';
import { Skills } from './components/Skills';
import { SECTIONS } from './sections';

const COMPONENTS = {
  about: About,
  projects: Projects,
  experience: Experience,
  education: Education,
  publications: Publications,
  skills: Skills,
  contact: Contact,
};

function App() {
  return (
    <>
      <div className="dot-grid pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />
      <ParticleField />
      <Navbar />
      <main>
        <Hero />
        {SECTIONS.map(({ id }) => {
          const Component = COMPONENTS[id];
          return <Component key={id} />;
        })}
      </main>
      <Footer />
    </>
  );
}

export default App;

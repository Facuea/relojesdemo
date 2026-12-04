import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Collections from './components/Collections.jsx';
import Catalog, { emptyFilters } from './components/Catalog.jsx';
import WatchPage from './components/WatchPage.jsx';
import Story from './components/Story.jsx';
import Process from './components/Process.jsx';
import Limited from './components/Limited.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { watches } from './data.js';

// ponytail: rutas por hash (#/reloj/id); pasar a react-router si aparecen más páginas.
const useHash = () => {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash;
};

export default function App() {
  const hash = useHash();
  const [filters, setFilters] = useState(emptyFilters);
  const [form, setForm] = useState({ name: '', email: '', store: '', message: '' });
  const watch = watches.find((w) => hash === `#/reloj/${w.id}`);

  useEffect(() => {
    document.title = watch ? `${watch.name} — ORO` : 'ORO — Fine Timepieces';
    if (watch) window.scrollTo({ top: 0, behavior: 'instant' });
    // al volver desde una ficha la sección aún no existía cuando el navegador buscó el ancla
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  const pick = (collection) => setFilters({ ...emptyFilters, collection });
  const inquire = (message) => {
    setForm((f) => ({ ...f, message }));
    if (window.location.hash === '#contacto') document.getElementById('contacto').scrollIntoView();
    else window.location.hash = 'contacto';
  };

  return (
    <>
      <Navbar />
      <main>
        {watch ? <WatchPage key={watch.id} watch={watch} onInquire={inquire} /> : (
          <>
            <Hero />
            <Collections onPick={pick} />
            <Catalog filters={filters} setFilters={setFilters} />
            <Story />
            <Process />
            <Limited onInquire={inquire} />
            <Testimonials />
            <Contact form={form} setForm={setForm} />
          </>
        )}
      </main>
      <Footer onPick={pick} />
    </>
  );
}

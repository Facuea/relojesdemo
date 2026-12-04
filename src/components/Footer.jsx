import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Button, field, focus } from './ui.jsx';
import { Logo, links } from './Navbar.jsx';
import { collections } from '../data.js';

const legal = [
  ['Aviso legal', 'ORO — Fine Timepieces es una marca ficticia creada como demostración. Modelos, precios, personas y distribuidores son inventados.'],
  ['Privacidad', 'Este sitio no guarda ni envía los datos de sus formularios.'],
  ['Garantía y servicio', 'Cinco años de garantía internacional. Revisión recomendada cada seis años.'],
  ['Créditos fotográficos', 'Unsplash (licencia Unsplash) y Wikimedia Commons: Guy Sie (CC BY-SA 2.0), Hustvedt (CC BY-SA 3.0), Anil Öztas y Buchstapler (CC BY-SA 4.0), Lewis Hine (dominio público). Las marcas visibles en fotografías pertenecen a sus titulares.'],
];
const a = `inline-block py-1.5 hover:text-gold ${focus}`;

export default function Footer({ onPick }) {
  const [done, setDone] = useState(false);
  return (
    <footer className="px-5 pb-8 pt-20 md:px-10">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div><Logo /><p className="mt-5 max-w-xs text-sm text-ash">Relojería mecánica en series cortas desde 1894.</p></div>
          <nav aria-label="Mapa del sitio"><h2 className="font-semibold">La casa</h2><ul className="mt-3 text-sm">{links.map(([id, l]) => <li key={id}><a className={a} href={`#${id}`}>{l}</a></li>)}</ul></nav>
          <nav aria-label="Colecciones"><h2 className="font-semibold">Colecciones</h2><ul className="mt-3 text-sm">{collections.map((c) => <li key={c.id}><a className={a} href="#catalogo" onClick={() => onPick(c.id)}>{c.name}</a></li>)}</ul></nav>
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); e.target.reset(); }}>
            <h2 className="font-semibold">Cuaderno de taller</h2>
            <p className="mt-3 text-sm text-ash">Cuatro cartas al año sobre nuevas series.</p>
            <label className="sr-only" htmlFor="boletin">Correo</label>
            <input id="boletin" type="email" required placeholder="Su correo" onChange={() => setDone(false)} className={`${field} mt-4`} />
            <Button type="submit" className="mt-3">Suscribirme</Button>
            <p role="status" className="mt-3 text-sm text-gold">{done && 'Anotado (demostración: no se envía correo).'}</p>
          </form>
        </div>
        <div className="mt-16 grid gap-3 border-t border-paper/20 pt-6 md:grid-cols-2">
          {legal.map(([t, body]) => (
            <details key={t} className="text-sm"><summary className={`cursor-pointer py-2 hover:text-gold ${focus}`}>{t}</summary><p className="max-w-prose pb-2 text-ash">{body}</p></details>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-ash">
          <p>© 2026 ORO — Fine Timepieces</p>
          <Button variant="line" onClick={() => window.scrollTo({ top: 0 })}>Volver arriba <ArrowUp size={16} /></Button>
        </div>
      </div>
    </footer>
  );
}

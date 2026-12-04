import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button, focus, wide } from './ui.jsx';

export const links = [['colecciones', 'Colecciones'], ['catalogo', 'Relojes'], ['historia', 'Historia'], ['fabricacion', 'Fabricación'], ['limitadas', 'Limitadas'], ['contacto', 'Contacto']];

export const Logo = () => (
  <a href="#inicio" className={`flex items-center gap-3 ${focus}`} aria-label="ORO Fine Timepieces, inicio">
    <span className={`${wide} text-2xl font-extrabold tracking-[0.12em] text-gold`}>ORO</span>
    <span className="border-l border-paper/30 pl-3 text-[11px] leading-tight text-ash">Fine<br />Timepieces</span>
  </a>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-paper/15 bg-ink/95" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
        <Logo />
        <ul className="hidden gap-8 text-sm lg:flex">
          {links.map(([id, label]) => <li key={id}><a className={`transition-colors hover:text-gold ${focus}`} href={`#${id}`}>{label}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block"><Button href="#catalogo" variant="line" className="!min-h-10">Ver catálogo</Button></div>
          <button type="button" className={`grid size-11 place-items-center lg:hidden ${focus}`} aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-paper/15 bg-ink px-5 py-3 lg:hidden">
          {links.map(([id, label]) => <li key={id}><a className={`block py-3 text-lg ${focus}`} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>)}
        </ul>
      )}
    </header>
  );
}

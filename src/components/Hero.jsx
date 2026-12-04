import { ArrowDown, ArrowRight } from 'lucide-react';
import { Button, Part, grid, wide } from './ui.jsx';
import { img } from '../data.js';

const parts = [['214×', 'componentes por calibre', 1], ['26×', 'rubíes en el OR-220', 2], ['750‰', 'ley del oro de caja', 0], ['1×', 'volante regulado a mano', 3]];

export default function Hero() {
  return (
    <section id="inicio" className={`relative flex min-h-svh flex-col overflow-hidden pt-16 ${grid}`}>
      <div className="relative flex flex-1 flex-col">
        <img src={img('hero')} alt="Reloj ORO Abismo Nocturno de esfera negra sobre fondo oscuro" fetchpriority="high"
          className="h-[38svh] w-full object-cover object-[58%_50%] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[68%]" />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink from-30% via-ink/30 via-50% to-transparent lg:block" />
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-8 md:px-10">
          <h1 id="thesis" className={`${wide} max-w-3xl text-[clamp(2.4rem,5.4vw,5rem)] font-bold leading-[0.95] tracking-[-0.03em] motion-safe:animate-seat`}>
            Cada pieza tiene su lugar.
          </h1>
          <p className="mt-5 max-w-md text-lg text-paper/85">Relojes mecánicos armados a mano en series cortas. 214 componentes, un solo relojero de principio a fin.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button id="cta" href="#catalogo">Ver el catálogo <ArrowRight size={18} /></Button>
            <Button href="#fabricacion" variant="line">Cómo se arma</Button>
          </div>
        </div>
        <a href="#/reloj/abismo-nocturno" className="group absolute right-10 top-10 hidden rounded-md border border-paper/30 bg-ink/80 p-4 text-sm hover:border-gold xl:block">
          <span className="block font-semibold">Abismo Nocturno</span>
          <span className="mt-1 flex items-center gap-2 text-gold">Abrir ficha <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
        </a>
      </div>
      <div className="relative border-t border-paper/20 bg-ink">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 px-5 py-5 md:px-10 lg:grid-cols-[repeat(4,1fr)_auto]">
          {parts.map(([q, l, icon], i) => (
            <div key={q} className="motion-safe:animate-seat" style={{ animationDelay: `${0.12 * (i + 1)}s` }}>
              <Part qty={q} label={l} icon={icon} className="h-full" />
            </div>
          ))}
          <a href="#colecciones" aria-label="Bajar a colecciones" className="hidden place-items-center rounded-md border border-paper/30 px-5 hover:border-gold hover:text-gold lg:grid"><ArrowDown /></a>
        </div>
      </div>
    </section>
  );
}

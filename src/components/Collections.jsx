import { ArrowRight } from 'lucide-react';
import { Section, H2, focus, wide } from './ui.jsx';
import { collections, watches, img, euro } from '../data.js';

export default function Collections({ onPick }) {
  return (
    <Section id="colecciones">
      <H2 className="max-w-3xl">Tres familias, una misma platina.</H2>
      <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
        {collections.map((c, i) => {
          const list = watches.filter((w) => w.collection === c.id);
          return (
            <a key={c.id} href="#catalogo" onClick={() => onPick(c.id)}
              className={`group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-lg border border-paper/20 hover:border-gold ${focus} ${i === 0 ? 'lg:col-span-7 lg:row-span-2 lg:min-h-[44rem]' : 'lg:col-span-5'}`}>
              <img src={img(c.photo)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
              <div className="relative p-6 md:p-8">
                <h3 className={`${wide} text-3xl font-semibold md:text-4xl`}>{c.name}</h3>
                <p className="mt-2 max-w-sm text-paper/85">{c.line}</p>
                <p className="mt-5 flex items-center gap-3 text-sm font-semibold text-gold">
                  Ver {list.length} modelos desde {euro(Math.min(...list.map((w) => w.price)))}
                  <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-2" />
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </Section>
  );
}

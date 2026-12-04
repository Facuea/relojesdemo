import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { Button, Part, focus, grid, wide } from './ui.jsx';
import { WatchCard } from './Catalog.jsx';
import { watches, collections, img, euro } from '../data.js';

const viewName = { macro: 'Detalle de mecanismo', balance: 'Detalle del volante', back: 'Fondo de zafiro', box: 'Estuche' };

export default function WatchPage({ watch: w, onInquire }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const show = (n) => { setZoom(false); setI((n + w.photos.length) % w.photos.length); };
  const view = (n) => (n === 0 ? 'Vista principal' : viewName[w.photos[n]]);
  const specs = [['Caja', `${w.size} mm, ${w.material}`], ['Espesor', `${w.thick.toLocaleString('es-ES')} mm`], ['Calibre', w.caliber], ['Rubíes', w.jewels], ['Reserva de marcha', `${w.reserve} horas`], ['Frecuencia', '28.800 alternancias/h'], ['Hermeticidad', `${w.water} metros`], ['Cristal', 'Zafiro, antirreflejo'], ['Correa', w.strap], ['Garantía', '5 años internacional']];
  const related = watches.filter((x) => x.collection === w.collection && x.id !== w.id);
  const round = `grid size-12 place-items-center rounded-md border border-paper/40 bg-ink/80 hover:border-gold hover:text-gold ${focus}`;

  return (
    <article className="pt-16">
      <div className={`px-5 py-8 md:px-10 ${grid}`}>
        <div className="mx-auto max-w-[1360px]">
          <a href="#catalogo" className={`inline-flex min-h-11 items-center gap-2 text-sm hover:text-gold ${focus}`}><ArrowLeft size={16} /> Volver al catálogo</a>
          <div className="mt-4 grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div className="min-w-0">
              <div className="relative aspect-square overflow-hidden rounded-lg border border-paper/25 bg-graphite">
                <img key={i} src={img(w.photos[i])} alt={`ORO ${w.name}: ${view(i)}`}
                  className={`h-full w-full ${w.photos[i] === 'regata' ? 'object-contain' : 'object-cover'} transition-transform duration-500 ${zoom ? 'scale-[2]' : 'motion-safe:animate-seat'}`} />
                <div className="absolute bottom-3 left-3 flex gap-2">
                  <button type="button" className={round} onClick={() => show(i - 1)} aria-label="Imagen anterior"><ChevronLeft /></button>
                  <button type="button" className={round} onClick={() => show(i + 1)} aria-label="Imagen siguiente"><ChevronRight /></button>
                </div>
                <button type="button" className={`${round} absolute bottom-3 right-3`} onClick={() => setZoom(!zoom)} aria-pressed={zoom} aria-label={zoom ? 'Alejar' : 'Ampliar'}>{zoom ? <ZoomOut /> : <ZoomIn />}</button>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {w.photos.map((p, n) => (
                  <button key={p} type="button" onClick={() => show(n)} aria-pressed={n === i} aria-label={view(n)}
                    className={`aspect-[4/3] overflow-hidden rounded-md border-2 ${n === i ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'} ${focus}`}>
                    <img src={img(p)} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-ash">Fotografías ilustrativas. Los detalles de mecanismo no corresponden a la referencia exacta.</p>
            </div>
            <div className="min-w-0">
              <h1 className={`${wide} text-4xl font-bold leading-none md:text-5xl`}>{w.name}</h1>
              <p className="mt-3 text-ash">Colección {collections.find((c) => c.id === w.collection).name}</p>
              <p className="mt-5 max-w-prose text-lg">{w.note}</p>
              <p className={`${wide} mt-6 text-3xl font-bold text-gold`}>{euro(w.price)}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={() => onInquire(`Quisiera ver el ORO ${w.name}.`)}>Solicitar cita para verlo <ArrowRight size={18} /></Button>
                <Button href="#contacto" variant="line">Distribuidores</Button>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <Part qty={`${w.jewels}×`} label="rubíes" icon={2} />
                <Part qty={`${w.reserve} h`} label="de reserva" icon={3} />
              </div>
              <h2 className="mt-8 text-lg font-semibold">Especificaciones</h2>
              <dl className="mt-3 divide-y divide-paper/15 rounded-lg border border-paper/25 bg-ink">
                {specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 px-4 py-3 text-sm"><dt className="text-ash">{k}</dt><dd className="text-right tabular-nums">{v}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-paper px-5 py-16 text-ink md:px-10 [&_:focus-visible]:outline-bronze">
        <div className="mx-auto max-w-[1360px]">
          <h2 className={`${wide} text-3xl font-semibold`}>De la misma colección</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((x) => <WatchCard key={x.id} w={x} />)}</div>
        </div>
      </div>
    </article>
  );
}

import { Button, Section, H2, wide } from './ui.jsx';
import { limited, img, euro } from '../data.js';

export default function Limited({ onInquire }) {
  return (
    <Section id="limitadas">
      <H2 className="max-w-3xl">Series que se cuentan con los dedos.</H2>
      <div className="mt-14 space-y-6">
        {limited.map((l, i) => (
          <article key={l.name} className="grid overflow-hidden rounded-lg border border-paper/20 bg-graphite md:grid-cols-2">
            <div className={`relative min-h-72 ${i % 2 ? 'md:order-2' : ''}`}>
              <img src={img(l.photo)} alt={`Edición limitada ${l.name}`} loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${l.left ? '' : 'grayscale'}`} />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <h3 className={`${wide} text-3xl font-semibold`}>{l.name}</h3>
              <p className="mt-3 max-w-prose text-paper/80">{l.text}</p>
              {/* una casilla por unidad: llena = adjudicada, punteada = disponible */}
              <div className="mt-6 flex flex-wrap gap-1.5" role="img" aria-label={`${l.left} de ${l.total} disponibles`}>
                {Array.from({ length: l.total }, (_, n) => <span key={n} className={`size-3.5 rounded-sm border ${n < l.total - l.left ? 'border-ash/40 bg-ash/30' : 'border-dashed border-gold bg-gold/20'}`} />)}
              </div>
              <p className="mt-3 text-sm">{l.left ? `Quedan ${l.left} de ${l.total}` : `Agotada: ${l.total} de ${l.total} adjudicadas`} · <span className="font-semibold text-gold">{euro(l.price)}</span></p>
              <Button className="mt-6 self-start" variant={l.left ? 'gold' : 'line'}
                onClick={() => onInquire(l.left ? `Quisiera reservar una unidad de ${l.name}.` : `Quisiera entrar en la lista de espera de ${l.name}.`)}>
                {l.left ? 'Solicitar reserva' : 'Entrar en lista de espera'}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

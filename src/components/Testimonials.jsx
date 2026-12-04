import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Section, Button, H2, wide } from './ui.jsx';

const quotes = [
  ['Mi Meridiano atrasa dos segundos al día. Lo sé porque lo compruebo con una alegría que no esperaba tener.', 'Lucía Ferrer', 'arquitecta, Madrid'],
  ['Pedí ver quién lo había armado. Me dieron un nombre y, meses después, una carta suya.', 'Andrés Quiroga', 'coleccionista, Buenos Aires'],
  ['El Abismo lleva tres temporadas de buceo. El bisel sigue girando como el primer día.', 'Naoko Ishida', 'bióloga marina, Okinawa'],
  ['Heredé un ORO de 1952. El taller lo devolvió funcionando y sin borrar las marcas de mi abuelo.', 'Tomás Herrera', 'médico, Ciudad de México'],
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [q, who, from] = quotes[i];
  const go = (d) => setI((i + d + quotes.length) % quotes.length);
  return (
    <Section id="testimonios" className="border-y border-paper/20 bg-graphite">
      <H2>Quienes los llevan.</H2>
      <figure className="mt-8 min-h-[18rem] md:min-h-[15rem]" aria-live="polite">
        <blockquote key={i} className={`${wide} max-w-4xl text-balance text-2xl font-light leading-snug motion-safe:animate-seat md:text-4xl`}>«{q}»</blockquote>
        <figcaption className="mt-6"><span className="font-semibold">{who}</span>, <span className="text-ash">{from}</span></figcaption>
      </figure>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button variant="line" className="!px-4" onClick={() => go(-1)} aria-label="Testimonio anterior"><ChevronLeft /></Button>
        <Button variant="line" className="!px-4" onClick={() => go(1)} aria-label="Testimonio siguiente"><ChevronRight /></Button>
        <span className="ml-2 text-sm tabular-nums text-ash">{i + 1} / {quotes.length} · testimonios de ejemplo</span>
      </div>
    </Section>
  );
}

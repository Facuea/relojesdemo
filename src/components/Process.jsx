import { useState } from 'react';
import { ArrowLeft, ArrowRight, Ruler } from 'lucide-react';
import { Section, H2, Button, Part, focus, gridLight, wide } from './ui.jsx';
import { img } from '../data.js';
import { Layer, radii } from './movement.jsx';

const steps = [
  { title: 'La caja', part: ['1×', 'bloque de oro 750‰'], measure: 'Tolerancia 0,01 mm', photo: 'gold', text: 'Se estampa en frío y se mecaniza. El oro de 18 quilates se funde con trazabilidad de origen; el titanio es grado 5 y el acero, 904L.' },
  { title: 'La platina y los puentes', part: ['9×', 'puentes de latón rodiado'], measure: '40 h de acabado', photo: 'back', text: 'Côtes de Genève, perlage y ángulos pulidos a mano. Aquí se asienta todo lo demás.' },
  { title: 'El tren de ruedas', part: ['26×', 'rubíes sintéticos'], measure: 'Juego axial 0,02 mm', photo: 'macro', text: 'Cada eje gira sobre rubí para que el rozamiento no envejezca el metal.' },
  { title: 'El volante', part: ['1×', 'espiral de silicio'], measure: '28.800 alternancias por hora', photo: 'balance', text: 'El corazón del reloj. Se regula quince días en seis posiciones y tres temperaturas.' },
  { title: 'La esfera y las agujas', part: ['3×', 'agujas de acero azulado'], measure: 'Azulado a 290 °C', photo: 'dial', text: 'La esfera se dibuja, se prueba y se corrige antes de grabarse. Los índices se colocan uno por uno.' },
  { title: 'El cristal y el cierre', part: ['1×', 'zafiro abombado'], measure: 'Dureza 9 Mohs', photo: 'crystal', text: 'Se sella la caja, se prueba la hermeticidad y el relojero firma el certificado.' },
];

/* Despiece: puestas en blanco, la nueva en oro bajando a su asiento punteado, las pendientes arriba. */
function Exploded({ step }) {
  const seat = 540 - step * 30, at = (n) => (n <= step ? 540 - n * 30 - (n === step ? 120 : 0) : seat - 210 - (n - step - 1) * 30);
  const half = radii[step] * 0.24;
  return (
    <svg viewBox="0 120 400 490" className="mx-auto h-auto w-full max-w-md" role="img" aria-label={`Despiece del reloj, paso ${step + 1}: ${steps[step].title}`}>
      {steps.map((s, n) => (
        <g key={s.title} style={{ transform: `translateY(${at(n)}px)` }} className="transition-all duration-700 ease-out motion-reduce:transition-none"
          stroke="#0b0b0c" strokeWidth="2" strokeDasharray={n > step ? '5 5' : undefined} opacity={n > step ? 0.3 : 1}>
          <Layer n={n} fill={n === step ? '#c8a45a' : n < step ? '#f4f4f2' : 'none'} />
        </g>
      ))}
      <ellipse cx="200" cy={seat} rx={radii[step]} ry={half} fill="none" stroke="#7d6227" strokeWidth="2.5" strokeDasharray="7 5" />
      <path d={`M200 ${seat - 120 + half + 16}V${seat - 4}m-10-12l10 12 10-12`} fill="none" stroke="#7d6227" strokeWidth="4" />
    </svg>
  );
}

export default function Process() {
  const [step, setStep] = useState(0);
  const s = steps[step];
  return (
    <Section id="fabricacion" className={`bg-paper text-ink ${gridLight}`}>
      <H2>Ármelo con nosotros.</H2>
      <p className="mt-4 max-w-xl text-ink/75">Seis pasos, del metal al certificado. Avance y vea cada pieza ocupar su sitio.</p>
      <ol className="mt-10 grid grid-cols-6 gap-2">
        {steps.map((x, n) => (
          <li key={x.title}>
            <button type="button" onClick={() => setStep(n)} aria-current={n === step ? 'step' : undefined} aria-label={`Paso ${n + 1}: ${x.title}`}
              className={`${wide} h-12 w-full rounded-md border-2 border-ink text-lg font-bold transition-colors ${focus} ${n === step ? 'bg-gold' : n < step ? 'bg-ink text-paper' : 'bg-paper hover:bg-gold/30'}`}>{n + 1}</button>
          </li>
        ))}
      </ol>
      <div className="mt-5 grid overflow-hidden rounded-lg border-2 border-ink bg-paper lg:grid-cols-2">
        <div className="flex flex-col border-b-2 border-ink p-5 md:p-10 lg:border-b-0 lg:border-r-2">
          <div className="flex items-start justify-between gap-4">
            <span className={`${wide} text-8xl font-extrabold leading-none`} aria-hidden="true">{step + 1}</span>
            <Part qty={s.part[0]} label={s.part[1]} icon={step} className="!border-ink" />
          </div>
          <Exploded step={step} />
          <div className="mt-auto flex flex-wrap justify-between gap-2 pt-4">
            <Button variant="line" onClick={() => setStep(step - 1)} disabled={step === 0}><ArrowLeft size={18} /> Anterior</Button>
            {step < steps.length - 1
              ? <Button variant="ink" onClick={() => setStep(step + 1)}>Siguiente pieza <ArrowRight size={18} /></Button>
              : <Button href="#catalogo" variant="ink">Ver relojes terminados <ArrowRight size={18} /></Button>}
          </div>
        </div>
        <div className="flex flex-col p-5 md:p-10" aria-live="polite">
          <h3 className={`${wide} text-3xl font-semibold`}>{s.title}</h3>
          <p className="mt-4 max-w-prose text-lg">{s.text}</p>
          <p className="mt-4 flex items-center gap-2 font-semibold text-bronze"><Ruler size={18} /> {s.measure}</p>
          <img key={s.photo} src={img(s.photo)} alt={`Material y proceso: ${s.title}`} loading="lazy" className="mt-6 aspect-[16/10] w-full rounded-md object-cover motion-safe:animate-seat" />
        </div>
      </div>
    </Section>
  );
}

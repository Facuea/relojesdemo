import { Section, H2, wide } from './ui.jsx';
import { img } from '../data.js';

const years = [
  ['1894', 'Elías Orozco abre un taller de reparación y firma sus primeros relojes de bolsillo con tres letras: ORO.'],
  ['1931', 'Primer calibre propio de pulsera. Su arquitectura de puentes sigue en uso.'],
  ['1978', 'Mientras la industria abandona la mecánica por el cuarzo, la casa decide no fabricar ni uno.'],
  ['Hoy', 'Cuarta generación. Menos de 900 relojes al año, cada uno con el nombre de quien lo armó.'],
];
const beliefs = [
  ['Que se pueda reparar', 'Guardamos planos y utillaje de cada calibre. Un ORO de 1931 todavía entra al taller y sale andando.'],
  ['Que nada esté de adorno', 'Cada superficie acabada es una superficie que trabaja, o que protege a la que trabaja.'],
  ['Que se haga despacio', 'La regulación dura quince días en seis posiciones. No hay forma honesta de acortarla.'],
];

export default function Story() {
  return (
    <Section id="historia">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <H2>Un taller que nunca cerró.</H2>
          <ol className="mt-10 border-t border-paper/20">
            {years.map(([y, t]) => (
              <li key={y} className="grid gap-2 border-b border-paper/20 py-6 sm:grid-cols-[9rem_1fr]">
                <span className={`${wide} text-3xl font-bold text-gold`}>{y}</span>
                <p className="max-w-prose text-paper/85">{t}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure>
          <img src={img('bench')} alt="Relojera colocando tornillos en un volante, fotografía de archivo" loading="lazy" className="w-full rounded-lg border border-paper/20 object-cover" />
          <figcaption className="mt-2 text-xs text-ash">Imagen de archivo (Lewis Hine, dominio público), usada con fines ilustrativos.</figcaption>
          <blockquote className={`${wide} mt-10 text-balance text-2xl font-light leading-snug md:text-3xl`}>«Un reloj se hereda. Hay que construirlo pensando en alguien que todavía no nació.»</blockquote>
          <p className="mt-3 text-sm text-ash">Elías Orozco, cuaderno de taller, 1902</p>
        </figure>
      </div>
      <div className="mt-20 grid gap-10 md:grid-cols-3">
        {beliefs.map(([h, t]) => (
          <div key={h}><h3 className={`${wide} text-xl font-semibold`}>{h}</h3><p className="mt-3 text-paper/75">{t}</p></div>
        ))}
      </div>
    </Section>
  );
}

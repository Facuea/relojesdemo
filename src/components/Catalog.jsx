import { ArrowRight, RotateCcw } from 'lucide-react';
import { Section, H2, Button, field, focus, gridLight, wide } from './ui.jsx';
import { watches, collections, materials, img, euro } from '../data.js';
import { filterWatches } from '../filter.js';

export const emptyFilters = { collection: '', material: '', max: 30000, sort: '' };

function Chips({ label, value, options, onChange, count }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {[['', 'Todo'], ...options].map(([v, text]) => {
          const n = count(v);
          return (
            <button key={v} type="button" aria-pressed={value === v} disabled={!n && value !== v} onClick={() => onChange(v)}
              className={`min-h-11 rounded-md border px-4 text-sm transition-colors disabled:border-dashed disabled:opacity-40 ${focus} ${value === v ? 'border-ink bg-ink text-paper' : 'border-ink/30 bg-paper hover:border-ink'}`}>
              {text} <span className="tabular-nums opacity-70">{n}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function WatchCard({ w }) {
  return (
    <a href={`#/reloj/${w.id}`} className={`group flex flex-col overflow-hidden rounded-lg border-2 border-ink/80 bg-paper text-ink transition-colors hover:border-bronze ${focus}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
        <img src={img(w.photos[0])} alt={`ORO ${w.name}, ${w.material}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        <span className="absolute right-3 top-3 rounded-md border border-ink bg-paper px-3 py-2 text-xs font-semibold">{w.material}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className={`${wide} text-xl font-semibold`}>{w.name}</h3>
        <p className="mt-1 text-sm text-ink/70">{w.size} mm · {w.caliber} · {w.reserve} h de reserva · {w.water} m</p>
        <p className="mt-auto flex items-end justify-between gap-3 pt-5">
          <span className={`${wide} text-2xl font-bold tabular-nums`}>{euro(w.price)}</span>
          <span className="flex items-center gap-2 text-sm font-semibold">Ficha <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
        </p>
      </div>
    </a>
  );
}

export default function Catalog({ filters, setFilters }) {
  const set = (k) => (v) => setFilters((f) => ({ ...f, [k]: v }));
  const list = filterWatches(watches, filters);
  const count = (k) => (v) => filterWatches(watches, { ...filters, [k]: v }).length;
  return (
    <Section id="catalogo" className={`bg-paper text-ink ${gridLight}`}>
      <H2>El catálogo.</H2>
      <p className="mt-4 max-w-xl text-ink/75">Filtre por colección, material y precio. Los precios son de referencia e incluyen impuestos.</p>

      <div className="mt-10 grid gap-6 rounded-lg border-2 border-ink/80 bg-paper p-5 lg:grid-cols-2">
        <Chips label="Colección" value={filters.collection} options={collections.map((c) => [c.id, c.name])} onChange={set('collection')} count={count('collection')} />
        <Chips label="Material" value={filters.material} options={materials.map((m) => [m, m])} onChange={set('material')} count={count('material')} />
        <label className="text-sm font-semibold">
          Precio máximo: <span className="tabular-nums">{euro(filters.max)}</span>
          <input type="range" min="7000" max="30000" step="500" value={filters.max} onChange={(e) => set('max')(Number(e.target.value))} className={`mt-3 block h-11 w-full accent-bronze ${focus}`} />
        </label>
        <label className="text-sm font-semibold">
          Ordenar
          <select value={filters.sort} onChange={(e) => set('sort')(e.target.value)} className={`${field} mt-2 !bg-paper font-normal`}>
            <option value="">Por colección</option>
            <option value="asc">Precio: menor a mayor</option>
            <option value="desc">Precio: mayor a menor</option>
          </select>
        </label>
      </div>

      <div className="mt-5 flex min-h-12 flex-wrap items-center justify-between gap-3">
        <p role="status" className="font-semibold">{list.length} de {watches.length} relojes</p>
        <Button variant="line" onClick={() => setFilters(emptyFilters)} disabled={JSON.stringify(filters) === JSON.stringify(emptyFilters)}><RotateCcw size={16} /> Limpiar filtros</Button>
      </div>

      {list.length ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((w) => <WatchCard key={w.id} w={w} />)}</div>
      ) : (
        <div className="mt-5 rounded-lg border-2 border-dashed border-ink/50 px-6 py-20 text-center">
          <p className={`${wide} text-2xl font-semibold`}>Ninguna pieza encaja con esa combinación.</p>
          <p className="mt-2">Suba el precio máximo o quite el material.</p>
          <Button variant="ink" className="mt-6" onClick={() => setFilters(emptyFilters)}>Ver todos los relojes</Button>
        </div>
      )}
    </Section>
  );
}

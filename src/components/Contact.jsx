import { useState } from 'react';
import { Check, Clock, MapPin } from 'lucide-react';
import { Button, Section, H2, field, focus, gridLight, wide } from './ui.jsx';
import { distributors } from '../data.js';

const regions = ['Todas', ...new Set(distributors.map((d) => d.region))];

export default function Contact({ form, setForm }) {
  const [region, setRegion] = useState('Todas');
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => { setSent(false); setForm((f) => ({ ...f, [k]: e.target.value })); };
  const choose = (name) => {
    setSent(false);
    setForm((f) => ({ ...f, store: name }));
    document.getElementById('nombre').focus({ preventScroll: true });
    document.getElementById('formulario').scrollIntoView({ block: 'nearest' });
  };
  return (
    <Section id="contacto" className={`bg-paper text-ink ${gridLight}`}>
      <H2 className="max-w-3xl">Véalo en la muñeca.</H2>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h3 className="text-xl font-semibold">Distribuidores oficiales</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {regions.map((r) => (
              <button key={r} type="button" aria-pressed={r === region} onClick={() => setRegion(r)}
                className={`min-h-11 rounded-md border px-4 text-sm ${focus} ${r === region ? 'border-ink bg-ink text-paper' : 'border-ink/30 bg-paper hover:border-ink'}`}>{r}</button>
            ))}
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {distributors.filter((d) => region === 'Todas' || d.region === region).map((d) => (
              <li key={d.city} className={`flex flex-col rounded-lg border-2 bg-paper p-5 ${form.store === d.name ? 'border-bronze' : 'border-ink/20'}`}>
                <h4 className={`${wide} text-lg font-semibold`}>{d.city}</h4>
                <p className="mt-1 font-semibold">{d.name}</p>
                <p className="mt-2 flex gap-2 text-sm"><MapPin size={16} className="mt-0.5 shrink-0" /> {d.address}</p>
                <p className="mb-4 mt-1 flex gap-2 text-sm"><Clock size={16} className="mt-0.5 shrink-0" /> {d.hours}</p>
                <Button variant="line" className="mt-auto" onClick={() => choose(d.name)}>{form.store === d.name ? <><Check size={16} /> Elegido</> : 'Pedir cita aquí'}</Button>
              </li>
            ))}
          </ul>
        </div>
        <form id="formulario" onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="h-fit space-y-4 rounded-lg border-2 border-ink bg-paper p-6 md:p-8 lg:sticky lg:top-24">
          <h3 className="text-xl font-semibold">Solicitar una cita</h3>
          <label className="block text-sm font-semibold">Nombre
            <input id="nombre" required autoComplete="name" value={form.name} onChange={set('name')} className={`${field} mt-1 font-normal`} />
          </label>
          <label className="block text-sm font-semibold">Correo
            <input required type="email" autoComplete="email" value={form.email} onChange={set('email')} placeholder="nombre@dominio.com" className={`${field} mt-1 font-normal`} />
          </label>
          <label className="block text-sm font-semibold">Distribuidor
            <select value={form.store} onChange={set('store')} className={`${field} mt-1 !bg-paper font-normal`}>
              <option value="">Casa central (sin preferencia)</option>
              {distributors.map((d) => <option key={d.name} value={d.name}>{d.city}: {d.name}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold">Mensaje
            <textarea required rows="4" value={form.message} onChange={set('message')} placeholder="¿Qué modelo le interesa?" className={`${field} mt-1 font-normal`} />
          </label>
          <Button type="submit" variant="ink" className="w-full">Enviar solicitud</Button>
          <p role="status" className="text-sm">{sent ? `Gracias, ${form.name}. Esto es una demostración: no se envió ningún correo.` : 'Sitio de demostración: los datos no salen de su navegador.'}</p>
        </form>
      </div>
    </Section>
  );
}

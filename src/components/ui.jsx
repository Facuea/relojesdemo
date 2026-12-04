import { PartIcon } from './movement.jsx';

export const grid = 'bg-[linear-gradient(to_right,rgba(244,244,242,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,244,242,.06)_1px,transparent_1px)] bg-[size:48px_48px]';
export const gridLight = '[&_:focus-visible]:outline-bronze bg-[linear-gradient(to_right,rgba(11,11,12,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,12,.07)_1px,transparent_1px)] bg-[size:48px_48px]';
export const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';
export const wide = '[font-stretch:125%]';
export const field = `w-full rounded-md border border-current bg-transparent px-4 py-3 text-base placeholder:text-current placeholder:opacity-70 ${focus}`;

const variants = {
  gold: 'border-gold bg-gold text-ink hover:bg-paper hover:border-paper',
  line: 'border-current hover:bg-gold hover:border-gold hover:text-ink',
  ink: 'border-ink bg-ink text-paper hover:bg-gold hover:border-gold hover:text-ink',
};

export function Button({ variant = 'gold', className = '', ...props }) {
  const Tag = props.href ? 'a' : 'button';
  return <Tag className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-md border px-6 text-sm font-semibold transition-colors duration-300 disabled:pointer-events-none disabled:border-dashed disabled:opacity-40 ${variants[variant]} ${focus} ${className}`} {...(Tag === 'button' ? { type: 'button' } : {})} {...props} />;
}

export const H2 = ({ children, className = '' }) => (
  <h2 className={`${wide} text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.02em] md:text-6xl ${className}`}>{children}</h2>
);

export const Section = ({ id, className = '', children }) => (
  <section id={id} className={`px-5 py-20 md:px-10 md:py-32 ${className}`}>
    <div className="mx-auto max-w-[1360px]">{children}</div>
  </section>
);

/** Recuadro de pieza del manual: cantidad + nombre. */
export const Part = ({ qty, label, icon, className = '' }) => (
  <div className={`flex items-center gap-3 rounded-md border border-paper/30 px-3 py-3 ${className}`}>
    {icon !== undefined && <PartIcon n={icon} />}
    <span className="flex min-w-0 flex-col">
      <span className={`${wide} text-xl font-bold leading-tight tabular-nums`}>{qty}</span>
      <span className="text-sm leading-snug opacity-80">{label}</span>
    </span>
  </div>
);

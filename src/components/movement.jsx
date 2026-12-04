const hourMarks = Array.from({ length: 12 }, (_, k) => {
  const a = (k * Math.PI) / 6, c = Math.cos(a), s = Math.sin(a);
  return `M${200 + c * 98} ${s * 33}L${200 + c * 116} ${s * 39}`;
}).join('');

export const radii = [150, 126, 112, 88, 124, 136];

const detail = [
  <g><ellipse cx="200" rx="126" ry="42" fill="none" /><path d="M142-47l-8-24h24l8 20M258-47l8-24h-24l-8 20M142 59l-8 22h24l8-18M258 59l8 22h-24l-8-18M350-9h18v22h-18" fill="none" /></g>,
  <g fill="none">{[[-60, -8], [50, 14], [20, -22], [-30, 20]].map(([x, y]) => <ellipse key={x} cx={200 + x} cy={y} rx="13" ry="5" />)}</g>,
  <g fill="none" strokeWidth="6" strokeDasharray="4 3">{[[-48, 34], [20, 46], [64, 22]].map(([x, r]) => <ellipse key={x} cx={200 + x} rx={r} ry={r * 0.34} />)}</g>,
  <g fill="none"><ellipse cx="200" rx="62" ry="21" /><ellipse cx="200" rx="30" ry="10" /><path d="M112 0h176" /></g>,
  <g fill="none" strokeWidth="4"><path d={hourMarks} /><path d="M200 0l-62-16M200 0l78 6" strokeWidth="6" /></g>,
  <path d="M112-14q40-24 104-18" fill="none" />,
];

/** Pieza n del reloj, centrada en (200, 0). */
export const Layer = ({ n, fill = 'none' }) => {
  const r = radii[n], ry = r * 0.34;
  return (
    <g transform="scale(1 .7)">
      <path d={`M${200 - r} 0v16a${r} ${ry} 0 0 0 ${r * 2} 0v-16`} fill={fill} />
      <ellipse cx="200" rx={r} ry={ry} fill={fill} />
      {detail[n]}
    </g>
  );
};

const teeth = Array.from({ length: 10 }, (_, k) => <path key={k} d="M24 3v6" transform={`rotate(${k * 36} 24 24)`} />);

/* A tamaño de icono cada pieza necesita silueta propia: caja, platina, rueda, volante. */
const icons = [
  <><path d="M15 11l2-8h14l2 8M15 37l2 8h14l2-8M39 20h5v8h-5" /><circle cx="24" cy="24" r="15" /><circle cx="24" cy="24" r="10" /></>,
  <><path d="M6 16q4-12 20-12 16 2 17 18-1 8-9 8l-6 12q-14 2-20-10z" /><circle cx="17" cy="15" r="4" /><circle cx="31" cy="20" r="3" /><circle cx="18" cy="32" r="5" /></>,
  <>{teeth}<circle cx="24" cy="24" r="15" /><circle cx="24" cy="24" r="4" /><path d="M24 9v11M24 28v11M9 24h11M28 24h11" /></>,
  <><circle cx="24" cy="24" r="20" /><path d="M4 24h40" /><path d="M24 24a3 3 0 0 1 6 0 6 6 0 0 1-12 0 9 9 0 0 1 18 0 12 12 0 0 1-12 12" /></>,
  <><circle cx="24" cy="24" r="20" /><path d="M24 7v4M24 37v4M7 24h4M37 24h4M24 24l-9-6M24 24l10-10" /></>,
  <><path d="M4 30q20-26 40 0z M4 30v5h40v-5" /><path d="M13 24q5-7 12-8" /></>,
];

export const PartIcon = ({ n }) => (
  <svg viewBox="0 0 48 48" className="size-10 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">{icons[n]}</svg>
);

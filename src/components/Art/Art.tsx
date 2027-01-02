import s from './Art.module.css';

const base = { viewBox: '0 0 320 220', className: s.art, role: 'img' } as const;

export const PrinterArt = () => (
  <svg {...base} aria-label="Impresora imprimiendo">
    <circle cx="160" cy="112" r="96" fill="#F1BBD3" opacity=".35" />
    <rect x="112" y="30" width="96" height="62" rx="4" fill="#fff" stroke="#800040" strokeWidth="3" />
    <rect x="64" y="80" width="192" height="82" rx="14" fill="#800040" />
    <rect x="96" y="122" width="128" height="10" rx="5" fill="#4d0026" />
    <g className={s.paper}>
      <rect x="108" y="128" width="104" height="62" rx="3" fill="#fff" stroke="#800040" strokeWidth="3" />
      <path d="M124 146h72M124 158h54M124 170h64" stroke="#F1BBD3" strokeWidth="6" strokeLinecap="round" />
    </g>
    <circle className={s.blink} cx="232" cy="100" r="6" fill="#7CFFB2" />
  </svg>
);

export const LaptopArt = () => (
  <svg {...base} aria-label="Laptop con gráficas">
    <circle cx="160" cy="108" r="96" fill="#F1BBD3" opacity=".35" />
    <rect x="68" y="42" width="184" height="124" rx="12" fill="#800040" />
    <rect x="80" y="54" width="160" height="100" rx="4" fill="#fff" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} className={s.bar} style={{ animationDelay: `${i * 0.25}s` }}
        x={98 + i * 27} y={78 + (4 - i) * 8} width="16" height={62 - (4 - i) * 8} rx="3"
        fill={i % 2 ? '#c2185b' : '#800040'} />
    ))}
    <path d="M40 168h240l-14 16H54z" fill="#4d0026" />
  </svg>
);

export const CodeArt = () => (
  <svg {...base} aria-label="Ventana de código">
    <circle cx="160" cy="110" r="96" fill="#F1BBD3" opacity=".35" />
    <rect x="56" y="38" width="208" height="146" rx="12" fill="#2b0a1a" />
    {['#ff7a9c', '#ffd166', '#7CFFB2'].map((c, i) => <circle key={c} cx={74 + i * 15} cy="56" r="5" fill={c} />)}
    {[[76, 90], [92, 120], [92, 80], [108, 100], [76, 60]].map(([x, w], i) => (
      <rect key={i} className={s.line} style={{ animationDelay: `${i * 0.4}s` }}
        x={x} y={76 + i * 20} width={w} height="8" rx="4" fill={i % 2 ? '#F1BBD3' : '#fff'} />
    ))}
  </svg>
);

export const ShieldArt = () => (
  <svg {...base} aria-label="Escudo de confianza">
    <circle cx="160" cy="110" r="96" fill="#F1BBD3" opacity=".35" />
    <circle className={s.ring} cx="160" cy="110" r="70" fill="none" stroke="#800040" strokeWidth="2" />
    <path d="M160 36l66 24v52c0 40-28 66-66 80-38-14-66-40-66-80V60z" fill="#800040" />
    <path className={s.check} d="M128 112l24 24 42-48" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MailArt = () => (
  <svg {...base} aria-label="Mensaje enviado">
    <circle cx="160" cy="110" r="96" fill="#F1BBD3" opacity=".35" />
    <g className={s.fly}>
      <rect x="82" y="70" width="156" height="104" rx="10" fill="#800040" />
      <path d="M82 80l78 55 78-55" fill="none" stroke="#F1BBD3" strokeWidth="6" strokeLinejoin="round" />
    </g>
    <circle className={s.blink} cx="244" cy="62" r="9" fill="#7CFFB2" />
    <path d="M40 96h28M30 118h40M44 140h24" stroke="#800040" strokeWidth="5" strokeLinecap="round" opacity=".35" />
  </svg>
);

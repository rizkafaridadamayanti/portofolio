import React from 'react';
import { Certificate } from '../types';

const BLUE = '#0b5cab';

/* Logo Cisco (batang + wordmark) */
const CiscoMark: React.FC<{ x: number; y: number; scale?: number; stacked?: boolean }> = ({ x, y, scale = 1, stacked = false }) => {
  const bars = [26, 36, 46, 54, 44, 60, 44, 54, 36];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {bars.map((h, i) => (
        <rect key={i} x={i * 11} y={-h} width={6} height={h} rx={1.5} fill="#1b1b1b" />
      ))}
      {stacked ? (
        <text x={48} y={20} textAnchor="middle" fontFamily="'Archivo', system-ui, sans-serif" fontWeight={800} fontSize={13} letterSpacing={1.5} fill="#1b1b1b">
          Cisco
        </text>
      ) : (
        <text x={34} y={22} textAnchor="start" fontFamily="'Archivo', system-ui, sans-serif" fontWeight={800} fontSize={19} letterSpacing={4} fill="#1b1b1b">
          CISCO
        </text>
      )}
    </g>
  );
};

/* Wordmark Python Institute */
const PythonMark: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <text x={0} y={0} fontFamily="'Archivo', system-ui, sans-serif" fontWeight={700} fontSize={30} fill="#1b1b1b" letterSpacing={-1}>
      Python
    </text>
    <text x={102} y={0} fontFamily="'Archivo', system-ui, sans-serif" fontWeight={500} fontSize={12} fill="#3a3a3a" letterSpacing={1.2}>
      INSTITUTE
    </text>
    <text x={0} y={17} fontFamily="'Archivo', system-ui, sans-serif" fontWeight={500} fontSize={8.5} fill="#8a8a8a" letterSpacing={1.1}>
      OPEN EDUCATION AND DEVELOPMENT GROUP
    </text>
    <rect x={196} y={-30} width={44} height={44} rx={10} fill="#2b5fd9" />
    <text x={218} y={4} textAnchor="middle" fontFamily="'Archivo', system-ui, sans-serif" fontWeight={700} fontSize={22} fill="#ffffff">
      PI
    </text>
  </g>
);

/* Pola garis lengkung halus di sudut kanan atas */
const WavePattern: React.FC = () => (
  <g stroke="#dde5ef" strokeWidth={1} fill="none" opacity={0.9}>
    {Array.from({ length: 18 }).map((_, i) => (
      <path
        key={i}
        d={`M ${520 + i * 26} -10 C ${660 + i * 24} ${90 + i * 7}, ${860 + i * 12} ${150 + i * 6}, 1065 ${70 + i * 20}`}
      />
    ))}
    {Array.from({ length: 9 }).map((_, i) => (
      <path
        key={`b${i}`}
        d={`M -10 ${640 - i * 18} C ${120 + i * 10} ${520 - i * 12}, ${260 + i * 14} ${612 - i * 10}, 420 ${648 - i * 6}`}
      />
    ))}
  </g>
);

/* QR dekoratif deterministik dari credential id */
const QrMark: React.FC<{ seed: string; x: number; y: number; size?: number }> = ({ seed, x, y, size = 74 }) => {
  const cells = 21;
  const unit = size / cells;
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rand = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 1000) / 1000;
  };
  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);
  const blocks: React.ReactNode[] = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (isFinder(r, c)) continue;
      if (rand() > 0.56) {
        blocks.push(<rect key={`${r}-${c}`} x={c * unit} y={r * unit} width={unit} height={unit} fill="#1b1b1b" />);
      }
    }
  }
  const finder = (fx: number, fy: number) => (
    <g key={`f${fx}-${fy}`}>
      <rect x={fx} y={fy} width={unit * 7} height={unit * 7} fill="#1b1b1b" />
      <rect x={fx + unit} y={fy + unit} width={unit * 5} height={unit * 5} fill="#ffffff" />
      <rect x={fx + unit * 2} y={fy + unit * 2} width={unit * 3} height={unit * 3} fill="#1b1b1b" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      {blocks}
      {finder(0, 0)}
      {finder(unit * (cells - 7), 0)}
      {finder(0, unit * (cells - 7))}
    </g>
  );
};

interface CertificateArtProps {
  cert: Certificate;
  recipient: string;
  className?: string;
  titleId?: string;
}

export const CertificateArt: React.FC<CertificateArtProps> = ({ cert, recipient, className = '', titleId }) => (
  <svg viewBox="0 0 1055 640" className={className} role="img" aria-labelledby={titleId} preserveAspectRatio="xMidYMid meet">
    {titleId && <title id={titleId}>{`${cert.title} — ${cert.issuer}`}</title>}
    <rect x={0} y={0} width={1055} height={640} fill="#ffffff" rx={6} />
    <rect x={5} y={5} width={1045} height={630} rx={4} fill="none" stroke="#e3e7ee" strokeWidth={4} />
    <rect x={14} y={14} width={1027} height={612} rx={3} fill="none" stroke="#eef1f6" strokeWidth={1.5} />
    <WavePattern />

    {/* Kepala / logo */}
    {cert.partner === 'Python Institute' ? (
      <>
        <CiscoMark x={62} y={58} scale={0.72} stacked />
        <text x={62} y={86} fontFamily="'Archivo', system-ui, sans-serif" fontSize={9.5} fontWeight={600} fill="#3a3a3a">
          Networking
        </text>
        <text x={62} y={98} fontFamily="'Archivo', system-ui, sans-serif" fontSize={9.5} fontWeight={600} fill="#3a3a3a">
          Academy
        </text>
        <line x1={158} y1={40} x2={158} y2={104} stroke="#d4d8e0" strokeWidth={1.2} />
        <PythonMark x={178} y={88} />
      </>
    ) : (
      <>
        <CiscoMark x={62} y={58} scale={0.78} />
        <line x1={196} y1={44} x2={196} y2={96} stroke="#d4d8e0" strokeWidth={1.2} />
        <text x={214} y={64} fontFamily="'Archivo', system-ui, sans-serif" fontSize={19} fontWeight={500} fill={BLUE}>
          Networking
        </text>
        <text x={214} y={87} fontFamily="'Archivo', system-ui, sans-serif" fontSize={19} fontWeight={500} fill={BLUE}>
          Academy
        </text>
      </>
    )}

    {/* Isi sertifikat */}
    <g textAnchor="middle" fontFamily="'Archivo', system-ui, sans-serif">
      <text x={527} y={172} fontSize={21} fill="#3d3d3d">
        This certificate is awarded to
      </text>
      <text x={527} y={236} fontSize={46} fontWeight={700} fill={BLUE} letterSpacing={0.5}>
        {recipient}
      </text>
      <text x={527} y={286} fontSize={20} fill="#3d3d3d">
        for successfully completing
      </text>
      <text x={527} y={336} fontSize={30} fontWeight={700} fill={BLUE}>
        {cert.title}
      </text>
      <text x={527} y={384} fontSize={18} fill="#3d3d3d">
        offered by Networking Academy
      </text>
      <text x={527} y={410} fontSize={18} fill="#3d3d3d">
        through the Cisco Networking Academy program.
      </text>
    </g>

    <line x1={62} y1={470} x2={993} y2={470} stroke="#e2e5ea" strokeWidth={1} />

    {/* Tanda tangan */}
    <text x={74} y={516} fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontSize={34} fill="#1b1b1b">
      {cert.signatureName}
    </text>
    <g fontFamily="'Archivo', system-ui, sans-serif" fill="#2b2b2b" fontSize={14.5}>
      <text x={74} y={548}>{cert.signatureName}</text>
      <text x={74} y={570}>{cert.signatureRole}</text>
      <text x={74} y={592}>Cisco Networking Academy</text>
    </g>

    {/* QR + tanggal */}
    {cert.credentialId && <QrMark seed={cert.credentialId} x={492} y={496} size={84} />}

    <g textAnchor="end" fontFamily="'Archivo', system-ui, sans-serif" fill="#2b2b2b">
      <text x={982} y={556} fontSize={16} fontWeight={700}>{cert.issued}</text>
      <text x={982} y={578} fontSize={14.5}>Completion Date</text>
    </g>

    {cert.credentialId && (
      <text x={527} y={616} textAnchor="middle" fontFamily="ui-monospace, Consolas, monospace" fontSize={10} fill="#8b8b8b">
        Cert ID: {cert.credentialId}
      </text>
    )}
  </svg>
);

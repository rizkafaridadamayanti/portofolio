import React from 'react';
import { X, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { Certificate } from '../types';
import { PERSONAL_INFO } from '../data/profile';
import { CertificateArt } from './CertificateArt';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div onClick={onClose} className="fixed inset-0 bg-[#0a0a0a]/70 backdrop-blur-[2px]" />

      <div className="modal">
        <div className="modal-accent" />

        <div className="modal-header">
          <div className="modal-head-row">
            <span className="modal-cat">Kredensial Terverifikasi</span>
            <button onClick={onClose} className="modal-close" aria-label="Tutup sertifikat">
              <X className="w-4 h-4" />
            </button>
          </div>
          <h3 className="modal-title">{certificate.title}</h3>
          <p className="modal-tagline">
            {certificate.issuer}{certificate.partner ? ` · ${certificate.partner}` : ''}
          </p>
        </div>

        <div className="modal-body">
          <div className="cert-modal-preview">
            <CertificateArt
              cert={certificate}
              recipient={PERSONAL_INFO.name}
              className="w-full h-auto block"
              titleId={`cert-${certificate.id}`}
            />
          </div>

          <section>
            <span className="label">Kompetensi</span>
            <div className="feature-list">
              {certificate.skills.map((s) => (
                <div key={s} className="feature-item">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="metric-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            <div className="metric-card">
              <div className="metric-label" style={{ marginTop: 0 }}>Tanggal selesai</div>
              <div className="metric-value" style={{ marginTop: '.35rem' }}>{certificate.issued}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label" style={{ marginTop: 0 }}>Penerbit</div>
              <div className="metric-value" style={{ marginTop: '.35rem' }}>{certificate.issuer}</div>
            </div>
          </div>

          {certificate.credentialId && (
            <div className="font-mono text-[.72rem] text-[var(--muted)] break-all">
              Cert ID: {certificate.credentialId}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <a href="https://www.netacad.com/" target="_blank" rel="noreferrer" className="btn-blue py-2.5 px-4 text-[.66rem]">
              <ShieldCheck className="w-3.5 h-3.5" /> Verifikasi di Cisco NetAcad <ExternalLink className="w-3 h-3" />
            </a>
            <button onClick={onClose} className="btn-outline py-2.5 px-4 text-[.66rem]">
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

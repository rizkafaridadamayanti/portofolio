import React, { useState } from 'react';
import { Project } from '../types';

interface Palette {
  primary: string;
  soft: string;
  url: string;
}

const PALETTES: Record<string, Palette> = {
  'teman-belajar': { primary: '#79c0ff', soft: 'rgba(121, 192, 255, .16)', url: 'temanbelajar.id/learning' },
  safechat: { primary: '#7ee787', soft: 'rgba(126, 231, 135, .16)', url: 'safechat.app/dashboard' },
  kedataform: { primary: '#d2a8ff', soft: 'rgba(210, 168, 255, .16)', url: 'kedataform.ai/editor' },
  'voice-to-text': { primary: '#ffa657', soft: 'rgba(255, 166, 87, .16)', url: 'voicetotext.app/transcribe' },
  tinogona: { primary: '#f778ba', soft: 'rgba(247, 120, 186, .16)', url: 'tinogona.app/booking' },
  wanacafe: { primary: '#e08a9b', soft: 'rgba(224, 138, 155, .16)', url: 'wanacafe.app/dashboard' },
  finstart: { primary: '#8ab17d', soft: 'rgba(138, 177, 125, .16)', url: 'finstart.app/overview' },
  produktifku: { primary: '#f08aa8', soft: 'rgba(240, 138, 168, .16)', url: 'produktifku.app/today' },
  asa: { primary: '#7ee787', soft: 'rgba(126, 231, 135, .16)', url: 'asa-bot.app/digest' },
  nusastay: { primary: '#79c0ff', soft: 'rgba(121, 192, 255, .16)', url: 'nusastay.app/search' },
};

const Mockup: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'wanacafe':
      return (
        <div className="pv-app">
          <div className="pv-side">
            <span className="pv-logo">W</span>
            <span className="pv-nav pv-nav-on">Dashboard</span>
            <span className="pv-nav">Pesanan</span>
            <span className="pv-nav">Stok</span>
            <span className="pv-nav">Laporan</span>
          </div>
          <div className="pv-main">
            <div className="pv-head">
              <span>Ringkasan Operasional</span>
              <span className="pv-pill">Owner</span>
            </div>
            <div className="pv-stats">
              <div className="pv-stat"><span>Pesanan</span><strong>24</strong></div>
              <div className="pv-stat"><span>Stok</span><strong>3</strong></div>
              <div className="pv-stat"><span>Menu</span><strong>18</strong></div>
            </div>
            <div className="pv-list">
              <div className="pv-row"><span>#A-024</span><span>2x Kopi Susu</span><span className="pv-status">Diproses</span></div>
              <div className="pv-row"><span>#A-023</span><span>1x Matcha</span><span className="pv-status">Siap</span></div>
              <div className="pv-row"><span>#A-022</span><span>3x Croissant</span><span className="pv-status">Selesai</span></div>
            </div>
          </div>
        </div>
      );

    case 'finstart':
      return (
        <div className="pv-app">
          <div className="pv-side">
            <span className="pv-logo">F</span>
            <span className="pv-nav pv-nav-on">Ringkasan</span>
            <span className="pv-nav">Transaksi</span>
            <span className="pv-nav">Laporan</span>
            <span className="pv-nav">Kelola</span>
          </div>
          <div className="pv-main">
            <div className="pv-head">
              <span>Ringkasan Keuangan</span>
              <span className="pv-pill">Q2</span>
            </div>
            <div className="pv-stats pv-stats-2">
              <div className="pv-stat"><span>Kas masuk</span><strong>Rp48jt</strong></div>
              <div className="pv-stat"><span>Pengeluaran</span><strong>Rp12jt</strong></div>
            </div>
            <div className="pv-chart">
              {[42, 65, 48, 82, 58, 92, 70].map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      );

    case 'produktifku':
      return (
        <div className="pv-main pv-single">
          <div className="pv-head">
            <span>Hari Ini</span>
            <span className="pv-pill">Senin</span>
          </div>
          <div className="pv-cols">
            <div className="pv-panel">
              <span className="pv-panel-label">Jadwal</span>
              <div className="pv-sched-row"><span>08.00</span><span>Kuliah</span></div>
              <div className="pv-sched-row"><span>13.00</span><span>Magang</span></div>
              <div className="pv-sched-row"><span>19.00</span><span>Belajar</span></div>
            </div>
            <div className="pv-ai">
              <span className="pv-panel-label">Asisten AI</span>
              <div className="pv-ai-bubble">Gimana refleksi minggu ini?</div>
              <div className="pv-ai-reply">Konsisten 5 hari terakhir — ritmenya bagus, pertahankan.</div>
            </div>
          </div>
          <div className="pv-mood">
            <span>Mood</span>
            <i className="on" /><i className="on" /><i className="on" /><i /><i />
          </div>
        </div>
      );

    case 'asa':
      return (
        <div className="pv-main pv-single pv-chat">
          <div className="pv-head">
            <span>ASA · Karang Taruna</span>
            <span className="pv-pill">AI digest</span>
          </div>
          <div className="pv-bubbles">
            <div className="pv-bubble pv-in">Rapat kerja jam 19.00 di balai warga ya</div>
            <div className="pv-bubble pv-in pv-short">Jangan lupa bawa proposal</div>
            <div className="pv-bubble pv-out">Rangkuman harian: rapat 19.00 · bawa proposal · 12 pesan diringkas</div>
            <div className="pv-digest">DeepSeek · digest otomatis</div>
          </div>
        </div>
      );

    case 'nusastay':
      return (
        <div className="pv-main pv-single">
          <div className="pv-head">
            <span>NusaStay</span>
            <span className="pv-pill">Destinasi Indonesia</span>
          </div>
          <div className="pv-search">
            <span>Cari destinasi...</span>
            <span>Tanggal</span>
            <span className="pv-btn">Cari</span>
          </div>
          <div className="pv-cards">
            <div className="pv-card">
              <i className="pv-thumb pv-thumb-1" />
              <strong>Ubud</strong>
              <span>Budaya · Alam</span>
            </div>
            <div className="pv-card">
              <i className="pv-thumb pv-thumb-2" />
              <strong>Labuan Bajo</strong>
              <span>Pantai · Pulau</span>
            </div>
            <div className="pv-card">
              <i className="pv-thumb pv-thumb-3" />
              <strong>Yogyakarta</strong>
              <span>Kota · Kuliner</span>
            </div>
          </div>
        </div>
      );

    case 'teman-belajar':
      return (
        <div className="pv-app">
          <div className="pv-side">
            <span className="pv-logo">T</span>
            <span className="pv-nav pv-nav-on">Belajar</span>
            <span className="pv-nav">Kelas</span>
            <span className="pv-nav">Progres</span>
            <span className="pv-nav">AI Tutor</span>
          </div>
          <div className="pv-main">
            <div className="pv-head">
              <span>Teman Belajar</span>
              <span className="pv-pill">AI Learning</span>
            </div>
            <div className="pv-stats">
              <div className="pv-stat"><span>Kelas</span><strong>4</strong></div>
              <div className="pv-stat"><span>Progres</span><strong>72%</strong></div>
              <div className="pv-stat"><span>AI Tutor</span><strong>Aktif</strong></div>
            </div>
            <div className="pv-list">
              <div className="pv-row"><span>01</span><span>Dasar Pemrograman</span><span className="pv-status">Lanjut</span></div>
              <div className="pv-row"><span>02</span><span>Struktur Data</span><span className="pv-status">Selesai</span></div>
              <div className="pv-row"><span>03</span><span>Latihan AI</span><span className="pv-status">Baru</span></div>
            </div>
          </div>
        </div>
      );

    case 'safechat':
      return (
        <div className="pv-main pv-single">
          <div className="pv-head">
            <span>SafeChat</span>
            <span className="pv-pill">Data Protection</span>
          </div>
          <div className="pv-stats pv-stats-2">
            <div className="pv-stat"><span>Masking</span><strong>Aktif</strong></div>
            <div className="pv-stat"><span>Auth</span><strong>Terlindungi</strong></div>
          </div>
          <div className="pv-list">
            <div className="pv-row"><span>Email</span><span>rizka@•••••.com</span><span className="pv-status">Masked</span></div>
            <div className="pv-row"><span>Telepon</span><span>+62 8•••••</span><span className="pv-status">Masked</span></div>
            <div className="pv-row"><span>NIK</span><span>35•••••</span><span className="pv-status">Masked</span></div>
          </div>
        </div>
      );

    case 'kedataform':
      return (
        <div className="pv-main pv-single">
          <div className="pv-head">
            <span>Kedataform</span>
            <span className="pv-pill">AI Form Generator</span>
          </div>
          <div className="pv-cols">
            <div className="pv-panel">
              <span className="pv-panel-label">Form Editor</span>
              <div className="pv-sched-row"><span>01</span><span>Nama lengkap</span></div>
              <div className="pv-sched-row"><span>02</span><span>Email</span></div>
              <div className="pv-sched-row"><span>03</span><span>Kategori</span></div>
            </div>
            <div className="pv-ai">
              <span className="pv-panel-label">AI Generate</span>
              <div className="pv-ai-bubble">Buat form pendaftaran peserta</div>
              <div className="pv-ai-reply">3 field dibuat — atur urutan dengan drag &amp; drop.</div>
            </div>
          </div>
        </div>
      );

    case 'voice-to-text':
      return (
        <div className="pv-main pv-single">
          <div className="pv-head">
            <span>Voice to Text</span>
            <span className="pv-pill">Prototype</span>
          </div>
          <div className="pv-wave">
            {Array.from({ length: 22 }).map((_, i) => (
              <i key={i} style={{ height: `${22 + ((i * 17) % 68)}%` }} />
            ))}
          </div>
          <div className="pv-transcript">
            <span>Transcript</span>
            <p>&ldquo;Rapat dimulai pukul 19.00 di balai warga.&rdquo;</p>
          </div>
        </div>
      );

    case 'tinogona':
      return (
        <div className="pv-main pv-single">
          <div className="pv-head">
            <span>Tinogona</span>
            <span className="pv-pill">Booking Platform</span>
          </div>
          <div className="pv-search">
            <span>Cari booking...</span>
            <span>Filter tanggal</span>
            <span className="pv-btn">Cari</span>
          </div>
          <div className="pv-list">
            <div className="pv-row"><span>#TK-01</span><span>Booking pelanggan</span><span className="pv-status">Terkonfirmasi</span></div>
            <div className="pv-row"><span>#TK-02</span><span>Booking pelanggan</span><span className="pv-status">Menunggu</span></div>
            <div className="pv-row"><span>#TK-03</span><span>Booking pelanggan</span><span className="pv-status">Selesai</span></div>
          </div>
        </div>
      );

    default:
      return (
        <div className="pv-main pv-single">
          <div className="pv-head"><span>Project preview</span></div>
          <div className="pv-panel">
            <span className="pv-panel-label">UI</span>
          </div>
        </div>
      );
  }
};

export const ProjectPreview: React.FC<{ project: Project; className?: string }> = ({ project, className = '' }) => {
  const [failed, setFailed] = useState(false);
  const palette = PALETTES[project.id] ?? {
    primary: project.accentColor,
    soft: 'rgba(88, 166, 255, .14)',
    url: `${project.id}.app`,
  };
  const showPhoto = Boolean(project.image) && !failed;

  return (
    <div
      className={`project-preview ${showPhoto ? 'project-preview-photo' : ''} ${className}`}
      style={{ '--pv': palette.primary, '--pv-soft': palette.soft } as React.CSSProperties}
    >
      {showPhoto ? (
        <img
          src={project.image}
          alt={`Tangkapan layar ${project.title}`}
          className="preview-photo"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="preview-window" aria-hidden="true">
          <div className="preview-bar">
            <span className="preview-dots"><i /><i /><i /></span>
            <span className="preview-url">{palette.url}</span>
            <span className="preview-tag">UI preview</span>
          </div>
          <div className="preview-screen">
            <Mockup id={project.id} />
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useLayoutEffect, useRef, useState } from 'react';
import { Send, CheckCircle2, Copy, Check, Loader2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, CONTACT_ENDPOINT, WEB3FORMS_KEY } from '../data/profile';
import { Chapter } from './Chapter';
import { gsap } from '../lib/gsap';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 78%', once: true },
          defaults: { ease: 'power3.out' },
        });

        gsap.set('.contact-info-col', { opacity: 0, x: -60 });
        gsap.set('.contact-form-card', { opacity: 0, x: 60 });

        tl.to('.contact-info-col', { opacity: 1, x: 0, duration: 0.8 }, 0)
          .to('.contact-form-card', { opacity: 1, x: 0, duration: 0.8 }, 0.1);
      });

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 82%', once: true },
          defaults: { ease: 'power3.out' },
        });

        gsap.set('.contact-info-col', { opacity: 0, y: 20 });
        gsap.set('.contact-form-card', { opacity: 0, y: 20 });

        tl.to('.contact-info-col', { opacity: 1, y: 0, duration: 0.65 }, 0)
          .to('.contact-form-card', { opacity: 1, y: 0, duration: 0.65 }, 0.1);
      });
    }, root);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message || status === 'sending') return;

    if (!WEB3FORMS_KEY || WEB3FORMS_KEY.startsWith('GANTI')) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const fd = new FormData();
      fd.append('access_key', WEB3FORMS_KEY);
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('message', form.message);
      fd.append('subject', `Pesan portofolio dari ${form.name}`);
      fd.append('from_name', 'Portofolio Rizka');
      fd.append('replyto', form.email);
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fd,
      });
      const data = await res.json().catch(() => null);
      setStatus(res.ok && data?.success ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const mailtoFallback = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    `Pesan portofolio dari ${form.name || ''}`
  )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;

  const copy = () => {
    navigator.clipboard?.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Chapter id="kontak" num="07" path="contact" railLabel="KONTAK" theme="light" titleMode="chars" kicker="Hubungi Saya" title={<>Mari <em>berbincang.</em></>}>
      <div className="contact-grid" ref={rootRef}>
        <div className="contact-info-col">
          <p className="chapter-intro">
            Terbuka untuk magang, kerja sama, atau sekadar bertukar pikiran soal web,
            AI, dan IoT. Saya balas kurang dari 24 jam.
          </p>

          <div className="contact-card">
            <div className="contact-row">
              <span className="label">Email</span>
              <div className="contact-email-row">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="contact-email">
                  {PERSONAL_INFO.email}
                </a>
                <button onClick={copy} className="copy-btn" aria-label="Salin email">
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="contact-row">
              <span className="label">Sosial</span>
              <div className="contact-socials">
                <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="contact-social">
                  GitHub <ArrowUpRight className="w-3 h-3" />
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="contact-social">
                  LinkedIn <ArrowUpRight className="w-3 h-3" />
                </a>
                <a href={PERSONAL_INFO.instagram} target="_blank" rel="noreferrer" className="contact-social">
                  Instagram <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="contact-row">
              <span className="label">Lokasi</span>
              <div className="contact-location">{PERSONAL_INFO.campusLocation}</div>
            </div>
          </div>
        </div>

        <div className="contact-card contact-form-card">
          {status === 'sent' ? (
            <div className="py-8 text-center">
              <div className="success-icon">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-[1.15rem] uppercase font-extrabold text-[var(--ink)] mb-1.5">Pesan terkirim.</h3>
              <p className="text-[.82rem] text-[var(--muted)] leading-relaxed">
                Terima kasih, {form.name}. Balasan akan dikirim ke {form.email}.
              </p>
              <button
                onClick={() => { setForm({ name: '', email: '', message: '' }); setStatus('idle'); }}
                className="btn-ghost mt-6"
              >
                Kirim pesan lain
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="nama">Nama</label>
                  <input
                    id="nama"
                    className="field"
                    placeholder="Nama kamu"
                    required
                    disabled={status === 'sending'}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    className="field"
                    type="email"
                    placeholder="nama@email.com"
                    required
                    disabled={status === 'sending'}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="pesan">Pesan</label>
                <textarea
                  id="pesan"
                  className="field resize-none"
                  rows={4}
                  placeholder="Ceritakan proyek atau tawaran kamu..."
                  required
                  disabled={status === 'sending'}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              {status === 'error' && (
                <div className="form-error">
                  <AlertCircle className="w-4 h-4" />
                  <span>
                    Kirim langsung lewat{' '}
                    <a href={mailtoFallback}>aplikasi email kamu</a>{' '}
                    — pesan sudah terisi otomatis.
                  </span>
                </div>
              )}

              <button type="submit" disabled={status === 'sending'} className="btn-blue disabled:opacity-70 w-full sm:w-auto">
                {status === 'sending' ? (
                  <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Mengirim…</>
                ) : (
                  <><Send className="w-3.5 h-3.5" /> Kirim pesan</>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </Chapter>
  );
};

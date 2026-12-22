import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

interface ChapterProps {
  id: string;
  num: string;
  kicker: string;
  path?: string;
  railLabel?: string;
  theme?: 'dark' | 'light';
  titleMode?: 'mask' | 'chars';
  title: React.ReactNode;
  children: React.ReactNode;
}

const splitChars = (node: React.ReactNode, key = 'c'): React.ReactNode => {
  if (typeof node === 'string') {
    return Array.from(node).map((ch, i) => (
      <span key={`${key}-${i}`} className="chapter-char">
        {ch === ' ' ? '\u00A0' : ch}
      </span>
    ));
  }
  if (Array.isArray(node)) {
    return node.map((child, i) => (
      <React.Fragment key={`${key}-f-${i}`}>{splitChars(child, `${key}-${i}`)}</React.Fragment>
    ));
  }
  if (React.isValidElement(node)) {
    const el = node as React.ReactElement<{ children?: React.ReactNode }>;
    return React.cloneElement(el, { ...el.props, children: splitChars(el.props.children, `${key}-ch`) });
  }
  return node;
};

export const Chapter: React.FC<ChapterProps> = ({
  id,
  num,
  kicker,
  railLabel,
  title,
  titleMode = 'mask',
  children,
  theme = 'dark',
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const index = root.querySelector<HTMLElement>('.section-index');
    const rule = root.querySelector<HTMLElement>('.chapter-rule');
    const titleInner = root.querySelector<HTMLElement>('.chapter-title-inner');
    const chars = Array.from(root.querySelectorAll<HTMLElement>('.chapter-char'));

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 78%', once: true },
          defaults: { ease: 'power3.out' },
        });

        if (index) {
          gsap.set(index, { rotationX: -85, y: 18, opacity: 0, transformPerspective: 600 });
          tl.to(index, { rotationX: 0, y: 0, opacity: 1, duration: 0.75 }, 0);
        }
        if (rule) {
          gsap.set(rule, { scaleX: 0 });
          tl.to(rule, { scaleX: 1, duration: 0.65 }, 0.12);
        }
        if (chars.length) {
          gsap.set(chars, { yPercent: 115, opacity: 0 });
          tl.to(chars, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.035 }, 0.2);
        } else if (titleInner) {
          gsap.set(titleInner, { yPercent: 115 });
          tl.to(titleInner, { yPercent: 0, duration: 0.85 }, 0.2);
        }
      });

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 82%', once: true },
          defaults: { ease: 'power3.out' },
        });

        if (index) {
          gsap.set(index, { y: 10, opacity: 0 });
          tl.to(index, { y: 0, opacity: 1, duration: 0.6 }, 0);
        }
        if (rule) {
          gsap.set(rule, { scaleX: 0 });
          tl.to(rule, { scaleX: 1, duration: 0.6 }, 0.08);
        }
        if (chars.length) {
          gsap.set(chars, { yPercent: 110, opacity: 0 });
          tl.to(chars, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.02 }, 0.14);
        } else if (titleInner) {
          gsap.set(titleInner, { yPercent: 110 });
          tl.to(titleInner, { yPercent: 0, duration: 0.65 }, 0.14);
        }
      });
    }, root);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id={id} className={`chapter section-${theme}`}>
      <div className="container-main">
        <div className="section-shell">
          <aside className="section-rail" aria-hidden="true">
            <span className="section-index">{num}</span>
            <span className="section-rail-line" />
            <span className="section-rail-label">{railLabel ?? kicker}</span>
          </aside>

          <div className="section-main">
            <div className="chapter-head">
              <div className="chapter-meta">
                <span className="chapter-kicker">{kicker}</span>
                <span className="chapter-rule" aria-hidden="true" />
              </div>
              <div className="chapter-title-mask">
                <h2 className="chapter-title">
                  {titleMode === 'chars' ? splitChars(title) : (
                    <span className="chapter-title-inner">{title}</span>
                  )}
                </h2>
              </div>
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
};

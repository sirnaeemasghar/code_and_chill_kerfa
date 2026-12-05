import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { bindCardLift, bindMagnetic, morphPill, splitReveal } from '../lib/motion';
import { REPS } from '../data/kerfaData';

export function fmtMoney(n) {
  return '$' + Math.round(Number(n || 0)).toLocaleString('en-US');
}

export function fmtCompact(n) {
  const v = Number(n || 0);
  if (v >= 10000) return '$' + (v / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return fmtMoney(v);
}

export function SplitTitle({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.dataset.splitText = text;
      splitReveal(ref.current);
    }
  }, [text]);
  return (
    <h1 ref={ref} data-split="">
      {text}
    </h1>
  );
}

export function MagneticButton({ children, className = '', onClick, type = 'button', ...rest }) {
  const ref = useRef(null);
  useEffect(() => bindMagnetic(ref.current), []);
  return (
    <button ref={ref} type={type} className={`magnetic ${className}`} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export function LiftCard({ children, className = '', onClick, ...rest }) {
  const ref = useRef(null);
  useEffect(() => bindCardLift(ref.current), []);
  return (
    <div ref={ref} data-lift="" className={`glass card ${className}`} onClick={onClick} {...rest}>
      {children}
    </div>
  );
}

export function MorphSegmented({ options = [], value, onChange, className = '' }) {
  const containerRef = useRef(null);
  const thumbRef = useRef(null);
  const btnRefs = useRef({});
  const mountedRef = useRef(false);

  useLayoutEffect(() => {
    const target = btnRefs.current[value];
    if (containerRef.current && thumbRef.current && target) {
      morphPill(containerRef.current, thumbRef.current, target, !mountedRef.current);
      mountedRef.current = true;
    }
  }, [value, options]);

  useEffect(() => {
    const onResize = () => {
      const target = btnRefs.current[value];
      if (containerRef.current && thumbRef.current && target) {
        morphPill(containerRef.current, thumbRef.current, target, true);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [value]);

  return (
    <div ref={containerRef} className={`seg ${className}`}>
      <div ref={thumbRef} className="seg__thumb" />
      {options.map((opt) => (
        <button
          key={opt.value}
          ref={(el) => (btnRefs.current[opt.value] = el)}
          type="button"
          className={`seg__btn ${value === opt.value ? 'is-active' : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function MorphTabs({ tabs = [], value, onChange }) {
  const containerRef = useRef(null);
  const pillRef = useRef(null);
  const btnRefs = useRef({});
  const mountedRef = useRef(false);

  useLayoutEffect(() => {
    const target = btnRefs.current[value];
    if (containerRef.current && pillRef.current && target) {
      morphPill(containerRef.current, pillRef.current, target, !mountedRef.current);
      mountedRef.current = true;
    }
  }, [value, tabs]);

  return (
    <div ref={containerRef} className="tabs">
      <div ref={pillRef} className="tabs__pill" />
      {tabs.map((t) => (
        <button
          key={t.value}
          ref={(el) => (btnRefs.current[t.value] = el)}
          type="button"
          className={`tabs__btn ${value === t.value ? 'is-active' : ''}`}
          onClick={() => onChange(t.value)}
        >
          <span>{t.label}</span>
          {t.count !== undefined && <span className="tabs__count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function RepAvatar({ repId, size = 'sm' }) {
  const rep = REPS.find((r) => r.id === repId) || REPS[0];
  return (
    <span className={`ava ${size === 'lg' ? 'ava--lg' : ''}`} style={{ background: rep.color }} title={rep.name}>
      {rep.initials}
    </span>
  );
}

export function getRep(repId) {
  return REPS.find((r) => r.id === repId) || REPS[0];
}

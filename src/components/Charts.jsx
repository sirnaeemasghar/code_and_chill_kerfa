import React, { useEffect, useMemo, useRef, useState } from 'react';
import { dur, gsap, MOTION_SCALE, prefersReducedMotion } from '../lib/motion';

function buildSmoothPath(points) {
  if (!points.length) return '';
  if (points.length === 1) return `M${points[0].x},${points[0].y}`;
  let d = `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

function resampleArray(arr, count = 13) {
  if (!arr.length) return Array(count).fill(0);
  if (arr.length === count) return arr;
  return Array.from({ length: count }, (_, i) => {
    const pos = (i / (count - 1)) * (arr.length - 1);
    const lo = Math.floor(pos);
    const hi = Math.min(arr.length - 1, Math.ceil(pos));
    const t = pos - lo;
    return arr[lo] * (1 - t) + arr[hi] * t;
  });
}

export function Sparkline({ data = [], color = 'var(--accent)' }) {
  const pts = useMemo(() => {
    if (!data.length) return [];
    const min = Math.min(...data);
    const max = Math.max(...data);
    const span = max - min || 1;
    return data.map((v, i) => ({
      x: (i / Math.max(1, data.length - 1)) * 90 + 1,
      y: 26 - ((v - min) / span) * 20,
    }));
  }, [data]);

  const path = useMemo(() => buildSmoothPath(pts), [pts]);
  const area = pts.length ? `${path} L${pts[pts.length - 1].x},30 L${pts[0].x},30 Z` : '';

  return (
    <svg width="92" height="30" viewBox="0 0 92 30" style={{ overflow: 'visible', flexShrink: 0 }}>
      <path d={area} fill={color} fillOpacity="0.14" />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function RevenueAreaChart({ current = [], previous = [], labels = [], scale = 1 }) {
  const svgRef = useRef(null);
  const lineRef = useRef(null);
  const fillRef = useRef(null);
  const cmpRef = useRef(null);
  const hasDrawnRef = useRef(false);
  const [hoverIdx, setHoverIdx] = useState(null);

  const W = 720;
  const H = 200;
  const PAD_L = 42;
  const PAD_R = 12;
  const PAD_T = 14;
  const PAD_B = 26;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  const targetCur = useMemo(() => resampleArray(current, 13).map((v) => Math.round(v * scale)), [current, scale]);
  const targetPrev = useMemo(() => resampleArray(previous, 13).map((v) => Math.round(v * scale)), [previous, scale]);
  const maxVal = useMemo(() => {
    const m = Math.max(...targetCur, ...targetPrev, 20);
    return Math.ceil(m / 20) * 20;
  }, [targetCur, targetPrev]);

  const toPts = (vals) =>
    vals.map((v, i) => ({
      x: PAD_L + (i / Math.max(1, vals.length - 1)) * plotW,
      y: PAD_T + plotH - (v / maxVal) * plotH,
      val: Math.round(v),
    }));

  const targetCurPts = useMemo(() => toPts(targetCur), [targetCur, maxVal, plotW, plotH]);
  const targetPrevPts = useMemo(() => toPts(targetPrev), [targetPrev, maxVal, plotW, plotH]);

  const [animCur, setAnimCur] = useState(targetCur);
  const [animPrev, setAnimPrev] = useState(targetPrev);
  const [animMax, setAnimMax] = useState(maxVal);
  const animProxyRef = useRef({ cur: [...targetCur], prev: [...targetPrev], max: maxVal });
  const morphTweenRef = useRef(null);

  // Initial stroke-draw entrance
  useEffect(() => {
    const line = lineRef.current;
    const fill = fillRef.current;
    const cmp = cmpRef.current;
    if (!line || prefersReducedMotion() || hasDrawnRef.current) return;
    hasDrawnRef.current = true;

    const len = line.getTotalLength();
    gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(line, {
      strokeDashoffset: 0,
      duration: dur(1.2),
      ease: 'power2.inOut',
      onComplete: () => gsap.set(line, { strokeDasharray: 'none' }),
    });
    if (fill) {
      gsap.fromTo(fill, { opacity: 0 }, { opacity: 1, duration: dur(0.9), delay: dur(0.3), ease: 'power2.out' });
    }
    if (cmp) {
      gsap.fromTo(cmp, { opacity: 0 }, { opacity: 0.65, duration: dur(0.6), delay: dur(0.6), ease: 'power2.out' });
    }
  }, []);

  // Smooth curve morph on range or channel toggle
  useEffect(() => {
    morphTweenRef.current?.kill();
    if (prefersReducedMotion()) {
      setAnimCur(targetCur);
      setAnimPrev(targetPrev);
      setAnimMax(maxVal);
      return;
    }
    const proxy = animProxyRef.current;
    const tweenObj = { t: 0 };
    const startCur = [...proxy.cur];
    const startPrev = [...proxy.prev];
    const startMax = proxy.max || maxVal;
    morphTweenRef.current = gsap.to(tweenObj, {
      t: 1,
      duration: dur(0.85),
      ease: 'expo.inOut',
      onUpdate: () => {
        const p = tweenObj.t;
        const nextCur = targetCur.map((v, i) => startCur[i] + (v - startCur[i]) * p);
        const nextPrev = targetPrev.map((v, i) => startPrev[i] + (v - startPrev[i]) * p);
        const nextMax = startMax + (maxVal - startMax) * p;
        proxy.cur = nextCur;
        proxy.prev = nextPrev;
        proxy.max = nextMax;
        setAnimCur(nextCur);
        setAnimPrev(nextPrev);
        setAnimMax(nextMax);
      },
    });
    return () => morphTweenRef.current?.kill();
  }, [targetCur, targetPrev, maxVal]);

  const toAnimPts = (vals) =>
    vals.map((v, i) => ({
      x: PAD_L + (i / Math.max(1, vals.length - 1)) * plotW,
      y: Math.max(PAD_T, Math.min(PAD_T + plotH, PAD_T + plotH - (v / Math.max(1, animMax)) * plotH)),
      val: Math.round(v),
    }));

  const curPts = useMemo(() => toAnimPts(animCur), [animCur, animMax, plotW, plotH]);
  const prevPts = useMemo(() => toAnimPts(animPrev), [animPrev, animMax, plotW, plotH]);

  const curPath = useMemo(() => buildSmoothPath(curPts), [curPts]);
  const prevPath = useMemo(() => buildSmoothPath(prevPts), [prevPts]);
  const areaPath = curPts.length
    ? `${curPath} L${curPts[curPts.length - 1].x},${PAD_T + plotH} L${curPts[0].x},${PAD_T + plotH} Z`
    : '';

  const handleMove = (e) => {
    const svg = svgRef.current;
    if (!svg || !targetCurPts.length) return;
    const rect = svg.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    let best = 0;
    let bestDist = Infinity;
    targetCurPts.forEach((p, i) => {
      const d = Math.abs(p.x - relX);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setHoverIdx(best);
  };

  const yTicks = [0, 0.25, 0.5, 0.75, 1];
  const activePt = hoverIdx !== null ? curPts[hoverIdx] : null;
  const activePrev = hoverIdx !== null ? prevPts[hoverIdx] : null;

  return (
    <div className="area" onMouseLeave={() => setHoverIdx(null)}>
      <svg
        ref={svgRef}
        className="area__svg"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        onMouseMove={handleMove}
      >
        <defs>
          <linearGradient id="kerfaAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        <g className="area__grid">
          {yTicks.map((t, i) => {
            const y = PAD_T + plotH * (1 - t);
            return <line key={i} x1={PAD_L} y1={y} x2={W - PAD_R} y2={y} />;
          })}
        </g>

        <g className="area__axis">
          {yTicks.map((t, i) => {
            const y = PAD_T + plotH * (1 - t);
            const val = Math.round(maxVal * t);
            return (
              <text key={i} x={0} y={y + 4}>
                ${val}k
              </text>
            );
          })}
          {labels.map((lbl, i) => {
            const x = PAD_L + (i / Math.max(1, labels.length - 1)) * plotW;
            return (
              <text key={lbl} x={x} y={H - 4} textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}>
                {lbl}
              </text>
            );
          })}
        </g>

        <path ref={fillRef} className="area__fill" d={areaPath} fill="url(#kerfaAreaGrad)" />
        <path ref={cmpRef} className="area__cmp" d={prevPath} />
        <path ref={lineRef} className="area__line" d={curPath} />

        {activePt && (
          <>
            <line className="area__cursor" x1={activePt.x} y1={PAD_T} x2={activePt.x} y2={PAD_T + plotH} />
            <circle className="area__dot" cx={activePt.x} cy={activePt.y} r="5" />
          </>
        )}
      </svg>

      {activePt && (
        <div
          className="charttip"
          style={{
            left: `${(activePt.x / W) * 100}%`,
            top: `${Math.max(16, (activePt.y / H) * 100 - 4)}%`,
          }}
        >
          <div style={{ fontWeight: 700 }}>${activePt.val}k</div>
          {activePrev && <div style={{ color: 'var(--muted)' }}>Last year: ${activePrev.val}k</div>}
        </div>
      )}
    </div>
  );
}

export function ReportBarChart({ items = [] }) {
  const wrapRef = useRef(null);
  const [tip, setTip] = useState(null);
  const maxVal = Math.max(...items.map((d) => Math.max(d.value, d.prev || 0)), 1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return;
    const bars = el.querySelectorAll('.bars__bar');
    const ghosts = el.querySelectorAll('.bars__ghost');
    gsap.killTweensOf([bars, ghosts]);
    gsap.fromTo(
      bars,
      { scaleY: 0, transformOrigin: 'bottom' },
      {
        scaleY: 1,
        duration: dur(1.0),
        ease: 'expo.out',
        stagger: 0.04 * MOTION_SCALE,
        delay: dur(0.15),
        clearProps: 'transform',
      }
    );
    gsap.fromTo(
      ghosts,
      { scaleY: 0, transformOrigin: 'bottom' },
      {
        scaleY: 1,
        duration: dur(1.1),
        ease: 'expo.out',
        stagger: 0.04 * MOTION_SCALE,
        delay: dur(0.05),
        clearProps: 'transform',
      }
    );
  }, [items]);

  return (
    <div ref={wrapRef} style={{ position: 'relative' }} onMouseLeave={() => setTip(null)}>
      <svg className="bars__svg" viewBox="0 0 680 230">
        {items.map((item, i) => {
          const bw = Math.min(48, 520 / Math.max(1, items.length));
          const gap = (620 - bw * items.length) / Math.max(1, items.length - 1);
          const x = 30 + i * (bw + (items.length > 1 ? gap : 0));
          const h = (item.value / maxVal) * 170;
          const gh = ((item.prev || 0) / maxVal) * 170;
          return (
            <g
              key={item.label}
              className={`bars__col ${tip?.i === i ? 'is-tip' : ''}`}
              onMouseEnter={() => setTip({ i, x: x + bw / 2, y: 190 - h, item })}
              style={{ cursor: 'pointer' }}
            >
              {gh > 0 && (
                <rect
                  className="bars__ghost"
                  x={x + 6}
                  y={190 - gh}
                  width={bw - 6}
                  height={gh}
                  rx="7"
                  fill="var(--well-2)"
                />
              )}
              <rect
                className="bars__bar"
                x={x}
                y={190 - h}
                width={bw - 6}
                height={h}
                rx="7"
                fill="var(--accent)"
                fillOpacity={tip && tip.i !== i ? 0.45 : 0.92}
              />
              <text x={x + (bw - 6) / 2} y="214" textAnchor="middle" fill="var(--muted)" fontSize="11">
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
      {tip && (
        <div className="charttip" style={{ left: `${(tip.x / 680) * 100}%`, top: `${Math.max(12, (tip.y / 230) * 100)}%` }}>
          <div style={{ fontWeight: 700 }}>{tip.item.label}</div>
          <div>${tip.item.value.toLocaleString()}</div>
        </div>
      )}
    </div>
  );
}

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { REPS } from '../data/kerfaData';
import { dur, Flip, gsap, MOTION_SCALE, prefersReducedMotion, staggerCards } from '../lib/motion';
import { IconTrophy } from '../components/Icons';
import {
  fmtCompact,
  fmtMoney,
  MorphSegmented,
  MorphTabs,
  RepAvatar,
  SplitTitle,
} from '../components/Primitives';

export default function TeamPage({ subRoute, onSubRoute, onToast }) {
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const flipStateRef = useRef(null);
  const tab = subRoute || 'leaderboard';
  const [sortBy, setSortBy] = useState('attainment');
  const [quotas, setQuotas] = useState(() =>
    Object.fromEntries(REPS.map((r) => [r.id, r.quota]))
  );

  useEffect(() => {
    if (rootRef.current) staggerCards(rootRef.current.querySelectorAll('.glass.card'), 0.03);
  }, [tab]);

  const sortedReps = useMemo(() => {
    return [...REPS].sort((a, b) => {
      const qa = quotas[a.id] || a.quota;
      const qb = quotas[b.id] || b.quota;
      if (sortBy === 'booked') return b.booked - a.booked;
      if (sortBy === 'pipeline') return b.pipeline - a.pipeline;
      return b.booked / qb - a.booked / qa;
    });
  }, [sortBy, quotas]);

  const handleSortChange = (next) => {
    if (listRef.current && !prefersReducedMotion()) {
      const items = listRef.current.querySelectorAll('[data-flip-id]');
      gsap.killTweensOf(items);
      flipStateRef.current = Flip.getState(items);
    }
    setSortBy(next);
  };

  useLayoutEffect(() => {
    if (flipStateRef.current) {
      Flip.from(flipStateRef.current, {
        duration: dur(0.55),
        ease: 'power3.inOut',
        stagger: 0.03 * MOTION_SCALE,
        absolute: false,
      });
      flipStateRef.current = null;
    }
  }, [sortedReps]);

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <SplitTitle text="Team" />
          <p className="phead__sub">
            Six people · <strong>$115,329</strong> booked of a $395k quarter
          </p>
        </div>
      </div>

      <MorphTabs
        value={tab}
        onChange={onSubRoute}
        tabs={[
          { value: 'leaderboard', label: 'Leaderboard' },
          { value: 'quotas', label: 'Quotas' },
        ]}
      />

      {tab === 'leaderboard' && (
        <div className="glass card">
          <div className="chead">
            <div>
              <h2>Q4 leaderboard</h2>
              <div className="chead__sub">The dashed line is where the quarter is today (28%)</div>
            </div>
            <MorphSegmented
              value={sortBy}
              onChange={handleSortChange}
              options={[
                { value: 'attainment', label: 'Attainment' },
                { value: 'booked', label: 'Booked' },
                { value: 'pipeline', label: 'Pipeline' },
              ]}
            />
          </div>

          <div ref={listRef}>
            {sortedReps.map((rep, idx) => {
              const q = quotas[rep.id] || rep.quota;
              const pct = Math.round((rep.booked / q) * 100);
              return (
                <div
                  key={rep.id}
                  data-flip-id={`rep-${rep.id}`}
                  className="lb-row"
                  onClick={() => onToast(`${rep.name} · ${pct}% of ${fmtCompact(q)} quota`)}
                >
                  <span
                    className={`pill ${idx === 0 ? 'pill--accent' : ''}`}
                    style={{ width: 28, height: 28, justifyContent: 'center', padding: 0 }}
                  >
                    {idx === 0 ? <IconTrophy /> : idx + 1}
                  </span>

                  <RepAvatar repId={rep.id} size="lg" />

                  <div>
                    <div style={{ fontWeight: 600 }}>{rep.name}</div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>{rep.role}</div>
                  </div>

                  <div className="lb-bar-wrap">
                    <div className="lb-bar">
                      <div className="lb-bar__fill" style={{ width: `${Math.min(100, pct)}%` }} />
                      <div className="lb-bar__pace" title="28% quarter pace" />
                    </div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)', marginTop: 6 }}>
                      <strong>{pct}%</strong> of {fmtCompact(q)}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>Booked</div>
                    <div style={{ fontWeight: 600 }}>{fmtCompact(rep.booked)}</div>
                  </div>

                  <div className="lb-hide-sm" style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>Pipeline</div>
                    <div style={{ fontWeight: 600 }}>{fmtCompact(rep.pipeline)}</div>
                  </div>

                  <div className="lb-hide-sm" style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>Win rate</div>
                    <div style={{ fontWeight: 600 }}>{rep.winRate ? `${rep.winRate}%` : '—'}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'quotas' && (
        <div className="glass card">
          <div className="chead">
            <div>
              <h2>Q4 quotas</h2>
              <div className="chead__sub">Adjust individual targets for Hollin &amp; Pell</div>
            </div>
          </div>
          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Rep</th>
                  <th>Territory</th>
                  <th className="num">Booked</th>
                  <th className="num">Q4 Quota ($)</th>
                </tr>
              </thead>
              <tbody>
                {REPS.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                        <RepAvatar repId={r.id} />
                        <span style={{ fontWeight: 600 }}>{r.name}</span>
                      </span>
                    </td>
                    <td style={{ color: 'var(--muted)' }}>{r.role}</td>
                    <td className="num">{fmtMoney(r.booked)}</td>
                    <td className="num">
                      <input
                        type="number"
                        className="input"
                        style={{ width: 120, textAlign: 'right' }}
                        value={quotas[r.id]}
                        onChange={(e) =>
                          setQuotas((prev) => ({ ...prev, [r.id]: Math.max(1000, Number(e.target.value) || 0) }))
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { REPS, STAGES } from '../data/kerfaData';
import { animateMeters, staggerCards } from '../lib/motion';
import { IconPlus, IconSearch } from '../components/Icons';
import {
  fmtCompact,
  fmtMoney,
  getRep,
  MagneticButton,
  MorphTabs,
  RepAvatar,
  SplitTitle,
} from '../components/Primitives';

export default function PipelinePage({
  subRoute,
  onSubRoute,
  deals,
  onMoveDeal,
  onOpenDeal,
  onOpenNewDeal,
}) {
  const rootRef = useRef(null);
  const tab = subRoute || 'board';
  const [ownerFilter, setOwnerFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [dragId, setDragId] = useState(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    staggerCards(root.querySelectorAll('.stage-card, .col'), 0.03);
    animateMeters(root);
  }, [tab]);

  const filtered = useMemo(() => {
    return deals.filter((d) => {
      if (ownerFilter !== 'all' && d.repId !== ownerFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!d.account.toLowerCase().includes(q) && !d.title.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [deals, ownerFilter, query]);

  const openDeals = filtered.filter((d) => d.stage !== 'won' && d.stage !== 'lost');
  const totalOpenVal = openDeals.reduce((s, d) => s + d.value, 0);
  const weightedVal = openDeals.reduce((s, d) => {
    const st = STAGES.find((x) => x.key === d.stage);
    return s + d.value * ((st?.prob || 0) / 100);
  }, 0);

  const handleKeyStage = (e, deal) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const idx = STAGES.findIndex((s) => s.key === deal.stage);
    const nextIdx = e.key === 'ArrowRight' ? idx + 1 : idx - 1;
    if (nextIdx >= 0 && nextIdx < STAGES.length) {
      onMoveDeal(deal.id, STAGES[nextIdx].key);
    }
  };

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <SplitTitle text="Pipeline" />
          <p className="phead__sub">
            {openDeals.length} open deals worth <strong>{fmtMoney(totalOpenVal)}</strong> · weighted{' '}
            <strong>{fmtMoney(weightedVal)}</strong>
          </p>
        </div>
        <div className="phead__actions">
          <MagneticButton className="btn btn--primary" onClick={onOpenNewDeal}>
            <IconPlus />
            <span>New deal</span>
          </MagneticButton>
        </div>
      </div>

      <MorphTabs
        value={tab}
        onChange={onSubRoute}
        tabs={[
          { value: 'board', label: 'Board', count: openDeals.length },
          { value: 'list', label: 'All deals' },
          { value: 'closed', label: 'Won & lost' },
        ]}
      />

      <div className="toolbar">
        <div className="toolbar__chips">
          <button
            type="button"
            className={`chip ${ownerFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => setOwnerFilter('all')}
          >
            Everyone
          </button>
          {REPS.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`chip ${ownerFilter === r.id ? 'is-active' : ''}`}
              onClick={() => setOwnerFilter((prev) => (prev === r.id ? 'all' : r.id))}
            >
              <RepAvatar repId={r.id} />
              <span>{r.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        <div className="input-ico">
          <IconSearch size={15} />
          <input
            className="input"
            placeholder="Filter deals"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {tab === 'board' && (
        <>
          <div className="stage-cards">
            {STAGES.slice(0, 4).map((st) => {
              const list = filtered.filter((d) => d.stage === st.key);
              const w = list.reduce((s, d) => s + d.value * (st.prob / 100), 0);
              return (
                <div key={st.key} className="glass stage-card">
                  <div className="stage-card__lbl">
                    {st.label} · {st.prob}%
                  </div>
                  <div className="stage-card__val">{fmtCompact(w)}</div>
                  <div className="level">
                    <i style={{ width: `${Math.min(100, (w / Math.max(1, weightedVal)) * 100)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="board">
            {STAGES.map((st) => {
              const colDeals = filtered.filter((d) => d.stage === st.key);
              const colSum = colDeals.reduce((s, d) => s + d.value, 0);
              return (
                <div
                  key={st.key}
                  className="col"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragId) {
                      onMoveDeal(dragId, st.key);
                      setDragId(null);
                    }
                  }}
                >
                  <div className="col__head">
                    <div className="col__title">
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 99,
                          background: st.color,
                          display: 'inline-block',
                        }}
                      />
                      <span>{st.label}</span>
                      <span className="pill">{colDeals.length}</span>
                    </div>
                    <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>
                      {fmtCompact(colSum)}
                    </span>
                  </div>

                  {colDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className="deal"
                      tabIndex={0}
                      draggable
                      onDragStart={() => setDragId(deal.id)}
                      onKeyDown={(e) => handleKeyStage(e, deal)}
                      onClick={() => onOpenDeal(deal)}
                    >
                      <div className="deal__acc">
                        <span>{deal.account}</span>
                        <span>⋮⋮</span>
                      </div>
                      <div className="deal__name">{deal.title}</div>
                      <div className="deal__val">{fmtMoney(deal.value)}</div>
                      <div className="deal__foot">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <RepAvatar repId={deal.repId} />
                          <span>{deal.stage === 'won' ? `✓ ${deal.closeDate}` : deal.closeDate}</span>
                        </span>
                        <span>
                          {deal.pieces} {deal.pieces === 1 ? 'pc' : 'pcs'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </>
      )}

      {tab !== 'board' && (
        <div className="glass card">
          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Deal</th>
                  <th>Account</th>
                  <th>Rep</th>
                  <th>Stage</th>
                  <th>Close</th>
                  <th className="num">Value</th>
                </tr>
              </thead>
              <tbody>
                {(tab === 'closed'
                  ? filtered.filter((d) => d.stage === 'won' || d.stage === 'lost')
                  : filtered
                ).map((deal) => {
                  const rep = getRep(deal.repId);
                  const st = STAGES.find((s) => s.key === deal.stage);
                  return (
                    <tr key={deal.id} className="is-click" onClick={() => onOpenDeal(deal)}>
                      <td style={{ fontWeight: 600 }}>{deal.title}</td>
                      <td>{deal.account}</td>
                      <td>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          <RepAvatar repId={deal.repId} />
                          <span>{rep.name.split(' ')[0]}</span>
                        </span>
                      </td>
                      <td>
                        <span className={`pill ${deal.stage === 'won' ? 'pill--good' : ''}`}>
                          {st?.label || deal.stage}
                        </span>
                      </td>
                      <td>{deal.closeDate}</td>
                      <td className="num" style={{ fontWeight: 600 }}>
                        {fmtMoney(deal.value)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

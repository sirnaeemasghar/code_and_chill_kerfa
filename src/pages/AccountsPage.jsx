import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ACCOUNTS, CHANNELS } from '../data/kerfaData';
import { staggerCards, staggerTiltedCards } from '../lib/motion';
import { Sparkline } from '../components/Charts';
import { IconPlus, IconSearch } from '../components/Icons';
import {
  fmtCompact,
  fmtMoney,
  getRep,
  MagneticButton,
  MorphSegmented,
  RepAvatar,
  SplitTitle,
} from '../components/Primitives';

export default function AccountsPage({ onOpenAccount, onOpenNewAccount }) {
  const rootRef = useRef(null);
  const [channel, setChannel] = useState('all');
  const [sort, setSort] = useState('value');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    staggerCards(root.querySelectorAll('.acc-summary .glass'), 0.03);
    staggerTiltedCards(root.querySelectorAll('.acc-card'));
  }, []);

  const filtered = useMemo(() => {
    return ACCOUNTS.filter((a) => {
      if (channel !== 'all' && a.channel !== channel) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!a.name.toLowerCase().includes(q) && !a.city.toLowerCase().includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sort === 'az') return a.name.localeCompare(b.name);
      if (sort === 'recent') return b.recent.localeCompare(a.recent);
      return b.ltv - a.ltv;
    });
  }, [channel, sort, query]);

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <SplitTitle text="Accounts" />
          <p className="phead__sub">
            21 active trade, hospitality, retail, and direct accounts
          </p>
        </div>
        <div className="phead__actions">
          <MagneticButton className="btn btn--primary" onClick={onOpenNewAccount}>
            <IconPlus />
            <span>New account</span>
          </MagneticButton>
        </div>
      </div>

      <div className="acc-summary">
        {CHANNELS.map((c) => (
          <div
            key={c.key}
            className="glass card"
            style={{
              cursor: 'pointer',
              borderColor: channel === c.key ? 'var(--accent)' : undefined,
            }}
            onClick={() => setChannel((prev) => (prev === c.key ? 'all' : c.key))}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--fs-xs)', color: 'var(--muted)', fontWeight: 600 }}>
              <span className="mix__dot" style={{ background: c.colorVar }} />
              <span>{c.fullLabel}</span>
            </div>
            <div style={{ fontSize: 'var(--fs-3xl)', fontWeight: 600, marginTop: 6 }}>
              {fmtCompact(c.total)}
            </div>
          </div>
        ))}
      </div>

      <div className="toolbar">
        <div className="toolbar__chips">
          <button
            type="button"
            className={`chip ${channel === 'all' ? 'is-active' : ''}`}
            onClick={() => setChannel('all')}
          >
            All ({ACCOUNTS.length})
          </button>
          {CHANNELS.map((c) => (
            <button
              key={c.key}
              type="button"
              className={`chip ${channel === c.key ? 'is-active' : ''}`}
              onClick={() => setChannel((prev) => (prev === c.key ? 'all' : c.key))}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="input-ico">
            <IconSearch size={15} />
            <input
              className="input"
              placeholder="Search accounts"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <MorphSegmented
            value={sort}
            onChange={setSort}
            options={[
              { value: 'value', label: 'Value' },
              { value: 'recent', label: 'Recent' },
              { value: 'az', label: 'A–Z' },
            ]}
          />
        </div>
      </div>

      <div className="acc-grid">
        {filtered.map((acc) => {
          const rep = getRep(acc.repId);
          const ch = CHANNELS.find((c) => c.key === acc.channel);
          return (
            <div key={acc.id} className="glass card acc-card" onClick={() => onOpenAccount(acc)}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span className="pill" style={{ fontSize: 11 }}>{ch?.label}</span>
                  <RepAvatar repId={acc.repId} />
                </div>
                <div style={{ fontWeight: 600, fontSize: 'var(--fs-md)' }}>{acc.name}</div>
                <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>{acc.city}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <div style={{ fontSize: 'var(--fs-xl)', fontWeight: 600 }}>{fmtMoney(acc.ltv)}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                    {acc.openDeals} open · {rep.name.split(' ')[0]}
                  </div>
                </div>
                <Sparkline data={acc.spark} color={ch?.colorVar || 'var(--accent)'} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

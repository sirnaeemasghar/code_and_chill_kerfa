import React, { useEffect, useMemo, useRef, useState } from 'react';
import { QUOTES } from '../data/kerfaData';
import { staggerCards } from '../lib/motion';
import { BrandMark, IconPlus } from '../components/Icons';
import { fmtMoney, MagneticButton, SplitTitle } from '../components/Primitives';

export default function QuotesPage({ quotes = QUOTES, onOpenNewQuote, onToast }) {
  const rootRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(quotes[0]?.id || 'Q-1188');

  useEffect(() => {
    if (rootRef.current) staggerCards(rootRef.current.querySelectorAll('.glass.card'), 0.04);
  }, []);

  const filtered = useMemo(() => {
    return quotes.filter((q) => {
      if (filter === 'out') return q.status === 'Sent' || q.status === 'Opened';
      if (filter === 'drafts') return q.status === 'Draft';
      if (filter === 'accepted') return q.status === 'Accepted';
      if (filter === 'expired') return q.status === 'Expired';
      return true;
    });
  }, [quotes, filter]);

  const active = quotes.find((q) => q.id === selectedId) || filtered[0] || quotes[0];
  const listPrice = active ? active.items.reduce((s, it) => s + it.qty * it.each, 0) : 0;
  const discountAmt = active ? Math.round(listPrice * (active.discountPct / 100)) : 0;
  const total = listPrice - discountAmt;

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <SplitTitle text="Quotes" />
          <p className="phead__sub">
            7 out with customers, worth <strong>$60,495</strong> · 3 opened
          </p>
        </div>
        <div className="phead__actions">
          <MagneticButton className="btn btn--primary" onClick={onOpenNewQuote}>
            <IconPlus />
            <span>New quote</span>
          </MagneticButton>
        </div>
      </div>

      <div className="quotes-split">
        <div className="glass card">
          <div className="toolbar__chips">
            {[
              { id: 'all', label: `All (${quotes.length})` },
              { id: 'out', label: 'Out (7)' },
              { id: 'drafts', label: 'Drafts' },
              { id: 'accepted', label: 'Accepted' },
              { id: 'expired', label: 'Expired' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                className={`chip ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="qlist__items">
            {filtered.map((q) => {
              const qList = q.items.reduce((s, it) => s + it.qty * it.each, 0);
              const qTot = qList - Math.round(qList * (q.discountPct / 100));
              const init = q.account
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('')
                .toUpperCase();
              return (
                <div
                  key={q.id}
                  className={`qrow ${active?.id === q.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(q.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <span className="ava" style={{ background: 'var(--well-3)', color: 'var(--ink)' }}>
                      {init}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {q.account}
                      </div>
                      <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>
                        {q.id} · {q.when}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontWeight: 600 }}>{fmtMoney(qTot)}</div>
                    <span
                      className={`pill ${
                        q.status === 'Sent' ? 'pill--good' : q.status === 'Opened' ? 'pill--accent' : ''
                      }`}
                      style={{ height: 20, fontSize: 11 }}
                    >
                      {q.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {active && (
          <div className="glass card" style={{ padding: 26 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="brand__mark">
                  <BrandMark />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--fs-xl)' }}>Hollin &amp; Pell</div>
                  <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>
                    Asheville, NC · sales@hollinpell.co
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>Quote</div>
                <div style={{ fontSize: 'var(--fs-3xl)', fontWeight: 600 }}>{active.id}</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16, marginBottom: 22 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700 }}>FOR</div>
                <div style={{ fontWeight: 600, marginTop: 3 }}>{active.account}</div>
                <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>{active.contact}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700 }}>WRITTEN</div>
                <div style={{ fontWeight: 600, marginTop: 3 }}>{active.written}</div>
                <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>by {active.repName}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700 }}>VALID UNTIL</div>
                <div style={{ fontWeight: 600, marginTop: 3 }}>{active.validUntil}</div>
                <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>{active.daysLeft} days left</div>
              </div>
            </div>

            <div className="glass" style={{ padding: '6px 14px', borderRadius: 'var(--r-md)', marginBottom: 20 }}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Piece</th>
                    <th className="num">Qty</th>
                    <th className="num">Each</th>
                    <th className="num">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {active.items.map((it) => (
                    <tr key={it.name}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{it.name}</div>
                        <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>{it.meta}</div>
                      </td>
                      <td className="num">{it.qty}</td>
                      <td className="num">{fmtMoney(it.each)}</td>
                      <td className="num" style={{ fontWeight: 600 }}>{fmtMoney(it.qty * it.each)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, marginBottom: 24 }}>
              <div style={{ width: 260, display: 'flex', justifyContent: 'space-between', color: 'var(--muted)' }}>
                <span>List price</span>
                <span>{fmtMoney(listPrice)}</span>
              </div>
              {active.discountPct > 0 && (
                <div style={{ width: 260, display: 'flex', justifyContent: 'space-between', color: 'var(--muted)' }}>
                  <span>Discount {active.discountPct}%</span>
                  <span>−{fmtMoney(discountAmt)}</span>
                </div>
              )}
              <div style={{ width: 260, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6 }}>
                <span style={{ fontWeight: 600, fontSize: 'var(--fs-lg)' }}>Total</span>
                <span style={{ fontWeight: 600, fontSize: 'var(--fs-3xl)' }}>{fmtMoney(total)}</span>
              </div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>
                50% deposit to start the build, balance before delivery.
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <span className="pill">{active.status}</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn btn--sm btn--ghost" onClick={() => onToast(`Copied ${active.id} link`)}>
                  Copy
                </button>
                <button type="button" className="btn btn--sm btn--ghost btn--danger" onClick={() => onToast(`Withdrew ${active.id}`)}>
                  Withdraw
                </button>
                <button type="button" className="btn btn--sm btn--primary" onClick={() => onToast(`Sent ${active.id} to ${active.account}`)}>
                  Send
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

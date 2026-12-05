import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../data/kerfaData';
import { animateMeters, staggerCards, staggerList } from '../lib/motion';
import { IconSearch } from '../components/Icons';
import { fmtMoney, MorphSegmented, MorphTabs, SplitTitle } from '../components/Primitives';

const LINES = ['All', 'Dining', 'Seating', 'Storage', 'Bedroom', 'Outdoor'];

export default function ProductsPage({ subRoute, onSubRoute }) {
  const rootRef = useRef(null);
  const tab = subRoute || 'catalogue';
  const [line, setLine] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    staggerCards(root.querySelectorAll('.glass.card'), 0.03);
    staggerList(root.querySelectorAll('tbody tr'), 0.06);
    animateMeters(root);
  }, [tab]);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (line !== 'All' && p.line !== line) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [line, query]);

  const bestSellers = useMemo(() => [...PRODUCTS].sort((a, b) => b.sold * b.price - a.sold * a.price), []);
  const maxRev = bestSellers[0] ? bestSellers[0].sold * bestSellers[0].price : 1;

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <SplitTitle text="Products" />
          <p className="phead__sub">18 workshop pieces across 5 furniture lines</p>
        </div>
      </div>

      <MorphTabs
        value={tab}
        onChange={onSubRoute}
        tabs={[
          { value: 'catalogue', label: 'Catalogue', count: PRODUCTS.length },
          { value: 'sellers', label: 'Best sellers' },
        ]}
      />

      {tab === 'catalogue' && (
        <>
          <div className="toolbar">
            <MorphSegmented
              value={line}
              onChange={setLine}
              options={LINES.map((l) => ({ value: l, label: l }))}
            />
            <div className="input-ico">
              <IconSearch size={15} />
              <input
                className="input"
                placeholder="Piece or SKU"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="glass card">
            <div className="table-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Piece</th>
                    <th>Line</th>
                    <th>Material</th>
                    <th>Lead time</th>
                    <th>Stock</th>
                    <th className="num">List price</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.sku}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{p.name}</div>
                        <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>{p.sku}</div>
                      </td>
                      <td>
                        <span className="pill">{p.line}</span>
                      </td>
                      <td>{p.material}</td>
                      <td>{p.lead}</td>
                      <td>
                        {p.low ? (
                          <span className="pill pill--warn">Low · {p.stock}</span>
                        ) : (
                          <span>{p.stock} ready</span>
                        )}
                      </td>
                      <td className="num" style={{ fontWeight: 600 }}>
                        {fmtMoney(p.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === 'sellers' && (
        <div className="glass card">
          <div className="chead">
            <div>
              <h2>Best sellers</h2>
              <div className="chead__sub">Ranked by year-to-date booked revenue</div>
            </div>
          </div>
          <div className="ov-list">
            {bestSellers.slice(0, 10).map((p, idx) => {
              const rev = p.sold * p.price;
              return (
                <div key={p.sku} className="ov-item">
                  <span className="pill" style={{ minWidth: 28, justifyContent: 'center' }}>
                    {idx + 1}
                  </span>
                  <div className="ov-item__main">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                      <span style={{ fontWeight: 600 }}>
                        {p.name} <span style={{ color: 'var(--muted)', fontWeight: 500 }}>· {p.sold} sold</span>
                      </span>
                      <span style={{ fontWeight: 600 }}>{fmtMoney(rev)}</span>
                    </div>
                    <div className="level">
                      <i style={{ width: `${(rev / maxRev) * 100}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

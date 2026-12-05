import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ACCOUNTS, PRODUCTS, REPS } from '../data/kerfaData';
import { staggerCards } from '../lib/motion';
import { ReportBarChart } from '../components/Charts';
import { IconDownload } from '../components/Icons';
import { exportCsv } from './OrdersPage';
import { fmtMoney, SplitTitle } from '../components/Primitives';

const PRESETS = [
  { id: 'q4-rep', label: 'Q4 by rep', measure: 'booked', groupBy: 'rep', period: 'q4' },
  { id: 'year-month', label: 'Year by month', measure: 'booked', groupBy: 'month', period: '12m' },
  { id: 'pieces-line', label: 'Pieces by line', measure: 'pieces', groupBy: 'line', period: '12m' },
  { id: 'big-accounts', label: 'Biggest accounts', measure: 'booked', groupBy: 'account', period: '12m' },
];

export default function ReportsPage({ onToast }) {
  const rootRef = useRef(null);
  const [preset, setPreset] = useState('q4-rep');
  const [measure, setMeasure] = useState('booked');
  const [groupBy, setGroupBy] = useState('rep');
  const [compare, setCompare] = useState(true);

  useEffect(() => {
    if (rootRef.current) staggerCards(rootRef.current.querySelectorAll('.glass.card'), 0.04);
  }, []);

  const applyPreset = (p) => {
    setPreset(p.id);
    setMeasure(p.measure);
    setGroupBy(p.groupBy);
  };

  const rows = useMemo(() => {
    if (groupBy === 'rep') {
      return REPS.map((r) => ({
        label: r.name.split(' ')[0],
        value: measure === 'pipeline' ? r.pipeline : r.booked,
        prev: compare ? Math.round((measure === 'pipeline' ? r.pipeline : r.booked) * 0.82) : 0,
      }));
    }
    if (groupBy === 'line') {
      const lines = ['Dining', 'Seating', 'Storage', 'Bedroom', 'Outdoor'];
      return lines.map((ln) => {
        const items = PRODUCTS.filter((p) => p.line === ln);
        const val = items.reduce((s, p) => s + (measure === 'pieces' ? p.sold : p.sold * p.price), 0);
        return { label: ln, value: val, prev: compare ? Math.round(val * 0.85) : 0 };
      });
    }
    if (groupBy === 'account') {
      return [...ACCOUNTS]
        .sort((a, b) => b.ltv - a.ltv)
        .slice(0, 6)
        .map((a) => ({
          label: a.name.split(' ').slice(0, 2).join(' '),
          value: a.ltv,
          prev: compare ? Math.round(a.ltv * 0.78) : 0,
        }));
    }
    return [
      { label: 'May', value: 108000, prev: compare ? 88000 : 0 },
      { label: 'Jun', value: 114000, prev: compare ? 92000 : 0 },
      { label: 'Jul', value: 121000, prev: compare ? 95000 : 0 },
      { label: 'Aug', value: 106000, prev: compare ? 89000 : 0 },
      { label: 'Sep', value: 128000, prev: compare ? 102000 : 0 },
      { label: 'Oct', value: 152000, prev: compare ? 118000 : 0 },
    ];
  }, [groupBy, measure, compare]);

  const handleExport = () => {
    exportCsv('kerfa-report.csv', [
      ['Group', 'Current', 'Prior'],
      ...rows.map((r) => [r.label, r.value, r.prev]),
    ]);
    onToast('Exported report CSV');
  };

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <SplitTitle text="Reports" />
          <p className="phead__sub">Slice booked revenue, pipeline, and workshop pieces</p>
        </div>
        <div className="phead__actions">
          <button type="button" className="btn" onClick={handleExport}>
            <IconDownload />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <div className="toolbar">
        <div className="toolbar__chips">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`chip ${preset === p.id ? 'is-active' : ''}`}
              onClick={() => applyPreset(p)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rep-grid">
        <div className="glass card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 'var(--fs-lg)' }}>Configure</h2>
          <div className="field">
            <label>Measure</label>
            <select className="input input--box" value={measure} onChange={(e) => setMeasure(e.target.value)}>
              <option value="booked">Booked revenue</option>
              <option value="pipeline">Open pipeline</option>
              <option value="pieces">Pieces sold</option>
            </select>
          </div>
          <div className="field">
            <label>Group by</label>
            <select className="input input--box" value={groupBy} onChange={(e) => setGroupBy(e.target.value)}>
              <option value="rep">Sales rep</option>
              <option value="month">Month</option>
              <option value="line">Product line</option>
              <option value="account">Account</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 }}>
            <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>Compare prior period</span>
            <button
              type="button"
              className={`switch ${compare ? 'is-on' : ''}`}
              onClick={() => setCompare((c) => !c)}
              aria-label="Compare prior period"
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)' }}>
          <div className="glass card">
            <div className="chead">
              <div>
                <h2>{PRESETS.find((p) => p.id === preset)?.label || 'Custom report'}</h2>
                <div className="chead__sub">Hover bars for exact breakdown</div>
              </div>
              <span className="pill pill--good">
                Total {measure === 'pieces' ? rows.reduce((s, r) => s + r.value, 0) : fmtMoney(rows.reduce((s, r) => s + r.value, 0))}
              </span>
            </div>
            <ReportBarChart items={rows} />
          </div>

          <div className="glass card">
            <div className="table-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Group</th>
                    <th className="num">Current</th>
                    {compare && <th className="num">Prior</th>}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label}>
                      <td style={{ fontWeight: 600 }}>{r.label}</td>
                      <td className="num">{measure === 'pieces' ? r.value : fmtMoney(r.value)}</td>
                      {compare && <td className="num" style={{ color: 'var(--muted)' }}>{measure === 'pieces' ? r.prev : fmtMoney(r.prev)}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ORDER_STEPS, ORDERS } from '../data/kerfaData';
import { staggerCards, staggerList } from '../lib/motion';
import { IconDownload, IconSearch } from '../components/Icons';
import { fmtMoney, getRep, MorphTabs, RepAvatar, SplitTitle } from '../components/Primitives';

export function exportCsv(filename, rows) {
  const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function OrdersPage({ subRoute, onSubRoute, onOpenOrder, onToast }) {
  const rootRef = useRef(null);
  const tab = subRoute || 'open';
  const [stepFilter, setStepFilter] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    staggerCards(root.querySelectorAll('.step-box, .glass.card'), 0.03);
    staggerList(root.querySelectorAll('tbody tr'), 0.08);
  }, [tab]);

  const filtered = useMemo(() => {
    return ORDERS.filter((o) => {
      if (tab === 'open' && (o.status === 'shipped' || o.status === 'delivered')) return false;
      if (tab === 'shipped' && o.status !== 'shipped' && o.status !== 'delivered') return false;
      if (stepFilter && o.status !== stepFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!o.id.toLowerCase().includes(q) && !o.account.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [tab, stepFilter, query]);

  const handleExport = () => {
    exportCsv('kerfa-orders.csv', [
      ['Order', 'Account', 'Rep', 'Ships by', 'Status', 'Payment', 'Total'],
      ...filtered.map((o) => [o.id, o.account, getRep(o.repId).name, o.shipsBy, o.status, o.paid, o.total]),
    ]);
    onToast('Exported orders CSV');
  };

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <SplitTitle text="Orders" />
          <p className="phead__sub">
            22 pieces of work in the shop · <strong>$104,248</strong> still to collect
          </p>
        </div>
        <div className="phead__actions">
          <button type="button" className="btn" onClick={handleExport}>
            <IconDownload />
            <span>Export</span>
          </button>
        </div>
      </div>

      <MorphTabs
        value={tab}
        onChange={onSubRoute}
        tabs={[
          { value: 'open', label: 'In progress', count: 22 },
          { value: 'shipped', label: 'Shipped' },
          { value: 'all', label: 'All orders' },
        ]}
      />

      <div className="steps-rail">
        {ORDER_STEPS.map((st, idx) => (
          <div
            key={st.key}
            className={`glass step-box ${stepFilter === st.key ? 'is-active' : ''}`}
            onClick={() => setStepFilter((prev) => (prev === st.key ? null : st.key))}
          >
            <div className="step-box__num">{idx + 1}</div>
            <div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>{st.label}</div>
              <div style={{ fontSize: 'var(--fs-2xl)', fontWeight: 600 }}>{st.count}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass card">
        <div className="chead">
          <div>
            <h2>{tab === 'shipped' ? 'Shipped & delivered' : tab === 'all' ? 'All orders' : 'In progress'}</h2>
            <div className="chead__sub">
              {filtered.length} orders · {fmtMoney(filtered.reduce((s, o) => s + o.total, 0))}
            </div>
          </div>
          <div className="input-ico">
            <IconSearch size={15} />
            <input
              className="input"
              placeholder="Order or account"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Order</th>
                <th>Account</th>
                <th>Rep</th>
                <th>Ships by</th>
                <th>Status</th>
                <th>Paid</th>
                <th className="num">Total</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => {
                const rep = getRep(o.repId);
                const statusLabel = ORDER_STEPS.find((s) => s.key === o.status)?.label || o.status;
                return (
                  <tr key={o.id} className="is-click" onClick={() => onOpenOrder(o)}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{o.id}</div>
                      <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>
                        {o.pieces} {o.pieces === 1 ? 'piece' : 'pieces'} · {o.summary}
                      </div>
                    </td>
                    <td>{o.account}</td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <RepAvatar repId={o.repId} />
                        <span>{rep.name.split(' ')[0]}</span>
                      </span>
                    </td>
                    <td>{o.shipsBy}</td>
                    <td>
                      <span className={`pill ${o.status === 'finishing' ? 'pill--warn' : o.status === 'delivered' ? 'pill--good' : ''}`}>
                        ● {statusLabel}
                      </span>
                    </td>
                    <td>
                      <div className="paybar">
                        <div className={`paybar__track ${o.paidPct === 100 ? 'is-paid' : ''}`}>
                          <i style={{ width: `${o.paidPct}%` }} />
                        </div>
                        <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>{o.paid}</span>
                      </div>
                    </td>
                    <td className="num" style={{ fontWeight: 600 }}>
                      {fmtMoney(o.total)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

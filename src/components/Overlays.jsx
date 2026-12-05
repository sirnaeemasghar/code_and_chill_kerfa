import React, { useMemo, useRef, useState } from 'react';
import { ACCOUNTS, ORDER_STEPS, PRODUCTS, REPS, STAGES } from '../data/kerfaData';
import { shakeEl } from '../lib/motion';
import { IconClose, IconSearch } from './Icons';
import { fmtMoney, getRep, RepAvatar } from './Primitives';

export function FinderModal({ open, onClose, deals, onNavigate, onOpenDeal, onOpenAccount, onOpenNewDeal }) {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const pages = [
    { label: 'Overview', route: 'overview' },
    { label: 'Pipeline', route: 'pipeline' },
    { label: 'Orders', route: 'orders' },
    { label: 'Quotes', route: 'quotes' },
    { label: 'Accounts', route: 'accounts' },
    { label: 'Products', route: 'products' },
    { label: 'Team', route: 'team' },
    { label: 'Reports', route: 'reports' },
    { label: 'Settings', route: 'settings' },
    { label: 'Help', route: 'help' },
  ].filter((p) => !q || p.label.toLowerCase().includes(q));

  const matchedDeals = deals
    .filter((d) => !q || d.title.toLowerCase().includes(q) || d.account.toLowerCase().includes(q))
    .slice(0, 4);

  const matchedAccs = ACCOUNTS.filter(
    (a) => !q || a.name.toLowerCase().includes(q) || a.city.toLowerCase().includes(q)
  ).slice(0, 4);

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="finder glass" onClick={(e) => e.stopPropagation()}>
        <div className="finder__top">
          <IconSearch size={18} />
          <input
            autoFocus
            className="finder__input"
            placeholder="Search deals, accounts, pages, or actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && onClose()}
          />
          <span className="kbd">ESC</span>
        </div>
        <div className="finder__list">
          <div className="finder__group">Actions</div>
          <button
            type="button"
            className="finder__item"
            onClick={() => {
              onClose();
              onOpenNewDeal();
            }}
          >
            <span>+ New deal</span>
            <span className="kbd">N</span>
          </button>

          {matchedDeals.length > 0 && <div className="finder__group">Deals</div>}
          {matchedDeals.map((d) => (
            <button
              key={d.id}
              type="button"
              className="finder__item"
              onClick={() => {
                onClose();
                onOpenDeal(d);
              }}
            >
              <span>
                <strong>{d.title}</strong> · <span style={{ color: 'var(--muted)' }}>{d.account}</span>
              </span>
              <span>{fmtMoney(d.value)}</span>
            </button>
          ))}

          {matchedAccs.length > 0 && <div className="finder__group">Accounts</div>}
          {matchedAccs.map((a) => (
            <button
              key={a.id}
              type="button"
              className="finder__item"
              onClick={() => {
                onClose();
                onOpenAccount(a);
              }}
            >
              <span>
                <strong>{a.name}</strong> · <span style={{ color: 'var(--muted)' }}>{a.city}</span>
              </span>
              <span>{fmtMoney(a.ltv)}</span>
            </button>
          ))}

          {pages.length > 0 && <div className="finder__group">Go to</div>}
          {pages.map((p) => (
            <button
              key={p.route}
              type="button"
              className="finder__item"
              onClick={() => {
                onClose();
                onNavigate(p.route);
              }}
            >
              <span>{p.label}</span>
              <span style={{ color: 'var(--muted)', fontSize: 'var(--fs-xs)' }}>Page</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NewDealModal({ open, onClose, onCreate }) {
  const modalRef = useRef(null);
  const [account, setAccount] = useState(ACCOUNTS[0].name);
  const [title, setTitle] = useState('');
  const [pieces, setPieces] = useState(4);
  const [unitPrice, setUnitPrice] = useState(1450);
  const [stage, setStage] = useState('visit');
  const [repId, setRepId] = useState('an');

  if (!open) return null;

  const dealValue = Math.max(0, (Number(pieces) || 0) * (Number(unitPrice) || 0));

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      shakeEl(modalRef.current);
      return;
    }
    onCreate({
      id: `d-${Date.now()}`,
      account,
      title: title.trim(),
      value: dealValue,
      stage,
      repId,
      closeDate: 'Nov 18',
      daysLeft: 23,
      pieces: Number(pieces) || 1,
    });
    setTitle('');
    onClose();
  };

  return (
    <div className="modal-back" onClick={onClose}>
      <div ref={modalRef} className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grab" />
        <div className="modal__head">
          <h2>New deal</h2>
          <button type="button" className="iconbtn" onClick={onClose}>
            <IconClose />
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="formgrid">
            <div className="field field--full">
              <label>Account</label>
              <select className="input input--box" value={account} onChange={(e) => setAccount(e.target.value)}>
                {ACCOUNTS.map((a) => (
                  <option key={a.id} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field field--full">
              <label>Deal title</label>
              <input
                className="input input--box"
                placeholder="e.g. Dining set for six"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Pieces</label>
              <input
                type="number"
                min="1"
                className="input input--box"
                value={pieces}
                onChange={(e) => setPieces(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Avg price / piece ($)</label>
              <input
                type="number"
                min="100"
                step="50"
                className="input input--box"
                value={unitPrice}
                onChange={(e) => setUnitPrice(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Stage</label>
              <select className="input input--box" value={stage} onChange={(e) => setStage(e.target.value)}>
                {STAGES.slice(0, 4).map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label} ({s.prob}%)
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Owner</label>
              <select className="input input--box" value={repId} onChange={(e) => setRepId(e.target.value)}>
                {REPS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="glass"
            style={{
              marginTop: 16,
              padding: '12px 16px',
              borderRadius: 'var(--r-md)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ color: 'var(--muted)', fontWeight: 600 }}>Deal value</span>
            <span style={{ fontSize: 'var(--fs-2xl)', fontWeight: 600 }}>{fmtMoney(dealValue)}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Create deal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function QuoteBuilderModal({ open, onClose, onCreate }) {
  const [account, setAccount] = useState(ACCOUNTS[0].name);
  const [discountPct, setDiscountPct] = useState(15);
  const [search, setSearch] = useState('');
  const [qtyMap, setQtyMap] = useState({ 'HP-S201': 6 });

  const listProducts = useMemo(() => {
    if (!search.trim()) return PRODUCTS;
    const q = search.toLowerCase();
    return PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.line.toLowerCase().includes(q));
  }, [search]);

  if (!open) return null;

  const selectedItems = PRODUCTS.filter((p) => (qtyMap[p.sku] || 0) > 0).map((p) => ({
    name: p.name,
    meta: `${p.material} · ${p.sku} · ${p.lead}`,
    qty: qtyMap[p.sku],
    each: p.price,
  }));

  const listTotal = selectedItems.reduce((s, it) => s + it.qty * it.each, 0);
  const netTotal = listTotal - Math.round(listTotal * (discountPct / 100));

  const saveQuote = () => {
    if (!selectedItems.length) return;
    onCreate({
      id: `Q-${Math.floor(1195 + Math.random() * 90)}`,
      account,
      contact: 'Trade Desk · Asheville, NC',
      repName: 'Amara Nwosu',
      when: 'Just now',
      written: 'Oct 26, 2026',
      validUntil: 'Nov 25, 2026',
      daysLeft: 30,
      status: 'Draft',
      discountPct,
      items: selectedItems,
    });
    onClose();
  };

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal modal--wide" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grab" />
        <div className="modal__head">
          <h2>New quote</h2>
          <button type="button" className="iconbtn" onClick={onClose}>
            <IconClose />
          </button>
        </div>

        <div className="qb">
          <div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
              <input
                className="input"
                style={{ flex: 1 }}
                placeholder="Filter 18 pieces..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div style={{ maxHeight: 380, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {listProducts.map((p) => {
                const qty = qtyMap[p.sku] || 0;
                return (
                  <div
                    key={p.sku}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 'var(--r-md)',
                      background: 'var(--well)',
                      border: '1px solid var(--edge)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>
                        {p.material} · {fmtMoney(p.price)}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button
                        type="button"
                        className="iconbtn"
                        style={{ width: 30, height: 30 }}
                        onClick={() => setQtyMap((m) => ({ ...m, [p.sku]: Math.max(0, (m[p.sku] || 0) - 1) }))}
                      >
                        −
                      </button>
                      <span style={{ minWidth: 20, textAlign: 'center', fontWeight: 600 }}>{qty}</span>
                      <button
                        type="button"
                        className="iconbtn"
                        style={{ width: 30, height: 30 }}
                        onClick={() => setQtyMap((m) => ({ ...m, [p.sku]: (m[p.sku] || 0) + 1 }))}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass" style={{ padding: 18, borderRadius: 'var(--r-lg)' }}>
            <div className="field" style={{ marginBottom: 12 }}>
              <label>Account</label>
              <select className="input input--box" value={account} onChange={(e) => setAccount(e.target.value)}>
                {ACCOUNTS.map((a) => (
                  <option key={a.id} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field" style={{ marginBottom: 16 }}>
              <label>Trade discount (%)</label>
              <input
                type="number"
                min="0"
                max="30"
                className="input input--box"
                value={discountPct}
                onChange={(e) => setDiscountPct(Number(e.target.value) || 0)}
              />
            </div>

            <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)' }}>
                <span>Pieces</span>
                <span>{selectedItems.reduce((s, i) => s + i.qty, 0)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)' }}>
                <span>List total</span>
                <span>{fmtMoney(listTotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6 }}>
                <span style={{ fontWeight: 600 }}>Quote total</span>
                <span style={{ fontSize: 'var(--fs-2xl)', fontWeight: 600 }}>{fmtMoney(netTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--primary"
              style={{ width: '100%', marginTop: 16 }}
              onClick={saveQuote}
            >
              Save draft quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DetailDrawer({ item, onClose, onMoveDeal, onMarkWon }) {
  if (!item) return null;

  return (
    <div className="drawer-back" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grab" />
        <div className="modal__head">
          <h2>{item.type === 'deal' ? item.data.title : item.type === 'order' ? item.data.id : item.data.name}</h2>
          <button type="button" className="iconbtn" onClick={onClose}>
            <IconClose />
          </button>
        </div>

        {item.type === 'deal' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ color: 'var(--muted)' }}>{item.data.account}</div>
            <div style={{ fontSize: 'var(--fs-3xl)', fontWeight: 600 }}>{fmtMoney(item.data.value)}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <RepAvatar repId={item.data.repId} />
              <span>{getRep(item.data.repId).name}</span>
              <span className="pill">{item.data.pieces} pieces</span>
              <span className="pill">Close {item.data.closeDate}</span>
            </div>
            <div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)', marginBottom: 8 }}>Stage</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {STAGES.map((st) => (
                  <button
                    key={st.key}
                    type="button"
                    className={`chip ${item.data.stage === st.key ? 'is-active' : ''}`}
                    onClick={() => {
                      onMoveDeal(item.data.id, st.key);
                      onClose();
                    }}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
            {item.data.stage !== 'won' && (
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  onMarkWon(item.data.id);
                  onClose();
                }}
              >
                Mark won
              </button>
            )}
          </div>
        )}

        {item.type === 'order' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ color: 'var(--muted)' }}>
              {item.data.account} · {item.data.pieces} pieces ({item.data.summary})
            </div>
            <div style={{ fontSize: 'var(--fs-3xl)', fontWeight: 600 }}>{fmtMoney(item.data.total)}</div>
            <div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)', marginBottom: 8 }}>Workshop progress</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {ORDER_STEPS.map((st, idx) => (
                  <div
                    key={st.key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 12px',
                      borderRadius: 'var(--r-sm)',
                      background: item.data.status === st.key ? 'var(--accent-soft)' : 'var(--well)',
                    }}
                  >
                    <span className="pill">{idx + 1}</span>
                    <span style={{ fontWeight: item.data.status === st.key ? 700 : 500 }}>{st.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {item.type === 'account' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ color: 'var(--muted)' }}>
              {item.data.contact} · {item.data.city}
            </div>
            <div style={{ fontSize: 'var(--fs-3xl)', fontWeight: 600 }}>{fmtMoney(item.data.ltv)}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <RepAvatar repId={item.data.repId} />
              <span>Owner: {getRep(item.data.repId).name}</span>
            </div>
            <div className="glass" style={{ padding: 14, borderRadius: 'var(--r-md)' }}>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>Open deals</div>
              <div style={{ fontSize: 'var(--fs-xl)', fontWeight: 600 }}>{item.data.openDeals} active</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ShortcutsModal({ open, onClose }) {
  if (!open) return null;
  const keys = [
    ['⌘ K or /', 'Search everything'],
    ['N', 'New deal'],
    ['Q', 'New quote'],
    ['← / →', 'Move focused deal on Pipeline board'],
    ['?', 'Keyboard shortcuts'],
    ['Esc', 'Close overlay'],
  ];
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__head">
          <h2>Keyboard shortcuts</h2>
          <button type="button" className="iconbtn" onClick={onClose}>
            <IconClose />
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {keys.map(([k, desc]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--line)' }}>
              <span>{desc}</span>
              <span className="kbd">{k}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

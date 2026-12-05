import React, { useEffect, useRef, useState } from 'react';
import { staggerCards } from '../lib/motion';
import { IconCheck, IconDownload } from '../components/Icons';
import { exportCsv } from './OrdersPage';
import { ORDERS } from '../data/kerfaData';
import { MorphSegmented, MorphTabs, SplitTitle } from '../components/Primitives';

const ACCENTS = [
  { id: 'terracotta', color: '#ad4622' },
  { id: 'cobalt', color: '#2450a6' },
  { id: 'forest', color: '#2c6a45' },
  { id: 'graphite', color: '#2b2825' },
  { id: 'amber', color: '#8f5c08' },
  { id: 'teal', color: '#0c6762' },
  { id: 'rose', color: '#b3325a' },
];

export default function SettingsPage({
  subRoute,
  onSubRoute,
  prefs,
  onUpdatePrefs,
  onThemeChange,
  onResetDemo,
  onToast,
}) {
  const rootRef = useRef(null);
  const tab = subRoute || 'company';
  const [company, setCompany] = useState({
    name: 'Hollin & Pell',
    city: 'Asheville, NC',
    email: 'sales@hollinpell.co',
    deposit: 50,
    validity: 30,
  });
  const [alerts, setAlerts] = useState({
    quoteOpen: true,
    dealStall: true,
    workshopMove: true,
    depositPaid: true,
    weeklyDigest: false,
  });

  useEffect(() => {
    if (rootRef.current) staggerCards(rootRef.current.querySelectorAll('.glass.card'), 0.04);
  }, [tab]);

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <SplitTitle text="Settings" />
          <p className="phead__sub">Workspace, frosted glass theme, and alerts</p>
        </div>
      </div>

      <MorphTabs
        value={tab}
        onChange={onSubRoute}
        tabs={[
          { value: 'company', label: 'Company' },
          { value: 'appearance', label: 'Appearance' },
          { value: 'alerts', label: 'Alerts' },
          { value: 'data', label: 'Data' },
        ]}
      />

      {tab === 'company' && (
        <div className="glass card" style={{ maxWidth: 680 }}>
          <div className="chead">
            <div>
              <h2>Workshop &amp; quote defaults</h2>
              <div className="chead__sub">Shown on every customer quote</div>
            </div>
          </div>
          <div className="formgrid">
            <div className="field">
              <label>Trading name</label>
              <input
                className="input input--box"
                value={company.name}
                onChange={(e) => setCompany({ ...company, name: e.target.value })}
              />
            </div>
            <div className="field">
              <label>City</label>
              <input
                className="input input--box"
                value={company.city}
                onChange={(e) => setCompany({ ...company, city: e.target.value })}
              />
            </div>
            <div className="field field--full">
              <label>Sales email</label>
              <input
                className="input input--box"
                value={company.email}
                onChange={(e) => setCompany({ ...company, email: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Default deposit (%)</label>
              <input
                type="number"
                className="input input--box"
                value={company.deposit}
                onChange={(e) => setCompany({ ...company, deposit: Number(e.target.value) })}
              />
            </div>
            <div className="field">
              <label>Quote validity (days)</label>
              <input
                type="number"
                className="input input--box"
                value={company.validity}
                onChange={(e) => setCompany({ ...company, validity: Number(e.target.value) })}
              />
            </div>
          </div>
          <div style={{ marginTop: 18 }}>
            <button type="button" className="btn btn--primary" onClick={() => onToast('Saved company defaults')}>
              Save changes
            </button>
          </div>
        </div>
      )}

      {tab === 'appearance' && (
        <div className="set-grid">
          <div className="glass card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <h2 style={{ margin: '0 0 8px', fontSize: 'var(--fs-lg)' }}>Theme</h2>
              <MorphSegmented
                value={prefs.theme}
                onChange={(v, e) => onThemeChange(v, e)}
                options={[
                  { value: 'light', label: 'Light' },
                  { value: 'dark', label: 'Dark' },
                  { value: 'system', label: 'Match system' },
                ]}
              />
            </div>

            <div>
              <h2 style={{ margin: '0 0 10px', fontSize: 'var(--fs-lg)' }}>Accent</h2>
              <div className="swatches">
                {ACCENTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className={`swatch ${prefs.accent === a.id ? 'is-active' : ''}`}
                    style={{ background: a.color, color: '#fff' }}
                    onClick={() => onUpdatePrefs({ accent: a.id })}
                    aria-label={a.id}
                  >
                    {prefs.accent === a.id && <IconCheck />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="glass card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <h2 style={{ margin: '0 0 8px', fontSize: 'var(--fs-lg)' }}>Backdrop</h2>
              <MorphSegmented
                value={prefs.backdrop}
                onChange={(v) => onUpdatePrefs({ backdrop: v })}
                options={[
                  { value: 'showroom', label: 'Showroom' },
                  { value: 'workshop', label: 'Workshop' },
                  { value: 'plain', label: 'Plain' },
                ]}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <div style={{ fontWeight: 600 }}>Solid surfaces</div>
                <div className="chead__sub">Disable frosted glass blur for high contrast</div>
              </div>
              <button
                type="button"
                className={`switch ${prefs.solid ? 'is-on' : ''}`}
                onClick={() => onUpdatePrefs({ solid: !prefs.solid })}
                aria-label="Solid surfaces"
              />
            </div>
          </div>
        </div>
      )}

      {tab === 'alerts' && (
        <div className="glass card" style={{ maxWidth: 640 }}>
          {[
            { key: 'quoteOpen', title: 'Quote opened by customer', sub: 'Notify when a customer views a sent quote' },
            { key: 'dealStall', title: 'Deal idle for 7 days', sub: 'Flag open deals with no recent activity' },
            { key: 'workshopMove', title: 'Workshop stage updates', sub: 'Notify when pieces enter Finishing or Shipped' },
            { key: 'depositPaid', title: 'Deposit received', sub: 'Notify when a 50% build deposit clears' },
            { key: 'weeklyDigest', title: 'Monday morning digest', sub: 'Weekly summary of Q4 pace and open quotes' },
          ].map((item) => (
            <div
              key={item.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 14,
                padding: '12px 0',
                borderBottom: '1px solid var(--line)',
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{item.title}</div>
                <div className="chead__sub">{item.sub}</div>
              </div>
              <button
                type="button"
                className={`switch ${alerts[item.key] ? 'is-on' : ''}`}
                onClick={() => setAlerts((a) => ({ ...a, [item.key]: !a[item.key] }))}
                aria-label={item.title}
              />
            </div>
          ))}
        </div>
      )}

      {tab === 'data' && (
        <div className="glass card" style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: 'var(--fs-lg)' }}>Export &amp; reset</h2>
            <div className="chead__sub">Download all 384 historical workshop orders or restore demo defaults</div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn"
              onClick={() => {
                exportCsv('hollin-pell-all-orders.csv', [
                  ['Order', 'Account', 'Status', 'Total'],
                  ...ORDERS.map((o) => [o.id, o.account, o.status, o.total]),
                ]);
                onToast('Exported all orders CSV');
              }}
            >
              <IconDownload />
              <span>Export all 384 orders CSV</span>
            </button>
            <button type="button" className="btn btn--danger" onClick={onResetDemo}>
              Reset demo data
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

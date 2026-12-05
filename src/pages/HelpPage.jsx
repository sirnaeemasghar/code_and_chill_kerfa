import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FAQS } from '../data/kerfaData';
import { staggerCards } from '../lib/motion';
import { IconChevronDown, IconSearch } from '../components/Icons';
import { SplitTitle } from '../components/Primitives';

export default function HelpPage({ onToast }) {
  const rootRef = useRef(null);
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState(0);

  useEffect(() => {
    if (rootRef.current) staggerCards(rootRef.current.querySelectorAll('.glass.card'), 0.04);
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return FAQS;
    const q = query.toLowerCase();
    return FAQS.filter(
      (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <SplitTitle text="Help" />
          <p className="phead__sub">Answers for the Hollin &amp; Pell sales desk</p>
        </div>
      </div>

      <div className="set-grid">
        <div className="glass card">
          <div className="chead">
            <div>
              <h2>Common questions</h2>
              <div className="chead__sub">
                {filtered.length} of {FAQS.length}
              </div>
            </div>
            <div className="input-ico">
              <IconSearch size={15} />
              <input
                className="input"
                placeholder="Search FAQ"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div>
            {filtered.map((item, i) => {
              const isOpen = openIdx === i;
              return (
                <div key={item.q} className={`hp-q ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="hp-q__btn"
                    onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span>{item.q}</span>
                      <span className="pill">{item.cat}</span>
                    </span>
                    <IconChevronDown className="hp-q__chev" />
                  </button>
                  {isOpen && <div className="hp-q__ans">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass card" style={{ alignSelf: 'start' }}>
          <div className="chead">
            <div>
              <h2>Workshop &amp; desk support</h2>
              <div className="chead__sub">Asheville, NC · Mon–Fri 8:30–5:30 ET</div>
            </div>
          </div>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>
            Need a custom finish sample, freight quote, or rush slot in the workshop? Send a note directly to the floor lead.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onToast('Support request sent to workshop desk')}
            >
              Message workshop lead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

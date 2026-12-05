import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ACCOUNTS,
  ACTIVITIES,
  CHANNELS,
  QUARTER_PACE_WEEKS,
  REVENUE_SERIES,
} from '../data/kerfaData';
import {
  animateMeters,
  bumpValue,
  countUp,
  floatDelta,
  popIcon,
  staggerCards,
  staggerList,
} from '../lib/motion';
import { RevenueAreaChart, Sparkline } from '../components/Charts';
import {
  IconCalendar,
  IconCheck,
  IconOrders,
  IconPlus,
  IconQuotes,
  IconReports,
  IconVideo,
} from '../components/Icons';
import {
  fmtMoney,
  getRep,
  LiftCard,
  MagneticButton,
  MorphSegmented,
  RepAvatar,
  SplitTitle,
} from '../components/Primitives';

export default function OverviewPage({
  deals,
  onMarkWon,
  onOpenNewDeal,
  onOpenDeal,
  onNavigate,
  onSelectAccount,
}) {
  const rootRef = useRef(null);
  const revNumRef = useRef(null);
  const kpiRefs = useRef([]);
  const [range, setRange] = useState('13w');
  const [activeChannel, setActiveChannel] = useState(null);
  const [elapsedSec, setElapsedSec] = useState(0);

  // Live ticking countdown for Next up (starts at 1 h 6 min = 3960s)
  useEffect(() => {
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const remainingMin = Math.max(1, Math.floor((3960 - (elapsedSec % 3600)) / 60));
  const cdHours = Math.floor(remainingMin / 60);
  const cdMins = remainingMin % 60;

  const series = REVENUE_SERIES[range];
  const channelScale = useMemo(() => {
    if (!activeChannel) return 1;
    const ch = CHANNELS.find((c) => c.key === activeChannel);
    return ch ? ch.share / 100 : 1;
  }, [activeChannel]);

  const displayedTotal = Math.round(series.total * channelScale);

  const weightedPipeline = useMemo(() => {
    const weights = { lead: 0.1, visit: 0.25, quote: 0.5, neg: 0.75 };
    return deals
      .filter((d) => weights[d.stage])
      .reduce((acc, d) => acc + d.value * weights[d.stage], 0);
  }, [deals]);

  const closingSoon = useMemo(
    () =>
      deals
        .filter((d) => d.stage !== 'won' && d.stage !== 'lost')
        .sort((a, b) => a.daysLeft - b.daysLeft)
        .slice(0, 5),
    [deals]
  );

  const topAccounts = useMemo(() => [...ACCOUNTS].sort((a, b) => b.ltv - a.ltv).slice(0, 5), []);
  const maxLtv = topAccounts[0]?.ltv || 1;

  // Entrance animations
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cards = root.querySelectorAll('.glass.card');
    staggerCards(cards, 0.05);
    const listItems = root.querySelectorAll('.ov-list > *');
    staggerList(listItems, 0.1);
    animateMeters(root);
    if (kpiRefs.current[0]) countUp(kpiRefs.current[0], 60, (n) => String(n));
    if (kpiRefs.current[1]) countUp(kpiRefs.current[1], 7185, fmtMoney);
    if (kpiRefs.current[2]) countUp(kpiRefs.current[2], Math.round(weightedPipeline), fmtMoney);
    if (kpiRefs.current[3]) countUp(kpiRefs.current[3], 60495, fmtMoney);
  }, []);

  // Count-up when total changes
  useEffect(() => {
    if (revNumRef.current) {
      countUp(revNumRef.current, displayedTotal, fmtMoney);
    }
  }, [displayedTotal]);

  const handleMarkWonClick = (e, deal) => {
    e.stopPropagation();
    const row = e.currentTarget.closest('.ov-item');
    const btnIcon = e.currentTarget.querySelector('svg');
    if (btnIcon) popIcon(btnIcon);
    if (row) floatDelta(row, `+${fmtMoney(deal.value)}`);
    if (kpiRefs.current[2]) bumpValue(kpiRefs.current[2]);
    onMarkWon(deal.id);
  };

  return (
    <div ref={rootRef}>
      <div className="phead">
        <div className="phead__left">
          <div className="eyebrow">
            <span className="dot-live" />
            <span>Live · Monday, October 26</span>
          </div>
          <SplitTitle text="Good morning, Amara" />
          <p className="phead__sub">
            Q4 is 28% through. The team has booked <strong>$115,329</strong>, 29% of the $395k target.
          </p>
        </div>
        <div className="phead__actions">
          <MorphSegmented
            value={range}
            onChange={setRange}
            options={[
              { value: '30d', label: '30 days' },
              { value: '13w', label: '13 weeks' },
              { value: '12m', label: '12 months' },
            ]}
          />
          <MagneticButton className="btn btn--primary" onClick={onOpenNewDeal}>
            <IconPlus />
            <span>New deal</span>
          </MagneticButton>
        </div>
      </div>

      {/* Hero Row */}
      <div className="ov-top">
        <div className="glass card ov-rev">
          <div>
            <div className="ov-rev__top">
              <div>
                <div style={{ fontSize: 'var(--fs-md)', fontWeight: 600, color: 'var(--muted)' }}>
                  Booked revenue
                </div>
                <div className="ov-rev__num">
                  <span ref={revNumRef}>{fmtMoney(displayedTotal)}</span>
                  <span className="pill pill--good">^ {series.delta.replace('+', '')} vs last year</span>
                </div>
                <div className="chead__sub">{series.label}</div>
              </div>
              <div className="ov-rev__legend">
                <span>
                  <i style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--accent)', display: 'inline-block' }} />
                  This year
                </span>
                <span>
                  <i style={{ width: 14, borderTop: '1.5px dashed var(--muted)', display: 'inline-block' }} />
                  Last year
                </span>
              </div>
            </div>

            <RevenueAreaChart
              current={series.current}
              previous={series.previous}
              labels={series.labels}
              scale={channelScale}
            />
          </div>

          <div>
            <div className="mix__bar">
              {CHANNELS.map((c) => (
                <div
                  key={c.key}
                  className={`mix__seg ${activeChannel && activeChannel !== c.key ? 'is-dim' : ''}`}
                  style={{ flexGrow: c.share, background: c.colorVar }}
                />
              ))}
            </div>
            <div className="mix__pills">
              {CHANNELS.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={`mix__pill ${activeChannel === c.key ? 'is-active' : ''} ${
                    activeChannel && activeChannel !== c.key ? 'is-dim' : ''
                  }`}
                  onClick={() => setActiveChannel((prev) => (prev === c.key ? null : c.key))}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <span className="mix__dot" style={{ background: c.colorVar }} />
                    <span>{c.label}</span>
                  </span>
                  <span>{c.share}%</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="ov-side">
          <div className="glass card">
            <div className="chead">
              <div>
                <h2>Quarter pace</h2>
                <div className="chead__sub">Each column is a week of Q4</div>
              </div>
              <span className="pill pill--good">● Ahead $6,132</span>
            </div>
            <div className="pace__num">
              29.2% <span>of $395k</span>
            </div>
            <div className="pace__bars">
              {QUARTER_PACE_WEEKS.map((w) => (
                <div
                  key={w.week}
                  className={`pace__col ${w.now ? 'is-now' : ''} ${w.future ? 'is-future' : ''}`}
                  title={`${w.week}: $${w.val}k`}
                >
                  <i style={{ height: `${w.future ? 0 : Math.min(100, (w.val / 32) * 100)}%` }} />
                </div>
              ))}
              <div className="pace__target">
                <span className="pace__target-lbl">Weekly target $30k</span>
              </div>
            </div>
            <div className="pace__months">
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>
          </div>

          <div className="glass card">
            <div className="chead">
              <div>
                <h2>Next up</h2>
                <div className="chead__sub">Your calendar</div>
              </div>
              <span style={{ color: 'var(--muted)' }}>
                <IconCalendar />
              </span>
            </div>
            <div className="next__item">
              <div className="next__ico">
                <IconVideo />
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>Walnut sample review</div>
                <div className="chead__sub">Studio Okafor Interiors · 11:30 AM</div>
              </div>
            </div>
            <div className="next__cd">
              <div className="next__cd-time">
                {cdHours} h {cdMins} min <span>from now</span>
              </div>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => {
                  const acc = ACCOUNTS.find((a) => a.id === 'acc-1');
                  if (acc) onSelectAccount(acc);
                  onNavigate('accounts');
                }}
              >
                Open account
              </button>
            </div>
            <div className="next__list">
              <div className="next__row">
                <time>2:00 PM</time>
                <span>Showroom visit — dining set</span>
              </div>
              <div className="next__row">
                <time>4:15 PM</time>
                <span>Lobby seating walkthrough</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="kpis">
        <LiftCard>
          <div className="kpi__head">
            <span className="kpi__ico"><IconOrders /></span>
            <span>Orders booked</span>
          </div>
          <div className="kpi__val" ref={(el) => (kpiRefs.current[0] = el)}>60</div>
          <div className="kpi__foot">
            <span className="pill pill--good">+15%</span>
            <Sparkline data={[38, 44, 41, 49, 53, 55, 60]} />
          </div>
        </LiftCard>

        <LiftCard>
          <div className="kpi__head">
            <span className="kpi__ico"><IconReports /></span>
            <span>Average order</span>
          </div>
          <div className="kpi__val" ref={(el) => (kpiRefs.current[1] = el)}>$7,185</div>
          <div className="kpi__foot">
            <span className="pill pill--good">+3.6%</span>
            <Sparkline data={[6400, 6650, 6900, 6720, 7010, 7090, 7185]} />
          </div>
        </LiftCard>

        <LiftCard>
          <div className="kpi__head">
            <span className="kpi__ico"><IconReports /></span>
            <span>Weighted pipeline</span>
          </div>
          <div className="kpi__val" ref={(el) => (kpiRefs.current[2] = el)}>{fmtMoney(weightedPipeline)}</div>
          <div className="kpi__foot">
            <span className="pill">24 open deals</span>
            <Sparkline data={[88, 92, 96, 94, 99, 102, 105]} />
          </div>
        </LiftCard>

        <LiftCard>
          <div className="kpi__head">
            <span className="kpi__ico"><IconQuotes /></span>
            <span>Quotes awaiting reply</span>
          </div>
          <div className="kpi__val" ref={(el) => (kpiRefs.current[3] = el)}>$60,495</div>
          <div className="kpi__foot">
            <span className="pill pill--warn">7 open</span>
            <Sparkline data={[48, 52, 49, 55, 58, 57, 60]} color="var(--warn)" />
          </div>
        </LiftCard>
      </div>

      {/* Bottom Row */}
      <div className="ov-row">
        <div className="glass card">
          <div className="chead">
            <div>
              <h2>Closing in the next three weeks</h2>
              <div className="chead__sub">Click a deal to inspect, or mark won</div>
            </div>
            <button type="button" className="btn btn--sm btn--ghost" onClick={() => onNavigate('pipeline')}>
              View board
            </button>
          </div>
          <div className="ov-list">
            {closingSoon.map((deal) => {
              const rep = getRep(deal.repId);
              return (
                <div
                  key={deal.id}
                  className="ov-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onOpenDeal(deal)}
                >
                  <RepAvatar repId={deal.repId} />
                  <div className="ov-item__main">
                    <div className="ov-item__title">{deal.account} · {deal.title}</div>
                    <div className="ov-item__sub">
                      <span>{rep.name}</span>
                      <span>·</span>
                      <span>{deal.closeDate} ({deal.daysLeft}d)</span>
                    </div>
                  </div>
                  <div style={{ fontWeight: 600 }}>{fmtMoney(deal.value)}</div>
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={(e) => handleMarkWonClick(e, deal)}
                  >
                    <IconCheck />
                    <span>Won</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass card">
          <div className="chead">
            <div>
              <h2>Top accounts</h2>
              <div className="chead__sub">Lifetime booked value</div>
            </div>
            <button type="button" className="btn btn--sm btn--ghost" onClick={() => onNavigate('accounts')}>
              All 21
            </button>
          </div>
          <div className="ov-list">
            {topAccounts.map((acc, idx) => (
              <div
                key={acc.id}
                className="ov-item"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  onSelectAccount(acc);
                  onNavigate('accounts');
                }}
              >
                <span className="pill" style={{ minWidth: 26, justifyContent: 'center' }}>{idx + 1}</span>
                <div className="ov-item__main">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span className="ov-item__title">{acc.name}</span>
                    <span style={{ fontWeight: 600 }}>{fmtMoney(acc.ltv)}</span>
                  </div>
                  <div className="level">
                    <i style={{ width: `${(acc.ltv / maxLtv) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass card">
          <div className="chead">
            <div>
              <h2>Activity</h2>
              <div className="chead__sub">Latest across the desk</div>
            </div>
          </div>
          <div className="ov-list">
            {ACTIVITIES.map((act) => (
              <div key={act.id} className="ov-item">
                <RepAvatar repId={act.repId} />
                <div className="ov-item__main">
                  <div style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.35 }}>{act.text}</div>
                  <div className="ov-item__sub">{act.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

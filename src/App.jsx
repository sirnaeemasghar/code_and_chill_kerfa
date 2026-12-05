import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { INITIAL_DEALS, NOTIFICATIONS, QUOTES } from './data/kerfaData';
import { animateBackdrop, bindBackdropParallax, morphPill, prefersReducedMotion } from './lib/motion';
import {
  BrandMark,
  IconAccounts,
  IconBell,
  IconMoon,
  IconMore,
  IconOrders,
  IconOverview,
  IconPipeline,
  IconPlus,
  IconProducts,
  IconQuotes,
  IconReports,
  IconSearch,
  IconSun,
  IconTeam,
} from './components/Icons';
import {
  DetailDrawer,
  FinderModal,
  NewDealModal,
  QuoteBuilderModal,
  ShortcutsModal,
} from './components/Overlays';
import OverviewPage from './pages/OverviewPage';
import PipelinePage from './pages/PipelinePage';
import OrdersPage from './pages/OrdersPage';
import QuotesPage from './pages/QuotesPage';
import AccountsPage from './pages/AccountsPage';
import ProductsPage from './pages/ProductsPage';
import TeamPage from './pages/TeamPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import HelpPage from './pages/HelpPage';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', Icon: IconOverview },
  { id: 'pipeline', label: 'Pipeline', Icon: IconPipeline },
  { id: 'orders', label: 'Orders', Icon: IconOrders },
  { id: 'quotes', label: 'Quotes', Icon: IconQuotes },
  { id: 'accounts', label: 'Accounts', Icon: IconAccounts },
  { id: 'products', label: 'Products', Icon: IconProducts },
  { id: 'team', label: 'Team', Icon: IconTeam },
  { id: 'reports', label: 'Reports', Icon: IconReports },
];

function parseHash() {
  const raw = (window.location.hash || '#/overview').replace(/^#\/?/, '');
  const [route = 'overview', sub = ''] = raw.split('/');
  return { route: route || 'overview', sub };
}

export default function App() {
  const [{ route, sub }, setLoc] = useState(parseHash);
  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kerfa-prefs') || '{}');
      return {
        theme: saved.theme || 'dark',
        accent: saved.accent || 'terracotta',
        backdrop: saved.backdrop || 'showroom',
        solid: Boolean(saved.solid),
      };
    } catch {
      return { theme: 'dark', accent: 'terracotta', backdrop: 'showroom', solid: false };
    }
  });

  const [deals, setDeals] = useState(INITIAL_DEALS);
  const [quotes, setQuotes] = useState(QUOTES);
  const [notices, setNotices] = useState(NOTIFICATIONS);
  const [finderOpen, setFinderOpen] = useState(false);
  const [newDealOpen, setNewDealOpen] = useState(false);
  const [newQuoteOpen, setNewQuoteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const [popover, setPopover] = useState(null); // 'new' | 'bell' | 'account' | null
  const [drawer, setDrawer] = useState(null); // { type, data }
  const [toast, setToast] = useState(null);

  const backdropLayerRef = useRef(null);
  const backdropImgRef = useRef(null);
  const navRef = useRef(null);
  const navPillRef = useRef(null);
  const navBtnRefs = useRef({});
  const navMountedRef = useRef(false);

  const tabbarRef = useRef(null);
  const tabbarPillRef = useRef(null);
  const tabbarBtnRefs = useRef({});

  const showToast = (msg, undoFn = null) => {
    setToast({ msg, undoFn, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast]);

  // Hash routing listener
  useEffect(() => {
    const onHash = () => setLoc(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (nextRoute, nextSub = '') => {
    window.location.hash = nextSub ? `#/${nextRoute}/${nextSub}` : `#/${nextRoute}`;
    setPopover(null);
    setMoreOpen(false);
  };

  // Sync prefs to <html> & localStorage
  useEffect(() => {
    localStorage.setItem('kerfa-prefs', JSON.stringify(prefs));
    const resolvedTheme =
      prefs.theme === 'system'
        ? window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark'
        : prefs.theme;
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    document.documentElement.setAttribute('data-accent', prefs.accent);
    document.documentElement.classList.toggle('is-solid', prefs.solid);
  }, [prefs]);

  const resolvedTheme =
    prefs.theme === 'system'
      ? typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark'
      : prefs.theme;

  const handleThemeSwitch = (nextTheme, event) => {
    const btn = event?.currentTarget;
    const rect = btn?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 100;
    const y = rect ? rect.top + rect.height / 2 : 40;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    document.documentElement.style.setProperty('--vt-x', `${x}px`);
    document.documentElement.style.setProperty('--vt-y', `${y}px`);
    document.documentElement.style.setProperty('--vt-r', `${r}px`);

    if (document.startViewTransition && !prefersReducedMotion()) {
      document.startViewTransition(() => {
        setPrefs((p) => ({ ...p, theme: nextTheme }));
      });
    } else {
      setPrefs((p) => ({ ...p, theme: nextTheme }));
    }
  };

  // Backdrop entrance + parallax
  useEffect(() => {
    animateBackdrop(backdropImgRef.current);
  }, [prefs.backdrop]);

  useEffect(() => bindBackdropParallax(backdropLayerRef.current), []);

  // Morphing topnav pill
  useLayoutEffect(() => {
    const target = navBtnRefs.current[route];
    if (navRef.current && navPillRef.current && target) {
      morphPill(navRef.current, navPillRef.current, target, !navMountedRef.current);
      navMountedRef.current = true;
    } else if (navPillRef.current) {
      navPillRef.current.style.clipPath = 'inset(0 100% 0 0 round 99px)';
    }
  }, [route]);

  useEffect(() => {
    const onResize = () => {
      const target = navBtnRefs.current[route];
      if (navRef.current && navPillRef.current && target) {
        morphPill(navRef.current, navPillRef.current, target, true);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [route]);

  // Morphing mobile tabbar pill
  useLayoutEffect(() => {
    const key = ['overview', 'pipeline', 'orders', 'accounts'].includes(route) ? route : 'more';
    const target = tabbarBtnRefs.current[key];
    if (tabbarRef.current && tabbarPillRef.current && target) {
      morphPill(tabbarRef.current, tabbarPillRef.current, target, false);
    }
  }, [route]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      const editing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setFinderOpen((o) => !o);
        return;
      }
      if (editing) return;
      if (e.key === '/') {
        e.preventDefault();
        setFinderOpen(true);
      } else if (e.key.toLowerCase() === 'n') {
        setNewDealOpen(true);
      } else if (e.key.toLowerCase() === 'q') {
        setNewQuoteOpen(true);
      } else if (e.key === '?') {
        setShortcutsOpen(true);
      } else if (e.key === 'Escape') {
        setFinderOpen(false);
        setNewDealOpen(false);
        setNewQuoteOpen(false);
        setShortcutsOpen(false);
        setPopover(null);
        setDrawer(null);
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleMoveDeal = (dealId, nextStage) => {
    const prev = deals.find((d) => d.id === dealId);
    if (!prev || prev.stage === nextStage) return;
    setDeals((list) => list.map((d) => (d.id === dealId ? { ...d, stage: nextStage } : d)));
    showToast(`Moved "${prev.title}"`, () => {
      setDeals((list) => list.map((d) => (d.id === dealId ? { ...d, stage: prev.stage } : d)));
    });
  };

  const handleMarkWon = (dealId) => {
    handleMoveDeal(dealId, 'won');
  };

  const unreadCount = notices.filter((n) => n.unread).length;
  const activeTitle = NAV_ITEMS.find((i) => i.id === route)?.label || (route === 'settings' ? 'Settings' : 'Help');

  return (
    <>
      <div className="backdrop">
        <div ref={backdropLayerRef} className="backdrop__layer">
          {prefs.backdrop !== 'plain' && (
            <img
              ref={backdropImgRef}
              className="backdrop__img"
              src={`${import.meta.env.BASE_URL}photos/kerfa/${prefs.backdrop === 'workshop' ? 'workshop' : 'showroom'}-1600.jpg`}
              alt=""
            />
          )}
          <div className="backdrop__veil" />
        </div>
      </div>

      <div className="app">
        <header className="top-wrap">
          <div className="top">
            <div className="brand" onClick={() => navigate('overview')}>
              <div className="brand__mark">
                <BrandMark />
              </div>
              <div className="brand__text">
                <span className="brand__name">Kerfa</span>
                <span className="brand__sub">Hollin &amp; Pell</span>
              </div>
            </div>

            <div className="top__title">{activeTitle}</div>

            <nav ref={navRef} className="topnav" aria-label="Primary">
              <div ref={navPillRef} className="topnav__pill" />
              {NAV_ITEMS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  ref={(el) => (navBtnRefs.current[id] = el)}
                  type="button"
                  className={`topnav__link ${route === id ? 'is-active' : ''}`}
                  onClick={() => navigate(id)}
                >
                  <span className="topnav__ico">
                    <Icon />
                  </span>
                  <span className="topnav__label">{label}</span>
                </button>
              ))}
            </nav>

            <div className="top__right">
              <button type="button" className="searchpill" onClick={() => setFinderOpen(true)}>
                <IconSearch size={15} />
                <span className="searchpill__label">Search</span>
                <span className="kbd">⌘K</span>
              </button>

              <button
                type="button"
                className="btn btn--primary new-btn"
                onClick={() => setPopover((p) => (p === 'new' ? null : 'new'))}
              >
                <IconPlus />
                <span className="new-btn__label">New</span>
              </button>

              <button
                type="button"
                className="iconbtn top__extra"
                onClick={(e) => handleThemeSwitch(resolvedTheme === 'dark' ? 'light' : 'dark', e)}
                aria-label="Toggle theme"
              >
                {resolvedTheme === 'dark' ? <IconSun /> : <IconMoon />}
              </button>

              <button
                type="button"
                className="iconbtn"
                onClick={() => setPopover((p) => (p === 'bell' ? null : 'bell'))}
                aria-label="Notifications"
              >
                <IconBell />
                {unreadCount > 0 && <span className="badge-count">{unreadCount}</span>}
              </button>

              <button
                type="button"
                className="avatar-btn"
                onClick={() => setPopover((p) => (p === 'account' ? null : 'account'))}
                aria-label="Account menu"
              >
                AN
                <span className="avatar-btn__dot" />
              </button>
            </div>
          </div>
        </header>

        <main className="wrap">
          {route === 'overview' && (
            <OverviewPage
              deals={deals}
              onMarkWon={handleMarkWon}
              onOpenNewDeal={() => setNewDealOpen(true)}
              onOpenDeal={(d) => setDrawer({ type: 'deal', data: d })}
              onNavigate={navigate}
              onSelectAccount={(a) => setDrawer({ type: 'account', data: a })}
            />
          )}
          {route === 'pipeline' && (
            <PipelinePage
              subRoute={sub}
              onSubRoute={(s) => navigate('pipeline', s)}
              deals={deals}
              onMoveDeal={handleMoveDeal}
              onOpenDeal={(d) => setDrawer({ type: 'deal', data: d })}
              onOpenNewDeal={() => setNewDealOpen(true)}
            />
          )}
          {route === 'orders' && (
            <OrdersPage
              subRoute={sub}
              onSubRoute={(s) => navigate('orders', s)}
              onOpenOrder={(o) => setDrawer({ type: 'order', data: o })}
              onToast={showToast}
            />
          )}
          {route === 'quotes' && (
            <QuotesPage
              quotes={quotes}
              onOpenNewQuote={() => setNewQuoteOpen(true)}
              onToast={showToast}
            />
          )}
          {route === 'accounts' && (
            <AccountsPage
              onOpenAccount={(a) => setDrawer({ type: 'account', data: a })}
              onOpenNewAccount={() => showToast('Account creation is ready in demo')}
            />
          )}
          {route === 'products' && (
            <ProductsPage subRoute={sub} onSubRoute={(s) => navigate('products', s)} />
          )}
          {route === 'team' && (
            <TeamPage subRoute={sub} onSubRoute={(s) => navigate('team', s)} onToast={showToast} />
          )}
          {route === 'reports' && <ReportsPage onToast={showToast} />}
          {route === 'settings' && (
            <SettingsPage
              subRoute={sub}
              onSubRoute={(s) => navigate('settings', s)}
              prefs={prefs}
              onUpdatePrefs={(patch) => setPrefs((p) => ({ ...p, ...patch }))}
              onThemeChange={handleThemeSwitch}
              onResetDemo={() => {
                setDeals(INITIAL_DEALS);
                setQuotes(QUOTES);
                showToast('Demo data restored');
              }}
              onToast={showToast}
            />
          )}
          {route === 'help' && <HelpPage onToast={showToast} />}
        </main>
      </div>

      {/* Mobile Bottom Dock */}
      <nav ref={tabbarRef} className="tabbar" aria-label="Mobile">
        <div ref={tabbarPillRef} className="tabbar__pill" />
        {[
          { id: 'overview', label: 'Overview', Icon: IconOverview },
          { id: 'pipeline', label: 'Pipeline', Icon: IconPipeline },
          { id: 'orders', label: 'Orders', Icon: IconOrders },
          { id: 'accounts', label: 'Accounts', Icon: IconAccounts },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            ref={(el) => (tabbarBtnRefs.current[id] = el)}
            type="button"
            className={`tabbar__btn ${route === id ? 'is-active' : ''}`}
            onClick={() => navigate(id)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
        <button
          ref={(el) => (tabbarBtnRefs.current.more = el)}
          type="button"
          className={`tabbar__btn ${!['overview', 'pipeline', 'orders', 'accounts'].includes(route) ? 'is-active' : ''}`}
          onClick={() => setMoreOpen(true)}
        >
          <IconMore />
          <span>More</span>
        </button>
      </nav>

      {/* Popovers */}
      {popover && (
        <div className="pop-backdrop" onClick={() => setPopover(null)}>
          {popover === 'new' && (
            <div className="pop" style={{ top: 86, right: 112, width: 230 }} onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="pop__item"
                onClick={() => {
                  setPopover(null);
                  setNewDealOpen(true);
                }}
              >
                <span className="pop__item-left">Deal</span>
                <span className="kbd">N</span>
              </button>
              <button
                type="button"
                className="pop__item"
                onClick={() => {
                  setPopover(null);
                  setNewQuoteOpen(true);
                }}
              >
                <span className="pop__item-left">Quote</span>
                <span className="kbd">Q</span>
              </button>
              <button
                type="button"
                className="pop__item"
                onClick={() => {
                  setPopover(null);
                  navigate('accounts');
                }}
              >
                <span className="pop__item-left">Account</span>
              </button>
            </div>
          )}

          {popover === 'bell' && (
            <div className="pop" style={{ top: 86, right: 64, width: 380, maxWidth: 'calc(100vw - 24px)' }} onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 10px 10px' }}>
                <strong>Notifications</strong>
                <button
                  type="button"
                  className="btn btn--sm btn--ghost"
                  onClick={() => setNotices((list) => list.map((n) => ({ ...n, unread: false })))}
                >
                  Mark all read
                </button>
              </div>
              {notices.map((n) => (
                <div key={n.id} className="pop__item" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: n.unread ? 600 : 500 }}>{n.title}</div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>{n.sub}</div>
                  </div>
                  {n.unread && (
                    <span style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--accent)', marginTop: 6, flexShrink: 0 }} />
                  )}
                </div>
              ))}
            </div>
          )}

          {popover === 'account' && (
            <div className="pop" style={{ top: 86, right: 20, width: 230 }} onClick={(e) => e.stopPropagation()}>
              <div style={{ padding: '8px 11px' }}>
                <div style={{ fontWeight: 600 }}>Amara Nwosu</div>
                <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>48% of $25k Q4 quota</div>
              </div>
              <div className="pop__sep" />
              <button type="button" className="pop__item" onClick={() => navigate('team')}>
                <span>Your quarter</span>
              </button>
              <button type="button" className="pop__item" onClick={() => navigate('settings')}>
                <span>Settings</span>
                <span className="kbd">G S</span>
              </button>
              <button type="button" className="pop__item" onClick={() => navigate('help')}>
                <span>Help</span>
              </button>
              <button type="button" className="pop__item" onClick={() => navigate('settings', 'appearance')}>
                <span>Appearance</span>
              </button>
              <button
                type="button"
                className="pop__item"
                onClick={() => {
                  setPopover(null);
                  setShortcutsOpen(true);
                }}
              >
                <span>Keyboard shortcuts</span>
                <span className="kbd">?</span>
              </button>
              <div className="pop__sep" />
              <button
                type="button"
                className="pop__item btn--danger"
                onClick={() => {
                  setPopover(null);
                  setSignedOut(true);
                }}
              >
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Mobile More Sheet */}
      {moreOpen && (
        <div className="modal-back" onClick={() => setMoreOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-grab" />
            <div className="modal__head">
              <h2>More</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {['quotes', 'products', 'team', 'reports', 'settings', 'help'].map((r) => (
                <button key={r} type="button" className="btn" style={{ justifyContent: 'flex-start', textTransform: 'capitalize' }} onClick={() => navigate(r)}>
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modals & Drawers */}
      <FinderModal
        open={finderOpen}
        onClose={() => setFinderOpen(false)}
        deals={deals}
        onNavigate={navigate}
        onOpenDeal={(d) => setDrawer({ type: 'deal', data: d })}
        onOpenAccount={(a) => setDrawer({ type: 'account', data: a })}
        onOpenNewDeal={() => setNewDealOpen(true)}
      />

      <NewDealModal
        open={newDealOpen}
        onClose={() => setNewDealOpen(false)}
        onCreate={(d) => {
          setDeals((list) => [d, ...list]);
          showToast(`Created "${d.title}"`);
        }}
      />

      <QuoteBuilderModal
        open={newQuoteOpen}
        onClose={() => setNewQuoteOpen(false)}
        onCreate={(q) => {
          setQuotes((list) => [q, ...list]);
          showToast(`Saved draft ${q.id}`);
          navigate('quotes');
        }}
      />

      <DetailDrawer
        item={drawer}
        onClose={() => setDrawer(null)}
        onMoveDeal={handleMoveDeal}
        onMarkWon={handleMarkWon}
      />

      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      {/* Sign-in glass overlay */}
      {signedOut && (
        <div className="signin">
          <div className="glass signin__card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <div className="brand__mark">
                <BrandMark />
              </div>
              <div>
                <div className="brand__name">Kerfa</div>
                <div className="brand__sub">Hollin &amp; Pell · Asheville</div>
              </div>
            </div>
            <p style={{ color: 'var(--muted)', marginBottom: 18 }}>
              Signed out of Amara Nwosu. Sign back in to return to the sales desk.
            </p>
            <button type="button" className="btn btn--primary" style={{ width: '100%' }} onClick={() => setSignedOut(false)}>
              Sign in as Amara Nwosu
            </button>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="toast">
          <span>{toast.msg}</span>
          {toast.undoFn && (
            <button
              type="button"
              style={{ color: 'var(--accent)', fontWeight: 700 }}
              onClick={() => {
                toast.undoFn();
                setToast(null);
              }}
            >
              Undo
            </button>
          )}
        </div>
      )}
    </>
  );
}

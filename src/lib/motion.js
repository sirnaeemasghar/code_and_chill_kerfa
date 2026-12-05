import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(Flip);

export { gsap, Flip };

// 2.0x duration multiplier = 0.5x animation speed (deliberate, silky motion)
export const MOTION_SCALE = 2.0;

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function dur(seconds) {
  return prefersReducedMotion() ? 0 : seconds * MOTION_SCALE;
}

export function isFinePointer() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(pointer: fine)').matches
  );
}

export function animateBackdrop(imgEl) {
  if (!imgEl || prefersReducedMotion()) return;
  gsap.killTweensOf(imgEl);
  gsap.fromTo(
    imgEl,
    { opacity: 0, scale: 1.08 },
    { opacity: 1, scale: 1.04, duration: dur(1.1), ease: 'power2.out', clearProps: 'opacity' }
  );
}

export function bindBackdropParallax(layerEl) {
  if (!layerEl || !isFinePointer() || prefersReducedMotion()) return () => {};
  const qx = gsap.quickTo(layerEl, 'x', { duration: dur(1.4), ease: 'power3.out' });
  const qy = gsap.quickTo(layerEl, 'y', { duration: dur(1.4), ease: 'power3.out' });
  const onMove = (e) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    qx(nx * -18);
    qy(ny * -12);
  };
  window.addEventListener('mousemove', onMove, { passive: true });
  return () => window.removeEventListener('mousemove', onMove);
}

export function splitReveal(el) {
  if (!el) return;
  const text = el.dataset.splitText || el.textContent || '';
  el.dataset.splitText = text;
  if (prefersReducedMotion()) {
    el.textContent = text;
    return;
  }
  const words = text.split(' ');
  el.innerHTML = words
    .map(
      (w) =>
        `<span class="word" style="display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:0.14em;margin-bottom:-0.14em"><span class="ch" style="display:inline-block">${w
          .split('')
          .map((c) => `<span style="display:inline-block">${c}</span>`)
          .join('')}</span></span>`
    )
    .join(' ');
  const chars = el.querySelectorAll('.ch > span');
  gsap.killTweensOf(chars);
  gsap.fromTo(
    chars,
    { yPercent: 115, rotation: 6 },
    {
      yPercent: 0,
      rotation: 0,
      duration: dur(0.85),
      ease: 'power4.out',
      stagger: 0.022 * MOTION_SCALE,
      clearProps: 'transform',
    }
  );
}

export function staggerCards(els, delay = 0.05) {
  if (!els || !els.length || prefersReducedMotion()) return;
  gsap.killTweensOf(els);
  gsap.fromTo(
    els,
    { opacity: 0, y: 26, scale: 0.985 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: dur(0.8),
      ease: 'expo.out',
      stagger: 0.055 * MOTION_SCALE,
      delay: delay * MOTION_SCALE,
      clearProps: 'transform,opacity',
    }
  );
}

export function staggerList(els, delay = 0.06) {
  if (!els || !els.length || prefersReducedMotion()) return;
  gsap.killTweensOf(els);
  gsap.fromTo(
    els,
    { opacity: 0, y: 12 },
    {
      opacity: 1,
      y: 0,
      duration: dur(0.55),
      ease: 'power3.out',
      stagger: 0.035 * MOTION_SCALE,
      delay: delay * MOTION_SCALE,
      clearProps: 'transform,opacity',
    }
  );
}

export function staggerTiltedCards(els) {
  if (!els || !els.length || prefersReducedMotion()) return;
  gsap.killTweensOf(els);
  gsap.fromTo(
    els,
    {
      opacity: 0,
      y: 40,
      scale: 0.95,
      rotation: (i) => (i % 2 ? 2.5 : -2.5),
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: dur(0.85),
      ease: 'back.out(1.3)',
      stagger: 0.065 * MOTION_SCALE,
      clearProps: 'transform,opacity',
    }
  );
}

export function animateMeters(root) {
  if (!root || prefersReducedMotion()) return;
  const levels = root.querySelectorAll('.level i');
  if (levels.length) {
    gsap.killTweensOf(levels);
    gsap.fromTo(
      levels,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: dur(0.9),
        ease: 'expo.out',
        stagger: 0.03 * MOTION_SCALE,
        delay: 0.15 * MOTION_SCALE,
        clearProps: 'transform',
      }
    );
  }
  const pace = root.querySelectorAll('.pace__col i');
  if (pace.length) {
    gsap.killTweensOf(pace);
    gsap.fromTo(
      pace,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: dur(0.9),
        ease: 'expo.out',
        stagger: 0.03 * MOTION_SCALE,
        delay: 0.15 * MOTION_SCALE,
        clearProps: 'transform',
      }
    );
  }
}

export function countUp(el, target, formatter) {
  if (!el) return;
  if (prefersReducedMotion()) {
    el.textContent = formatter(target);
    return;
  }
  const obj = { val: 0 };
  gsap.killTweensOf(obj);
  gsap.to(obj, {
    val: target,
    duration: dur(1.2),
    ease: 'power3.out',
    onUpdate: () => {
      el.textContent = formatter(Math.round(obj.val));
    },
  });
}

export function bindMagnetic(el) {
  if (!el || !isFinePointer() || prefersReducedMotion()) return () => {};
  const qx = gsap.quickTo(el, 'x', { duration: dur(0.45), ease: 'power3.out' });
  const qy = gsap.quickTo(el, 'y', { duration: dur(0.45), ease: 'power3.out' });
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    qx(dx * 0.2);
    qy(dy * 0.28);
  };
  const onLeave = () => {
    qx(0);
    qy(0);
  };
  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerleave', onLeave);
  return () => {
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerleave', onLeave);
  };
}

export function bindCardLift(el) {
  if (!el || !isFinePointer() || prefersReducedMotion()) return () => {};
  const onEnter = () => gsap.to(el, { y: -4, duration: dur(0.42), ease: 'power3.out' });
  const onLeave = () => gsap.to(el, { y: 0, duration: dur(0.48), ease: 'power3.out' });
  el.addEventListener('pointerenter', onEnter);
  el.addEventListener('pointerleave', onLeave);
  return () => {
    el.removeEventListener('pointerenter', onEnter);
    el.removeEventListener('pointerleave', onLeave);
  };
}

const pillInsetCache = new WeakMap();

export function morphPill(container, pillEl, targetEl, immediate = false) {
  if (!container || !pillEl || !targetEl) return;
  const cr = container.getBoundingClientRect();
  const tr = targetEl.getBoundingClientRect();
  if (!cr.width || !tr.width) return;

  const next = {
    t: Math.max(0, tr.top - cr.top),
    r: Math.max(0, cr.right - tr.right),
    b: Math.max(0, cr.bottom - tr.bottom),
    l: Math.max(0, tr.left - cr.left),
  };

  const prev = pillInsetCache.get(pillEl);
  pillInsetCache.set(pillEl, next);

  if (immediate || !prev || prefersReducedMotion()) {
    gsap.set(pillEl, {
      clipPath: `inset(${next.t}px ${next.r}px ${next.b}px ${next.l}px round 99px)`,
    });
    return;
  }

  const movingRight = next.l > prev.l;
  const state = { ...prev };
  const render = () => {
    pillEl.style.clipPath = `inset(${state.t}px ${state.r}px ${state.b}px ${state.l}px round 99px)`;
  };

  gsap.killTweensOf(state);
  gsap.to(state, {
    r: next.r,
    duration: dur(movingRight ? 0.36 : 0.55),
    ease: movingRight ? 'power3.out' : 'power3.inOut',
    onUpdate: render,
  });
  gsap.to(state, {
    l: next.l,
    duration: dur(movingRight ? 0.55 : 0.36),
    ease: movingRight ? 'power3.inOut' : 'power3.out',
    onUpdate: render,
  });
  gsap.to(state, {
    t: next.t,
    b: next.b,
    duration: dur(0.45),
    ease: 'power3.inOut',
    onUpdate: render,
  });
}

export function bumpValue(el) {
  if (!el) return;
  el.classList.remove('is-flash');
  void el.offsetWidth;
  el.classList.add('is-flash');
  if (prefersReducedMotion()) return;
  gsap.fromTo(
    el,
    { y: -4, scale: 1.08 },
    { y: 0, scale: 1, duration: dur(0.55), ease: 'back.out(2.2)', clearProps: 'transform' }
  );
}

export function floatDelta(container, text) {
  if (!container || prefersReducedMotion()) return;
  const badge = document.createElement('span');
  badge.className = 'float-up';
  badge.textContent = text;
  container.appendChild(badge);
  gsap
    .timeline({ onComplete: () => badge.remove() })
    .fromTo(
      badge,
      { opacity: 0, y: 4, scale: 0.85 },
      { opacity: 1, y: -12, scale: 1, duration: dur(0.35), ease: 'back.out(2)' }
    )
    .to(badge, { opacity: 0, y: -40, duration: dur(0.8), ease: 'power2.in', delay: dur(0.55) });
}

export function popIcon(el) {
  if (!el || prefersReducedMotion()) return;
  gsap.fromTo(el, { scale: 0.7 }, { scale: 1, duration: dur(0.55), ease: 'back.out(2.6)', clearProps: 'transform' });
}

export function shakeEl(el) {
  if (!el || prefersReducedMotion()) return;
  gsap.fromTo(
    el,
    { x: 0 },
    {
      keyframes: [{ x: -8 }, { x: 7 }, { x: -5 }, { x: 3 }, { x: 0 }],
      duration: dur(0.42),
      ease: 'power2.out',
    }
  );
}

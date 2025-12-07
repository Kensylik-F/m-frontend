// SwipeNavigator.tsx — improved (ignore small swipes & internal carousels)
import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

type Props = {
  routes: string[]; // ['/shop','/workshops','/profile']
  threshold?: number; // абсолютный порог в px (минимум)
  minThresholdPercent?: number; // минимальный порог как % ширины экрана (0..1)
  allowWrap?: boolean;
};

const normalizePath = (p: string) => {
  if (!p) return '/';
  const noHash = p.startsWith('#') ? p.slice(1) : p;
  return noHash.replace(/\/+$/g, '') || '/';
};

const INTERNAL_SWIPE_SELECTORS = [
  '[data-swipe-ignore]',
  '.adm-swiper',
  '.adm-swipe',
  '.swiper',
  '.slick-slider',
  '.carousel',
];

export const SwipeNavigator: React.FC<React.PropsWithChildren<Props>> = ({
  routes,
  threshold = 80,
  minThresholdPercent = 0.2,
  allowWrap = false,
  children,
}) => {
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const navigate = useNavigate();
  const lastNavigateTime = useRef(0);

  const getCurrentPath = () => {
    const hash = window.location.hash || '';
    return hash ? normalizePath(hash) : normalizePath(window.location.pathname || '/');
  };

  const currentIndex = () => {
    const cur = getCurrentPath();
    let idx = routes.findIndex((r) => normalizePath(r) === cur);
    if (idx === -1) {
      idx = routes.findIndex((r) => cur.startsWith(normalizePath(r)));
    }
    // console.debug('[SwipeNav] cur=', cur, ' idx=', idx, ' routes=', routes);
    return idx;
  };

  const isInsideInternalSwipe = (target: Element | null) => {
    if (!target) return false;
    for (const sel of INTERNAL_SWIPE_SELECTORS) {
      if ((target as Element).closest && (target as Element).closest(sel)) return true;
    }
    return false;
  };

  useEffect(() => {
    const onTouchStart = (ev: TouchEvent) => {
      if (!ev.touches || ev.touches.length === 0) return;
      const t = ev.touches[0];

      const target = ev.target as Element | null;
      // если тач начался внутри элемента, который должен игнорироваться — не стартуем
      if (isInsideInternalSwipe(target)) {
        startX.current = null;
        startY.current = null;
        return;
      }

      // если элемент формы — не трогаем
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName)) {
        startX.current = null;
        startY.current = null;
        return;
      }

      startX.current = t.clientX;
      startY.current = t.clientY;
    };

    const onTouchEnd = (ev: TouchEvent) => {
      try {
        if (startX.current === null || startY.current === null) return;
        if (!ev.changedTouches || ev.changedTouches.length === 0) return;
        const t = ev.changedTouches[0];
        const dx = t.clientX - startX.current;
        const dy = t.clientY - startY.current;

        // direction lock — горизонтальное должно быть явно больше вертикального
        const directionLockRatio = 1.3;
        if (Math.abs(dx) <= Math.abs(dy) * directionLockRatio) {
          startX.current = null;
          startY.current = null;
          return;
        }

        // effective threshold: max(absolute px threshold, percentage of viewport width)
        const vw = Math.max(window.innerWidth || 360, 360);
        const effectiveThreshold = Math.max(threshold, Math.round(vw * minThresholdPercent));

        if (Math.abs(dx) < effectiveThreshold) {
          startX.current = null;
          startY.current = null;
          return;
        }

        // throttle navigation calls
        const now = Date.now();
        if (now - lastNavigateTime.current < 300) {
          startX.current = null;
          startY.current = null;
          return;
        }
        lastNavigateTime.current = now;

        const idx = currentIndex();
        if (idx === -1) {
          startX.current = null;
          startY.current = null;
          return;
        }

        let targetIdx = dx < 0 ? idx + 1 : idx - 1;
        if (allowWrap) targetIdx = (targetIdx + routes.length) % routes.length;
        if (targetIdx < 0 || targetIdx >= routes.length) {
          startX.current = null;
          startY.current = null;
          return;
        }

        const target = routes[targetIdx];
        // console.debug('[SwipeNav] swipe dx=', dx, ' effThr=', effectiveThreshold, ' go to idx=', targetIdx, ' target=', target);
        if (target) navigate(target);
      } finally {
        startX.current = null;
        startY.current = null;
      }
    };

    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchend', onTouchEnd);
    };
  }, [routes, threshold, minThresholdPercent, allowWrap, navigate]);

  return (
    <div style={{ height: '100%', touchAction: 'pan-y', WebkitOverflowScrolling: 'touch' }}>
      {children}
    </div>
  );
};

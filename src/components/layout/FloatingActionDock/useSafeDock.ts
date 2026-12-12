'use client';

import { useLayoutEffect, useState, type RefObject } from 'react';
import { computeFloatingDockVisibility, type ViewportRect } from '@/lib/floatingDockMath';

const ZONES = '[data-contact-zone="hero"], [data-contact-zone="footer"]';

export function useSafeDock(
  dockRef: RefObject<HTMLDivElement | null>,
  _panelRef: RefObject<HTMLDivElement | null>,
  route: string,
) {
  const [visible, setVisible] = useState(true);

  useLayoutEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;

    const root = document.documentElement;
    const visual = window.visualViewport;
    const zones = Array.from(document.querySelectorAll<HTMLElement>(ZONES));
    let frame = 0;

    const measure = () => {
      frame = 0;
      const left = visual?.offsetLeft ?? 0;
      const top = visual?.offsetTop ?? 0;
      const width = visual?.width ?? root.clientWidth;
      const height = visual?.height ?? root.clientHeight;
      const viewport: ViewportRect = { left, top, right: left + width, bottom: top + height };

      dock.style.setProperty('--dock-right-offset', `${Math.max(0, root.clientWidth - viewport.right)}px`);
      dock.style.setProperty('--dock-bottom-offset', `${Math.max(0, root.clientHeight - viewport.bottom)}px`);
      dock.style.setProperty('--dock-viewport-width', `${width}px`);
      dock.style.setProperty('--dock-viewport-height', `${height}px`);

      const heroRects: ViewportRect[] = [];
      const footerRects: ViewportRect[] = [];
      for (const zone of zones) {
        const rect = zone.getBoundingClientRect();
        if (zone.dataset.contactZone === 'hero') heroRects.push(rect);
        if (zone.dataset.contactZone === 'footer') footerRects.push(rect);
      }
      const menuOpen = document.querySelector<HTMLDialogElement>('#mobile-navigation-panel')?.open ?? false;
      setVisible(!menuOpen && computeFloatingDockVisibility({ viewport, heroRects, footerRects }));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);
    for (const zone of zones) resizeObserver.observe(zone);

    schedule();
    window.addEventListener('scroll', schedule, { passive: true, capture: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    window.addEventListener('pageshow', schedule);
    visual?.addEventListener('resize', schedule);
    visual?.addEventListener('scroll', schedule);
    // The modal menu is opened/closed by React; a click schedules one check after that update.
    document.addEventListener('click', schedule, true);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      window.removeEventListener('pageshow', schedule);
      visual?.removeEventListener('resize', schedule);
      visual?.removeEventListener('scroll', schedule);
      document.removeEventListener('click', schedule, true);
    };
  }, [route, dockRef]);

  return { dock: visible, panel: visible };
}

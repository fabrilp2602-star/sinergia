export interface ViewportRect {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

function overlaps(rect: ViewportRect, obstacle: ViewportRect, margin = 0) {
  return obstacle.bottom > obstacle.top && obstacle.right > obstacle.left
    && obstacle.top < rect.bottom + margin && obstacle.bottom > rect.top - margin
    && obstacle.left < rect.right + margin && obstacle.right > rect.left - margin;
}

export function computeFloatingDockVisibility({
  viewport,
  heroRects = [],
  footerRects = [],
  marginPx = 12,
}: {
  viewport: ViewportRect;
  heroRects?: ViewportRect[];
  footerRects?: ViewportRect[];
  marginPx?: number;
}) {
  return !heroRects.some((rect) => overlaps(viewport, rect))
    && !footerRects.some((rect) => overlaps(viewport, rect, marginPx))
}

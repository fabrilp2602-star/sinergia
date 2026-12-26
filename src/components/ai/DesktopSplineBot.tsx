'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SplineScene } from '@/components/ui/splite';
import { cn } from '@/lib/utils';

interface DesktopSplineBotProps {
  chatOpen: boolean;
  onToggleChat: () => void;
}

const BASE_W = 500;
const BASE_H = 495;
const MINI_SIZE = 82;

/**
 * Controlador global del Bot 3D vivo en Escritorio (>= 1024px):
 * 1. En `/` arriba (`scrollY <= 24` y `!chatOpen`): encaja 100% exacto en `[data-bot-hero-slot="true"]` (y regresa exacto siempre).
 * 2. Al hacer scroll (`!chatOpen`): se reduce a miniatura viva `82x82px` en la esquina inferior derecha.
 * 3. Al llegar al Footer (`!chatOpen`): se oculta suavemente para no tapar enlaces legales ni copyright.
 * 4. Al darle clic (`chatOpen === true`): se coloca JUNTO a la ventana del chat en su tamaño grande original!
 */
export function DesktopSplineBot({ chatOpen, onToggleChat }: DesktopSplineBotProps) {
  const pathname = usePathname() ?? '/';
  const isHome = pathname === '/';
  const [isDesktop, setIsDesktop] = useState(false);
  const [mode, setMode] = useState<'hero' | 'mini' | 'companion' | 'hidden'>('hero');
  const floaterRef = useRef<HTMLDivElement>(null);
  const podRingRef = useRef<HTMLDivElement>(null);
  const companionGlowRef = useRef<HTMLDivElement>(null);
  const heroHintRef = useRef<HTMLDivElement>(null);
  const prevChatOpenRef = useRef(chatOpen);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const update = () => {
      const floater = floaterRef.current;
      if (!floater) return;

      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const footer = document.querySelector<HTMLElement>('footer[data-contact-zone]');
      const inFooter = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 24
        : false;

      // Transición CSS suave cuando se abre/cierra la ventana de chat
      const chatJustToggled = prevChatOpenRef.current !== chatOpen;
      if (chatJustToggled) {
        prevChatOpenRef.current = chatOpen;
      }

      // ESTADO C: Chat abierto -> el Bot 3D se coloca JUNTO a la izquierda del chat en tamaño original!
      if (chatOpen) {
        const companionScale = Math.min(0.86, (window.innerWidth - 430) / BASE_W);
        const renderedW = BASE_W * companionScale;
        const renderedH = BASE_H * companionScale;
        // La ventana de chat mide 360px de ancho con right: 24px -> borde izquierdo del chat = innerWidth - 384
        const x = Math.max(12, window.innerWidth - 384 - renderedW + 24);
        const y = Math.max(68, window.innerHeight - renderedH - 8);

        floater.style.transition = reduced
          ? 'none'
          : 'transform 380ms cubic-bezier(0.23, 1, 0.32, 1), opacity 220ms ease-out';
        floater.style.opacity = '1';
        floater.style.pointerEvents = 'auto';
        floater.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${companionScale.toFixed(4)})`;

        if (podRingRef.current) podRingRef.current.style.opacity = '0';
        if (companionGlowRef.current) companionGlowRef.current.style.opacity = '1';
        if (heroHintRef.current) heroHintRef.current.style.opacity = '0';
        setMode('companion');
        return;
      }

      if (companionGlowRef.current) companionGlowRef.current.style.opacity = '0';

      // En /contacto o sobre el Footer (cuando el chat está cerrado): ocultar el Bot limpiamente
      if (pathname === '/contacto' || inFooter) {
        floater.style.transition = 'opacity 220ms ease-out, transform 240ms ease-out';
        floater.style.opacity = '0';
        floater.style.pointerEvents = 'none';
        setMode('hidden');
        return;
      }

      const miniScale = MINI_SIZE / BASE_W;
      const dockX = window.innerWidth - MINI_SIZE - 18;
      const dockY = window.innerHeight - MINI_SIZE - 16;

      // En subpáginas (/servicios, /proyectos, /nosotros): aparece como mini-Bot 3D vivo tras scroll >= 240px
      if (!isHome) {
        const visible = scrollY >= 240;
        floater.style.transition = 'opacity 240ms ease-out, transform 260ms ease-out';
        floater.style.opacity = visible ? '1' : '0';
        floater.style.pointerEvents = visible ? 'auto' : 'none';
        floater.style.transform = `translate3d(${dockX.toFixed(1)}px, ${dockY.toFixed(1)}px, 0) scale(${miniScale.toFixed(4)})`;
        if (podRingRef.current) podRingRef.current.style.opacity = visible ? '1' : '0';
        if (heroHintRef.current) heroHintRef.current.style.opacity = '0';
        setMode(visible ? 'mini' : 'hidden');
        return;
      }

      // EN HOME (`/`): lee EN VIVO `getBoundingClientRect()` del slot del Hero para regresar 100% exacto SIEMPRE
      const slot = document.querySelector<HTMLElement>('[data-bot-hero-slot="true"]');
      const slotRect = slot?.getBoundingClientRect();

      const rawT = Math.max(0, Math.min(1, (scrollY - 24) / 300));
      const t = reduced ? (rawT > 0.5 ? 1 : 0) : 1 - Math.pow(1 - rawT, 3);

      const startX = slotRect ? slotRect.left + (slotRect.width - BASE_W) / 2 : window.innerWidth * 0.52;
      const startY = slotRect ? slotRect.top + (slotRect.height - BASE_H) / 2 : 110 - scrollY;

      const x = startX + (dockX - startX) * t;
      const y = startY + (dockY - startY) * t;
      const scale = 1 + (miniScale - 1) * t;

      floater.style.transition = chatJustToggled
        ? 'transform 360ms cubic-bezier(0.23, 1, 0.32, 1), opacity 200ms ease-out'
        : 'opacity 180ms ease-out';
      floater.style.opacity = '1';
      floater.style.pointerEvents = 'auto';
      floater.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;

      if (podRingRef.current) {
        const ringAlpha = Math.max(0, Math.min(1, (t - 0.45) / 0.45));
        podRingRef.current.style.opacity = ringAlpha.toFixed(3);
      }
      if (heroHintRef.current) {
        const hintAlpha = Math.max(0, 1 - t * 2.6);
        heroHintRef.current.style.opacity = hintAlpha.toFixed(3);
      }

      setMode(rawT > 0.85 ? 'mini' : 'hero');
    };

    update();
    // Re-medir tras hidratación / restauración de hash (#precios, etc.)
    const settleTimer = window.setTimeout(update, 120);

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [isDesktop, isHome, pathname, chatOpen]);

  if (!isDesktop) return null;

  return (
    <>
      <div
        ref={floaterRef}
        onClick={onToggleChat}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleChat();
          }
        }}
        aria-label={
          chatOpen
            ? 'Bot 3D activo junto al chat — clic para minimizar'
            : 'Bot 3D interactivo — clic para abrir el chat con voz e IA'
        }
        title={
          chatOpen
            ? 'Clic en el bot para minimizar el chat'
            : 'Haz clic para conversar con SinergIA Bot'
        }
        className={cn(
          'group fixed top-0 left-0 hidden h-[495px] w-[500px] origin-top-left cursor-pointer opacity-0 outline-none will-change-transform lg:block',
          chatOpen ? 'z-[75]' : 'z-50'
        )}
      >
        {/* Cápsula circular blanca luminosa cuando está reducido en la esquina */}
        <div
          ref={podRingRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-full border-[10px] border-[#19c1d2] bg-gradient-to-b from-white via-[#f4fbff] to-[#dff5fb] opacity-0 shadow-[0_24px_80px_rgba(25,193,210,0.65)] transition-transform duration-200 group-hover:scale-105"
        />

        {/* Halo showroom luminoso cuando está en tamaño grande junto a la ventana del chat */}
        <div
          ref={companionGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(244,251,255,0.92)_0%,rgba(25,193,210,0.34)_48%,transparent_72%)] opacity-0 transition-opacity duration-300"
        />

        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="relative z-10 h-full w-full brightness-110 contrast-105"
          gaze={chatOpen ? 'chat' : mode === 'mini' ? 'widget' : 'free'}
        />

        {/* Etiqueta inferior en el Hero */}
        <div
          ref={heroHintRef}
          className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0a65c7]/25 bg-white/95 px-3.5 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-[#011a46] shadow-md backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#19c1d2]" />
            Clic en el bot para abrir Chat IA con voz
          </span>
        </div>
      </div>

      {/* Insignia 1:1 nítida "IA" sobre el mini-Bot acoplado */}
      {mode === 'mini' && !chatOpen && (
        <span
          aria-hidden="true"
          className="pointer-events-none fixed right-4 bottom-[5.35rem] z-[52] hidden rounded-full bg-[#011a46] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#75e8e4] shadow-md ring-1 ring-[#19c1d2] lg:inline-block"
        >
          IA
        </span>
      )}
    </>
  );
}

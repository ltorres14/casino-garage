import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { slotAnimation } from '../config/animation.js';

type ResultOverlayProps = { winning: boolean | null; onDismiss: () => void; reducedMotion: boolean };

export function ResultOverlay({ winning, onDismiss, reducedMotion }: ResultOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (winning === null || !overlayRef.current || !messageRef.current) return undefined;
    const multiplier = reducedMotion ? slotAnimation.reducedMotionMultiplier : 1;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ onComplete: onDismiss });
      timeline.fromTo(overlayRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: slotAnimation.result.transition * multiplier });
      timeline.fromTo(messageRef.current, { autoAlpha: 0, scale: 0.72, y: 16 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.5 * multiplier, ease: slotAnimation.easing.reveal }, '<');
      timeline.to(overlayRef.current, { autoAlpha: 0, duration: slotAnimation.result.transition * multiplier }, `+=${slotAnimation.result.visibleFor * multiplier}`);
    }, overlayRef);
    return () => context.revert();
  }, [onDismiss, reducedMotion, winning]);
  if (winning === null) return null;
  return <div ref={overlayRef} className={`result-overlay ${winning ? 'is-win' : 'is-loss'}`} aria-live="polite"><div ref={messageRef} className="result-message"><span>{winning ? 'LÍNEA CENTRAL' : 'SIGUE GIRANDO'}</span><strong>{winning ? '¡PREMIO!' : 'CASI'}</strong></div></div>;
}

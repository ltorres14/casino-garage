import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export function CreditCounter({ value, reducedMotion }: { value: number; reducedMotion: boolean }) {
  const [display, setDisplay] = useState(value);
  const previous = useRef(value);
  useEffect(() => {
    if (reducedMotion) { setDisplay(value); previous.current = value; return undefined; }
    const counter = { value: previous.current };
    const tween = gsap.to(counter, { value, duration: 0.55, ease: 'power2.out', onUpdate: () => setDisplay(Math.round(counter.value)), onComplete: () => { previous.current = value; } });
    return () => { tween.kill(); };
  }, [reducedMotion, value]);
  return <output className="credit-value">{display.toLocaleString('es-MX')}</output>;
}

import { toGsapMotion } from '@casino-garage/theme';

const motion = toGsapMotion();
export const slotAnimation = {
  reel: motion.slots,
  ambient: { pulseDuration: motion.durations.ambient, centerLineDuration: motion.durations.slow },
  result: { visibleFor: 1.9, transition: motion.durations.normal },
  reducedMotionMultiplier: motion.reducedMotionMultiplier,
  easing: { accelerate: motion.easing.standard, decelerate: motion.easing.decelerate, bounce: motion.easing.bounce, reveal: motion.easing.reveal },
} as const;

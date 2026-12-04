export type Theme = {
  id: string;
  name: string;
  colors: {
    primitive: Record<string, string>;
    semantic: Record<string, string>;
    slots: Record<string, string>;
  };
  typography: { heading: string; body: string; sizes: Record<string, string>; weights: Record<string, number> };
  layout: { spacing: Record<string, string>; radii: Record<string, string>; borders: Record<string, string>; dimensions: Record<string, string | number>; breakpoints: Record<string, number> };
  effects: { shadows: Record<string, string>; gradients: Record<string, string>; opacities: Record<string, number>; glow: Record<string, number>; controls: Record<string, number> };
  motion: { durations: Record<string, number>; easing: Record<string, string>; slots: { acceleration: number; speed: number; stopDelay: number; stopAt: number; deceleration: number; bounce: number }; reducedMotionMultiplier: number };
};

export type PixiPalette = Record<string, number>;
export type GsapMotion = Theme['motion'];

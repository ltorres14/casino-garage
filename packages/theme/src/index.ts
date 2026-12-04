import sourceTheme from '../garage-bar.json' with { type: 'json' };
import type { GsapMotion, PixiPalette, Theme } from './types.js';

function isHex(value: string): boolean { return /^#[0-9A-F]{6}$/i.test(value); }

export function validateTheme(value: unknown): Theme {
  const theme = value as Theme;
  if (!theme?.id || !theme.name || !theme.colors?.primitive || !theme.colors?.semantic || !theme.colors?.slots) throw new Error('Tema inválido: faltan grupos de tokens requeridos.');
  for (const color of Object.values({ ...theme.colors.primitive, ...theme.colors.semantic, ...theme.colors.slots })) {
    if (!isHex(color)) throw new Error(`Tema inválido: color hexadecimal no válido (${color}).`);
  }
  if (!theme.motion || !theme.typography || !theme.layout || !theme.effects) throw new Error('Tema inválido: faltan tokens de sistema.');
  return theme;
}

export const theme = validateTheme(sourceTheme);

export function toCssVariables(currentTheme: Theme = theme): Record<`--cg-${string}`, string> {
  const variables: Record<`--cg-${string}`, string> = {};
  const add = (prefix: string, group: Record<string, string | number>) => Object.entries(group).forEach(([key, value]) => { variables[`--cg-${prefix}-${key}`] = String(value); });
  add('color', currentTheme.colors.primitive); add('semantic', currentTheme.colors.semantic); add('slot', currentTheme.colors.slots);
  add('font', { heading: currentTheme.typography.heading, body: currentTheme.typography.body }); add('size', currentTheme.typography.sizes); add('weight', currentTheme.typography.weights);
  add('space', currentTheme.layout.spacing); add('radius', currentTheme.layout.radii); add('border', currentTheme.layout.borders); add('dimension', currentTheme.layout.dimensions); add('breakpoint', currentTheme.layout.breakpoints);
  add('shadow', currentTheme.effects.shadows); add('gradient', currentTheme.effects.gradients); add('opacity', currentTheme.effects.opacities); add('glow', currentTheme.effects.glow); add('control', currentTheme.effects.controls);
  add('duration', currentTheme.motion.durations); add('ease', currentTheme.motion.easing); add('motion', { reduced: currentTheme.motion.reducedMotionMultiplier });
  return variables;
}

export function toPixiColor(hex: string): number { return Number.parseInt(hex.slice(1), 16); }
export function toPixiPalette(currentTheme: Theme = theme): PixiPalette { return Object.fromEntries(Object.entries({ ...currentTheme.colors.semantic, ...currentTheme.colors.slots }).map(([key, value]) => [key, toPixiColor(value)])); }
export function toGsapMotion(currentTheme: Theme = theme): GsapMotion { return currentTheme.motion; }
export * from './types.js';

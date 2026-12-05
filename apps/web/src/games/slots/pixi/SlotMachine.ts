import { Application, Assets, BlurFilter, Container, Graphics, Sprite, Texture } from 'pixi.js';
import { gsap } from 'gsap';
import { theme, toPixiPalette } from '@casino-garage/theme';
import { activeRow, SLOT_COLUMNS, SLOT_PRESENTATION, SLOT_ROWS, slotSymbols } from '../config/game.js';
import { slotAnimation } from '../config/animation.js';
import { getCelebrationGeometry, getCellBounds, type CellPosition } from './boardGeometry.js';
import type { SlotGrid, SlotSymbol } from '../types.js';

type Reel = { container: Container; strip: Container; mask: Graphics; blur: BlurFilter; velocity: number; offset: number };
type MachineOptions = { reducedMotion: boolean; maxDpr: number };
const pixiTheme = toPixiPalette();

function createPlaceholder(symbol: SlotSymbol, width: number, height: number): Container {
  const holder = new Container();
  const inset = Math.max(7, Math.min(width, height) * 0.1);
  const panel = new Graphics().roundRect(inset, inset, width - inset * 2, height - inset * 2, Math.min(18, width * 0.12))
    .fill({ color: pixiTheme.reel, alpha: theme.effects.opacities.overlay }).stroke({ color: symbol.accent, width: Math.max(2, width * 0.022), alpha: theme.effects.opacities.metal });
  const mark = new Graphics();
  const cx = width / 2; const cy = height / 2; const size = Math.min(width, height) * 0.24;
  if (symbol.id.length % 3 === 0) {
    mark.poly([cx, cy - size, cx + size, cy, cx, cy + size, cx - size, cy]).fill(symbol.accent);
    mark.poly([cx, cy - size * 0.58, cx + size * 0.58, cy, cx, cy + size * 0.58, cx - size * 0.58, cy]).fill(pixiTheme.page);
  } else if (symbol.id.length % 3 === 1) {
    mark.circle(cx, cy, size).stroke({ color: symbol.accent, width: Math.max(4, size * 0.3) });
    mark.circle(cx, cy, size * 0.28).fill(symbol.highlight);
  } else {
    mark.roundRect(cx - size, cy - size * 0.32, size * 2, size * 0.64, size * 0.18).fill(symbol.accent);
    mark.roundRect(cx - size * 0.52, cy - size * 0.16, size * 1.04, size * 0.32, size * 0.08).fill(symbol.highlight);
  }
  holder.addChild(panel, mark);
  return holder;
}

export class SlotMachine {
  private app?: Application;
  private stage?: Container;
  private reels: Reel[] = [];
  private centerLine?: Graphics;
  private highlights = new Container();
  private particles = new Container();
  private celebrationCells: CellPosition[] = [];
  private celebrationActive = false;
  private currentGrid: SlotGrid = [];
  private readonly resizeObserver = new ResizeObserver(() => this.resize());
  private ticker?: () => void;
  private cellWidth = 0;
  private cellHeight = 0;
  private viewportOffset = 0;
  private spinning = false;
  private initialized = false;

  public constructor(private readonly host: HTMLDivElement, private readonly options: MachineOptions) {}

  public async init(initialGrid: SlotGrid): Promise<void> {
    const sources = [...initialGrid.flat(), ...slotSymbols].map((symbol) => symbol.source).filter((source): source is string => Boolean(source));
    if (sources.length) await Assets.load(sources);
    this.app = new Application();
    await this.app.init({ backgroundAlpha: 0, antialias: true, resolution: Math.min(window.devicePixelRatio || 1, this.options.maxDpr), autoDensity: true });
    this.host.appendChild(this.app.canvas);
    this.stage = new Container();
    this.app.stage.addChild(this.stage);
    this.currentGrid = initialGrid;
    this.reels = Array.from({ length: SLOT_COLUMNS }, () => this.createReel());
    this.stage.addChild(this.highlights, this.particles);
    this.ticker = () => this.tick();
    this.app.ticker.add(this.ticker);
    this.resizeObserver.observe(this.host);
    this.resize();
    this.initialized = true;
  }

  private createReel(): Reel {
    const container = new Container(); const strip = new Container(); const mask = new Graphics(); const blur = new BlurFilter({ strength: 0, quality: 2 });
    strip.filters = [blur]; container.addChild(strip, mask); strip.mask = mask; this.stage?.addChild(container);
    return { container, strip, mask, blur, velocity: 0, offset: 0 };
  }

  private resize(): void {
    if (!this.app || !this.stage) return;
    const width = this.host.clientWidth; const height = this.host.clientHeight;
    if (!width || !height) return;
    this.app.renderer.resize(width, height);
    this.cellWidth = width / SLOT_COLUMNS;
    this.cellHeight = Math.min(height / (SLOT_ROWS + 0.22), this.cellWidth * 1.45);
    this.viewportOffset = (height - this.cellHeight * SLOT_ROWS) / 2;
    this.reels.forEach((reel, column) => { reel.container.x = column * this.cellWidth; reel.mask.clear().rect(0, this.viewportOffset, this.cellWidth, this.cellHeight * SLOT_ROWS).fill(0xffffff); });
    this.drawGrid(this.currentGrid); this.drawCenterLine(); this.redrawCelebration();
  }

  private makeSymbol(symbol: SlotSymbol): Container {
    if (!symbol.source) return createPlaceholder(symbol, this.cellWidth, this.cellHeight);
    const sprite = new Sprite(Texture.from(symbol.source));
    const scale = Math.min((this.cellWidth * SLOT_PRESENTATION.symbolFill) / sprite.texture.width, (this.cellHeight * SLOT_PRESENTATION.symbolFill) / sprite.texture.height);
    sprite.scale.set(scale); sprite.x = (this.cellWidth - sprite.width) / 2; sprite.y = (this.cellHeight - sprite.height) / 2;
    return sprite;
  }

  private drawGrid(grid: SlotGrid): void { if (this.cellWidth && grid.length) this.reels.forEach((reel, column) => this.drawReel(reel, grid.map((row) => row[column]!).concat(grid.map((row) => row[column]!)))); }
  private drawReel(reel: Reel, symbols: SlotSymbol[]): void {
    reel.strip.removeChildren();
    symbols.forEach((symbol, index) => { const y = index * this.cellHeight; const inset = Math.max(3, this.cellWidth * 0.035); const cell = new Graphics().roundRect(inset, y + inset, this.cellWidth - inset * 2, this.cellHeight - inset * 2, Math.min(12, this.cellWidth * 0.1)).fill({ color: pixiTheme.reel, alpha: 0.96 }).stroke({ color: pixiTheme.highlight, width: Math.max(1.5, this.cellWidth * 0.018), alpha: 0.44 }); const display = this.makeSymbol(symbol); display.y += y; reel.strip.addChild(cell, display); });
    reel.offset = 0; reel.strip.y = this.viewportOffset;
  }

  private drawCenterLine(): void {
    if (!this.stage || !this.cellWidth) return;
    if (this.centerLine) { gsap.killTweensOf(this.centerLine); this.centerLine.destroy(); }
    const bounds = getCellBounds(this.boardMetrics(), { row: activeRow(), column: 0 });
    this.centerLine = new Graphics().roundRect(4, bounds.y + 4, bounds.width * SLOT_COLUMNS - 8, bounds.height - 8, 13).stroke({ color: pixiTheme.centerLine, width: 3, alpha: theme.effects.opacities.metal }).fill({ color: pixiTheme.centerLine, alpha: 0.06 });
    this.stage.addChildAt(this.centerLine, SLOT_COLUMNS);
  }

  private tick(): void { this.reels.forEach((reel) => { if (reel.velocity > 0 && this.app) { reel.offset = (reel.offset + reel.velocity * this.app.ticker.deltaTime) % (SLOT_ROWS * this.cellHeight); reel.strip.y = this.viewportOffset - reel.offset; } }); }

  public async spin(finalGrid: SlotGrid): Promise<void> {
    if (this.spinning) return;
    this.spinning = true; this.celebrationCells = []; this.celebrationActive = false; this.clearEffects();
    const multiplier = this.options.reducedMotion ? slotAnimation.reducedMotionMultiplier : 1;
    const timeline = gsap.timeline();
    this.reels.forEach((reel, column) => {
      const spinningSymbols = Array.from({ length: SLOT_ROWS * 2 }, () => finalGrid.flat()[Math.floor(Math.random() * finalGrid.flat().length)]!);
      this.drawReel(reel, spinningSymbols);
      timeline.to(reel, { velocity: slotAnimation.reel.speed + column * 4, duration: slotAnimation.reel.acceleration * multiplier, ease: slotAnimation.easing.accelerate }, 0);
      timeline.to(reel.blur, { strength: this.options.reducedMotion ? 0 : 7, duration: 0.16 * multiplier }, 0);
    });
    this.animateCenterLine(true, multiplier);
    await new Promise<void>((resolve) => {
      this.reels.forEach((reel, column) => {
        const stopTime = (slotAnimation.reel.stopAt + column * slotAnimation.reel.stopDelay) * multiplier;
        timeline.to(reel, { velocity: 0, duration: slotAnimation.reel.deceleration * multiplier, ease: slotAnimation.easing.decelerate, onComplete: () => this.setColumn(finalGrid, column) }, stopTime);
        timeline.to(reel.blur, { strength: 0, duration: 0.14 * multiplier }, stopTime);
        timeline.fromTo(reel.container, { y: 0 }, { y: 7, duration: slotAnimation.reel.bounce * multiplier, ease: slotAnimation.easing.bounce, yoyo: true, repeat: 1 }, stopTime + slotAnimation.reel.deceleration * multiplier);
      });
      timeline.call(resolve, [], `+=${0.02 * multiplier}`);
    });
    this.currentGrid = finalGrid; this.animateCenterLine(false, multiplier); this.spinning = false;
  }

  private setColumn(grid: SlotGrid, column: number): void { const reel = this.reels[column]; if (reel) this.drawReel(reel, grid.map((row) => row[column]!).concat(grid.map((row) => row[column]!))); }
  private animateCenterLine(spinning: boolean, multiplier: number): void {
    if (!this.centerLine) return; gsap.killTweensOf(this.centerLine);
    if (spinning) gsap.to(this.centerLine, { alpha: 0.35, duration: slotAnimation.ambient.centerLineDuration * multiplier, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    else gsap.to(this.centerLine, { alpha: 1, duration: 0.25 * multiplier, ease: 'sine.out' });
  }

  public celebrate(winningCells: readonly CellPosition[]): void {
    if (this.options.reducedMotion || !this.cellWidth) return;
    this.celebrationCells = [...winningCells]; this.celebrationActive = true; this.redrawCelebration();
  }
  private redrawCelebration(): void {
    if (!this.celebrationCells.length) return;
    this.clearEffects();
    const { frames, particleOrigin } = getCelebrationGeometry(this.boardMetrics(), this.celebrationCells);
    const glows = frames.map((bounds) => { const inset = Math.min(bounds.width, bounds.height) * 0.08; const glow = new Graphics().roundRect(bounds.x + inset, bounds.y + inset, bounds.width - inset * 2, bounds.height - inset * 2, Math.min(14, bounds.width * 0.14)).stroke({ color: pixiTheme.win, width: Math.max(3, bounds.width * 0.05), alpha: this.celebrationActive ? 0.95 : 0.2 }); this.highlights.addChild(glow); return glow; });
    if (!this.celebrationActive || !frames.length) return;
    const sparkCount = theme.effects.controls.sparkCount ?? 18;
    Array.from({ length: sparkCount }, (_, index) => { const particle = new Graphics().circle(0, 0, 2 + (index % 3)).fill(index % 2 ? pixiTheme.particle : pixiTheme.win); particle.x = particleOrigin.x; particle.y = particleOrigin.y; this.particles.addChild(particle); gsap.to(particle, { x: particle.x + (index - sparkCount / 2) * 18, y: particle.y - 35 - (index % 5) * 18, alpha: 0, duration: theme.motion.durations.slow + (index % 3) * 0.1, ease: theme.motion.easing.standard }); });
    gsap.to(glows, { alpha: 0.2, duration: 0.42, repeat: 3, yoyo: true, ease: 'sine.inOut', onComplete: () => { this.celebrationActive = false; this.clearParticles(); } });
  }
  private boardMetrics() { return { columns: SLOT_COLUMNS, rows: SLOT_ROWS, cellWidth: this.cellWidth, cellHeight: this.cellHeight, viewportOffset: this.viewportOffset }; }
  private clearParticles(): void { gsap.killTweensOf(this.particles.children); this.particles.removeChildren().forEach((particle) => particle.destroy()); }
  private clearEffects(): void { gsap.killTweensOf(this.highlights.children); this.highlights.removeChildren().forEach((highlight) => highlight.destroy()); this.clearParticles(); }
  public destroy(): void {
    this.resizeObserver.disconnect();
    this.clearEffects();
    this.reels.forEach((reel) => gsap.killTweensOf([reel, reel.container, reel.blur]));
    if (this.centerLine) gsap.killTweensOf(this.centerLine);
    if (this.ticker) this.app?.ticker.remove(this.ticker);
    if (this.initialized) this.app?.destroy(true, { children: true });
  }
}

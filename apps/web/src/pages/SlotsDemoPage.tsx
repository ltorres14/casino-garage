import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { toCssVariables } from '@casino-garage/theme';
import { assetCatalog, assetManifest, resolveAssetPath, type AssetDefinition } from '@casino-garage/assets';
import { slotGrid } from '@casino-garage/shared/slot-grid';
import { CreditCounter } from '../games/slots/components/CreditCounter.js';
import { ResultOverlay } from '../games/slots/components/ResultOverlay.js';
import { SlotBoard } from '../games/slots/components/SlotBoard.js';
import { activeRow, SLOT_COLUMNS, SLOT_DEMO, initialCredits } from '../games/slots/config/game.js';
import { createProgrammedDemoSpin, createSimulatedGrid, createSimulatedSpin } from '../games/slots/logic/simulation.js';
import type { SlotMachine } from '../games/slots/pixi/SlotMachine.js';
import type { SlotGrid, SpinResult } from '../games/slots/types.js';
import '../games/slots/styles/slots.css';

type DemoMode = 'random' | 'scheduled';

function prefersReducedMotion(): boolean { return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

function GaragePanel({ title, assets }: { title: string; assets: AssetDefinition[] }) {
  return <aside className="garage-panel" aria-label={title}><p className="panel-kicker">THE GARAGE PUB</p><h2>{title}</h2><div className="panel-assets">{assets.map((asset) => <img key={asset.id} className={asset.id === 'garage-logo-black' ? 'garage-mark is-black' : 'garage-mark'} src={resolveAssetPath(asset)} alt={asset.name} />)}</div></aside>;
}

export function SlotsDemoPage() {
  const themeVariables = { ...toCssVariables(), '--cg-grid-aspect': slotGrid.presentation.aspectRatio } as CSSProperties;
  const initialGrid = useMemo<SlotGrid>(() => createSimulatedGrid(), []);
  const machineRef = useRef<SlotMachine | null>(null);
  const scheduledSpinRef = useRef(0);
  const [spinning, setSpinning] = useState(false);
  const [credits, setCredits] = useState(initialCredits);
  const [result, setResult] = useState<boolean | null>(null);
  const [mode, setMode] = useState<DemoMode>('random');
  const [scheduledInterval, setScheduledInterval] = useState(SLOT_DEMO.scheduledIntervals[0] ?? 3);
  const [programmedWin, setProgrammedWin] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const garageMarks = useMemo(() => assetCatalog.slots.symbols.filter(({ id }) => id.startsWith('garage-logo-')), []);
  const featuredSymbols = useMemo(() => assetCatalog.slots.symbols.filter(({ id }) => !id.startsWith('garage-logo-')).slice(0, 2), []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const selectMode = (nextMode: DemoMode) => { scheduledSpinRef.current = 0; setProgrammedWin(false); setMode(nextMode); };
  const dismissResult = useCallback(() => setResult(null), []);
  const handleSpin = async () => {
    if (spinning || !machineRef.current) return;
    setSpinning(true); setResult(null); setProgrammedWin(false);
    const isProgrammed = mode === 'scheduled';
    let next: SpinResult;
    let programmed = false;
    if (isProgrammed) {
      const scheduled = createProgrammedDemoSpin(++scheduledSpinRef.current, scheduledInterval);
      next = scheduled;
      programmed = scheduled.programmed;
    } else next = createSimulatedSpin();
    try {
      await machineRef.current.spin(next.grid);
      if (next.winning) { machineRef.current.celebrate(Array.from({ length: SLOT_COLUMNS }, (_, column) => ({ row: activeRow(), column }))); setCredits((current) => current + 25); }
      else setCredits((current) => Math.max(0, current - 5));
      setProgrammedWin(programmed);
      setResult(next.winning);
    } finally { setSpinning(false); }
  };

  return <main className="garage-demo" style={themeVariables}>
    <div className="arcade-background" aria-hidden="true" /><div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="ambient ambient-three" />
    <div className="garage-shell">
      <GaragePanel title="TALLER ABIERTO" assets={garageMarks.slice(0, 2)} />
      <section className="slot-cabinet" aria-label="Demo visual de tragamonedas de THE GARAGE PUB">
        <header className="garage-header"><div className="garage-crest"><span>★</span><img className="garage-logo" src={resolveAssetPath(assetManifest.branding.logo)} alt="THE GARAGE PUB" /><span>★</span></div><div className="arcade-marquee"><i aria-hidden="true" /><h1>CASINO <em>GARAGE</em></h1><i aria-hidden="true" /></div><div className="cabinet-top"><span>3 × 5 REELS</span><p>DEMO VISUAL · CRÉDITOS FICTICIOS</p><span className="status-dot">★ EN LÍNEA</span></div></header>
        <div className="machine-frame"><span className="arcade-corner corner-a">★</span><span className="arcade-corner corner-b">★</span><span className="arcade-corner corner-c">★</span><span className="arcade-corner corner-d">★</span><div className="arcade-rail rail-left" aria-hidden="true"><i /><i /><b>»</b><i /><i /></div><SlotBoard grid={initialGrid} reducedMotion={reducedMotion} controllerRef={machineRef} /><div className="arcade-rail rail-right" aria-hidden="true"><i /><i /><b>«</b><i /><i /></div><ResultOverlay winning={result} onDismiss={dismissResult} reducedMotion={reducedMotion} /></div>
        <div className="machine-controls"><div className="credits"><span>CRÉDITOS</span><CreditCounter value={credits} reducedMotion={reducedMotion} /></div><button type="button" className="spin-button" onClick={handleSpin} disabled={spinning}>{spinning ? 'GIRANDO' : 'GIRAR'}</button></div>
        <section className="demo-controls" aria-label="Modalidad de demostración"><div className="mode-selector"><button type="button" className={mode === 'random' ? 'mode-chip is-active' : 'mode-chip'} aria-pressed={mode === 'random'} onClick={() => selectMode('random')}>AZAR</button><button type="button" className={mode === 'scheduled' ? 'mode-chip is-active' : 'mode-chip'} aria-pressed={mode === 'scheduled'} onClick={() => selectMode('scheduled')}>DEMO</button></div>{mode === 'scheduled' && <label className="interval-picker">CELEBRAR CADA<select value={scheduledInterval} onChange={(event) => { scheduledSpinRef.current = 0; setScheduledInterval(Number(event.target.value)); }}>{SLOT_DEMO.scheduledIntervals.map((interval) => <option key={interval} value={interval}>{interval} giros</option>)}</select></label>}</section>
        <p className={mode === 'scheduled' ? 'demo-disclaimer is-programmed' : 'demo-disclaimer'}>{mode === 'scheduled' ? `DEMO PROGRAMADA · COMBINACIÓN GANADORA SIMULADA CADA ${scheduledInterval} GIROS${programmedWin ? ' · EFECTO ACTIVADO' : ''}` : 'SIMULACIÓN ALEATORIA · SIN VALOR MONETARIO'}</p>
      </section>
      <GaragePanel title="PIEZAS DEL PUB" assets={[...featuredSymbols, ...garageMarks.slice(-1)]} />
    </div>
  </main>;
}

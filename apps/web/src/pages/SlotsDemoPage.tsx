import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { toCssVariables } from '@casino-garage/theme';
import { assetCatalog, assetManifest, resolveAssetPath, type AssetDefinition } from '@casino-garage/assets';
import { CreditCounter } from '../games/slots/components/CreditCounter.js';
import { ResultOverlay } from '../games/slots/components/ResultOverlay.js';
import { SlotBoard } from '../games/slots/components/SlotBoard.js';
import { initialCredits } from '../games/slots/config/game.js';
import { createSimulatedGrid, createSimulatedSpin } from '../games/slots/logic/simulation.js';
import type { SlotMachine } from '../games/slots/pixi/SlotMachine.js';
import type { SlotGrid } from '../games/slots/types.js';
import '../games/slots/styles/slots.css';

function prefersReducedMotion(): boolean { return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

function GaragePanel({ title, detail, assets, blackMark = false }: { title: string; detail: string; assets: AssetDefinition[]; blackMark?: boolean }) {
  return <aside className="garage-panel">
    <div className="panel-rivets" aria-hidden="true"><i /><i /><i /></div>
    <p className="panel-kicker">THE GARAGE PUB</p><h2>{title}</h2><p>{detail}</p>
    <div className="panel-assets" aria-label={`${title}: recursos visuales oficiales`}>
      {assets.map((asset) => <img key={asset.id} className={blackMark && asset.id === 'garage-logo-black' ? 'garage-mark is-black' : 'garage-mark'} src={resolveAssetPath(asset)} alt={asset.name} />)}
    </div>
  </aside>;
}

export function SlotsDemoPage() {
  const themeVariables = toCssVariables() as CSSProperties;
  const initialGrid = useMemo<SlotGrid>(() => createSimulatedGrid(), []);
  const machineRef = useRef<SlotMachine | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [credits, setCredits] = useState(initialCredits);
  const [result, setResult] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const garageMarks = useMemo(() => assetCatalog.slots.symbols.filter(({ id }) => id.startsWith('garage-logo-')), []);
  const featuredSymbols = useMemo(() => assetCatalog.slots.symbols.filter(({ id }) => !id.startsWith('garage-logo-')).slice(0, 3), []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const dismissResult = useCallback(() => setResult(null), []);
  const handleSpin = async () => {
    if (spinning || !machineRef.current) return;
    setSpinning(true); setResult(null);
    const next = createSimulatedSpin();
    try {
      await machineRef.current.spin(next.grid);
      if (next.winning) { machineRef.current.celebrate(); setCredits((current) => current + 25); }
      else setCredits((current) => Math.max(0, current - 5));
      setResult(next.winning);
    } finally { setSpinning(false); }
  };

  return <main className="garage-demo" style={themeVariables}>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="ambient ambient-three" />
    <header className="garage-header"><img className="garage-logo" src={resolveAssetPath(assetManifest.branding.logo)} alt="THE GARAGE PUB" /><p>DEMO VISUAL · CRÉDITOS FICTICIOS</p></header>
    <div className="garage-shell">
      <GaragePanel title="TALLER ABIERTO" detail="Identidad industrial para una demostración visual de cinco carretes." assets={garageMarks.slice(0, 2)} />
      <section className="slot-cabinet" aria-label="Demo de tragamonedas de THE GARAGE PUB">
        <div className="cabinet-lights" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <div className="cabinet-top"><span>FIVE REEL</span><span className="status-dot">EN LÍNEA</span></div>
        <div className="machine-frame"><SlotBoard grid={initialGrid} reducedMotion={reducedMotion} controllerRef={machineRef} /><ResultOverlay winning={result} onDismiss={dismissResult} reducedMotion={reducedMotion} /></div>
        <div className="machine-controls"><div className="credits"><span>CRÉDITOS</span><CreditCounter value={credits} reducedMotion={reducedMotion} /></div><button type="button" className="spin-button" onClick={handleSpin} disabled={spinning}>{spinning ? 'GIRANDO' : 'GIRAR'}</button><small>Resultado simulado · sin valor monetario</small></div>
      </section>
      <GaragePanel title="PIEZAS DEL PUB" detail="Arte oficial integrado desde el catálogo multimedia compartido." assets={[...featuredSymbols.slice(0, 2), ...garageMarks.slice(-1)]} blackMark />
    </div>
  </main>;
}

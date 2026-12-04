import { useEffect, useRef } from 'react';
import { SlotMachine } from '../pixi/SlotMachine.js';
import type { SlotGrid } from '../types.js';

type SlotBoardProps = {
  grid: SlotGrid;
  reducedMotion: boolean;
  controllerRef: React.MutableRefObject<SlotMachine | null>;
};

export function SlotBoard({ grid, reducedMotion, controllerRef }: SlotBoardProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hostRef.current) return undefined;
    const machine = new SlotMachine(hostRef.current, { reducedMotion, maxDpr: 2 });
    let disposed = false;
    void machine.init(grid).then(() => {
      if (disposed) machine.destroy();
      else controllerRef.current = machine;
    });
    return () => { disposed = true; controllerRef.current = null; machine.destroy(); };
  }, [controllerRef, grid, reducedMotion]);

  return <div ref={hostRef} className="slot-board" role="img" aria-label="Tablero de tragamonedas de cinco carretes por tres filas" />;
}

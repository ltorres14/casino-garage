import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const assetRoot = resolve(import.meta.dirname, '..');
const manifest = JSON.parse(readFileSync(resolve(assetRoot, 'manifest.json'), 'utf8'));
const assets = [manifest.branding?.logo, ...(manifest.slots?.symbols ?? [])];

if (assets.length !== 18 || manifest.slots?.symbols?.length !== 17) {
  throw new Error('El manifiesto debe declarar un logo y exactamente diecisiete símbolos.');
}

for (const asset of assets) {
  if (!asset?.path?.endsWith('.webp') || asset.path.includes('source/')) {
    throw new Error(`Ruta de recurso no publicable: ${asset?.path ?? '(vacía)'}`);
  }
  if (!existsSync(resolve(assetRoot, asset.path))) {
    throw new Error(`No existe el recurso declarado: ${asset.path}`);
  }
}

globalThis.console.log(`Activos verificados: ${assets.length} recursos WebP declarados.`);

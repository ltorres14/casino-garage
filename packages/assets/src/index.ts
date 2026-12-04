import manifestSource from '../manifest.json' with { type: 'json' };

export type AssetDefinition = { id: string; name: string; path: string; format: 'webp'; width?: number; height?: number };
export type AssetManifest = { version: number; branding: { logo: AssetDefinition }; slots: { symbols: AssetDefinition[] } };
export function validateManifest(value: unknown): AssetManifest {
  const manifest = value as AssetManifest;
  if (!Number.isInteger(manifest?.version) || manifest.version < 1 || !manifest.branding?.logo || !Array.isArray(manifest.slots?.symbols)) throw new Error('Manifest de recursos inválido: faltan secciones obligatorias.');
  const assets = [manifest.branding.logo, ...manifest.slots.symbols]; const ids = new Set<string>();
  for (const asset of assets) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(asset.id) || ids.has(asset.id)) throw new Error(`Manifest de recursos inválido: identificador duplicado o inválido (${asset.id}).`);
    ids.add(asset.id);
    if (!/^(branding|slots\/symbols)\/[a-z0-9-]+\.webp$/.test(asset.path) || asset.format !== 'webp') throw new Error(`Manifest de recursos inválido: ruta o formato no permitido (${asset.path}).`);
    if (asset.width !== undefined || asset.height !== undefined) {
      const { width, height } = asset;
      if (width === undefined || height === undefined || !Number.isInteger(width) || width <= 0 || !Number.isInteger(height) || height <= 0) throw new Error(`Manifest de recursos inválido: dimensiones inválidas (${asset.id}).`);
    }
  }
  if (manifest.slots.symbols.length !== 17) throw new Error('Manifest de recursos inválido: se requieren exactamente 17 símbolos.');
  return manifest;
}
export const assetManifest = validateManifest(manifestSource);
export const assetCatalog = assetManifest;
export function resolveAssetPath(asset: AssetDefinition): string { return `/assets/${asset.path}`; }
export const assetDirectories = { branding: 'branding', symbols: 'slots/symbols', source: 'source' } as const;

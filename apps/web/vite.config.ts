import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';

const assetRoot = fileURLToPath(new URL('../../packages/assets/', import.meta.url));
const manifest = JSON.parse(readFileSync(resolve(assetRoot, 'manifest.json'), 'utf8')) as { branding: { logo: { path: string } }; slots: { symbols: Array<{ path: string }> } };
const publishedAssets = [manifest.branding.logo.path, ...manifest.slots.symbols.map((asset) => asset.path)];

function sharedAssetsPlugin(): Plugin {
  return {
    name: 'casino-garage-shared-assets',
    configureServer(server) {
      server.middlewares.use('/assets', (request, response, next) => {
        const relativePath = decodeURIComponent((request.url ?? '').split('?')[0] ?? '').replace(/^\//, '');
        if (!publishedAssets.includes(relativePath)) return next();
        const filePath = resolve(assetRoot, relativePath);
        const rootPrefix = assetRoot.endsWith(sep) ? assetRoot : `${assetRoot}${sep}`;
        if (!filePath.startsWith(rootPrefix)) return next();
        response.setHeader('Content-Type', 'image/webp');
        response.end(readFileSync(filePath));
      });
    },
    generateBundle() {
      for (const path of publishedAssets) this.emitFile({ type: 'asset', fileName: `assets/${path}`, source: readFileSync(resolve(assetRoot, path)) });
    },
  };
}

export default defineConfig({
  publicDir: false,
  resolve: {
    // Vite necesita apuntar explícitamente a fuentes TypeScript de workspaces en dev.
    alias: {
      '@casino-garage/theme': fileURLToPath(new URL('../../packages/theme/src/index.ts', import.meta.url)),
      '@casino-garage/assets': fileURLToPath(new URL('../../packages/assets/src/index.ts', import.meta.url)),
      '@casino-garage/shared/slot-grid': fileURLToPath(new URL('../../packages/shared/src/slot-grid.ts', import.meta.url)),
    },
  },
  plugins: [react(), sharedAssetsPlugin()],
  server: {
    host: '0.0.0.0',
    port: Number(process.env.WEB_PORT ?? 5173),
    strictPort: true,
  },
});

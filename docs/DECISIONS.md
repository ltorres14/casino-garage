# Registro de decisiones

## 2026-12-03 — Monorepo npm workspaces

Se adopta `apps/web`, `apps/api` y `packages/shared` para separar cliente, autoridad de dominio y contratos reutilizables sin añadir un gestor de paquetes adicional.

## 2026-12-03 — SQLite para demo inicial

SQLite reduce operación durante la demo. Los datos se ubicarán en un volumen Docker; el cambio a PostgreSQL se revisará antes de una operación concurrente relevante.

## 2026-12-03 — Portado visual, no de lógica de Amigos Slots

Se reutilizará posteriormente la presentación Pixi/GSAP de tragamonedas. No se trasladará la selección de resultados de Amigos Slots porque es cliente y dirige artificialmente victorias y pérdidas.

## 2026-12-04 — Puerto de publicación 3083

La composición de producción publica Nginx exclusivamente en `127.0.0.1:3083`, que coincide con el servicio interno de Cloudflare Tunnel. La API y SQLite no se exponen al host.

## 2026-12-03 — Identidad THE GARAGE PUB y manifiesto de recursos

`garage-bar.json` es la única fuente de tokens industriales vintage. `packages/assets/manifest.json` declara el logo oficial y los diecisiete símbolos WebP de 512×512; las aplicaciones sólo resuelven esas rutas y el directorio `source/` de PNG queda fuera de la publicación.

## 2026-12-03 — Canvas responsive y composición de tres áreas

El marco del canvas usa una relación 5:3 derivada de la cuadrícula, nunca una altura móvil fija. `ResizeObserver` reajusta el renderer Pixi al tamaño efectivo del host, incluidos cambios de orientación. En escritorio, paneles laterales decorativos acompañan el tablero sin expandirlo; en pantallas pequeñas se compactan o se omiten antes que el tablero.

## 2026-12-03 — Diecisiete símbolos publicados

El manifiesto incorpora las cinco variantes de emblema THE GARAGE PUB y valida exactamente diecisiete símbolos más el logo principal. La variante negra recibe una superficie clara exclusiva en el panel decorativo para mantener contraste, sin alterar el archivo original.

## 2026-12-03 — Mobile First y demo programada explícita

La cuadrícula se invierte a 3 columnas × 5 filas para dar mayor escala vertical a los símbolos en teléfono. El modo aleatorio continúa independiente; el modo programado sólo se activa por interacción expresa, permite intervalos declarados en JSON y etiqueta sus combinaciones ganadoras como simuladas.

## 2026-12-03 — Tokens y recursos como paquetes de workspace

`@casino-garage/theme` usa JSON como fuente única de tokens y expone adaptadores sin dependencias de UI. `@casino-garage/assets` conserva catálogo y recursos optimizados en un directorio público propio, usado por Vite sin copiar archivos a cada aplicación.

## 2026-12-03 — Resultados visuales uniformes

La demo genera independientemente cada celda con `Math.random()` y sólo declara victoria cuando coincide la línea central. No usa rachas, compensación ni resultados forzados. No es un motor apto para operación; será sustituido por resultados autorizados de API en la fase de dominio.

# Arquitectura

Casino Garage es un monorepo npm workspaces:

- `apps/web`: cliente React/Vite. Albergará la experiencia del jugador y la presentación PixiJS.
- `apps/api`: API Fastify. Será autoridad de autenticación, créditos ficticios, resultados, configuración y auditoría.
- `packages/shared`: contratos y utilidades sin dependencia de plataforma.
- `deploy`: Nginx y recursos de infraestructura.
- `packages/theme`: tokens JSON puros y adaptadores para CSS, PixiJS y GSAP.
- `packages/assets`: `manifest.json` como catálogo multimedia y recursos WebP optimizados compartidos; los PNG de `source/` nunca se publican.

## Tragamonedas visual

`games/slots` separa simulación, configuración de animación, componentes React y renderizador Pixi. `slot-grid.json` define las 5 filas y 3 columnas, su relación visual y los intervalos 3/4/5 del modo programado; `SlotMachine` precarga sólo las rutas declaradas por el manifiesto y libera ticker, observador de tamaño, filtros y tweens al desmontarse. El estado React sólo orquesta giro, overlay y créditos ficticios de la demostración.

La interfaz es Mobile First: el gabinete 3×5 consume el área útil vertical, aplica `safe-area-inset-*` y oculta los paneles ornamentales antes de tablet. En escritorio los paneles vuelven a acompañar al tablero sin gobernar su dimensión.

La demo usa SQLite en un volumen Docker. El futuro flujo de giro será transaccional: validar sesión y saldo ficticio, debitar costo, generar y registrar resultado, acreditar premio, devolver comprobante idempotente. El navegador nunca será fuente de verdad.

## Decisiones iniciales

- React/Vite/PixiJS/GSAP mantienen una vía de reutilización de la presentación de Amigos Slots.
- Fastify, Zod y Prisma separan reglas de negocio, validación y persistencia.
- React Router sustituye el enrutamiento manual por `window.location` del proyecto de referencia.
- SQLite reduce complejidad en demo; una migración a PostgreSQL deberá evaluarse antes de operación multiusuario significativa.

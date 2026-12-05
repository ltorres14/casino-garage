# Casino Garage — instrucciones persistentes

## Alcance y autorización

Casino Garage es una demo recreativa para EL GARAGE. Sus créditos son ficticios, no tienen valor monetario y no se debe introducir dinero real, pagos, retiros ni apuestas monetarias.

Sólo `C:\projects\casino-garage` está autorizado para modificaciones. `C:\projects\amigos-slots`, `C:\projects\bukisburger`, `C:\projects\gaestra-mudanzas`, `C:\projects\carwash-booking` y `C:\SSH\SSH` son referencias de sólo lectura. Nunca copiar, imprimir ni versionar secretos, llaves, tokens, archivos `.env` reales ni datos de SSH.

## Arquitectura

- Monorepo npm workspaces: `apps/web`, `apps/api`, `packages/shared`.
- Web: React, Vite, TypeScript, React Router, PixiJS y GSAP.
- API: Fastify, TypeScript, Zod, Prisma y SQLite durante la demo.
- Producción: Docker Compose, Nginx y volumen nombrado para datos de SQLite.
- El cliente no es autoridad para créditos, resultados, roles ni movimientos. Cuando esas funciones se implementen, deben validarse y registrarse transaccionalmente en la API.

## Convenciones

- TypeScript estricto; no introducir `any`.
- Mantener módulos pequeños, responsabilidades separadas y pruebas junto al dominio.
- Rutas HTTP bajo `/api`; `GET /health` se reserva para estado técnico.
- Usar variables de entorno documentadas en `.env.example`; nunca rutas Windows para ejecución normal.
- Assets y configuración de símbolos deben tener IDs estables y no derivarse de listados públicos de directorio.
- `@casino-garage/theme` (`garage-bar.json`) y `@casino-garage/assets` (`manifest.json`) son las únicas fuentes compartidas de identidad y recursos. No duplicar HEX, rutas de assets ni valores de movimiento en aplicaciones; consumir sus adaptadores.
- Actualizar `docs/STATUS.md`, `docs/ROADMAP.md` y `docs/DECISIONS.md` cuando cambie el estado, alcance o una decisión relevante.

## Calidad y Git

- Antes de entregar: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run prisma:validate` y `docker compose -f compose.production.yml config --quiet` cuando apliquen.
- Mantener lockfile, migraciones, documentación, pruebas y configuraciones compartidas versionados.
- No usar force push, no reescribir historial, no incluir secretos y no generar commits sin autorización expresa.
- Usar ramas con prefijo `codex/` salvo instrucción diferente.

## Despliegue

- No desplegar ni modificar DNS, servicios o infraestructura sin autorización explícita.
- El subdominio previsto es `casino-garage.torreconecta.site`; el puerto local publicado es 3083 y debe permanecer enlazado sólo a `127.0.0.1` para Cloudflare Tunnel.
- Seguir `docs/DEPLOYMENT.md`; conservar un artefacto o imagen previa para rollback.

## Referencia Amigos Slots

La capa Pixi de la tragamonedas y su presentación se podrán portar más adelante. No trasladar la lógica de resultados actual: se ejecuta en cliente y fuerza probabilidades progresivas y resultados ganadores/perdedores. No trasladar Cruce ni sus dependencias Three.js.

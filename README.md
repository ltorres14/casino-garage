# Casino Garage

Demo recreativa de EL GARAGE. Los créditos son ficticios y no tienen valor monetario.

## Requisitos

- Node.js 22 o superior (validado con Node 24).
- npm 10 o superior.
- Docker y Docker Compose para la ejecución de contenedores.

## Inicio local

```bash
copy .env.example .env
npm install
npm run dev:web
npm run dev:api
```

La web queda en `http://localhost:5173` y la API en `http://localhost:3000/health`.

## Comandos de calidad

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run prisma:validate
npm run assets:validate
docker compose -f compose.production.yml config --quiet
```

No se deben subir `.env`, bases SQLite locales, credenciales ni llaves privadas. Consulte `docs/` y `AGENTS.md` antes de continuar.

## Diseño y recursos compartidos

La identidad se consume desde `@casino-garage/theme`; `packages/assets/manifest.json` declara el logo principal y 17 símbolos WebP publicados desde `@casino-garage/assets`. La demostración Mobile First presenta 3 columnas × 5 filas, adapta el canvas Pixi a cambios de tamaño y orientación sin recargar, y ofrece simulación aleatoria o una demo programada identificada explícitamente como simulada.

## Producción

Docker Compose publica únicamente la web en `127.0.0.1:3085`; la API y SQLite permanecen internos. Cloudflare Tunnel `torreconecta-robert` debe apuntar `casino-garage.torreconecta.site` a esa dirección. Consulte [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) para actualización y rollback.

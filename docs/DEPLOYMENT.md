# Despliegue

El destino es `casino-garage.torreconecta.site`. Cloudflare Tunnel `torreconecta-robert` ya debe dirigir el subdominio a `http://127.0.0.1:3085`; el repositorio no contiene ni gestiona sus credenciales.

## Prevalidación

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run prisma:validate
npm run assets:validate
docker compose -f compose.production.yml config --quiet
```

## Operación prevista

En un directorio de despliegue autorizado, con un `.env` local no versionado que defina `CASINO_GARAGE_PORT=3085`:

```bash
docker compose -f compose.production.yml up -d --build
docker compose -f compose.production.yml ps
curl http://127.0.0.1:3085/health
```

El servicio web escucha sólo en `127.0.0.1:3085`; no se publica la API ni SQLite. El túnel se encarga de exponer el subdominio TLS y SQLite persiste en el volumen nombrado `casino_garage_data`.

## Actualización y rollback

Antes de actualizar, conservar la imagen o artefacto previo y respaldar el volumen de datos según el procedimiento aprobado. Para rollback, restaurar la versión anterior y ejecutar `docker compose -f compose.production.yml up -d`. No usar limpieza global de Docker y no eliminar volúmenes sin respaldo verificado.

## Actualización segura

```bash
git pull --ff-only origin main
docker compose -f compose.production.yml up -d --build
docker compose -f compose.production.yml ps
curl --fail http://127.0.0.1:3085/health
```

Si la comprobación falla, volver al commit o etiqueta anterior con un checkout explícito en una copia de trabajo limpia y ejecutar el mismo `up -d --build`. No se deben borrar volúmenes: contienen los datos locales de SQLite.

Las llaves y detalles de acceso permanecen fuera del repositorio y se consultan sólo en los mecanismos autorizados de infraestructura.

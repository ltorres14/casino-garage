# Recursos oficiales compartidos

`packages/assets/manifest.json` es el catálogo único. Vite publica únicamente las rutas declaradas bajo `/assets/` y emite esos mismos WebP al build; no incluye `source/` ni PNG maestros.

```text
packages/assets/
├── manifest.json
├── branding/the-garage-pub-logo.webp
├── slots/symbols/*.webp
└── source/                         # PNG de respaldo, fuera de runtime
```

Los diecisiete símbolos oficiales, todos WebP de 512×512 con alfa, están en `packages/assets/slots/symbols/`. Incluyen cinco emblemas de THE GARAGE PUB (`garage-logo-red`, `gold`, `blue`, `silver` y `black`). El logotipo oficial principal está en `packages/assets/branding/the-garage-pub-logo.webp`. No deben ser modificados, recoloreados ni duplicados.

Para cambiar una ruta o añadir un recurso aprobado, modificar exclusivamente `manifest.json`, ejecutar pruebas y confirmar que el archivo existe. No importar archivos individuales desde componentes.

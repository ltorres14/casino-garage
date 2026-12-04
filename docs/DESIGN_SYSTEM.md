# Sistema de diseño — Garage Bar

## Fuente de verdad

`packages/theme/garage-bar.json` contiene todos los valores visuales. Está validado al cargarse por `@casino-garage/theme`; no se permiten colores HEX ni rutas de assets duplicados en componentes, CSS o Pixi.

## Paleta oficial

| Token | Valor |
|---|---|
| charcoal | #101010 |
| graphite | #1C1C1C |
| anthracite | #2B2B2B |
| industrialOrange | #D95D20 |
| brightOrange | #F07828 |
| darkOrange | #A63C16 |
| garageRed | #C51F26 |
| metallicSilver | #B8BCC2 |
| warmWhite | #F2F0EB |
| amberGold | #D4A24C |

Negro y naranja predominan. El rojo identifica logotipo/branding; el dorado queda reservado para resultados destacados. No usar neones, paletas infantiles ni degradados fuera de tokens.

## Tipografía

Barlow Condensed es la familia de encabezados y juego; Inter la de interfaz. Actualmente se usan como familias locales preferentes con fallback del sistema porque no se han proporcionado archivos licenciados. Cuando se entreguen, añadir archivos y licencia a `packages/assets/branding/fonts/`, sin servicios externos.

## Consumo

- CSS/React: `toCssVariables()` y `var(--cg-*)`.
- PixiJS: `toPixiPalette()` para enteros de color.
- GSAP: `toGsapMotion()` para duraciones y easing.
- Apps móviles: consumir `theme` directamente; no depende del DOM.

Una prueba de integración demuestra que el token semántico de acento deriva tanto una variable CSS como el número Pixi usado para presentar los símbolos WebP oficiales.

## Movimiento y demostración

Las chispas de celebración, los reflejos, la iluminación perimetral y las duraciones se derivan de `garage-bar.json`. La geometría, el llenado de símbolos y los intervalos permitidos del modo programado viven en `packages/shared/config/slot-grid.json`. El modo `AZAR` conserva resultados independientes; `DEMO` declara visualmente que sus combinaciones ganadoras están programadas y simuladas.

## Cambiar o crear tema

1. Añadir un JSON completo en `packages/theme/themes/`.
2. Ejecutar validación/typecheck.
3. Registrar el selector de tema de la aplicación futura; nunca editar componentes para cambiar identidad.
4. Verificar CSS, Pixi y GSAP contra los adaptadores.

## Multimedia

Consultar `docs/ASSETS.md`. El catálogo tipado define IDs, paths públicos y disponibilidad; los recursos permanecen optimizados y compartidos desde `@casino-garage/assets`.

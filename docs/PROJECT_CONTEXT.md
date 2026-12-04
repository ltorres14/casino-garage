# Contexto funcional

Casino Garage es una plataforma recreativa para EL GARAGE. Esta primera etapa no incluye dinero real, pagos, retiros ni valor monetario.

La futura demo contempla registro de jugadores, créditos ficticios, tragamonedas, panel de barra, movimientos, historial y control de configuración. Nada de ello se implementa durante Fase 0.

## Hallazgos reutilizables de Amigos Slots

- Reutilizables con adaptación: motor visual Pixi, montaje React del tablero, overlays GSAP y CSS responsive de la tragamonedas.
- Requieren rediseño: catálogo de símbolos, evaluación de líneas y configuración de premios.
- No trasladar: `spinResults.js`, que fuerza resultados en el cliente con probabilidad progresiva; el juego Cruce, Three.js y branding de Amigos Slots.

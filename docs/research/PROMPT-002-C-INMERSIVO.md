# PROMPT 002-C — Experiencia inmersiva y Ruta del conocimiento

**Estado:** propuesta interactiva para aprobación. Conserva el avance técnico 002-B y los 150 metadatos locales del piloto 001. Es una demostración aislada de interfaz.

## Propuesta

[Abrir el prototipo NEXO Ciencia](../design/prototypes/immersive/index.html).

![Universo inicial](../../experiments/evidence/immersive-inicio.png)

El lienzo científico ocupa toda la ventana. El usuario aterriza dentro del universo, con una identidad sobria, tres acciones principales en el dock y controles de cámara compactos. La primera interacción puede ser seleccionar un punto o buscar. El panel de detalles aparece únicamente tras elegir un documento. En móvil, las fichas, resultados y rutas se convierten en paneles inferiores que dejan visible el contexto del atlas.

| Estado solicitado | Evidencia de Edge |
|---|---|
| Exploración inicial | [Captura](../../experiments/evidence/immersive-inicio.png) |
| Búsqueda abierta | [Captura](../../experiments/evidence/immersive-busqueda.png) |
| Investigación seleccionada | [Captura](../../experiments/evidence/immersive-ficha.png) |
| Ruta del conocimiento | [Captura](../../experiments/evidence/immersive-ruta.png) |
| Experiencia móvil | [Captura](../../experiments/evidence/immersive-movil.png) |

La experiencia reusa el mismo renderer deck.gl 8.9.36 (Deck, OrthographicView, ScatterplotLayer y LineLayer) y la misma fixture de 002-B, con cuatro temas, 24 ejemplos y 51 aristas de similitud calculadas. Los puntos son registros sintéticos, las posiciones son esquemas por grupo y las líneas no representan citas. La disposición y previsualización son 2D en esta fase, manteniendo zoom, pan, selección y encuadre del motor cartográfico.

## Referencia principal estudiada

Repositorio [CHASKI-3D](https://github.com/BenyaminDxD/CHASKI-3D), clon superficial aislado en experiments/upstream/chaski-3d, commit completo 48e9d4bf0eef07a45eb69a36389a6c2d86436a9f (11 de diciembre de 2026). Se inspeccionaron los tres archivos solicitados mediante `git show HEAD:<ruta>`. No se ejecutó CHASKI-3D porque el encargo de esta fase es analizarlo como referencia de experiencia; no se incorporó su código, marca, iconos ni activos.

| Archivo | Patrón observado directamente | Decisión original para NEXO |
|---|---|---|
| [templates/mapa.html](https://github.com/BenyaminDxD/CHASKI-3D/blob/main/templates/mapa.html) | Mapa independiente a pantalla completa, HUD separado, tarjeta después de seleccionar marcador, ficha en panel lateral/inferior, búsqueda independiente. | Un lienzo Deck ortográfico, búsqueda mediante una cápsula y ficha condicionada a la selección. Dock de tres tareas científicas, sin menú central turístico. |
| [static/chaskigo/chaskigo.css](https://github.com/BenyaminDxD/CHASKI-3D/blob/main/static/chaskigo/chaskigo.css) | Mapa fijo inset 0, controles flotantes, transiciones de transformación y opacidad, panel inferior adaptable a escritorio, safe-area y prefers-reduced-motion. | Paleta índigo mineral oscuro con jade y tonos de categoría, paneles originales con entradas discretas, controles cámara propios de línea, safe-area y reducción del movimiento. |
| [static/chaskigo/chaskigo.js](https://github.com/BenyaminDxD/CHASKI-3D/blob/main/static/chaskigo/chaskigo.js) | Funciones explícitas seleccionar/deseleccionar, abrir/cerrar panel y búsqueda, eventos táctiles, cámara flyTo/easeTo, animación de líneas y actualización de marcadores. | Estado de modos y panel mutuamente exclusivo, selección WebGL, encuadre contextual, animación de recorrido BFS sintético y cierre por Escape. No se trasladó la lógica de rutas geográficas ni servicios externos. |

Referencias complementarias documentales: [Google Earth](https://support.google.com/earth/answer/148186?hl=en) prioriza movimiento, zoom y retorno al encuadre; [Stellarium](https://stellarium.org/guide/) organiza la observación del cielo y localización de objetos con búsqueda; [Apple Maps](https://support.apple.com/en-mo/guide/iphone/iph8c9c2528b/ios) revela información tras tocar una entidad y usa una tarjeta contextual; [Solar System Scope](https://play.solarsystemscope.com/) ofrece exploración directa de un modelo espacial. Se transfieren patrones de interacción funcional y se mantienen iconografía, marcas, assets y composición NEXO propios. La ruta de conocimiento usa relaciones textuales demostrativas y no trayectos físicos.

## Reducción de complejidad

| Antes (002-B) | Ahora (002-C) |
|---|---|
| Cabecera completa con buscador, selector Mapa/Grafo/Lista y filtros; panel contextual visible todo el tiempo. | Identidad, búsqueda cerrada y botón Filtros en la parte superior. Ficha y resultados ocultos hasta que se necesiten. |
| Mapa, grafo y lista como tres destinos. | **Explorar:** universo con grupos, búsqueda/resultados semánticos y vínculos opcionales en filtros. **Conectar:** grafo de similitud y constructor de ruta. **Biblioteca:** colección en sesión y acceso a fichas. |
| Límite de lienzo derivado de inspector permanente. | Lienzo full-screen, paneles superpuestos individuales y cámara que se encuadra para mantener el contenido visible. |
| Filtros y leyenda visibles en el contexto de análisis. | Filtros por tema/año y opción de vínculos en una hoja solicitada. En Conectar se ocultan filtros porque trabaja sobre el conjunto sintético completo; se indica el alcance. |
| Resultados, vecinos y ficha en un panel combinado. | Resultados solo en búsqueda y biblioteca. Ficha breve con términos, guardar y conectar; vecinos más cercanos aparecen por selección. |
| Tres controles de cámara y múltiples botones de vistas. | Zoom ± y encuadre permanecen juntos; dock de tres acciones principales. Sin barra lateral, métricas de tablero o tarjetas promocionales. |
| Móvil con mapa arriba y ficha desplazable en página. | Lienzo continuo y hoja inferior con cierre explícito, altura acotada y desplazamiento interno; al abrir ficha, cámara enfoca el punto sobre la hoja. |

El fondo no contiene estrellas aleatorias ni conexiones ornamentales. Las cuatro áreas y 24 puntos proceden de la fixture 002-B. Selección y ruta usan vínculos existentes calculados sobre esos términos. Los temas y su conteo se mantienen como información espacial; el indicador de demostración permanece alcanzable. Resultados y biblioteca proporcionan una lista de botones como alternativa textual al canvas; si WebGL no inicia se abre la búsqueda y se muestra un aviso.

## Ruta del conocimiento

![Ruta sintética entre dos documentos](../../experiments/evidence/immersive-ruta.png)

1. Seleccionar una investigación y pulsar Conectar desde aquí, o entrar en Conectar y elegir origen y destino mediante el universo o la búsqueda.
2. Pulsar Trazar ruta. El módulo [route.js](../design/prototypes/immersive/route.js) construye una lista de adyacencia desde relaciones sintéticas de coseno TF-IDF ≥ 0,35; usa BFS y predecesores, con orden de IDs estable.
3. Resalta progresivamente los nodos y aristas recorridos, con texto de cada paso, términos compartidos y valor de coseno; Repetir reinicia la presentación. Con movimiento reducido muestra la ruta completa.
4. Si no existe cadena, muestra «Ruta no encontrada» y permite cambiar los extremos. Si se intenta seleccionar el mismo documento en ambos extremos, informa que deben ser distintos.

El resultado demostrado DEMO-01 → DEMO-05 → DEMO-21 → DEMO-22 tiene cuatro nodos y tres saltos. BFS minimiza el número de aristas en esa fixture no dirigida; una ruta con menor cantidad de saltos no necesariamente maximiza similitud, calidad de resultados ni evidencia científica. La interfaz permite añadir posteriormente una comparación explícita con DFS/Dijkstra u otros criterios, cuando se aprueben contratos y algoritmos académicos. Se conserva el diseño del núcleo académico 002 sin afirmar implementación definitiva.

## Evidencia y límites

- El navegador Edge 159.0.4402.72 genera cinco capturas en modo headless, escritorio 1440 × 920 y móvil 390 × 844. Se verifica inicio sin panel, 24 puntos WebGL, búsqueda “coseno” con dos resultados, picking sobre DEMO-01, ficha y guardado/biblioteca, ruta BFS resaltada con tres aristas, par sin conexión, filtros combinados (un resultado), móvil y apertura directa del prototipo como archivo local. [Resultado JSON](../../experiments/evidence/immersive-results.json).
- [Pruebas del módulo de ruta](../../experiments/test-route.mjs) cubren cadena conocida, par desconectado, IDs inválidos, extremo igual y preferencia por enlace directo. Ejecución real con Node: 4/4 aprobadas. Suite del importador anterior ejecutada sin cambios: 8/8 aprobadas. La prueba final de navegador terminó con exit code 0 y sin excepciones capturadas.
- Sin autenticación, nuevas importaciones, dependencias de pago, datos personales ni despliegue. La colección del prototipo es de sesión. El motor académico y el backend definitivos siguen pendientes.
- No se declara conformidad de accesibilidad total, fluidez medida bajo carga ni validación táctil en equipo físico. Queda por probar interacción con usuarios, lectores de pantalla, movimiento reducido real, distintos tamaños y rendimiento con miles de registros.

## Reproducción y organización

El prototipo se ejecuta localmente sin servidor externo, con dependencias ya fijadas en 002-B.

```powershell
python experiments/fetch_vendor.py --verify-only
node --test experiments/test-route.mjs
node experiments/evaluate.mjs --immersive-only
```

El último comando ejecuta Edge aislado y genera las cinco capturas y resultados. También se puede abrir directamente el HTML. En otra máquina, si falta vendor, usar `python experiments/fetch_vendor.py` con red. La fixture se usa desde workspace/fixture.js sin duplicarla. Los prototipos anteriores se conservan.

```text
docs/design/prototypes/immersive/
  index.html
  immersive.css
  immersive.js
  route.js
experiments/
  test-route.mjs
  evaluate.mjs           modo --immersive-only añadido, anteriores conservados
  evidence/              cinco PNG y resultado JSON
  upstream/chaski-3d/    clon de solo análisis, ignorado
docs/research/PROMPT-002-C-INMERSIVO.md
```

**Decisión pendiente:** aprobar esta experiencia inmersiva, densidad de controles, comportamiento de las hojas y presentación de la ruta. La fase se detiene aquí.

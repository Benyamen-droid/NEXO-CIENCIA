# PROMPT 002-B — Workspace científico y prueba de reutilización

**Estado:** experimento local completado. Las propuestas Cartográfica y Editorial de 002 siguen como antecedente rechazado visualmente. Se preservan el PROMPT 001, sus datos, scripts, pruebas y documentos. Esta fase ejecuta dos aplicaciones upstream y propone una única interfaz de exploración.

## Resultado visual

[Abrir prototipo interactivo](../design/prototypes/workspace/index.html) — [instrucciones de reproducción](../../experiments/README.md).

![Workspace principal con cuatro agrupaciones](../../experiments/evidence/workspace.png)

![Vista de grafo con similitudes sintéticas calculadas](../../experiments/evidence/workspace-grafo.png)

El mapa ocupa el espacio principal. Navegación superior compacta, búsqueda integrada, filtros desplegables, leyenda de temas, zoom y ajuste, panel contextual con ficha y vecinos. Mapa, grafo y lista comparten selección y filtros. [Captura móvil](../../experiments/evidence/workspace-movil.png). La lista permite consultar los mismos datos sin depender del lienzo.

## A. Inspección de los cinco repositorios

Se clonaron los cinco repositorios superficialmente con `git clone --depth 1 --filter=blob:none --no-checkout`. Se usó `git log -1`, `git ls-tree`, `git show` sobre manifiestos, licencias y fuentes, y checkout únicamente para los seleccionados. Los commits son referencias reproducibles de la inspección.

| Proyecto, commit y fecha observada | Licencia, arquitectura y entrada | Dictamen |
|---|---|---|
| [Headstart](https://github.com/OpenKnowledgeMaps/Headstart), 167c9fa (20-12-2026) | LICENSE MIT; package.json 6.0.0 declara ISC (discrepancia). React/Redux, D3 3.5, Leaflet, jQuery y Bootstrap 3. Entrada local JSON con context y data como cadena JSON; áreas mediante area_uri/area, coordenadas x/y, metadatos. Se inspeccionaron webpack.config.js, examples/templates/base.html, Bubble.tsx y ListEntries.tsx. | **Seleccionado**, aplicación científica lista para experimentar. Coste de adaptación y dependencias heredadas mayor. |
| [Leiden Paper Map](https://github.com/jpbascur/leiden-paper-map), 326dc33 (27-07-2026, lanzamiento público inicial) | MIT. Visor HTML/CSS/JS, deck.gl core/layers 8.9.36 y d3-dsv 3.0.1 sin build. CSV work_id,x,y,publication_year,title (abstract opcional). Pipeline separado BigQuery/Colab/UMAP; no requerido con coordenadas propias. Inspección viewer/app.js, index.html y CSV de ejemplo. | **Seleccionado**, base cartográfica ligera y formato desacoplado del motor NEXO. Mantenimiento observable limitado a un lanzamiento. |
| [Paperscape mapclient](https://github.com/paperscape/paperscape-mapclient), d176798 (17-07-2018) | MIT. CoffeeScript/Sass/RequireJS, jQuery 3.1.1; script build usa bash y Python 2. Módulos mapview, detailview, input y search; ajax.coffee configura servidor HTTP y endpoint /wombat con respuestas data.r, acoplamiento al backend y generador separados. | Referencia cartográfica valiosa, coste alto de modernización y conexión al backend. No ejecutado. |
| [Gephi Lite](https://github.com/gephi/gephi-lite), 5bb44e7 (11-12-2026) | GPLv3. Monorepo npm workspaces con SDK/broadcast, React, Sigma, Graphology y layouts, Vite, Monaco, i18n. packages/gephi-lite/src/core/file/types.ts declara GEXF, JSON Graphology, GraphML y JSON Gephi Lite con dataset/filtros/apariencia/layout. | Alternativa fuerte de análisis de grafos; interfaz centrada en edición y análisis de redes, obligaciones GPL si se redistribuye obra derivada. No ejecutado. |
| [DataMapPlot](https://github.com/TutteInstitute/datamapplot), 768bf2e (20-12-2026) | MIT, Python 0.8.0, numpy/pandas/datashader/numba/matplotlib/pyarrow/dask, plantillas deck.gl. create_plots.py recibe array N×2 y etiquetas; examples/plot_interactive_arxiv_ml.py carga coordenadas/etiquetas y hover text, crea HTML interactivo. | Útil para mapas temáticos exportables e investigación; mayor coste de ejecución y sincronización con espacio de trabajo. No ejecutado. |

Las fechas son las del commit HEAD inspeccionado, no una evaluación de salud completa. Los repositorios recientes tienen actividad observable; Paperscape presenta una base histórica. Los costes se estiman a partir de código y acoplamientos identificados, con verificación experimental únicamente en los dos seleccionados.

## B. Evidencia de ejecución y adaptación

Entorno Windows, Node v26.13.0, npm 11.20.0, Python 3.14.5, Git 2.54.0.windows.1, Edge headless con SwiftShader para WebGL. Clones, dependencias e inputs se mantuvieron aislados; ver [procedimiento y versiones](../../experiments/README.md). Headstart compiló con Webpack 5.113.0 en 6.131 s (modo desarrollo, bundle JS 13.8 MiB, no tamaño de producción). En la instalación npm apareció un aviso transitorio de integridad que se reintentó y una deprecación core-js; se instalaron 1036 paquetes, el comando agrupado retornó código 1 aunque npm informó la instalación completada. Verificación de versiones, compilación y ejecución posterior confirmaron el entorno utilizable. Leiden no necesitó npm.

| Prueba | Headstart | Leiden Paper Map |
|---|---|---|
| Ejemplo original | Digital education, 100 registros, 15 áreas, 100 entradas | CSV original, 10 puntos, canvas WebGL |
| Muestra NEXO | 24 fichas, 4 áreas, 24 entradas | 24 puntos CSV, 24 IDs |
| Selección | Click área original adaptada → 6 entradas; títulos, resumen sintético y grupo visibles | Búsqueda DEMO-04 → 1 resultado; selección y ficha con ID comprobadas |
| Zoom/desplazamiento | Drill-down de área y lista sincronizada verificados; pan libre no verificado | Zoom +1 y reset verificados por viewState, controlador dragPan/scrollZoom en código; arrastre manual no medido |
| Agrupación | Áreas suministradas en JSON por fixture; permite zoom de áreas | Coordenadas por grupo suministradas; color original por año, no etiqueta temática nativa |
| Búsqueda | Campo y filtro en UI, estado de listado y funciones de filtrado en código; búsqueda independiente no verificada en ejecución | Filtro por título/ID comprobado; máximo 30 coincidencias según código |
| Panel/contexto | Lista y detalle bibliográfico con acciones de fuente/cita; personalización necesita evitar métricas y terminología ajenas | Ficha título, ID, año, abstract opcional; arquitectura simple para inspector propio |
| Motor propio | Transformar salida del núcleo a x/y, áreas y lista; necesita adapter y recortar servicios ajenos | CSV o arreglo de puntos con coordenadas del núcleo; render y lógica de dominio desacoplados. Sin aristas nativas en el visor original |
| Rendimiento de preparación de vista, una ejecución local | original ~733 ms, adaptada ~261 ms | original ~708 ms, adaptada ~133 ms |

Los tiempos son los medidos por el script desde inicio de espera DOM/carga hasta volumen esperado, en la misma sesión, con dependencias locales y renderer software. No incluyen instalación o build. Un ensayo aislado con conjuntos pequeños **no sustenta una conclusión de rendimiento para miles de nodos**. Para decidir en producción ejecutar repeticiones con corpus de 1k/10k/50k, tamaño de subgrafo separado, GPU real, FPS, P95, memoria y duración de layout medidos.

### Capturas reales

| Original upstream | Adaptación de la fixture compartida |
|---|---|
| ![Headstart original, ejemplo incluido](../../experiments/evidence/headstart-original.png) | ![Headstart adaptado](../../experiments/evidence/headstart-adaptado.png) |
| ![Leiden original, muestra incluida](../../experiments/evidence/leiden-original.png) | ![Leiden adaptado, selección](../../experiments/evidence/leiden-adaptado.png) |

[Selección de área Headstart](../../experiments/evidence/headstart-adaptado-area.png) · [Resultados en JSON del navegador](../../experiments/evidence/candidate-results.json) · [Comprobaciones del workspace](../../experiments/evidence/workspace-results.json).

Las capturas originales muestran únicamente ejemplos incluidos por los proyectos, ejecutados localmente con assets CDN fijados y servidos desde el entorno aislado. El ejemplo Headstart de digital education contiene metadatos bibliográficos upstream, no datos NEXO. Se utiliza para demostrar ejecución local, sin publicación. Los demás usos del fixture se identifican explícitamente como sintéticos.

### Adaptador reproducible

[build_fixture.py](../../experiments/build_fixture.py) genera 24 IDs DEMO-01…DEMO-24, cuatro categorías con seis ejemplos cada una, 51 aristas de similitud calculadas mediante TF-IDF/coseno sobre términos sintéticos y umbral ≥0.35. Las coordenadas se asignan esquemáticamente por categorías, con posiciones deterministas. No son UMAP, citas ni evidencia de relaciones científicas. Produce CSV para Leiden, JSON HAL custom de Headstart (context + data serializada) y fixture JS del prototipo, con hashes reproducibles. Para Headstart la respuesta del archivo digital-education se sustituyó vía DevTools por el JSON del fixture; ninguna plantilla upstream se modificó. Leiden recibió CSV mediante el control nativo, verificando su parser y selección originales.

## C. Reutilización recomendada y dirección visual

Recomiendo aprovechar el **patrón de renderizado de Leiden Paper Map** y conservar su separación datos/coordenadas/cámara. La prueba propia utiliza efectivamente Deck, OrthographicView, ScatterplotLayer y, para las aristas, LineLayer de deck.gl 8.9.36 (la misma versión que ejecuta el visor Leiden). Se adoptó el flujo panorámica → selección → ficha y búsqueda/listado conectado observado en Headstart, con componentes NEXO propios. No se incorpora el fork completo ni se copia la interfaz de ninguna aplicación.

Motivo: Leiden acepta coordenadas calculadas por nuestro futuro motor, requiere solo un payload ligero, tiene picking WebGL/zoom y se integra en una interfaz React mediante adaptador. Headstart ofrece más funcionalidad bibliográfica, por lo que sirve de referencia y candidata a aplazar para mapas de agrupación si su costo de migración se justifica. Gephi Lite puede aportar conceptos de filtros/estilos y salida GEXF; su GPL y foco de edición deben evaluarse antes de incorporar código. DataMapPlot podría generar visualizaciones offline adicionales. Paperscape aporta principios de escala, navegación y selección de mapa, pero su toolchain histórico y backend elevan el costo.

La experiencia propuesta elimina landing, hero, eslogan, tarjetas promocionales, estadísticas decorativas y navegación lateral extensa. El mapa y grafo son el área primaria. Se conserva la identidad de NEXO con fondo mineral, jade profundo y categorías distinguibles por etiquetas y color, controles compactos y ficha lateral. La leyenda explicita esquemas de coordenadas y relación TF-IDF. En móvil, la barra se redistribuye y el inspector sigue debajo del mapa. El usuario puede buscar/filter, cambiar vista, seleccionar registros, centrar y explorar vecinos visibles sin abandonar la experiencia.

### Verificación del prototipo

Edge 159.0.4402.72 capturó mapa, grafo y móvil a 1440×920 y 390×844. Verificó renderer real inicial, selección mediante click en las coordenadas proyectadas de DEMO-04, filtro por tema (6) combinado con año (1) y restablecimiento (24), búsqueda "coseno" con dos resultados, cambio de mapa/grafo/lista, 51 aristas entregadas a LineLayer, lista de 24 registros tras limpiar consulta, selección, WebGL móvil, ausencia de desbordamiento horizontal y apertura directa como archivo local. La primera captura reveló una condición de inicialización del renderer que activaba la alternativa de lista antes de terminar de cargar: corregida esperando onLoad y comprobando que el canvas estaba visible. La última ejecución terminó sin excepciones registradas y con estado passed. También se verificaron los cinco hashes de las dependencias/avisos descargados y los enlaces de documentación.

Faltan pruebas de accesibilidad con usuarios, interacción táctil real, rendimiento con corpus grande, renderizador sin GPU, criterios de layout y elección de biblioteca definitiva. La visualización por grupos actuales es un esquema de prueba, no una cartografía científica validada.

## D. Organización

```text
experiments/
  README.md
  build_fixture.py
  fetch_vendor.py
  evaluate.mjs
  licenses/                      avisos de dependencias y candidatos
  evidence/                      capturas y JSON de resultados
  upstream/                      cinco clones externos, ignorado
  runtime/                       fixture y librerías fijadas, ignorado
docs/design/prototypes/workspace/
  index.html
  workspace.css
  workspace.js
  fixture.js
docs/research/PROMPT-002-B-REUTILIZACION.md
```

Los prototipos antiguos, documentos, datos y suite de 001 permanecen intactos. Se añade el control de exclusión de upstream/runtime, avisos de licencias y nuevas rutas en README. No existe frontend definitivo ni repositorio remoto nuevo. El código de las bibliotecas externas está limitado al entorno local y puede regenerarse con versiones y hashes fijados.

## Decisiones para aprobación

1. Aprobar o revisar la experiencia de workspace y jerarquía visual, mapa predominante, buscador, filtros e inspector.
2. Autorizar en una fase posterior la elección del adaptador WebGL, considerar estrategia de fallback y benchmark sobre volúmenes mayores.
3. Validar generación de coordenadas y agrupaciones desde el motor académico, explícitamente independiente del renderer; mantener distinción entre similitud, autoría y citas.
4. Confirmar licencias y avisos de dependencias transitivas antes de distribuir. Resolver discrepancia MIT/ISC de Headstart si se reutiliza su código. No exponer registros reales antes de la revisión de derechos y resúmenes.

Detención al entregar esta fase.

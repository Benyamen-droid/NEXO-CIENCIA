# PROMPT 004-B — Explorador del conocimiento

**Estado:** implementación candidata compilada y pruebas del núcleo aprobadas. Validación visual y pruebas de interacción en navegador pendientes por bloqueo del entorno. El usuario solicitó entregar el informe con esa limitación.

## Acceso a la versión de revisión

- [Explorador del conocimiento 004-B](http://127.0.0.1:5173/#atlas).
- [Atlas experimental 004 (2D, 3D y lista)](http://127.0.0.1:5173/#atlas?experiment=004), recuperable desde el enlace al pie del explorador.
- Para reproducir el arranque, seguir el [README](../../README.md).

La API, importación, SQLite, búsqueda, fichas y biblioteca conservan las estructuras de 003 y 004. La nueva experiencia utiliza el mismo endpoint local /api/atlas. Se conserva el componente deck.gl anterior con sus estilos, modo 3D y evidencia.

## Resultados y alcance de los datos

- 150 investigaciones de Ingeniería de Sistemas, UNA Puno.
- 380 aristas de similitud temática real, con pesos y términos del TF-IDF existente.
- 96 investigaciones clasificadas en seis áreas, 54 sin clasificación automática y 10 aisladas según el umbral de similitud.
- El centro sugerido se elige con criterio reproducible: primero registros con categoría, después grado descendente, año descendente e identificador ascendente. Inicialmente se muestran el centro y hasta cinco vecinos incidentes ordenados por peso.
- Las fotografías reutilizan los seis recursos ilustrativos de Descubrir. Un registro sin área utiliza un icono documental neutro.
- Las fichas utilizan los títulos, años, autores, palabras clave e identificadores autorizados de los registros públicos de la API. Los resúmenes siguen pendientes de exposición. La ficha completa y el enlace institucional permiten consultar la fuente.

## 1. Evaluación de las referencias

Se consultaron las demostraciones públicas, ejemplos y manuales disponibles mediante investigación web. El acceso a las interacciones de navegador quedó bloqueado en esta sesión, por lo que las observaciones se limitan a las demostraciones documentadas, capturas oficiales y fuentes disponibles, y a las pruebas locales que se indican expresamente.

| Referencia | Patrón evaluado | Aplicación en NEXO CIENCIA |
|---|---|---|
| [TheBrain](https://www.thebrain.com/) y [guía Plex](https://assets.thebrain.com/documents/TheBrain13/TheBrain13-User-Guide_v05.pdf#page=11) | Activación de un pensamiento central, conexiones próximas, historial y contenido contextual. | Centro de investigación, historial explícito, fijados y panel contextual. |
| [Obsidian Canvas](https://obsidian.md/canvas) | Lienzo espacial con tarjetas de contenido y enlaces, pan y zoom. | Tarjetas legibles en el lienzo, controles compactos y separación entre navegación y ficha. |
| [ResearchRabbit](https://www.researchrabbit.ai/) | Descubrimiento progresivo a partir de un artículo semilla y navegación relacionada. | Investigación inicial real y ramas de vecinos elegidos por similitud calculada. |
| [Connected Papers](https://www.connectedpapers.com/) | Grafo local alrededor de un documento de partida. La página pública exigía JavaScript y no fue posible ejecutar su demo. | Mostrar relaciones locales con peso real y distinguir similitud temática de citas. |
| [React Flow, ejemplos](https://reactflow.dev/examples) y [nodos personalizados](https://next.reactflow.dev/learn/customization/custom-nodes) | Nodos HTML, viewport, eventos, accesibilidad y [expansión progresiva](https://next.reactflow.dev/examples/layout/expand-collapse). El ejemplo de expansión es Pro y no se reutilizó su código. | Referencia técnica para tarjetas con acciones y modelo de visibilidad independiente de los componentes. |
| [Cytoscape.js, demos](https://js.cytoscape.org/) | Layouts circle, concentric, breadthfirst, CoSE y fCoSE, selección y renderizador orientado a grafos. | Comparación con radial, niveles jerárquicos y fuerzas. |
| [CHASKI-3D](https://github.com/BenyaminDxD/CHASKI-3D), commit local 48e9d4b | Proyecto académico con mapa, navegación contextual y controles sobre el espacio. Se comprobaron las rutas mapa.html y chaskigo CSS/JS en el árbol del commit, además del análisis de 002-C. | Interacción espacial y controles al alcance. La identidad, recursos y funcionalidad propios de CHASKI se mantienen ajenos al producto. |

## 2. Selección del motor y decisión de contingencia

| Criterio | deck.gl 8.9.36 existente | React Flow | Cytoscape.js | React DOM/SVG adoptado provisionalmente |
|---|---|---|---|---|
| Licencia | MIT, fijada en el proyecto | MIT, [paquete npm](https://www.npmjs.com/package/@xyflow/react). La publicación observada fue 13.1.0; se intentó instalar 12.12.1. | MIT, [proyecto](https://js.cytoscape.org/) | React y Lucide ya instalados, CSS/SVG propios |
| Fichas | Capas GPU y etiquetas, requiere overlay HTML para acciones complejas | Nodos HTML React personalizables | Canvas principalmente; HTML interactivo requiere integración adicional | HTML semántico y fotografías; foco y botones reales |
| Interacción | Picking, viewport WebGL | Pan, zoom táctil, teclado y eventos de nodos | Pan, zoom, selección, eventos | Pointer Events, rueda, pellizco, controles y flechas |
| Layout | Coordenadas externas | Layout externo o librerías complementarias | Varios algoritmos incluidos y extensiones | Distribución incremental propia con posiciones constantes |
| Rendimiento | Acreditado en 004 con 150 nodos | Evaluación documental, prueba local pendiente | Evaluación documental, prueba local pendiente | 56 nodos y 101 aristas comprobados algorítmicamente en 12–13 ms; rendimiento del navegador pendiente |
| Personalización y móvil | Renderizador WebGL y paneles externos | Flexibilidad HTML alta | Estilos de grafo y eventos | Control directo de fichas, panel inferior y alternativa por lista |
| Mantenimiento | Versión fijada y migración pendiente de evaluar | Publicaciones recientes observadas | Proyecto y demos mantenidos según la documentación pública | Sin dependencia nueva, exige mantener el controlador de viewport propio |

La selección inicial fue React Flow 12.12.1. La instalación se intentó dos veces con autorización revisada automáticamente. Ambas solicitudes agotaron el tiempo de revisión. La instalación en entorno restringido devolvió ENOTFOUND al resolver registry.npmjs.org. No se añadieron dependencias al manifiesto ni al lockfile. Se eligió una implementación funcional con React DOM, SVG, Pointer Events y los componentes existentes para permitir el desarrollo sin dicha dependencia. La migración del renderizador queda abierta a una comparación ejecutada después de la revisión visual.

deck.gl permanece intacto en la variante experimental, con carga diferida de LegacyAtlas y AtlasRenderer.

## 3. Decisiones de experiencia visual

- Variante tinta y azul exclusiva del Atlas, con tarjetas marfil, cobre para fijados y fotografías previamente incorporadas. El tema se aplica mediante estilos circunscritos a la presencia del nuevo explorador.
- Centro visual mayor con título, área, año, foto temática y acciones. Vecinos compactos con foco, guardado y expansión. Los títulos se abrevian visualmente dentro de las tarjetas y se muestran completos en el inspector.
- Búsqueda integrada, selector de temas, investigaciones guardadas, sugerencias y lista. Los selectores e inspector aparecen bajo demanda.
- Curvas SVG mediante puntos de control Bézier, con valores reales de similitud y botones para abrir los términos compartidos. La visualización especifica que son conexiones temáticas.
- La selección cambia el centro y permite navegar hacia atrás recuperando el estado previo. Al expandir o contraer ramas se conservan las coordenadas de los nodos supervivientes. Los fijados siguen visibles incluso si se contrae la rama que inicialmente los descubrió.
- Escala, desplazamiento, flechas, centrado y ajuste de la red. En móvil se prioriza el centro a escala legible, controles táctiles, lista y panel inferior expandible.
- Persistencia local versionada de ID central, estados de expansión, fijados y posiciones. No persiste duplicados de metadatos ni pesos. Al recargar se validan identificadores y se reconstruye desde el catálogo.

La referencia visual del usuario sirve como orientación, con modificaciones para adaptar la interfaz al vocabulario y los datos reales de NEXO.

## 4. Arquitectura y algoritmos

Se mantiene el backend 004 sin modificar la clasificación, pesos o grafo. El frontend contiene módulos de estado independientes del renderizado.

| Alternativa espacial | Evaluación |
|---|---|
| Radial pura | Legible para pocos vecinos. Los ángulos iguales pueden producir superposición de tarjetas con distintas dimensiones. |
| Jerárquica | Funciona para árboles de expansión, pero el grafo temático tiene ciclos y vecinos compartidos. |
| Fuerzas | Puede reducir cruces, pero hace saltar posiciones durante expansión y requiere restricciones adicionales para rectángulos y fijados. |
| Radial discreta incremental | Elegida provisionalmente. Coloca los primeros vecinos a ambos lados del centro. Añade anillos alrededor del padre y asigna la primera casilla libre. Los nodos existentes conservan el punto de anclaje. |

El espacio de posiciones utiliza intervalos horizontales de 335 y verticales de 186 unidades. La tarjeta central mide 290 × 225 y las demás 270 × 145. Los envolventes se comprobaron por pares en la suite real. La conexión de cada rectángulo se calcula según la dirección relativa de los centros, con curvas Bézier. El recálculo de cámara queda separado de las coordenadas del grafo. No hay simulación aleatoria.

La exploración mantiene IDs de nodos y conjuntos de expansión/fijado. Se recorren las listas de vecinos relevantes del grafo de 004 utilizando una cola de IDs y un conjunto visitado. Las aristas se identifican mediante el par canónico de IDs, sin reponderación. El resultado incluye información de padre de descubrimiento para asignar nuevas casillas. La lista para BFS, Dijkstra y reconstrucción de rutas sigue definida en el backend, cuyo grafo ponderado se mantiene independiente. La experiencia de rutas permanece pendiente del PROMPT 005.

Complejidad del cliente: con V nodos visibles y E aristas totales, el helper actual de 004 ordena y filtra las aristas incidentes para cada nodo expandido. El coste conservador del recorrido es O(V × E log E), con O(V + E) de espacio. La búsqueda de posiciones puede recorrer casillas ocupadas y ampliar anillos. Para corpus grandes conviene precalcular adyacencias top-k por ID y una estructura espacial incremental. En el piloto se prioriza reproducibilidad y transparencia. 

## 5. Auditoría de clasificación

Reproducción: `python -m experiments.audit_classification`. Se ejecutó sobre los 150 metadatos sanitizados del catálogo.

| Dato | Resultado |
|---|---:|
| Clasificados antes | 96 |
| Sin clasificación antes | 54 |
| Sin clasificación con palabras clave | 54 |
| Sin clasificación sin palabras clave | 0 |
| Candidatos adicionales de vocabulario (ensayo) | 2 |
| Clasificados después en producción | 96 |
| Sin clasificación después en producción | 54 |

Frecuencias documentales entre los 54 registros: gestión 24, modelo 19, información 17, sistema 16, sistemas 13, administración 8, prototipo 6, informática 6, optimización 6 y web 6. Estas expresiones son más genéricas o aplicadas que los patrones específicos de las reglas actuales. El problema observado es cobertura lingüística de patrones, vocabulario especializado y ambigüedad semántica. No existe un umbral numérico de categoría. El umbral 0.12 pertenece al grafo de similitud y es independiente.

Se ensayaron expresiones complementarias de sistemas de gestión, aplicativos, reconocimiento y procesamiento de imágenes, predicción, conectividad, seguridad digital, telemetría y sistemas embebidos. Solo dos registros tuvieron coincidencia adicional, ambos en software. La frecuencia no valida la pertinencia de una clase y se conserva el clasificador original hasta revisión semántica. Los registros no clasificados se pueden explorar desde Temas, búsqueda y vecinos, sin asignarles fotografías de áreas no demostradas.

## 6. Pruebas ejecutadas

| Suite | Resultado |
|---|---|
| API y catálogo/grafo 004 | 10/10 |
| Importación y normalización 001 | 8/8 |
| Rutas 002-C | 4/4 |
| Nuevo modelo de exploración, catálogo real | 7/7 |
| Compilación TypeScript/Vite | Correcta |
| Integración y revisión del nuevo explorador en navegador | Pendiente por bloqueo de conexión y revisión automática |

Las siete nuevas pruebas de `experiments/test-explorer.mjs` verifican corpus y sugerencia determinista, expansión estable, coincidencia de pesos con API original y deduplicación, contracción y fijado, nueva raíz y aislados, exploración de documentos sin clasificación y serialización/persistencia usando un adaptador de almacenamiento simulado en la prueba unitaria. El ensayo progresivo con 30 expansiones produjo 56 nodos y 101 aristas en aproximadamente 12–13 ms en el núcleo JS, sin superposición de envolventes. No mide FPS, accesibilidad física ni latencia de renderizado.

La compilación final utiliza el bundle del producto y los chunks diferidos del renderer antiguo. Los avisos de Vite sobre tamaño del chunk deck.gl y eval interno de loaders.gl ya existían en 004.

### Bloqueos de navegador y evidencia

1. Edge headless de la suite nueva se ejecutó pero Page.navigate agotó el tiempo, sin producir capturas. Una petición de diagnóstico local también agotó el tiempo.
2. La solicitud de ejecutar Edge con permisos revisados automáticamente agotó su tiempo.
3. La apertura mediante el navegador integrado agotó la revisión automática.
4. Se implementó y ejecutó una variante de prueba aislada mediante el build y FastAPI TestClient, transportando respuestas reales por stdio sin abrir un puerto nuevo. También terminó con Page.navigate timeout.

No hay una validación visual concluida de 004-B. El [resultado de la ejecución fallida](../../experiments/runtime/explorer-004b-evidence/explorer-results.json) conserva su estado real. El usuario solicitó entregar este informe con la revisión visual pendiente.

## 7. Evidencias

El nuevo evaluador especifica las capturas obligatorias. Su ejecución deberá completarse en un entorno donde funcionen las conexiones del navegador a los servicios locales.

| Captura solicitada | Estado |
|---|---|
| 1. Entrada al Atlas | Pendiente 004-B |
| 2. Investigación central y vecinos | Pendiente 004-B |
| 3. Red expandida | Pendiente 004-B |
| 4. Investigación fijada | Pendiente 004-B |
| 5. Panel de información | Pendiente 004-B |
| 6. Exploración mediante búsqueda | Pendiente 004-B |
| 7. Vista móvil | Pendiente 004-B |
| 8. Comparación con Atlas anterior | [Captura real 004](../../experiments/runtime/atlas-evidence/01-atlas-2d.png), conservada; captura 004-B pendiente |

La grabación breve queda pendiente de la misma revisión en navegador. Se conserva [evidencia 3D previa de 004](../../experiments/runtime/atlas-evidence/02-atlas-3d.png). 

Comandos para reproducir las comprobaciones:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s apps/api/tests -v
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
node experiments/test-route.mjs
node --test experiments/test-explorer.mjs
.\.venv\Scripts\python.exe -m experiments.audit_classification
npm --prefix apps/web run build
node experiments/evaluate.mjs --explorer-only
node experiments/evaluate.mjs --product-only --product-004b
node experiments/evaluate.mjs --atlas-only --legacy-004b
```

El comando opcional `node experiments/evaluate.mjs --explorer-only --offline-api` utiliza el puente TestClient. Su ejecución de esta sesión tampoco logró navegar.

## 8. Inventario de cambios

```text
apps/web/src/
  pages/
    Atlas.tsx                   explorador nuevo, punto de entrada
    LegacyAtlas.tsx             004 original recuperable
    atlas.css                   estilos anteriores
    explorer.css                estilos circunscritos a 004-B
  features/
    explorer/
      exploration.ts            modelo, expansión, posiciones y persistencia
      NetworkCanvas.tsx          fichas HTML, SVG, pan, zoom y controles
      themes.ts                  reutilización de seis recursos temáticos
    atlas/
      AtlasRenderer.tsx          renderizador previo (preservado)
      model.ts                   tipos y selección de vecinos de 004
experiments/
  audit_classification.py        auditoría de vocabulario
  test-explorer.mjs              siete pruebas del explorador
  evaluate.mjs                   pruebas de navegador nuevas y ruta legacy
  browser_api_bridge.py          transporte de API real aislado para diagnóstico
docs/
  research/PROMPT-004-B-EXPLORADOR-CONOCIMIENTO.md
  algorithms/IMPLEMENTACION-004.md
  architecture/ARQUITECTURA.md
  testing/EVALUACION.md
README.md
```

Los datos, importador, biblioteca y demás secciones existentes se preservan. No se instaló React Flow ni se alteró la licencia o las dependencias de producción. No se publicó la aplicación.

## 9. Decisiones pendientes de aprobación

- Revisión visual de la variante oscura, tamaños, contraste, curvas, composición de escritorio y móvil.
- Ejecución de la prueba completa de navegador y regresiones de 003 sobre la nueva versión, incluidas las capturas y grabación.
- Validación del comportamiento táctil, foco, teclado y lector de pantalla sobre dispositivos reales.
- Evaluación comparativa ejecutada de React Flow cuando esté disponible y decisión definitiva del renderizador.
- Revisión humana de los dos registros candidatos a reclasificación y posible ampliación de vocabulario.

El PROMPT 005 permanece pendiente de aprobación de la experiencia.

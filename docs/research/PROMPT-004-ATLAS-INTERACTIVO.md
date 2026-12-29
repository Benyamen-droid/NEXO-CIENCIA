# PROMPT 004 — Atlas científico interactivo

**Estado:** implementación local para revisión visual y funcional. Vista 2D recomendada; vista 3D experimental. Se conservan el catálogo de 001, los prototipos y experimentos de 002 y la experiencia de descubrimiento y biblioteca de 003.

## Revisión local

Con los servicios API (8000) y web (5173) iniciados según [README](../../README.md), abrir [Atlas](http://127.0.0.1:5173/#atlas). Los datos siguen en la proyección local de la colección Ingeniería de Sistemas, UNA Puno. El atlas recibe los mismos metadatos autorizados de 003, con identificadores persistentes y procedencia. No se han ampliado los datos.

- 150 investigaciones reales.
- 380 aristas temáticas no dirigidas.
- 10 investigaciones sin conexiones que superen los criterios.
- Seis áreas con asignación principal: Software 56, IA 19, Datos 10, Redes 5, Seguridad 5, IoT 1; 54 registros sin clasificación automática. Los recuentos son exclusivos dentro del Atlas; las categorías de Descubrir siguen siendo multi-etiqueta.

## Evidencias

Capturas de la aplicación ejecutada en Edge headless, con viewport real y SwiftShader. El directorio local ignorado `experiments/runtime/atlas-evidence/` evita publicar metadatos derivables del catálogo. Los resultados de cada ensayo están en [atlas-results.json](../../experiments/runtime/atlas-evidence/atlas-results.json).

| Estado | Captura |
|---|---|
| Atlas general 2D | [01-atlas-2d.png](../../experiments/runtime/atlas-evidence/01-atlas-2d.png) |
| Prueba 3D | [02-atlas-3d.png](../../experiments/runtime/atlas-evidence/02-atlas-3d.png) |
| Investigación seleccionada | [03-investigacion.png](../../experiments/runtime/atlas-evidence/03-investigacion.png) |
| Exploración relacionada | [04-relacionados.png](../../experiments/runtime/atlas-evidence/04-relacionados.png) |
| Móvil | [05-movil.png](../../experiments/runtime/atlas-evidence/05-movil.png) |
| Desde una búsqueda real | [06-desde-busqueda.png](../../experiments/runtime/atlas-evidence/06-desde-busqueda.png) |
| Navegación por lista en tablet | [07-tablet-lista.png](../../experiments/runtime/atlas-evidence/07-tablet-lista.png) |
| Giro 3D | [02b-rotacion.png](../../experiments/runtime/atlas-evidence/02b-rotacion.png) |
| Búsqueda dentro del Atlas | [08-busqueda-atlas.png](../../experiments/runtime/atlas-evidence/08-busqueda-atlas.png) |
| Selección directa del lienzo | [09-seleccion-directa.png](../../experiments/runtime/atlas-evidence/09-seleccion-directa.png) |
| Panel móvil expandido | [10-movil-expandido.png](../../experiments/runtime/atlas-evidence/10-movil-expandido.png) |
| WebGL deshabilitado intencionalmente | [11-sin-webgl.png](../../experiments/runtime/atlas-evidence/11-sin-webgl.png) |

## Evaluación de reutilización

Se revisaron la ejecución y los commits existentes de [002-B](PROMPT-002-B-REUTILIZACION.md), además de las fuentes oficiales de los siete candidatos. El mantenimiento observado en la inspección de 002-B corresponde a sus commits fijados. Para las bibliotecas nuevas se comprueba disponibilidad de documentación, distribución y licencias en el momento de la revisión, sin atribuir una evaluación de mantenimiento a largo plazo.

| Alternativa | Licencia y arquitectura | Compatibilidad y decisión |
|---|---|---|
| [Leiden Paper Map](https://github.com/jpbascur/leiden-paper-map), 326dc33 | MIT, HTML/JavaScript, CSV, deck.gl 8.9.36, d3-dsv. Pipeline UMAP independiente. Ejemplo original local y adaptación de 002-B. | Reutilizar patrón de datos X/Y y renderizado por capas. Su visor completo no se incorpora; el producto necesita React, API, selección y biblioteca existentes. |
| [Headstart](https://github.com/OpenKnowledgeMaps/Headstart), 167c9fa | LICENSE MIT; manifiesto ISC, discrepancia registrada. React, Redux, D3 antiguo, JSON HAL, áreas. Ejemplo original local y adaptación verificados en 002-B. | Referencia para agrupación y panel contextual. Integración completa exige reemplazar servicios y duplicar UI; no se instala en el producto. |
| [deck.gl](https://github.com/visgl/deck.gl) | MIT, capas GPU y picking, vistas ortográfica y orbital. Versión 8.9.36 ya ejecutada en Leiden y ahora fijada como módulos core/layers del producto. La rama upstream dispone de documentación, ejemplos y versiones posteriores. | **Elegida**. Renderiza los mismos datos y coordenadas en 2D, 3D y subconjuntos, sin acoplar algoritmos al renderizador. |
| [Cosmograph](https://github.com/cosmograph-org) | La URL específica del encargo no fue accesible durante la comprobación; organización pública y [documentación de licencia](https://next.cosmograph.app/docs/citing-and-licensing/) disponibles. La licencia publicada para Cosmograph es CC BY-NC 4.0; [cosmosgl/graph](https://github.com/cosmosgl/graph) es un proyecto relacionado MIT. | GPU y layouts de gran escala atractivos. Licencia y cambios entre productos deben verificarse antes de una adopción. No instalado. |
| [3D Force Graph](https://github.com/vasturiano/3d-force-graph) | MIT, Three.js/WebGL con d3-force-3d o ngraph. Entrada nodos/enlaces; [distribución npm](https://www.npmjs.com/package/3d-force-graph) y ejemplos publicados. | Es viable para un grafo 3D, añade otro motor y distribución de fuerzas. Se prefirió OrbitView para preservar coordenadas y reducir dependencias. No instalado. |
| [Sigma.js](https://github.com/jacomyal/sigma.js) | MIT, WebGL para grafos 2D y dependencia Graphology; [documentación](https://www.sigmajs.org/). | Adecuada para grafos locales y muchos enlaces; el requisito 3D necesitaría otra capa. No instalada. |
| [Graphology](https://github.com/graphology/graphology) | MIT, grafo JS/TS, eventos y grafos dirigidos/no dirigidos, [biblioteca de algoritmos](https://graphology.github.io/). | Podría servir a un cliente autónomo; la estructura académica Python ya es necesaria para BFS y Dijkstra. Evita duplicar núcleo. No instalada. |

Instalación reproducible con `npm --prefix apps/web ci` y versiones lock. Solo se instalaron @deck.gl/core y @deck.gl/layers de los siete candidatos evaluados, con sus dependencias transitivas. npm informó 0 vulnerabilidades en ese momento. La versión 8 expone sus declaraciones TypeScript oficiales en los subpaths typed; `deck-8.d.ts` las reexporta para las rutas de importación estándar. Evaluar la migración a una versión moderna tras aprobación. Se conserva el [aviso MIT](../../experiments/licenses/deck-gl-MIT.txt) de la biblioteca en el inventario de licencias existente de experimentos.

### Mantenimiento observable y reejecución

La distribución npm mostraba deck.gl 9.4.2 como estable y 8.9.36 como última versión de la rama 8; Sigma 4.1.x tenía publicaciones recientes, 3D Force Graph 1.81.4 también; Graphology 0.26.0 llevaba aproximadamente dos años sin una nueva publicación del paquete base. Cosmograph 2.6.1 tenía publicación reciente y su distribución confirma la licencia no comercial. Los valores corresponden a las páginas consultadas, pueden variar y no implican que se hayan ejecutado todas las variantes. [deck.gl](https://www.npmjs.com/package/@deck.gl/core?activeTab=versions) · [Sigma](https://www.npmjs.com/package/sigma) · [3D Force Graph](https://www.npmjs.com/package/3d-force-graph) · [Graphology](https://www.npmjs.com/package/graphology) · [Cosmograph](https://www.npmjs.com/package/@cosmograph/cosmograph).

Se volvieron a inspeccionar viewer/app.js de Leiden y package.json de Headstart, además de sus commits locales. Se reejecutó Leiden con `node experiments/evaluate.mjs --leiden-only`: ejemplo original de 10 investigaciones, canvas presente (1006 ms), adaptación sintética de 24 (115 ms), selección DEMO-04, búsqueda, zoom y reset aprobados. [Original](../../experiments/runtime/leiden-004-evidence/leiden-original.png) · [Adaptación sintética](../../experiments/runtime/leiden-004-evidence/leiden-adaptado.png) · [JSON](../../experiments/runtime/leiden-004-evidence/candidate-results.json). Headstart conserva sus ejecuciones previas; no se repitió porque el coste de integración y dependencias ya estaban documentados. La integración real 2D y 3D ejecutada en el producto comprueba directamente deck.gl 8.9.36.
## Diseño y significado

Tema marfil de 003, navegación global Descubrir / Atlas / Biblioteca, controles compactos y filtros bajo demanda. El usuario puede abrir el mapa desde resultados y fichas, guardar investigaciones, filtrar su biblioteca y navegar por vecinos. En móvil la selección se desplaza a un panel inferior con contenido desplazable y la leyenda permite recorrer áreas. La lista es accesible por teclado y permanece disponible si el render falla. La ficha móvil tiene acción explícita de expandir/reducir y scroll propio.

- Color: área principal calculada por coincidencia de expresiones regulares con títulos y palabras clave. Gris indica ausencia de clasificación automática.
- Superficie: partición rectangular recursiva aproximadamente proporcional al número de investigaciones; bordes achaflanados y color tenue delimitan la pertenencia. El peso semántico entre documentos mueve posiciones solo dentro de su área.
- Distancia dentro de área: aproximación de distribución, no métrica calibrada de similitud. Entre áreas, la distancia obedece a la partición espacial.
- Punto: investigación. Tamaño inicial ligeramente creciente y acotado con su grado. Selección y vecinos usan tamaños de énfasis identificables.
- Conexiones: solo aparecen las cinco más fuertes de la investigación seleccionada; el inspector muestra pesos, títulos y términos coincidentes.
- Altura en 3D: ocho unidades por arista incidente en el grafo, no importancia académica. Guías verticales unen cada punto al plano. Se mantiene la geometría X/Y. Se conserva 2D como vista inicial para facilitar lectura y comparación.
- Títulos: etiquetas abreviadas en acercamiento y grafo local; detalle completo en panel. Se reducen etiquetas en pantallas pequeñas.

No se emplean citas, colaboraciones, dependencias académicas, resúmenes pendientes de revisión ni inferencias de relevancia institucional. Se mantienen las atribuciones, licencias y enlaces al repositorio en las fichas.

## Algoritmos

Ver [documentación técnica de 004](../algorithms/IMPLEMENTACION-004.md). La API calcula el grafo al iniciar, lo entrega en JSON bajo /api/atlas y el frontend solo interpreta el resultado. No requiere generar nuevos ficheros de datos.

## Reproducción y pruebas

Desde la raíz:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s apps/api/tests -v
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
node experiments/test-route.mjs
npm --prefix apps/web run build
node experiments/evaluate.mjs --leiden-only
node experiments/evaluate.mjs --atlas-only
node experiments/evaluate.mjs --product-only --product-004
```

No se realiza ninguna descarga de tesis ni conexión a fuentes científicas durante las pruebas del atlas. Las capturas corresponden al render vivo, no a imágenes generadas.

### Resultados efectivos

| Comprobación | Resultado |
|---|---|
| API, búsqueda, catálogo y grafo real | 10/10 pruebas unitarias e integración (incluye 4 nuevas de grafo) |
| Importador y normalización 001 | 8/8 |
| Ruta sintética previa 002-C | 4/4, conserva su propio conjunto de prueba |
| Compilación TypeScript/Vite | Correcta; dos avisos de empaquetado documentados abajo |
| Leiden original y adaptado | 2/2 fases de navegador aprobadas |
| Atlas real 004 | Aprobada la fase con 150 nodos; selección directa del punto por coordenadas, pan, zoom, reset, giro mediante arrastre y control, centrado en móvil, guardado, navegación por vecino, búsqueda de software y enlace desde resultados |
| WebGL desactivado | Aprobada la alternativa de lista de 150 documentos, incluida selección de ficha |
| Producto 003 | Regresión de búsqueda, autocompletado, filtros, ficha, copiar, compartir, biblioteca, responsive y recuperación de errores aprobada. [JSON](../../experiments/runtime/product-evidence-004/product-results.json) |
| Excepciones y consola de navegador | Última ejecución del atlas: cero excepciones y cero errores de consola |

Se probó escritorio 1440 × 920, tablet 820 × 1180 y móvil 390 × 844 en Edge headless. La prueba de picking calcula la posición en pantalla y emite una interacción de ratón real vía CDP, no abre solo un enlace. En móvil se validó centrado en el identificador esperado y expansión de la ficha. La transición respeta la preferencia de movimiento reducido. Se probaron nombres accesibles, búsqueda, lista y controles; queda pendiente la evaluación con lector de pantalla y gesto táctil físico.

### Mediciones locales

Último ensayo de navegador (22-12-2026, 06:26 UTC): **738 ms** desde inicio de espera hasta el lienzo y siete categorías/estados disponibles, **119 ms** desde selección de 3D hasta actualización de estado y dos callbacks de animación, **177 478 bytes** del objeto JSON del grafo serializado. Una ejecución previa aislada del núcleo tardó **0.141 s** en construir el grafo de 150; en otra ejecución inicial se midieron 0.304 s y durante pruebas concurrentes 12.921 s. El tiempo depende de carga del entorno, caché y renderer software. No equivale a FPS sostenidos, latencia de GPU física ni validación de miles de nodos.

La compilación de producción separa el chunk principal (265.93 kB, 82.70 kB gzip) del renderer cargado bajo demanda (502.13 kB, 147.73 kB gzip). Vite advierte del tamaño superior a 500 kB de este último y de un eval interno de @loaders.gl/worker-utils. El build ha terminado correctamente; revisar la migración de deck.gl tras aprobación.

### Incidencias resueltas durante el ensayo

- Las etiquetas iniciales se superponían y podían omitir diacríticos. Se configuró charset automático, grupos delimitados y etiquetas abreviadas según viewport.
- El primer ensayo de reset empleaba una expresión inválida con zoom negativo en el evaluador. Se corrigió la expresión; la prueba de reset pasó.
- La rotación inicialmente falló con un solo evento CDP de movimiento. Se verificó el modo del controlador y se añadió secuencia de arrastre multievento y control explícito de giro. Ambas interacciones pasaron.
- Una selección móvil podía quedar cerca del borde por actualización intermedia de la cámara. Se mantiene el destino de transición en React y se comprobó el centrado final. El panel inferior tiene estado expandible.
- Se conservan las evidencias de iteración fallida en la carpeta local; el JSON final corresponde a la ejecución completa aprobada.
## Árbol e inventario

```text
apps/
  api/
    app/
      algorithms.py  (orden estable del producto escalar)
      graph.py       (nuevo: grafo, agrupamiento y distribución)
      main.py        (endpoint y caché)
      models.py, repository.py
    tests/
      test_catalog.py
      test_atlas.py  (nuevo)
  web/
    package.json, package-lock.json  (dependencias)
    src/
      features/
        atlas/
          model.ts, AtlasRenderer.tsx, deck-8.d.ts  (nuevos)
        library/useLibrary.ts
      pages/
        Atlas.tsx, atlas.css         (vista candidata y estilos)
        Discover.tsx, ResearchDetail.tsx
        LibraryPage.tsx
      services/api.ts
      shared/ResearchRow.tsx
      main.tsx
data/local/               (fuente y proyección existentes, ignoradas)
docs/
  algorithms/IMPLEMENTACION-004.md   (nuevo)
  algorithms/IMPLEMENTACION-003.md   (enlace de continuidad)
  architecture/ARQUITECTURA.md        (integración)
  testing/EVALUACION.md               (validación)
  design/prototypes/                 (antecedentes preservados)
  research/PROMPT-004-ATLAS-INTERACTIVO.md
experiments/
  evaluate.mjs                        (validación de 004)
  README.md                           (comandos de prueba)
  upstream/                           (repositorios aislados)
  runtime/atlas-evidence/             (capturas y resultados locales)
scripts/import_unap.py
tests/test_import_unap.py
README.md
```

No se creó otro frontend, ni un repositorio remoto. Las rutas de ficha y biblioteca conservan sus identificadores persistentes. Los experimentos y datos anteriores permanecen como antecedentes.

## Decisiones pendientes

- Validación visual de la partición, colores, peso de áreas, densidad y representación de no clasificados.
- Validación con estudiantes, GPU física y dispositivos táctiles. SwiftShader y un viewport emulado no garantizan FPS ni ergonomía en equipos reales.
- Evaluar etiquetas/fichas en zoom extremo, distribución más avanzada y clasificación semántica una vez aprobada la exposición de campos.
- Revisar versiones modernas de deck.gl y estrategia de rendimiento para miles de investigaciones. Los 150 registros no certifican escalabilidad.
- Mantener la prueba 3D disponible y decidir si aporta valor frente a 2D. BFS/Dijkstra corresponden al PROMPT 005.



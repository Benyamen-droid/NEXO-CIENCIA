# Evaluación de software reutilizable

**Recomendación provisional:** monorepo propio, con dependencias abiertas y un adaptador de renderizado. La interfaz, las reglas de procedencia y los algoritmos académicos deben permanecer bajo control de NEXO. La comparación se basa en README, manifiestos y estructura pública, sin instalar ni ejecutar los candidatos.

| Candidato | Capacidad comprobada documentalmente | Adaptación necesaria | Dictamen |
|---|---|---|---|
| [Headstart](https://github.com/OpenKnowledgeMaps/Headstart) | Aplicación de mapas temáticos, ejemplos y backend; licencia raíz MIT | Nuevo conector UNA, normalización y evidencias; sustituir flujos de fuentes ajenas, añadir ficha, exploración contextual, navegación y laboratorio | Mejor candidato a fork temático, pero alto coste de adaptación |
| [VOSviewer Online](https://github.com/neesjanvaneck/VOSviewer-Online) | Visualización bibliométrica MIT y [componente React](https://github.com/neesjanvaneck/VOSviewer-Online/blob/master/README-component.md) | Convertir contrato NEXO a JSON de VOSviewer; integrar selección, filtros y accesibilidad | Evaluar como componente opcional, no como base completa |
| [React Force Graph](https://github.com/vasturiano/react-force-graph) | Componentes Canvas 2D y WebGL 3D, MIT | Adaptador de nodos y aristas, selección controlada, layout estable, alternativa textual | Primer candidato de renderizado local |
| [Cytoscape.js](https://github.com/cytoscape/cytoscape.js) | Visualización y análisis de redes 2D, MIT | Integración con React, layout, eventos, estilos y alternativa textual | Alternativa 2D si ofrece mejor control y menor coste en piloto |
| [Sigma.js](https://github.com/jacomyal/sigma.js) | Visualización 2D WebGL con Graphology, MIT | Adaptación de datos, layout y controles; fallback independiente | Evaluar si las mediciones muestran necesidad de más capacidad |

## Condiciones para decidir

Headstart ya contiene `vis/`, `server/`, `examples/`, documentación y pruebas. Su [manifiesto](https://github.com/OpenKnowledgeMaps/Headstart/blob/master/package.json) combina React, D3, jQuery y Bootstrap, y consigna ISC mientras [LICENSE](https://github.com/OpenKnowledgeMaps/Headstart/blob/master/LICENSE) indica MIT. Resolver esa discrepancia con el mantenedor y revisar archivos individuales antes de redistribuir. VOSviewer Online también requiere comprobar compatibilidad React, dependencias y tamaño de paquete con el [manifiesto del repositorio](https://github.com/neesjanvaneck/VOSviewer-Online/blob/master/package.json).

Un fork de Headstart reduce el esfuerzo de construir mapas temáticos, pero añade la adaptación de un producto entero. Un fork de VOSviewer aprovecha visualización bibliométrica, aunque todavía exige construir búsqueda, ingesta y colecciones. Usar módulos como dependencias evita incorporar la arquitectura y apariencia completas. No se presume que los otros productos propietarios ofrezcan código reutilizable.

## Mapeo si se aprueba un fork

| Responsabilidad NEXO | Headstart existente | VOSviewer Online existente | Modificación indispensable |
|---|---|---|---|
| Interfaz y canvas | vis/ | src/ | Identidad propia, filtro/lista sincronizada, evidencia y accesibilidad |
| Ingesta y servicios | server/preprocessing, server/services | Servicio NEXO nuevo | Adaptador UNA, deduplicación, trazabilidad, sanitización |
| Persistencia | server/storage | Servicio NEXO nuevo | Revisar esquema y migraciones antes de mover |
| Configuración de ejemplo | examples/ | data/ y config | Fixtures sintéticos y configuración sin credenciales |
| Pruebas y build | e2e, checks, tests_runners, manifiestos | workflows, manifiestos | Conservar lo existente, añadir cobertura de integración |

Mantener inicialmente directorios y lockfiles upstream; fijar un commit de referencia. Revisar imports, rutas, servicios y pruebas dependientes antes de cualquier movimiento. Primero sustituir conectores vía interfaz; después adaptar presentación y contratos; solo entonces considerar mover módulos con pruebas verdes. En ambos casos conservar avisos y atribuciones, inventariar dependencias transitivas, revisar licencias de fuentes y recursos.

## Piloto futuro

Comparar React Force Graph y Cytoscape con la misma fixture sintética, selección, aristas dirigidas/ponderadas, teclado mediante lista, expansión, layout persistente y móvil sin WebGL. Registrar tamaño de bundle, uso de memoria, latencia e interacciones. Incluir Sigma si el piloto es insuficiente. Adoptar una sola implementación inicial, sin instalar bibliotecas simultáneas en producción. Si el mapa temático requiere un motor especializado, comparar reutilización aislada de Headstart con el coste de un agregado simple. La elección definitiva y la licencia esperan aprobación.

## PROMPT 002 — Revisión de arquitectura y dependencias

Estado de mantenimiento y calidad se evalúan mediante señales observables (documentación, archivos de licencia, manifiestos, pruebas, historial y releases cuando están disponibles). No se auditó línea por línea ni se ejecutaron motores en esta fase. El rendimiento indicado es su estrategia de renderizado, no una medida local. Revisar versiones exactas, dependencias, vulnerabilidades y licencias transitivas al fijar lockfiles.

| Alternativa, evidencia | Licencia, mantenimiento y calidad | Dependencias, compatibilidad y rendimiento | Personalización y coste |
|---|---|---|---|
| [React Force Graph](https://github.com/vasturiano/react-force-graph) | MIT, README y API extensa con ejemplos. La página [releases](https://github.com/vasturiano/react-force-graph/releases) no publica releases de GitHub, verificar versiones npm y actividad antes de fijar | React; paquetes 2D Canvas, 3D Three/WebGL y simulación de fuerzas. Adecuado para subconjuntos acotados, medición pendiente | Hooks y representación de enlaces/nodos; integración rápida. Riesgo de acoplar estado a simulación. Preferido para piloto |
| [Sigma.js](https://www.sigmajs.org/) | MIT en [repositorio](https://github.com/jacomyal/sigma.js), documentación y ejemplos v4.1.3 visibles | WebGL 2D, Graphology, estilos declarativos y etiquetas por zoom. Orientado a grafos grandes según sus autores; requiere GPU | Buen control de escala visual, adaptar selección y ciclo de vida React. Sin 3D nativo; alternativa si el benchmark 2D lo requiere |
| [Graphology](https://github.com/graphology/graphology) | MIT, docs, changelog, módulos, lockfile y tipos. No se verificó fecha de último release | Estructura JS/TS para grafos simples, mixtos, dirigidos y paralelos. Biblioteca estándar de layouts y algoritmos; sin renderer. Compatibilidad directa con Sigma | Adaptador de vista o utilidades de comparación; no usar como sustituto del núcleo académico propio. Duplicar grafo en cliente genera memoria adicional |
| [Cytoscape.js](https://github.com/cytoscape/cytoscape.js) | MIT, documentación y pruebas Mocha declaradas. Señales de mantenimiento en repositorio, cadencia no medida | JS/TS, renderizado 2D y extensiones de layout; integración React manual o wrapper. Buen control de eventos y estilos, desempeño dependiente de densidad y efectos | Útil para heterogeneidad de aristas, alternativa 2D; evitar usar sus recorridos como implementación académica |
| [Three.js](https://github.com/mrdoob/three.js) | MIT, [documentación extensa](https://threejs.org/docs/), ejemplos y repositorio modular. Verificar versión concreta | Renderizador 3D de propósito general; cámaras ortográficas/perspectiva, geometrías, materiales. Requiere capacidad GPU para WebGL. Sin modelo de grafo ni layout por sí mismo | Alto control y alto coste de cámara, picking, layout y accesibilidad. Consumir mediante React Force Graph 3D inicialmente |
| [Headstart](https://github.com/OpenKnowledgeMaps/Headstart) | LICENSE MIT y manifiesto ISC discrepantes; documentación y pruebas E2E publicadas | React, D3, jQuery, Bootstrap, backend y proveedores de datos propios. Mapa temático 2D y consultas según integración. Sin 3D equivalente | Mejor fork temático disponible; reemplazar fuentes, semántica, estilo y núcleo exige esfuerzo considerable. Mantener mapeo anterior si se reconsidera |
| [Cosmos GL](https://github.com/cosmosgl/graph) | MIT según repositorio y [CITATION](https://github.com/cosmosgl/graph/blob/main/CITATION.cff); [releases](https://github.com/cosmosgl/graph/releases) visibles, v3.5.1 y notas de migración | WebGL/GPU, layouts y render; v3.5 documenta dependencias peer luma.gl y opción deck.gl. Capacidad del motor abierto se evalúa por separado de la aplicación comercial Cosmograph; no se da por garantizado 3D equivalente | Potente para mapas de gran densidad; coste de GPU, integración y cambios de APIs. Solo comparar si el volumen visible justifica un motor especializado |
| VOSviewer Online | MIT y [componente reutilizable](https://github.com/neesjanvaneck/VOSviewer-Online/blob/master/README-component.md), documentalmente revisado en 001 | React y JSON específico, 2D bibliométrico, revisar compatibilidad de versiones | Útil como referencia de leyenda o vista especializada; demasiado acoplado al modelo bibliométrico para la experiencia principal |

### Comparación explícita de estrategias

| Estrategia | Ventajas | Costes y riesgos | Decisión propuesta |
|---|---|---|---|
| Fork completo | Mapa temático y flujo existente, pruebas upstream | Integración profunda de UNAP, reescritura de identidad, dependencias y licencias, código ajeno que no evidencia algoritmos propios | Reservar para una prueba que demuestre ahorro real |
| Reutilización de componentes | Renderer especializado, interfaz y dominio NEXO controlados, integración gradual | Adaptadores, cambios de versión y pruebas de compatibilidad | **Recomendada.** React Force Graph 2D y 3D tras medir, con alternativa textual y renderer 3D perezoso |
| Desarrollo íntegro propio | Máximo control y evidencia académica | Mayor coste para cámara, picking, layout, accesibilidad, optimización GPU | Realizar por cuenta propia estructuras, búsqueda, similitud, reglas semánticas y servicios; no reinventar renderer final |

**Puerta de evaluación tras aprobar:** fixtures de 150, 1 000, 10 000 y 50 000 registros (síntesis claramente etiquetada excepto 150 locales ya autorizados), render visible separado del corpus. Comparar 30–50 y 150 nodos visibles y presupuestos de aristas equivalentes con renderer 2D, registrar P95 de selección y zoom, fps, tiempo de layout, memoria y tamaño de bundle, estado sin WebGL, teclado y fidelidad entre vista y contrato. Si Canvas 2D no satisface objetivos medidos, evaluar Sigma o Cosmos GL con esa misma fixture. Ninguna dependencia fue instalada ni medida durante el diseño.

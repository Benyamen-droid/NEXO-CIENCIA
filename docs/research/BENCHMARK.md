# Benchmark fundamentado de interfaces

**Método:** lectura de documentación pública, descripciones de interfaz y repositorios durante la sesión. «Documentado» significa descrito por la fuente; «adaptar» expresa nuestra propuesta. No se iniciaron sesiones en los productos, ejecutaron recorridos en sus aplicaciones ni realizaron pruebas comparativas de uso, accesibilidad o rendimiento. No hay puntuaciones numéricas de calidad sin evidencia.

## Comparación de las siete referencias

| Referencia y fuente | Entrada y navegación documentadas | Visualización e inspección | Búsqueda, filtros u organización | Patrón a adaptar y límite |
|---|---|---|---|---|
| [ResearchRabbit: lectura del mapa](https://learn.researchrabbit.ai/en/articles/17309356-how-to-read-the-citation-map-in-researchrabbit) | Documentos semilla; seleccionar para abrir detalles y explorar similares, referencias y citas | Ejes de fecha y citas, flechas de citación, zoom y recentrado | Colores de colecciones; control para ocultar conexiones | Semilla y expansión con contexto; explicar cada codificación. No trasladar ejes de citas cuando UNAP no provea esa información |
| [Open Knowledge Maps: FAQ](https://openknowledgemaps.org/faq) | Consulta temática y refinamiento hacia un subtema | Agrupación por metadatos y áreas temáticas | Selección de fuente y refinamiento de búsqueda; mapa limitado a 100 resultados según FAQ | Panorama por temas antes del detalle. Advertir que una muestra no equivale al corpus completo; posición central no significa importancia |
| [Litmaps: visualización](https://docs.litmaps.com/en/articles/9181490-use-and-edit-litmaps-visualization) | Explorar desde artículos, cambiar vista y volver al mapa guardado | Citas, mapa semántico, cocitación y coautoría; opción de mantener cronología | Ejes ajustables y disposición de recomendaciones | Selector de relación y tiempo con nombres explícitos. Algunas vistas son de pago en la documentación; son referencias funcionales, no componentes reutilizables |
| [Connected Papers: funcionamiento](https://www.connectedpapers.com/about) | Un trabajo de origen conduce a un conjunto contextual | Cercanía por similitud basada en cocitación y referencias compartidas; resalta ruta al origen | La página describe construcción contextual; no se verificó una batería de filtros avanzados | Vecindario compacto con camino de regreso. El grafo no representa necesariamente citas directas; la página inicial dependía de JS, se contrastó el texto oficial indexado |
| [VOSviewer Online: interfaz](https://app.vosviewer.com/docs/user-interface/) | Panel principal con controles separados e información contextual | Leyenda de tamaño/color, zoom e información del elemento | Búsqueda de elemento y ajustes de layout y agrupación | Separar grafo, leyenda e inspector; simplificar controles iniciales. Evaluación de la versión Online, sin equipararla al programa de escritorio |
| [Obsidian: Graph view](https://obsidian.md/help/Plugins/Graph%2Bview) | Grafo global de notas y grafo local de la nota activa | Profundidad local ajustable; controles de nodos, enlaces y fuerzas | Filtros del grafo y ajustes de visualización | Alcance local de 1–3 saltos y regreso al origen. Sus enlaces entre notas son explícitos; no equivalen a citas o similitud científica |
| [Semantic Scholar: FAQ](https://webflow.semanticscholar.org/faq), [tutoriales](https://webflow.semanticscholar.org/product/tutorials) | Búsqueda, ficha y guardado en Library | Lectura bibliográfica antes de explorar relaciones | Orden por relevancia, recencia y métricas de citas; carpetas y exportación | Lista legible, orden visible y guardado reversible. Diseñar facetas UNAP propias; no asumir las mismas métricas ni prometer sus funciones de cuenta |

## Qué combinar

| Problema de NEXO | Patrón seleccionado | Decisión propuesta | Coste o riesgo |
|---|---|---|---|
| Encontrar una tesis conocida | Búsqueda bibliográfica y lista | Campo principal; facetas por escuela, año, tipo, autor y materia, solo cuando haya datos | Metadatos incompletos y variantes de nombres |
| Orientarse en un tema | Mapa de áreas | Agregados con etiquetas y lista sincronizada | Los temas calculados necesitan explicación y revisión |
| Descubrir investigaciones relacionadas | Grafo contextual | Seleccionar semilla, elegir relación y expandir bajo presupuesto | Similitud textual puede favorecer vocabulario frecuente |
| Seguir evolución temporal | Cronología opcional | Histograma por año que filtra lista y mapa; aclarar fecha utilizada | Fecha de depósito y publicación pueden diferir |
| Entender una arista | Leyenda e inspector | Mostrar tipo, dirección, evidencia o algoritmo | No dibujar relaciones sin soporte |
| Volver sin perder trabajo | Grafo local y colecciones | Historial de selección y expansión; estado de consulta persistente | Evitar URL enorme o que incluya notas privadas |

## Cuatro vistas con responsabilidades distintas

- **Lista:** lectura, comparación de metadatos y acceso con teclado; entrada por defecto de resultados, especialmente móvil.
- **Mapa temático:** agregados de la búsqueda o escuela; muestra tamaño del subconjunto y método de agrupación. No posiciona todas las tesis a la vez.
- **Grafo contextual:** relaciones de una semilla; semántica y presupuesto de expansión visibles. Cambiar el renderer no cambia las relaciones.
- **Cronología:** distribución de registros indexados por fecha válida; sin atribuir impacto o totalidad institucional a un conteo local.

La propuesta original combina estas responsabilidades en un atlas con búsqueda persistente, ruta de exploración y un inspector de evidencia. No replica marcas, iconografía distintiva, textos, pantallas ni composición exacta de un producto. La mejora visual se buscará con jerarquía tipográfica, espacio y coherencia; su éxito se comprobará con tareas de uso, no con esta comparación documental.

## Límites y actualización

Las capacidades y suscripciones pueden cambiar. No se evaluaron todos los menús ni dispositivos. Las páginas de VOSviewer y Connected Papers devolvieron extracción inicial incompleta; sus descripciones se contrastaron con resultados oficiales indexados. Se sustituyó el enlace de desarrollo de Semantic Scholar del insumo por sus páginas públicas. Antes de diseñar alta fidelidad conviene hacer una revisión visual interactiva de las funciones elegidas y una prueba de comprensión de las relaciones con usuarios de UNA Puno.

## PROMPT 002 — Profundización visual y organizativa

Se añade la comparación de composición y navegación de ocho referencias, con énfasis en la transferencia de patrones funcionales. El benchmark anterior permanece como antecedente. Fuentes consultadas en esta fase y en la auditoría previa; revisión documental, sin pruebas de usabilidad comparativas.

| Referencia | Patrón valioso | Aplicación NEXO y criterio de éxito |
|---|---|---|
| [ResearchRabbit](https://learn.researchrabbit.ai/en/articles/17309356-how-to-read-the-citation-map-in-researchrabbit) | Exploración desde una semilla, distinción espacial de recomendaciones, selección y colección | Inspector persistente y regreso a semilla; el usuario puede explicar por qué apareció un vínculo |
| [Connected Papers](https://www.connectedpapers.com/about) | Vecindario acotado y disposición por similitud; ruta visual a la semilla | Concentrar la atención en relaciones inmediatas y evitar que se interpreten como citas |
| [Open Knowledge Maps](https://openknowledgemaps.org/faq) | Áreas temáticas con etiquetas y transición panorama → documentos | Atlas agregado con conteo y método visibles, selección que filtra lista |
| [Obsidian Graph View](https://obsidian.md/help/Plugins/Graph%2Bview) | División global/local, profundidad y ajustes de legibilidad | Profundidad y presupuesto explícitos; información alternativa textual |
| [Cosmograph](https://next.cosmograph.app/docs-app/) | Área de visualización prioritaria, selección, filtros, cronología y controles 3D | Canvas espacioso, ajustes secundarios plegables, órbita voluntaria, timeline sincronizado; nunca requerir GPU para leer |
| [VOSviewer Online](https://app.vosviewer.com/docs/user-interface/) | Leyenda, controles y caja informativa diferenciados | Leyenda alcanzable y codificación explícita, tamaño por conteo solo en agregados |
| [Linear](https://linear.app/docs/creating-issues), [favoritos](https://linear.app/docs/favorites) | Navegación por contexto, acciones de selección, teclado y favoritos | Atajos opcionales y guardado contextual, foco y regreso; ningún tablero de tareas ni diseño replicado |
| [GitHub Primer](https://primer.style/product/) | Tokens por rol, composición adaptable, tipografía e iconografía consistente | Sistema de estados de foco, contraste y componentes accesibles; espacios y bordes comunes a todas las pantallas |

**Síntesis de composición.** La dirección cartográfica separa navegación principal de lienzo e inspector, con superficies oscuras y un acento de selección. La editorial utiliza navegación superior en escritorio y mayor jerarquía tipográfica, con espacios de lectura y líneas discretas. Ambas enfatizan el universo, lista y atlas conectados. La decisión visual se tomará revisando los prototipos de la fase 002, con prueba posterior de comprensión y tareas. No se copiaron recursos gráficos, marcas ni identidades de las referencias.

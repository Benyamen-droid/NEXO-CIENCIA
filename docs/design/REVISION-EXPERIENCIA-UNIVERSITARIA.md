# Revisión de la interfaz universitaria

La interfaz del Atlas anterior mostraba una investigación central de forma inmediata, repetía la misma fotografía en casi todos sus vecinos, duplicaba el acceso a búsqueda y biblioteca, y presentaba controles y textos del experimento histórico en la pantalla principal.

## Fundamentos

| Fuente | Patrón evaluado | Aplicación en NEXO CIENCIA |
| --- | --- | --- |
| [Nielsen Norman Group, heurísticas de usabilidad](https://www.nngroup.com/articles/ten-usability-heuristics/) y [divulgación progresiva](https://www.nngroup.com/articles/progressive-disclosure/) | Prioridad visual, ayuda contextual, controles según la tarea, reconocimiento de opciones. | Se concentra la exploración en áreas, búsqueda, filtros, conexiones entre escuelas y rutas; se retiran accesos repetidos y el texto experimental permanente. |
| [Open Knowledge Maps, eLife](https://elifesciences.org/labs/ef274c83/open-knowledge-maps-a-visual-interface-to-the-world-s-scientific-knowledge) | Visión inicial de agrupaciones científicas, selección de temas, zoom y filtros. | La entrada presenta las áreas de agrupación del catálogo con conteos reales; la selección abre las investigaciones del área y después la red. |
| [Connected Papers, descripción del producto](https://www.connectedpapers.com/about) | Red local centrada en una investigación y relaciones visuales seleccionables. | Las fichas de vecinos destacan título, escuela y año; la fotografía se reserva para el documento central y su detalle. La similitud sigue siendo temática, calculada a partir del corpus institucional. |
| [ResearchRabbit, guía de uso](https://www.researchrabbit.ai/articles/guide-to-using-researchrabbit) | Exploración de relaciones y organización de lecturas en una biblioteca. | Guardados y colecciones se consultan desde Biblioteca; las acciones contextuales permanecen en las fichas. |
| [Distill, interacción y detalle a demanda](https://distill.pub/2020/communicating-with-interactive-articles/) | Panorama primero y detalles cuando se solicitan. | La red se abre tras elegir un documento y permite continuar una exploración existente. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Foco perceptible, controles identificables y tamaños de objetivo. | Botones con etiquetas accesibles, foco visible en los escudos enlazados y ajustes de navegación móvil. |

## Identidad

Se conservan el símbolo NEXO y la paleta del espacio científico. La cabecera integra ambos escudos institucionales enlazados a sus portales; la aplicación mantiene explícitamente su carácter académico independiente. Las [fuentes y licencias de las imágenes](../../apps/web/public/institution/credits.html) identifican las 14 fotografías temáticas reales y los dos escudos oficiales.

## Flujo principal

1. Seleccionar un área del conocimiento o iniciar búsqueda.
2. Elegir una investigación y explorar vínculos temáticos.
3. Ver detalles a demanda o comparar rutas BFS y Dijkstra.
4. Guardar investigaciones y rutas en Biblioteca.

La página Descubrir concentra la búsqueda documental, la paginación y los filtros; el Atlas ofrece la exploración temática y el grafo. Las imágenes generadas y los prototipos anteriores se conservan como antecedentes históricos.

## Ajuste de navegación posterior

La primera vista de un documento pasa a ser una ficha de lectura con título completo, escuela, acciones y lista de conexiones explicadas. El estudiante puede filtrar conexiones entre escuelas y acceder al mapa cuando quiere explorar visualmente. El mapa muestra porcentajes de similitud y agrupa expansión, fijación y guardado bajo una acción contextual por nodo. La misma red y los algoritmos de rutas siguen disponibles. La paleta clara del catálogo se extiende al Atlas para que ambas vistas compartan jerarquías y contraste.

# Atlas científico NEXO CIENCIA

La experiencia propuesta empieza con una pregunta bibliográfica y permite investigar mediante una lista, un mapa de agrupaciones y relaciones contextualizadas. Su identidad utiliza fondos profundos, tipografía sobria y acentos minerales inspirados en el entorno altiplánico. La información tiene prioridad sobre el ornamento. En lectura extensa, ofrecer tema claro.

## Wireframes de revisión

![Escritorio](wireframes-escritorio.svg)

![Móvil](wireframes-movil.svg)

Diagramas estáticos con elementos abstractos y rótulos de interfaz. La posición de nodos es ilustrativa. No representan tesis, relaciones ni conteos reales.

## Sistema visual propuesto

| Token | Oscuro | Claro |
|---|---|---|
| Fondo | #0B1220 | #F6F8FB |
| Superficie | #121C2E | #FFFFFF |
| Separación decorativa | #25344B | #D7DFEA |
| Texto principal | #F0F5FA | #18243A |
| Texto secundario | #9AAAC0 | #475569 |
| Acción y foco | #5EEAD4 | #0F766E |
| Información | #7CA9FF | #1D4ED8 |
| Contorno interactivo | #718096 | #64748B |
| Categorías | #C4B5FD, #FBBF24, #F9A8D4 | #6D28D9, #92400E, #9D174D |

- Inter local si se verifica su licencia o fuentes sans-serif del sistema. Títulos 24–32 px, subtítulos 18–20 px, cuerpo 16 px, metadatos 14 px. Interlineado mínimo propuesto 1.5 en lectura.
- Retícula de 4/8 px; padding 16–24 px; espacio entre grupos 24–32 px. Bordes redondeados 8 px. Botones primarios sólidos con texto oscuro en modo oscuro y blanco en modo claro. Acentos limitados a interacción e información.
- Componentes: buscador, facetas con chips, selector de vista, lista de registros, ficha, control de profundidad, leyenda, mini historial, indicadores de estado, botones guardar/ver origen. Símbolos redundantes con texto.
- Cabecera adaptable; escritorio desde 1024 px con inspector de 320–380 px y filtros plegables. Entre 768–1023 px el inspector se superpone al canvas con cierre explícito y foco gestionado. Móvil desde 320 px muestra lista y panel inferior; botones objetivo de 44 × 44 px, filtros de pantalla completa cuando sea necesario.

## Navegación

| Pantalla | Propósito / acciones |
|---|---|
| Descubrir | Campo de consulta, temas, escuelas y periodos; cobertura y enlace a metodología |
| Resultados | Buscar, ordenar, filtrar por carrera/año/tipo/autor/tema; lista paginada, atlas temático y cronología sincronizados |
| Explorador | Semilla, relación activa, profundidad, expansión limitada, selección y restauración, zoom, centrar, pausa, lista vinculada; 3D opcional |
| Ficha | Metadatos, resumen permitido, fuente y licencia, razones de recomendación, guardar, abrir original |
| Escuelas y tendencias | Filtros y agrupaciones verificables; ver registros de un grupo o año |
| Mi investigación | Crear colección local, guardar/quitar, notas propias, exportación bibliográfica como opción futura |
| Laboratorio | Escenarios sintéticos identificados, BFS, DFS, índice invertido, TF-IDF/coseno, top-k y complejidad |
| Acerca de / Datos | Alcance UNA Puno, cobertura, fecha, procedencia, metodología, límites y atribuciones |

El escritorio mantiene navegación ligera y un workspace amplio. Móvil ofrece Descubrir, Explorar y Guardados; otras secciones están en menú accesible. No hay requisito de registro o sincronización para el corte inicial.

## Flujos principales

1. **Buscar** → ajustar facetas → revisar una lista → seleccionar ficha → abrir fuente original o explorar relaciones. La vuelta restaura consulta, facetas, posición de lista y selección; la URL conserva parámetros públicos y el estado temporal vive en la sesión.
2. **Explorar** → seleccionar semilla → elegir similitud/citas/autoría según disponibilidad → solicitar vecinos → inspeccionar arista o investigación → fijar nueva semilla o retroceder. Mostrar presupuesto, profundidad y relaciones omitidas por filtro. Una selección actualiza inspector y lista.
3. **Descubrir tema** → elegir una escuela o consulta → leer mapa agregado → seleccionar tema → revisar subconjunto → abrir investigación → explorar grafo local. La cronología filtra el mismo corpus con fecha de publicación; años desconocidos se indican aparte.
4. **Guardar** → elegir/crear colección → confirmar estado → volver a la búsqueda o consultar guardados; quitar con opción de deshacer. Notas y colecciones locales tienen controles de eliminación, y no viajan en la URL.
5. **Laboratorio** → elegir dataset sintético y algoritmo → ejecutar paso a paso → inspeccionar estructuras, resultados y métrica → restablecer. Separado de la búsqueda normal.

## Gramática del grafo

| Elemento | Representación | Interpretación |
|---|---|---|
| Investigación | Círculo con etiqueta al seleccionar | Registro identificable por ID |
| Agregado temático/escuela/año | Polígono o burbuja etiquetada | Conteo del subconjunto indexado |
| Cita verificada | Línea continua con punta | Del documento citante al citado; origen disponible |
| Similitud | Línea discontinua, etiqueta numérica disponible | Puntuación TF-IDF/coseno, método, versión y términos destacados |
| Autoría/asesoría | Línea punteada con etiqueta de rol y nodo persona distinto si se necesita | Asociación documentada, sin unir homónimos por nombre |
| Selección | Halo y título en inspector | Énfasis de navegación |

En el mapa agregado el tamaño se vincula a conteo y se etiqueta. En grafo local el tamaño de investigaciones es uniforme inicialmente para no sugerir impacto. El layout 2D/3D es una disposición visual. Si los campos no permiten computar una relación, mostrar el motivo; si existen metadatos pero cero vínculos verificables, explicar que se trata de cobertura disponible. Separar resultados de cada tipo y permitir vista combinada explícita con leyenda.

## Estados obligatorios

| Situación | Respuesta |
|---|---|
| Inicial | Sugerir búsqueda o temas sin cifras ficticias |
| Cargando | Esqueleto de lista, texto de progreso, cancelar petición supersedida |
| Sin resultados | Mantener consulta, sugerir retirar filtros |
| Error | Descripción y reintento, conservar contexto |
| Datos parciales | Marcar campos ausentes, cobertura y relaciones disponibles |
| Sin conexión | Mostrar estado, conservar colección y últimos datos si existe caché |
| WebGL no disponible | Lista o Canvas 2D, mantener filtros y ficha |
| Selección | Resaltar con texto y forma; foco visible y retorno lógico |

Los avisos de carga y resultados se comunican mediante región viva. Lista semántica y controles accesibles ofrecen el mismo conjunto de datos; el canvas puede ser auxiliar con descripción. Controles de zoom sin arrastre, teclado, pausa, preferencia de movimiento reducido y contraste se prueban conforme a [WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). El objetivo visual y la comprensión del grafo requieren pruebas de usuarios.

## PROMPT 002 — Dos direcciones de alta fidelidad

El usuario solicitó sustituir el aspecto de los wireframes de 001, conservando sus flujos. Los diseños se materializan en [un prototipo HTML/CSS/JS autónomo](prototypes/index.html), con datos sintéticos visibles, sin extracción de registros reales. Las únicas cifras reales utilizadas son agregados verificados en 001 (150 registros, periodo 2010–2026 y alcance UNA).

| A · Cartográfica | B · Editorial |
|---|---|
| ![Inicio cartográfico oscuro](prototypes/capturas/cartografica-inicio.png) | ![Inicio editorial claro](prototypes/capturas/editorial-inicio.png) |
| Navegación lateral persistente, superficies azul pizarra, acento jade, tipografía sans de alto contraste. Atlas e inspector como espacio de trabajo prioritario. | Menú superior, papel mineral cálido, verde profundo y acentos tierra, títulos Georgia, reglas finas y composición de lectura. Conserva el universo central. |
| ![Universo cartográfico](prototypes/capturas/cartografica-universo.png) | ![Universo editorial](prototypes/capturas/editorial-universo.png) |
| ![Móvil cartográfico](prototypes/capturas/cartografica-movil-inicio.png) | ![Móvil editorial](prototypes/capturas/editorial-movil-inicio.png) |

Recomendación de diseño para revisión: A como base del atlas por su navegación persistente y énfasis en el territorio visual. B satisface mejor la orientación editorial y la lectura extensa. La elección es del usuario. Cada dirección dispone de modo claro y oscuro coordinado; ambos cambian desde el botón de tema.

### Sistema de diseño actualizado

| Rol de token | A oscuro | A claro | B claro | B oscuro |
|---|---|---|---|---|
| Fondo | #101820 | #F4F6F6 | #F5F2EB | #1C211E |
| Panel | #151F29 | #FFFFFF | #FDFBF7 | #252D28 |
| Superficie | #1C2935 | #E9EFEE | #EDE8DC | #303A32 |
| Borde | #30404E | #C7D3D1 | #D6CEBF | #454E45 |
| Texto | #EDF2F2 | #172834 | #242F29 | #F1EDE4 |
| Muted | #A6B4BF | #4D626D | #56635B | #B1B9AE |
| Acción/foco | #7EE0C3 | #18745E | #204F43 | #B8D8AB |
| Texto en acción | #102F28 | #FFFFFF | #FFFFFF | #213421 |
| Secundario | #A9A4FA | #6557A5 | #814E38 | #F1B59B |
| Tercero | #EAB978 | #987021 | #987021 | #E5BF7B |

Fuentes del sistema Segoe UI/Arial y Georgia en la dirección editorial; sin descarga de tipografías. Se plantea evaluación posterior de Inter o equivalente local con licencia. Títulos 38–64 px en escritorio y 32–43 px en móvil, cuerpo 14–16 px (textos de lectura 15–16), controles 40–49 px, móvil objetivo 44 px. Espaciado por escala 4, 8, 12, 16, 24, 32 y 48 px. Borde de panel discreto, redondeo A 7–9 px, B 3 px. Foco visible y preferencia reduced-motion en CSS. Acentos de categoría en círculos acompañados de etiquetas y leyenda; las aristas discontinuas son similitud ilustrativa. La selección utiliza halo, etiqueta y lista. Bordes decorativos no son el único indicador de control en implementación definitiva; validar contraste no textual.

### Interacciones y arquitectura del prototipo

Navegación por hash local, acciones de búsqueda y filtro sobre seis registros sintéticos, orden y guardado en sesión, ficha, atlas con selección, perfiles ficticios, cronología sintética, control 2D / 3D, zoom, centrar, giro, profundidad y expansión visual, inspector y lista de nodos, móvil con menú. En 3D el canvas proyecta coordenadas tridimensionales ilustrativas con giro manual; no es el renderizador WebGL definitivo. Las posiciones, aristas y puntuaciones aún no provienen del motor académico. El prototipo se abre directamente, sin servidores ni dependencias.

### Galería de pantallas

| Pantalla | A Cartográfica | B Editorial |
|---|---|---|
| Inicio | [PNG](prototypes/capturas/cartografica-inicio.png) | [PNG](prototypes/capturas/editorial-inicio.png) |
| Buscador | [PNG](prototypes/capturas/cartografica-buscar.png) | [PNG](prototypes/capturas/editorial-buscar.png) |
| Resultados | [PNG](prototypes/capturas/cartografica-resultados.png) | [PNG](prototypes/capturas/editorial-resultados.png) |
| Universo 2D | [PNG](prototypes/capturas/cartografica-universo.png) | [PNG](prototypes/capturas/editorial-universo.png) |
| Universo 3D | [PNG](prototypes/capturas/cartografica-universo-3d.png) | [PNG](prototypes/capturas/editorial-universo-3d.png) |
| Atlas | [PNG](prototypes/capturas/cartografica-atlas.png) | [PNG](prototypes/capturas/editorial-atlas.png) |
| Detalle | [PNG](prototypes/capturas/cartografica-ficha.png) | [PNG](prototypes/capturas/editorial-ficha.png) |
| Autores | [PNG](prototypes/capturas/cartografica-autores.png) | [PNG](prototypes/capturas/editorial-autores.png) |
| Evolución | [PNG](prototypes/capturas/cartografica-tiempo.png) | [PNG](prototypes/capturas/editorial-tiempo.png) |
| Guardados | [PNG](prototypes/capturas/cartografica-guardados.png) | [PNG](prototypes/capturas/editorial-guardados.png) |
| Móvil inicio | [PNG](prototypes/capturas/cartografica-movil-inicio.png) | [PNG](prototypes/capturas/editorial-movil-inicio.png) |
| Móvil universo | [PNG](prototypes/capturas/cartografica-movil-universo.png) | [PNG](prototypes/capturas/editorial-movil-universo.png) |
| Móvil resultados | [PNG](prototypes/capturas/cartografica-movil-resultados.png) | [PNG](prototypes/capturas/editorial-movil-resultados.png) |
| Tema alternativo | [A claro](prototypes/capturas/cartografica-tema-alternativo.png) | [B oscuro](prototypes/capturas/editorial-tema-alternativo.png) |

Capturas rasterizadas por Edge local, 1440 × 1000 en escritorio, 390 px de ancho y página completa en móvil. Las vistas largas tienen desplazamiento. Capturas y prototipo son propuestas para revisión, no frontend definitivo.

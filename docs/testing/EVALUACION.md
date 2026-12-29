# Riesgos y plan de validación

## Presupuestos iniciales a medir

| Área | Objetivo provisional | Estrategia |
|---|---|---|
| Corpus | Escenarios sintéticos 1k, 10k y 50k registros | Benchmark reproducible, separar volumen almacenado y visible |
| Búsqueda | P95 API local < 500 ms para consultas representativas | Índice invertido, facetas indexadas, paginación cursor, consultas parametrizadas |
| Grafo | 30–50 nodos iniciales, 3 saltos máximo y 150 visibles como techo provisional | BFS acotado, top-k, presupuesto conjunto de nodos/aristas, deduplicación y cursor |
| Mapa global | Agregados, carga progresiva y drilldown | Agregar por escuela/año/tema, precomputar agregados, etiquetas bajo zoom |
| Interacción | 30 fps o más durante pan/zoom en equipo de referencia; preferible 60 fps | Render Canvas 2D, limitar etiquetas/aristas, pausar simulación estable, trabajador para layout costoso |
| Datos | Respuestas de grafo inicial < 250 KB comprimidos como objetivo | Devolver identificadores y metadatos resumidos; pedir ficha en detalle |
| Móvil | Lista fluida en 320 px, 2D opcional | Lazy loading de renderer, lista paginada, activar 3D por intención y capacidad |

Valores de diseño, sujetos a medición, con dispositivo, navegador, latencias y memoria anotados. Cancelar solicitudes obsoletas; debounce de búsqueda; permitir expandir por lotes y mostrar si se recortó el grafo. Cachear resultados por consulta normalizada, filtro y generación del índice. Recalcular solo cambios detectados en nuevas cosechas; evitar comparar todos contra todos mediante candidatos del índice invertido, vectores dispersos y top-k acotado. No inferir un vínculo cuando faltan citas o identidad. Las pruebas de calidad de recomendaciones deben incluir relevancia manual y explicabilidad.

## Riesgos

| Prioridad | Riesgo | Mitigación / decisión |
|---|---|---|
| Alta | PROMPT 001 ausente e idioma exigido desconocido | Contrastar alcance y rúbrica antes de elegir motor |
| Alta | Campos UNAP incompletos, cobertura desigual | Inspección de muestra autorizada y métricas por campo, año y escuela |
| Alta | Reutilización de datos/PII | Verificar condiciones, atribución por registro, lista de campos permitidos, impedir exposición de DNI/pasaporte |
| Alta | Confundir similitud y cita | Tipo obligatorio, evidencia, leyenda, explicaciones, pruebas de comprensión |
| Alta | Sobrecarga visual y latencia | Agregar, acotar, seleccionar renderer con benchmark |
| Media | Homónimos, duplicados, multilingüismo | Identificadores persistentes, revisión de conflictos, tokenización según idioma |
| Media | Dependencias y licencias de fork | Inventario transitivo, lockfile, avisos y evaluación de seguridad y mantenimiento |
| Media | Sesgos TF-IDF por metadatos incompletos | Mostrar cobertura, calibrar con muestra y evaluar pertinencia |
| Media | Accesibilidad de canvas y gestos | Lista de relaciones, controles teclado, foco, contraste, reduced motion, zoom y navegación sin drag |
| Media | Pérdida de colecciones locales | Persistencia explícita y posterior estrategia de exportación, sin prometer sincronización |

## Pruebas futuras de aceptación

1. Comprobar búsqueda por título/autor/asesor, facetas, orden, ausencia de resultados y retorno conservando estado.
2. En fixture etiquetada, verificar enlaces dirigidos y puntuaciones, ciclos, homónimos, BFS/DFS con orden esperado, profundidad/límites, índice y top-k con empates. Probar consultas canceladas, paginación y datos parciales.
3. Verificar cada tipo de relación con evidencia o algoritmo/versionado. Confirmar que no se mezclan las métricas ni se generan citas ficticias.
4. Comprobar escritorio 1440 y 1024, tablet y móvil 390/320 con teclado, zoom al 200 %, escala de fuente, lector de pantalla, foco, contraste, objetivo táctil, movimiento reducido y ausencia de WebGL. Ejecutar axe y revisión manual; WCAG 2.2 AA incluye criterios más allá del contraste. [Tamaño mínimo de objetivos](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
5. Medir las tres escalas sintéticas con perfiles frío/caliente y red limitada, P50/P95, fps, memoria, tiempos de carga. Registrar dispositivo, navegador, versiones, cantidad de repeticiones, trazas y fallos.
6. Prueba de tareas con estudiantes/investigadores: encontrar un trabajo conocido, aplicar faceta, distinguir cita/similitud, guardar y volver. Obtener consentimiento y documentar hallazgos sin PII. Evaluar legibilidad y éxito, no suponer superioridad visual.
7. Confirmar cobertura de README, reproducibilidad, lockfiles, datos fuera de Git, origen y política de licencia. Revisar sanitización y errores sin datos sensibles.

## Estado de evidencia

Se ejecutó inventario Git, lectura del documento, consulta de documentación pública, repositorios, licencias raíz y política de UNAP. No se ejecutó un producto de referencia, benchmark de rendimiento, importación OAI, pruebas de usuarios, aplicación ni auditoría de dependencias transitivas. Los wireframes son esquemas estáticos y su validación de archivos se registra en la entrega. La implementación requiere aprobación del diseño y arquitectura y confirmar el texto de PROMPT 001.

## Comprobaciones documentales ejecutadas

- Se validaron todas las referencias relativas de los documentos Markdown y la sintaxis XML de ambos SVG mediante Python. Los tamaños declarados son 1300 × 850 y 1000 × 690. No se realizó una inspección visual en navegador.
- Se calculó el contraste de pares seleccionados mediante luminancia relativa sRGB. Resultado, texto principal sobre superficie oscura 15.55:1, secundario 7.22:1 y acción oscura 12.66:1. En claro, principal 15.53:1, secundario 7.58:1 y acción 5.47:1. Información 7.29:1 en oscuro y 6.30:1 en claro. Contorno interactivo sobre superficie 4.25:1 y 4.76:1. Estas combinaciones superan los umbrales propuestos de 4.5:1 para texto normal y 3:1 para contorno interactivo, respectivamente. No se han evaluado todos los estados o combinaciones ni una implementación final.
- El inventario final mostró nueve archivos nuevos de documentación y diagramas, con contenido, sin archivos de aplicación ni cambios versionados previos. 

## PROMPT 002 — Calidad, privacidad y pruebas pendientes

### Once licencias individuales no informadas

El piloto 001 reportó 11/150 con dc.rights.uri ausente. Mantener null y mostrar «Licencia de la obra no informada». No inferir acceso libre a partir de CC BY-NC-SA de metadatos. El enlace al original puede presentarse tras revisar condiciones y procedencia; no ofrecer copia del PDF o extractos hasta aclarar condiciones de la obra. Registrar ID, fecha de revisión, fuente de evidencia y estado de derechos en un control local, sin importar archivos adicionales. La licencia del código se elige separadamente. [Política UNAP](https://repositorio.unap.edu.pe/bitstreams/4b5f752d-2bb0-4a71-9357-fab85611268d/download).

### Procedimiento de revisión semántica

1. Inventariar los 150 identificadores existentes sin mostrar títulos, nombres ni resúmenes en logs. Mantener copia original sanitizada en data/local y hash de revisión por registro.
2. Dos niveles: detectar patrones de identificación/contacto (DNI, pasaporte, correo, teléfonos, domicilios, URLs con credenciales o claves), y revisión humana del significado (pacientes, menores, diagnósticos, personas identificadas, ubicaciones domiciliarias, datos sensibles o de terceros).
3. Revisar título, etiquetas, autores/asesores, resumen y licencia en contexto. Mantener únicamente información bibliográfica necesaria; no asumir que un dato público es automáticamente apropiado para mostrar.
4. Registrar estado por ID y campo: pendiente, aprobado para metadatos, resumen omitido, resumen redactado, requiere aclaración. Registrar motivo codificado y responsable/fecha, sin copiar el contenido sensible en el informe. Separar licencia de metadatos, licencia individual y permiso de exposición de cada campo.
5. Crear una representación de exposición permitida, con versiones y revisión independiente de cualquier redacción compleja. Si hay dudas, omitir resumen y explicar disponibilidad parcial. Las consultas y el algoritmo usarán solo campos autorizados para su finalidad.
6. Verificar por pruebas de allowlist, revisión de output/API, accesos a archivos y exclusión Git; validar que notas privadas y hashes de revisión no se publican. No dar por completada la revisión sin evidencia.

En 002 se usaron solo agregados ya verificados del piloto y contenido estrictamente sintético. No se amplió la importación ni se revisaron individualmente los 150 resúmenes. Pendientes: revisión semántica y derechos de los once casos antes de exponer resúmenes o contenido de las obras.

### Riesgos específicos de 002

| Riesgo | Mitigación |
|---|---|
| Una estética atractiva no asegura comprensión | Tareas de búsqueda, inspección y distinción de aristas con usuarios y lectores de pantalla |
| WebGL, batería, memoria o dispositivos modestos | Lista/2D por defecto, agregado y presupuesto; 3D perezoso y opcional |
| Grafo y índice divergen | Contrato único versionado, invalidación por generación y fixtures integrados |
| Dependencia de renderer excesiva | Interfaz de adaptador, congelar versión y comparar alternativas antes de aprobar |
| Implementaciones académicas sustituidas por biblioteca | Pruebas directas del código de curso y trazas sintéticas; biblioteca visual aislada |
| Privacidad y derechos de obra | Estados por campo y atribución, excluir PII y datos locales de Git |
| Costes de mantenimiento | SQLite local, Python, npm y lockfiles; evitar microservicios y servicios de pago |

## Atlas interactivo 004

Las pruebas del grafo se encuentran en apps/api/tests/test_atlas.py y se ejecutan sobre el catálogo real; el script experiments/evaluate.mjs verifica el render de navegador e integración, incluido fallback ante WebGL deshabilitado. Ver [informe 004](../research/PROMPT-004-ATLAS-INTERACTIVO.md) para evidencias y límites de rendimiento.

## Explorador 004-B

Se ejecutaron siete pruebas del modelo de exploración sobre los 150 documentos reales, además de las 22 pruebas anteriores. La suite de navegador incorpora --explorer-only y --legacy-004b. Los ensayos de navegación de Edge quedaron bloqueados y la evidencia visual es pendiente. [Informe y comandos](../research/PROMPT-004-B-EXPLORADOR-CONOCIMIENTO.md).

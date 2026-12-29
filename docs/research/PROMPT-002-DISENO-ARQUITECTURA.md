# PROMPT 002 — Informe consolidado

**Estado:** propuestas entregadas, pendientes de aprobación. El usuario aprobó el piloto técnico PROMPT 001 y pidió dos propuestas de diseño de mayor fidelidad antes de desarrollar las aplicaciones definitivas.

## 1. Revisión visual

| Dirección A · Cartográfica | Dirección B · Editorial |
|---|---|
| ![Cartográfica](../design/prototypes/capturas/cartografica-inicio.png) | ![Editorial](../design/prototypes/capturas/editorial-inicio.png) |
| Navegación lateral, plano oscuro, tipografía sans, acento jade y espacio de exploración continuo. | Navegación superior, papel mineral claro, titulares serif, composición editorial y verde profundo. |
| ![Universo 2D A](../design/prototypes/capturas/cartografica-universo.png) | ![Universo 2D B](../design/prototypes/capturas/editorial-universo.png) |

Se recomienda A como base de exploración por su énfasis en navegación y canvas, con opción de tema claro. B es una alternativa completa para quienes prefieren lectura y una composición editorial. Las dos direcciones incluyen las mismas diez funciones y pantallas, con temas coordinados.

Abrir el [prototipo interactivo](../design/prototypes/index.html) directamente en el navegador. El botón Cartográfica/Editorial alterna composiciones, y el botón de modo alterna claro y oscuro. La [galería completa](../design/PROPUESTA.md) enlaza individualmente las 28 capturas reales de Edge.

### Entregables y trazabilidad

| Solicitud | Entrega |
|---|---|
| Benchmark ampliado: 8 referencias | [BENCHMARK](BENCHMARK.md) |
| Dos propuestas, interacción, sistema de diseño y 28 capturas | [PROPUESTA](../design/PROPUESTA.md), [prototipo](../design/prototypes/index.html) |
| Repositorios abiertos y tres estrategias | [REUTILIZACION](REUTILIZACION.md) |
| Stack, decisiones, contratos y árbol objetivo | [ARQUITECTURA](../architecture/ARQUITECTURA.md) |
| Algoritmos, estructuras, complejidad y pruebas propuestas | [NUCLEO-ACADEMICO](../algorithms/NUCLEO-ACADEMICO.md) |
| Privacidad, licencias y riesgos | [EVALUACION](../testing/EVALUACION.md) |
| Piloto técnico conservado | [PROMPT 001](PROMPT-001-VALIDACION-DATOS.md) |

Las muestras de títulos, autores, años, etiquetas, relaciones y distribución temporal del prototipo son sintéticas, rotuladas como ilustrativas, y no constituyen producción científica. Solo se utilizaron cifras agregadas ya verificadas del piloto (150, 2010–2026, alcance UNA Puno). No se publica ningún dato personal de esa muestra.

## 2. Decisión técnica propuesta

Monorepo propio con React/TypeScript/Vite, FastAPI/Python, SQLite local, índice invertido y Trie propios, y React Force Graph detrás de un adaptador (Canvas 2D y Three/WebGL 3D opcional). Los algoritmos de curso tendrán implementación y pruebas independientes; bibliotecas gráficas realizarán solamente visualización y layout. FTS5 opcional como apoyo local. La elección de renderer se revisará con mediciones equivalentes antes de fijar dependencias.

La estrategia de reutilización de componentes conserva una identidad original y ofrece mejor equilibrio esperado entre integración y coste. Headstart sigue siendo candidato si una prueba demuestra ahorro significativo. Sigma.js, Graphology, Cytoscape.js, Three.js y Cosmos GL se evaluaron documentalmente; no se ejecutaron benchmarks de esas librerías. La decisión permanece propuesta.

## 3. Evidencia ejecutada

- Edge headless renderizó 28 PNG en dos recorridos de captura con el prototipo final. Verificadas dimensiones: escritorio 1440 × 1000; móvil 390 px y captura de página completa. Se verificó ausencia de overflow horizontal en las rutas capturadas. Se inspeccionaron visualmente muestras de inicio, universo y móvil.
- La validación de interacción de Edge terminó con código 0: búsqueda, filtro por año, ficha, cambio a proyección 3D, giro, profundidad, expansión visual, cambio de tema, guardado/eliminación y menú móvil. En las primeras ejecuciones, dos selectores de la rutina automatizada fallaron por comillas; se corrigieron y se realizó una ejecución final independiente aprobada. Esto cubre el prototipo, no el motor académico ni WebGL real.
- Los pares de contraste calculados para texto/fondo, texto secundario/panel, acción/texto y foco/panel fueron respectivamente: A oscuro 15.84, 7.86, 9.14, 10.59; A claro 13.93, 6.40, 5.68, 5.68; B claro 12.41, 6.10, 9.29, 8.99; B oscuro 13.98, 7.02, 8.52, 9.06 (ratios :1). Se requiere evaluación de estados y contraste no textual completo, lector de pantalla, zoom y tareas con usuarios.
- La suite del importador 001 se volvió a ejecutar sin red (8/8, 0.005 s). Se comprobó que la única auditoría local conserva 150 registros y 11 licencias individuales ausentes. No se repitió importación.
- Sintaxis JavaScript verificada con Node. Capturas PNG verificadas mediante lectura PIL y dimensiones. Los archivos de la fase son locales; no hay despliegue, publicación, ni dependencias de UI instaladas.

### Reproducción

Desde la raíz, abrir `docs/design/prototypes/index.html` o ejecutar las capturas con Node 22+ y Edge instalado. La captura usa perfil temporal, navegador headless y puerto local aleatorio.

```powershell
node docs/design/prototypes/capture.mjs
node docs/design/prototypes/capture.mjs --checks-only
python -m unittest discover -s tests -v
```

La primera orden genera capturas y ejecuta las interacciones automatizadas; la segunda prueba solo interacciones. No necesita instalar paquetes ni consultar Internet. La ruta de Edge se puede configurar con EDGE_PATH.

## 4. Inventario de la fase

```text
docs/
  algorithms/NUCLEO-ACADEMICO.md             nuevo
  architecture/ARQUITECTURA.md               ampliado
  design/PROPUESTA.md                         ampliado
  design/prototypes/
    index.html
    styles.css
    prototype.js
    capture.mjs
    capturas/                                 28 PNG reales
  research/BENCHMARK.md                       ampliado
  research/REUTILIZACION.md                   ampliado
  research/PROMPT-002-DISENO-ARQUITECTURA.md    nuevo
  testing/EVALUACION.md                       ampliado
README.md                                     actualizado
```

Se preservaron el importador, las pruebas 001, los wireframes originales, la auditoría anterior y los datos locales ignorados. El árbol final de apps y módulos se propone en ARQUITECTURA, sin crear carpetas vacías. El HTML, CSS y JS viven exclusivamente en documentación como prototipo.

## 5. Pendientes para aprobación

1. Elegir dirección A o B, aprobar composición y semántica visual de universo, atlas y fichas.
2. Confirmar lenguaje exigido por el curso y stack propuesto, presupuesto de grafo y criterio de evaluación de renderer.
3. Seleccionar licencia de código, revisar dependencias transitivas al instalar, y aprobar el procedimiento de derechos y privacidad. Mantener 11 licencias individuales como ausentes hasta verificarlas.
4. Validar exposición de resúmenes mediante revisión semántica y permisos por campo. No se realizó esa revisión manual en 002.
5. Aprobar objetivos de rendimiento y accesibilidad, y realizar pruebas con usuarios.

Se detiene la fase para revisión antes de PROMPT 003.

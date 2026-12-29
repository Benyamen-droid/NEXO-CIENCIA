# Arquitectura del repositorio

Propuesta D01–D07, pendiente de aprobación. El árbol observado antes de la auditoría solo incluía .git. La única estructura materializada corresponde a los entregables de documentación de esta fase.

## Árbol objetivo progresivo

```text
nexo-ciencia/
  README.md
  AGENTS.md
  LICENSE / THIRD_PARTY_NOTICES.md
  .gitignore / .env.example
  .github/workflows/
  apps/
    web/
      package.json + lockfile
      public/
      src/
        app/
        features/
          discover/ search/ graph/ publications/
          faculties/ trends/ collections/ algorithm-lab/
        shared/ lib/ assets/
    api/
      pyproject.toml + lockfile (si Python se confirma)
      app/
        main.py
        core/ routes/ schemas/ db/ repositories/
        services/ ingestion/ algorithms/
      tests/
        unit/ integration/ fixtures/
  data/
    README.md
    local/ (ignorado)
  scripts/
  docs/
    research/ design/ architecture/ algorithms/ testing/
  tests/ (E2E transversal)
```

| Etapa | Materialización | Motivo |
|---|---|---|
| Actual | README y documentación research, design, architecture, testing | Auditoría y artefactos reales |
| Tras aprobar | AGENTS, .gitignore, manifiestos necesarios, avisos y licencia acordada | Reglas reproducibles y procedencia |
| Primer corte vertical | API de ingesta+búsqueda y web de resultados, pruebas unitarias/integración, data/README | Validar una sola ruta de extremo a extremo |
| Exploración | features/graph y algoritmos, fichas y relaciones | Separación de datos, dominio y render |
| Crecimiento | escuelas, tendencias, colecciones, laboratorio, scripts y E2E al tener casos | Crear cada directorio con contenido necesario |

No duplicar repositorios, documentos, schemas ni utilidades. El árbol es un destino posible al crecer. La arquitectura de un eventual fork se conserva hasta revisar dependencias, como se indica en [reutilización](../research/REUTILIZACION.md).

## Límites de módulos

```mermaid
flowchart LR
    WEB[Web: app, features, shared] --> CLIENT[Cliente API]
    CLIENT --> R[Routes y schemas]
    R --> S[Services]
    S --> A[Algorithms]
    S --> P[Repositories]
    P --> DB[(Persistencia)]
    SRC[Fuentes UNA] --> I[Ingestion: normalizar y validar]
    I --> P
    DB --> INDEX[Índice reproducible]
    INDEX --> P
```

Web mantiene estado de interfaz y utiliza contratos API. Routes valida entradas y delega casos de uso. Services orquesta persistencia y motor académico. Repositories encapsula consultas. Algorithms contiene funciones puras, documentadas con complejidad y fixtures, independiente de HTTP y navegador. Ingestion valida, deduplica y conserva procedencia antes de persistir, sin crear aristas directamente. Scripts deben llamar al mismo módulo de ingesta. Dependencias entre features acotadas por APIs públicas; shared se extrae al existir uso real. Evitar un contenedor genérico de utilidades.

## Contratos conceptuales

- Publication: id estable (handle u OAI), título, año, tipo, escuela/programa normalizado, autores/asesores, materias, resumen autorizado, fuente, licencia, fecha de cosecha y campos ausentes explícitos.
- Relation: sourceId, targetId, tipo, dirección, evidencia de origen o algoritmo/versionado, puntuación cuando proceda, fecha de cálculo. Los nodos agregados usan otro tipo e ID y muestran conteo y filtro.
- API de búsqueda con consulta, filtros, orden, cursor, total conocido o desconocido y facetas. API de ficha por ID. API de grafo con semilla, relación, profundidad, presupuesto y cursor; devuelve nodos, aristas, truncamiento y cobertura. API de agregados por tema/escuela/año. Contratos OpenAPI cuando se implemente, tipos cliente derivados del contrato si procede.
- Conservación de IDs, registros originales atribuibles, vocabularios y procedencia. Deduplicar prioridad por identificador persistente y revisar conflictos. Homonimia requiere identificador verificable o verificación explícita. Normalización conserva representación original.

## Datos y stack

La [política UNAP](https://repositorio.unap.edu.pe/server/api/core/bitstreams/4b5f752d-2bb0-4a71-9357-fab85611268d/content) describe OAI-PMH, Dublin Core y otros esquemas, y uso no comercial de metadatos con CC BY-NC-SA 4.0 y atribución por identificador. Contempla campos de DNI y pasaporte. Excluir identificadores sensibles y datos privados por lista de campos permitidos antes de persistir. No exportar respuestas crudas. Verificar acceso efectivo a fuente y reglas de cada documento antes de cosechar. La licencia de código se selecciona por separado.

Propuesta de React + TypeScript para web, FastAPI si se aprueba Python, almacenamiento relacional e índice de texto local inicialmente. SQLite puede servir al corte local, PostgreSQL se evaluaría si se justifica concurrencia o volumen. Ninguna base ni lenguaje está aprobado. El requisito académico de C++/Python debe confirmarse; un eventual motor compilado conservará contrato y pruebas independientes. No introducir servicios distribuidos hasta contar con necesidad medida.

## Registro de decisiones propuestas

| ID | Propuesta y motivación | Alternativa / criterio de reapertura |
|---|---|---|
| D01 | Monorepo propio modular, integración de librerías | Fork si reduce trabajo tras un piloto comparativo |
| D02 | Lista y 2D primero; 3D opcional | 3D tras comprobar comprensión, rendimiento y fallback |
| D03 | Persistencia relacional + búsquedas indexadas | Motor especializado si las consultas y escala lo justifican |
| D04 | Relaciones tipadas y trazables | Ampliar tipos únicamente con evidencia o método validado |
| D05 | Contrato API independiente de UI e ingesta | Elegir lenguaje académico, tecnología y adaptadores al confirmar PROMPT 001 |
| D06 | Cumplimiento documental, atribución y minimización | Validar términos y licencia del código antes de distribución |
| D07 | Estructura incremental y pruebas por módulo | Reorganizar solo con dependencias revisadas y motivo documentado |

Después de aprobar se registra cada decisión aceptada como ADR con contexto, fecha, alternativas y consecuencias. Ninguna fila representa una decisión ya aprobada.

## PROMPT 002 — Selección tecnológica propuesta

El piloto Python y sus ocho pruebas del PROMPT 001 fueron aprobados por el usuario. El monorepo y atlas se aceptaron provisionalmente; la arquitectura final y diseño visual se someten a aprobación en 002.

| Capa | Selección | Razón / condición |
|---|---|---|
| Frontend | React + TypeScript, Vite | Componentes y contratos tipados, integración React Force Graph, SPA local sin servicios comerciales. [Vite](https://vite.dev/guide/) |
| Backend | Python 3.11+ con FastAPI, Pydantic y Uvicorn | Comparte lenguaje y normalización con piloto, validación y OpenAPI, rutas modulares. [FastAPI](https://fastapi.tiangolo.com/tutorial/bigger-applications/) |
| Datos | SQLite local, tablas relacionales y claves foráneas; migraciones explícitas | Gratis, portable y fácil de respaldar, suficiente como hipótesis para una persona/equipo académico. PostgreSQL si la concurrencia lo exige |
| Búsqueda | Índice invertido y Trie propios, SQLite FTS5 opcional como apoyo/contraste | Demostración académica verificable, sin proveedor externo; FTS5 ofrece búsqueda de texto local. [FTS5](https://www.sqlite.org/fts5.html) |
| Grafos | React Force Graph Canvas 2D y 3D Three/WebGL perezoso | Un contrato de dominio, renderizadores separados y lista alternativa, benchmark obligatorio antes de consolidar. Sigma/Cosmos GL si 2D supera los presupuestos medidos |
| Pruebas | unittest existente para núcleo, pytest y FastAPI TestClient si convienen en integración, Vitest + React Testing Library para UI y Playwright E2E | Mantener las ocho pruebas existentes y extender por capas; fixtures sintéticos, CI local/remota solo al aprobar |
| Sistema visual | CSS variables por rol, CSS modules por feature y componentes semánticos React + iconografía propia o librería abierta verificada | Tema claro/oscuro y direcciones seleccionables en prototipo, control de foco y densidad, sin dependencia de un kit de interfaz pesado |
| Dependencias | npm workspaces cuando exista web, package-lock.json; Python pyproject y lockfile (uv o equivalente después de validar) | Versiones fijadas, instalación reproducible, avisos de terceros y auditoría; no introducir dependencias hasta implementación |

El renderizador recibe DTO de grafo, nunca consulta la base de datos ni implementa similitud. El [núcleo académico](../algorithms/NUCLEO-ACADEMICO.md) define estructuras, complejidades y pruebas. Las implementaciones de búsqueda y grafo utilizan una generación de índice consistente con el corpus local.

### Estructura definitiva propuesta tras aprobación

```text
nexo-ciencia/
  README.md  AGENTS.md  .gitignore  .env.example
  LICENSE  THIRD_PARTY_NOTICES.md
  package.json  package-lock.json
  apps/
    web/
      package.json  vite.config.ts
      src/app/                      # rutas, layout, providers
      src/features/
        discover/ search/ graph/ atlas/ publications/
        authors/ trends/ collections/ algorithm-lab/
      src/shared/components/
      src/shared/styles/
      src/lib/api/
      src/assets/
      tests/
    api/
      pyproject.toml  uv.lock
      app/
        main.py  core/  routes/  schemas/
        db/  repositories/  services/
        ingestion/  algorithms/
      tests/unit/  tests/integration/  tests/fixtures/
  scripts/import_unap.py             # CLI inicial conservada; futura fachada única
  data/README.md  data/local/        # local ignorado en Git
  docs/
    research/  design/prototypes/  architecture/  algorithms/  testing/
  tests/test_import_unap.py           # pruebas 001 conservadas
  tests/e2e/
  .github/workflows/
```

En 002 se materializan exclusivamente documentación y prototipo aislado. Al implementar 003, si se autoriza, mover la lógica reutilizable del piloto a ingestion con pruebas de compatibilidad y conservar el comando de scripts como fachada. No duplicar lógica, no mover ahora. Crear directorios al incorporar archivos reales. Plan de cortes: (1) contratos y persistencia local, (2) búsqueda propia y lista, (3) grafo local/atlas y semántica, (4) 3D opcional, (5) laboratorio, accesibilidad, pruebas y rendimiento. No ampliar la ingesta sin autorización.

### Decisiones a aprobar

D01 monorepo con componentes abiertos, D02 Canvas primero y 3D opcional, D03 SQLite e índice propio, D04 semántica y procedencia separadas, D05 Python sujeto a la rúbrica académica, D06 licencias y revisión de exposición, D07 organización incremental, D08 elegir dirección gráfica después de revisar capturas, D09 pruebas y versiones concretas después del piloto de renderer. Se conservará una ADR por decisión aprobada.

## Integración Atlas 004

La API mantiene un grafo en memoria construido al arrancar desde la proyección local de 003. `/api/atlas` entrega nodos, áreas, coordenadas y aristas ponderadas. El renderer de `apps/web/src/features/atlas/` utiliza deck.gl core/layers con carga diferida para no penalizar Descubrir y Biblioteca. El núcleo académico queda en Python. [Especificación y complejidad](../algorithms/IMPLEMENTACION-004.md) · [informe experimental](../research/PROMPT-004-ATLAS-INTERACTIVO.md).

## Explorador candidato 004-B

La ruta Atlas principal usa componentes React y SVG con estado independiente del renderer. La ruta #atlas?experiment=004 carga de forma diferida LegacyAtlas, que conserva el motor deck.gl y las vistas previas. La API y algoritmos 004 se mantienen. [Detalle de decisión y validación](../research/PROMPT-004-B-EXPLORADOR-CONOCIMIENTO.md).

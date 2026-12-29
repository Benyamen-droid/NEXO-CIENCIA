# NEXO CIENCIA

Explorador académico independiente de Ingeniería de Sistemas de la UNA Puno. Reúne una selección de investigaciones de siete universidades peruanas y enlaza a sus fuentes.

**Catálogo local del 28 de diciembre de 2026.** La muestra contiene 969 investigaciones. Las 609 de la UNA Puno incluyen las 150 del piloto. Se añadieron 60 de cada una de las otras seis universidades mediante ALICIA. El Atlas tiene 3 071 conexiones temáticas, de las cuales 1 349 unen universidades distintas. La similitud se calcula sobre títulos y palabras clave. Las conexiones no acreditan citas ni coautorías.

- En **Buscar**, elige UNA Puno, UNSA, UNSAAC, UNI, UNMSM, UNCP o UNT. Cada ficha identifica la universidad de origen e incluye el enlace de la investigación. Los registros externos también enlazan a su ficha en ALICIA.
- En **Atlas → Conexiones**, elige «Entre universidades» y filtra por una institución para ver pares que la incluyen. «Entre escuelas» requiere que ambas investigaciones indiquen escuela o programa.
- La aplicación usa una [muestra local de metadatos](data/README.md). Los datos y SQLite quedan fuera de Git. Para reproducir esta versión se necesitan los archivos locales indicados y la variable `NEXO_SOURCE` sin definir.

### Comprobación del catálogo y la interfaz

Con las dependencias instaladas, ejecuta desde la raíz en PowerShell

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests
.\.venv\Scripts\python.exe -m unittest discover -s apps/api/tests
npm.cmd --prefix apps/web run build
node --test experiments/test-explorer.mjs experiments/test-pwa.mjs experiments/test-route.mjs
node experiments/test-university-browser.mjs
```

La última prueba necesita las siete universidades. Abre Edge en modo sin interfaz a 1366 y 390 píxeles de ancho. Usa respuestas reales de FastAPI obtenidas con TestClient y una base temporal. Comprueba filtros, procedencia de las fichas, destinos de enlaces, mapa, conexiones y rutas. Los enlaces externos se comparan con los datos de origen sin visitar cada destino. Para usar otro ejecutable de Chromium, define `EDGE_PATH`.

## Documentación de evaluación

1. [Auditoría, inventario y correspondencia con los objetivos](docs/research/AUDITORIA-PROMPT-001.md).
2. [Benchmark de las siete interfaces y fuentes](docs/research/BENCHMARK.md).
3. [Diseño visual, flujos y wireframes](docs/design/PROPUESTA.md).
4. [Arquitectura actual, objetivo y decisiones propuestas](docs/architecture/ARQUITECTURA.md).
5. [Forks y componentes reutilizables](docs/research/REUTILIZACION.md).
6. [Riesgos, validaciones realizadas y plan de comprobación](docs/testing/EVALUACION.md).

Wireframes estáticos: [escritorio](docs/design/wireframes-escritorio.svg) y [móvil](docs/design/wireframes-movil.svg). Son diagramas de baja fidelidad con elementos sintéticos, sin interacción ni datos reales.

El insumo de diseño fue leído en `C:/Users/beliz/Downloads/NEXO_CIENCIA_Diseno_y_Arquitectura.md`. Su contenido no se duplica aquí. El usuario proporcionó el PROMPT 001 de auditoría y validación de datos posteriormente; su resultado consolidado se enlaza a continuación.

## Validación técnica PROMPT 001

[Informe consolidado y evidencia](docs/research/PROMPT-001-VALIDACION-DATOS.md). [Política local de datos](data/README.md).

Reproducción desde la raíz mediante Python 3.11 o posterior y acceso HTTPS:

```powershell
python -m unittest discover -s tests -v
python scripts/import_unap.py --limit 150
```

La importación y ocho pruebas unitarias se ejecutaron correctamente. La siguiente fase requiere revisar y aprobar diseño y arquitectura. La licencia del código y el fork continúan pendientes de decisión.

## PROMPT 002 — Diseño de alta fidelidad y arquitectura

[Informe consolidado PROMPT 002](docs/research/PROMPT-002-DISENO-ARQUITECTURA.md). El piloto técnico 001 fue aprobado. Se entregan dos direcciones visuales completas para decisión y un diseño de arquitectura y algoritmos actualizado; siguen pendientes las aprobaciones definitivas.

- [Prototipo interactivo](docs/design/prototypes/index.html) y [galería completa con sistema de diseño](docs/design/PROPUESTA.md).
- [Núcleo académico y complejidad](docs/algorithms/NUCLEO-ACADEMICO.md).
- [Arquitectura tecnológica y estructura objetivo](docs/architecture/ARQUITECTURA.md).

## PROMPT 002-B — Workspace científico y reutilización

[Informe experimental consolidado](docs/research/PROMPT-002-B-REUTILIZACION.md) · [Workspace interactivo](docs/design/prototypes/workspace/index.html) · [Entorno y comandos de reproducción](experiments/README.md).

Se ejecutaron los ejemplos originales de Headstart y Leiden Paper Map y se adaptaron a 24 registros sintéticos. La nueva propuesta se centra en mapa, grafo y lista sincronizados con un panel contextual. Las propuestas Cartográfica y Editorial anteriores se conservan como antecedentes; no están aprobadas visualmente.

## PROMPT 002-C — Universo científico inmersivo

[Abrir experiencia inmersiva](docs/design/prototypes/immersive/index.html) · [Informe PROMPT 002-C y capturas](docs/research/PROMPT-002-C-INMERSIVO.md). Prototipo de lienzo completo con Explorar, Conectar y Biblioteca, fichas bajo demanda y Ruta del conocimiento sobre el conjunto sintético de 002-B. Pendiente de aprobación.

## PROMPT 003 — Primera aplicación funcional

[Informe de implementación, instrucciones y capturas](docs/research/PROMPT-003-IMPLEMENTACION.md). El producto real usa 150 metadatos de Ingeniería de Sistemas de la UNA Puno, con búsqueda, autocompletado, filtros, ficha, similitud temática y biblioteca persistente local. El Atlas espacial queda para una fase posterior.

Desde la raíz (Python 3.14 y Node 26 probados):

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r apps/api/requirements.txt
npm --prefix apps/web ci
```

Terminal API:

```powershell
.\.venv\Scripts\python.exe -m uvicorn apps.api.app.main:app --host 127.0.0.1 --port 8000
```

Terminal web:

```powershell
npm --prefix apps/web run dev
```

Abrir [NEXO CIENCIA local](http://127.0.0.1:5173). El servidor crea la base SQLite derivada al iniciar. Usar `NEXO_SOURCE` solo para aislar un catálogo de la UNA Puno, por ejemplo, para reproducir el piloto. Mantener ambos servidores en la interfaz local.

## PROMPT 004 — Atlas científico interactivo

[Informe de implementación y evidencias](docs/research/PROMPT-004-ATLAS-INTERACTIVO.md) · [Grafo y complejidad](docs/algorithms/IMPLEMENTACION-004.md) · [Atlas local](http://127.0.0.1:5173/#atlas).

Candidato de revisión con 150 documentos reales, 380 aristas de similitud temática, exploración 2D, modo 3D experimental y lista. Los enlaces desde Descubrir, ficha y Biblioteca reutilizan los identificadores y el estado existente. Se mantienen los comandos de arranque de PROMPT 003. Pruebas de navegador: `node experiments/evaluate.mjs --atlas-only`.

## PROMPT 004-B — Explorador del conocimiento

[Informe de implementación y validación pendiente](docs/research/PROMPT-004-B-EXPLORADOR-CONOCIMIENTO.md) · [Explorador local](http://127.0.0.1:5173/#atlas) · [Atlas 004 experimental recuperable](http://127.0.0.1:5173/#atlas?experiment=004).

El Atlas incorpora fichas alrededor de una investigación central, expansión y contracción, fijado, búsqueda, persistencia local y panel contextual. Se mantienen el grafo real y la experiencia previa. La compilación y 29 pruebas automatizadas de núcleo e integración API fueron aprobadas. La revisión visual de navegador permanece pendiente de resolución del acceso local.

## Preparación local 006

`npm --prefix apps/web run build` genera el manifest, el service worker versionado y los recursos estáticos en apps/web/dist. Para revisar la instalación PWA se utiliza `npm --prefix apps/web run preview -- --port 4173` con el backend en 127.0.0.1:8000. El service worker se registra solo en compilaciones de producción y cachea recursos estáticos autorizados, incluida la pantalla de desconexión. La API y las investigaciones se mantienen fuera de Cache Storage.

Para una futura publicación, servir exclusivamente dist mediante HTTPS con /api redirigida al backend del mismo origen. Mantener el almacenamiento local del servidor y sus credenciales fuera del directorio público. Reproducir las cabeceras de seguridad de la configuración de preview y servir index.html y service-worker.js con revalidación. Revisar primero las [restricciones de licencia del corpus](data/README.md#revisión-para-una-futura-publicación).

# PROMPT 003 — Base funcional NEXO CIENCIA

**Estado:** versión local 0.1.0 para revisión del usuario.

## 1. Contexto e inventario inicial

Se inspeccionó el estado de Git antes de editar: README, data, docs, experiments, scripts y tests eran archivos de trabajo ya presentes, sin ningún cambio remoto solicitado. Las auditorías 001, 002, 002-B y 002-C, la arquitectura y el diseño del núcleo se conservaron. Los clones de Leiden Paper Map, Headstart y los demás candidatos, las evidencias y el prototipo inmersivo permanecen en sus directorios. El motor deck.gl y el recorrido sintético 002-C siguen siendo experimentos. La interfaz de producto utiliza datos reales y deja explícitamente pendiente la representación espacial del Atlas.

Reutilización: origen JSONL sanitizado y política de exposición del importador 001, diseño de contratos y algoritmo TF-IDF/Trie del núcleo académico, ideas de búsqueda/selección/guardados de los prototipos anteriores, estructura monorepo acordada. Se conserva el importador como comando independiente sin volver a ejecutarlo. La aplicación de producto no depende del código externo de Leiden/Headstart ni copia su interfaz; Su uso de renderizado se reconsiderará en la fase Atlas.

## 2. Aplicación y dirección visual

Se recibieron las dos imágenes de referencia prioritaria. La aplicación toma sus patrones de cabecera de marca, navegación Descubrir/Atlas/Biblioteca, buscador amplio, mosaico fotográfico y lista de investigaciones; paleta tinta #151D33, azul #284EC8, cobre #CF824D y marfil #F7F6F2. El diseño móvil utiliza navegación inferior, controles táctiles y carrusel temático. En las búsquedas se reducen las fotografías a filtros compactos para acercar los resultados a la parte superior.

Las referencias Are.na y Cosmos aportan la exploración y organización de contenidos, ResearchRabbit aporta el patrón de descubrimiento relacionado y CHASKI-3D la navegación contextual. [Are.na](https://www.are.na/), [Cosmos](https://www.cosmos.so/), [ResearchRabbit](https://learn.researchrabbit.ai/), [CHASKI-3D](https://github.com/BenyaminDxD/CHASKI-3D). Los usuarios pueden abrir fichas, navegar por temas, explorar recomendaciones calculadas, guardar registros y crear colecciones. La página Atlas ofrece acceso temático real y anuncia su visualización espacial pendiente; no utiliza topografías artificiales ni representa una fase 3D definitiva.

La experiencia declara «Proyecto académico independiente» y el ámbito de Ingeniería de Sistemas de UNA Puno. Los datos son locales.

## 3. Instalación y ejecución

Requisitos del entorno probado: Python 3.14.5, SQLite 3.50.4, Node 26.13.0 y npm 11.20.0, Windows con Edge. El catálogo local de 001 debe existir en su ruta original o mediante NEXO_SOURCE. Desde la raíz:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r apps/api/requirements.txt
npm --prefix apps/web ci
```

En la primera terminal:

```powershell
.\.venv\Scripts\python.exe -m uvicorn apps.api.app.main:app --host 127.0.0.1 --port 8000
```

En otra terminal:

```powershell
npm --prefix apps/web run dev
```

Abrir [http://127.0.0.1:5173](http://127.0.0.1:5173). Vite reenvía /api al backend local. Base derivada `data/local/nexo-003.sqlite3` se regenera en el arranque. No es necesario repetir la importación. Opcionalmente configurar NEXO_DATABASE para una base local distinta. Ambos servicios se vinculan a loopback únicamente.

```powershell
npm --prefix apps/web run build
.\.venv\Scripts\python.exe -m unittest discover -s apps/api/tests -v
python -m unittest discover -s tests -v
node --test experiments/test-route.mjs
node experiments/evaluate.mjs --product-only
```

La última orden requiere ambos servidores locales activos, Node y Edge. Captura pantallas con perfil temporal y solicitudes de red restringidas al host local. No depende de los servidores Headstart/Leiden.

## 4. Datos y áreas verificadas

El corpus de 150 investigaciones reales se leyó del piloto existente y se proyectó en SQLite. Se verificó UUID de comunidad, 150 handles únicos, licencia de metadatos CC BY-NC-SA 4.0, enlaces originales y atribución. Los nombres de autores se conservan como metadatos bibliográficos de fuente autorizada para el uso académico local; una regla conservadora omite valores que contienen identificadores o correo. No se expone DNI, pasaporte, asesor, respuesta cruda ni resumen. La revisión semántica completa antes de publicación continúa pendiente. En la ficha se muestra el motivo del campo ausente en lugar de inventar texto. La API no contiene los resúmenes importados.

| Categoría candidata, identificada por reglas de título y materias | Registros coincidentes |
|---|---:|
| Inteligencia artificial | 19 |
| Ingeniería de software | 66 |
| Ciencia de datos | 16 |
| Redes y comunicaciones | 5 |
| Ciberseguridad | 7 |
| IoT y automatización | 4 |

Son etiquetas de exploración computadas, no categorías oficiales. Pueden superponerse; 54 registros no coinciden con ninguna de las reglas y permanecen buscables. No se inventaron cifras. La política institucional y la licencia de cada obra se distinguen; 11 registros conservan el estado de licencia individual no informada. El acceso a la obra no aparece en la muestra y se indica no informado.

## 5. Funcionalidad y arquitectura

| Función | Implementación |
|---|---|
| Descubrir | Fotografías temáticas locales, conteo real de coincidencias, resultados con metadata, acciones de ficha y guardado |
| Búsqueda | Normalización española, índice invertido ponderado, Trie, autocompletado, filtros por categoría/fecha, relevancia, orden, paginación y estados |
| Ficha | Título original, autoría bibliográfica, año, escuela, términos, fuente, licencias, enlace persistente, compartir y copiar referencia |
| Recomendaciones | TF-IDF + coseno sobre título/materias; hasta 5 relacionados y términos con mayor aporte, estado vacío si no hay coincidencias |
| Biblioteca | localStorage con IDs y colecciones; guardar/quitar, crear/renombrar/eliminar, asignar múltiples colecciones, buscar y compartir permalink |
| Atlas | Categorías y navegación funcional; motor visual definitivo pendiente |

Frontend React 19.3.1, TypeScript 7.1.2, Vite 8.4.5; backend FastAPI 0.168.4, Uvicorn 0.58.0, Python y SQLite. Separa servicios, páginas, componentes, biblioteca, modelo, algoritmos y repositorio. [Especificación de algoritmos y complejidad](../algorithms/IMPLEMENTACION-003.md). Versions exactas en package.json/package-lock.json y requirements.txt de venv. Node npm instaló las dependencias y reportó 0 vulnerabilidades en la instalación; no es una auditoría exhaustiva. La licencia de código NEXO sigue pendiente, ninguna decisión de redistribución se asumió.

## 6. Recursos visuales y atribuciones

Se generaron seis fotos con la herramienta integrada ImageGen para categorías verificadas, se optimizaron a WebP 960×640 (aprox. 52–79 KB cada una) y se guardaron en `apps/web/src/assets/themes/`. No fueron obtenidas de imágenes de terceros ni representan proyectos reales. Plus Jakarta Sans, Inter y JetBrains Mono se sirven localmente con OFL 1.1, los iconos Lucide conservan ISC/MIT. [Registro de archivos, prompts, procedencia y avisos](../../apps/web/src/assets/README.md).

## 7. Capturas de la aplicación real

Se almacenan exclusivamente en `experiments/runtime/product-evidence/` (ignorado por Git), porque contienen metadatos reales de la muestra, incluidos títulos y autoría. Se realizaron con Edge 159.0.4402.72, escritorio 1440×920, tablet 820×1180 y móvil 390×844.

| Vista | Captura local |
|---|---|
| Descubrir escritorio | [PNG](../../experiments/runtime/product-evidence/desktop-descubrir.png) |
| Búsqueda | [PNG](../../experiments/runtime/product-evidence/desktop-busqueda.png) |
| Ficha | [PNG](../../experiments/runtime/product-evidence/desktop-ficha.png) |
| Biblioteca | [PNG](../../experiments/runtime/product-evidence/desktop-biblioteca.png) |
| Atlas en preparación | [PNG](../../experiments/runtime/product-evidence/desktop-atlas.png) |
| Tablet | [PNG](../../experiments/runtime/product-evidence/tablet-descubrir.png) |
| Móvil Descubrir | [PNG](../../experiments/runtime/product-evidence/movil-descubrir.png) |
| Móvil investigación | [PNG](../../experiments/runtime/product-evidence/movil-ficha.png) |
| Móvil biblioteca | [PNG](../../experiments/runtime/product-evidence/movil-biblioteca.png) |

## 8. Inventario nuevo y actualizado

```text
apps/
  api/
    requirements.txt
    app/
      main.py models.py repository.py algorithms.py
    tests/test_catalog.py
  web/
    package.json package-lock.json tsconfig.json vite.config.ts index.html
    src/
      main.tsx styles.css
      pages/ Discover.tsx ResearchDetail.tsx Atlas.tsx LibraryPage.tsx
      shared/ SearchBox.tsx ResearchRow.tsx States.tsx
      services/ api.ts navigation.ts useAsync.ts
      features/library/useLibrary.ts
      assets/
        README.md themes/ (6 WebP)
        licenses/ (4 avisos)
data/local/nexo-003.sqlite3                 real, ignorado
docs/algorithms/IMPLEMENTACION-003.md
docs/research/PROMPT-003-IMPLEMENTACION.md
experiments/evaluate.mjs                    nueva opción --product-only
experiments/runtime/product-evidence/      capturas y resultado, ignorado
README.md .gitignore                       actualizados
```

No se reubicaron ni borraron archivos anteriores. node_modules, dist, .venv y datos locales quedan excluidos. El lockfile y el código fuente se mantienen para reproducción.

## 9. Resultados y límites

El build TypeScript/Vite y las pruebas unitarias del importador (8/8), recorrido previo (4/4) y nuevo catálogo (6/6, incluye integración TestClient con los registros reales en SQLite temporal) se ejecutaron. La suite TestClient emite aviso de deprecación httpx de Starlette; se usa explícitamente la versión fijada y funciona. La última prueba completa de navegador terminó con código 0, cero errores de consola de la aplicación y cero excepciones, según [product-results.json](../../experiments/runtime/product-evidence/product-results.json). Verificó 150 registros, consulta software con 66 resultados, autocompletado, filtro de fecha, ficha con recomendaciones, portapapeles mediante clicks reales, colección y renombrado persistentes tras recarga explícita, eliminación de colección conservando documento y eliminación de guardado, navegación Atlas, resultado vacío, error de red inducido en la prueba y recuperación por reintento, escritorio, tablet y móvil. Las comprobaciones iniciales detectaron expectativas de prueba incorrectas sobre categorías, espera de ficha y permisos de portapapeles; se corrigieron antes de la ejecución final. Se revisaron visualmente las capturas y se ajustaron búsqueda, densidad móvil/tablet y mensajes transitorios.

Contraste calculado de pares principales: tinta/marfil 15.47:1, texto secundario/marfil 5.81:1, blanco/azul 6.97:1, azul/marfil 6.44:1. Se revisaron el foco visible, navegación, nombres de controles y ausencia de overflow horizontal en los tres tamaños; falta validación completa WCAG, lectores de pantalla y hardware físico. El tiempo de búsqueda de corpora grandes no se ha medido.

Pendientes antes de publicación: revisión semántica de metadatos y resúmenes, aclarar 11 licencias de obras, aprobación de licencia de código, seguridad si se expone API, mejora de relevancia con evaluación académica, diseño definitivo Atlas/3D y pruebas con usuarios. La biblioteca es local y no se sincroniza. No se amplió la importación, no se desplegó ni se publicó.

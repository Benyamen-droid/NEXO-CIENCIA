# PROMPT 001 — Auditoría técnica y validación de datos

**Estado:** piloto real completado el 22 de diciembre de 2026 (UTC). Dirección de atlas científico y monorepo aceptada provisionalmente. El usuario autorizó esta importación acotada para el curso de Algoritmos y Estructuras de Datos. La aprobación definitiva del diseño sigue pendiente.

## Resultado ejecutivo

Se importaron 150 registros reales de Ingeniería de Sistemas de UNA Puno, de los 231 informados por la búsqueda con alcance de comunidad al momento de la prueba. Se completaron tres páginas de 50 sin duplicados, registros inválidos ni errores de ejecución. Python 3.14.5, biblioteca estándar, ocho pruebas unitarias aprobadas. La muestra está localmente protegida por .gitignore y sus registros son metadatos sanitizados.

## Material para revisión individual

| Entregable | Ruta |
|---|---|
| Auditoría e inventario inicial | [AUDITORIA-PROMPT-001.md](AUDITORIA-PROMPT-001.md) |
| Benchmark de interfaces | [BENCHMARK.md](BENCHMARK.md) |
| Diseño y flujos | [PROPUESTA.md](../design/PROPUESTA.md) |
| Wireframe de escritorio | [wireframes-escritorio.svg](../design/wireframes-escritorio.svg) |
| Wireframe móvil | [wireframes-movil.svg](../design/wireframes-movil.svg) |
| Arquitectura propuesta | [ARQUITECTURA.md](../architecture/ARQUITECTURA.md) |
| Reutilización de repositorios | [REUTILIZACION.md](REUTILIZACION.md) |
| Riesgos y plan de pruebas | [EVALUACION.md](../testing/EVALUACION.md) |
| Importador | [import_unap.py](../../scripts/import_unap.py) |
| Pruebas y fixtures sintéticos | [test_import_unap.py](../../tests/test_import_unap.py) |
| Política local y reproducción | [data/README.md](../../data/README.md) |
| Evidencia cuantitativa local | [quality.json](../../data/local/audit-20261222T041938409156Z/quality.json) |

Los seis documentos anteriores se leyeron y conservaron como registro de la fase de diseño. Sus afirmaciones históricas sobre ausencia del PROMPT 001 y de un importador corresponden a ese momento. Este informe registra el estado posterior.

## Verificación de fuentes públicas

Las consultas HTTPS directas desde el entorno aislado produjeron `getaddrinfo failed` (11001). Se autorizó la ejecución con acceso de red y se obtuvieron estas respuestas reales:

| Fuente / consulta | Resultado |
|---|---|
| [Portal institucional](https://repositorio.unap.edu.pe/) | Página pública accesible, identifica repositorio UNA Puno e Ingeniería de Sistemas. Su conteo de portada es distinto del total dinámico de búsqueda y no se usó para el piloto. |
| [UUID como colección](https://repositorio.unap.edu.pe/server/api/core/collections/850fa4d3-86b2-413d-b481-490fd483cc0f) | HTTP 404. El UUID no corresponde a una colección. |
| [UUID como comunidad](https://repositorio.unap.edu.pe/server/api/core/communities/850fa4d3-86b2-413d-b481-490fd483cc0f) | HTTP 200 JSON. UUID y nombre Escuela Profesional de Ingeniería de Sistemas verificados; tipo community. |
| [Búsqueda REST acotada](https://repositorio.unap.edu.pe/server/api/discover/search/objects?scope=850fa4d3-86b2-413d-b481-490fd483cc0f&size=1&page=0) | HTTP 200 JSON HAL, página 0, 231 elementos. Estructura searchResult/objects/indexableObject comprobada. |
| [OAI-PMH Identify](https://repositorio.unap.edu.pe/server/oai/request?verb=Identify) | HTTP 200 XML. Nombre institucional y protocolo 2.0 comprobados. Se consultó Identify, sin cosecha masiva. |
| [OpenAlex filtrado por institución](https://api.openalex.org/works?filter=institutions.id:I4210136524&per-page=1&select=id,authorships) | HTTP 200 JSON. Respuesta informó 8161 resultados; el primer resultado incluyó la institución solicitada en authorships. Es una fuente bibliográfica diferente y no se mezcló con la muestra. |
| [Política de metadatos UNA Puno](https://repositorio.unap.edu.pe/bitstreams/4b5f752d-2bb0-4a71-9357-fab85611268d/download) | PDF institucional consultado. Sección 5 especifica CC BY-NC-SA 4.0 para metadatos con atribución mediante OAI o identificador persistente. |

OpenAlex y OAI Identify se verificaron como servicios disponibles. La importación efectiva utiliza exclusivamente REST con alcance de comunidad confirmado. Los conteos son observaciones puntuales, no métricas de producción total ni estimaciones de exhaustividad.

## Reproducción

Desde la raíz en Python 3.11 o posterior, con red HTTPS funcional:

```powershell
python -m unittest discover -s tests -v
python scripts/import_unap.py --limit 150
```

Para repetir las comprobaciones de fuente sin mostrar sus payloads, se puede ejecutar:

```python
import json
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

base = "https://repositorio.unap.edu.pe/server/"
uuid = "850fa4d3-86b2-413d-b481-490fd483cc0f"
targets = {
    "community": base + "api/core/communities/" + uuid,
    "search": base + "api/discover/search/objects?scope=" + uuid + "&size=1&page=0",
    "oai": base + "oai/request?verb=Identify",
    "openalex": "https://api.openalex.org/works?filter=institutions.id:I4210136524&per-page=1&select=id,authorships",
}
for name, url in targets.items():
    with urlopen(Request(url, headers={"User-Agent": "NEXO-CIENCIA academic audit/0.1"}), timeout=30) as response:
        print(name, response.status, response.headers.get("Content-Type"))
        if name == "oai":
            root = ET.parse(response).getroot()
            ns = {"o": "http://www.openarchives.org/OAI/2.0/"}
            print(root.findtext("o:Identify/o:repositoryName", namespaces=ns))
        else:
            data = json.load(response)
            if name == "community":
                print(data.get("uuid"), data.get("name"), data.get("type"))
            elif name == "search":
                print(data["_embedded"]["searchResult"]["page"])
            else:
                print(data["meta"]["count"])
```

El importador fija un máximo de 250, verifica comunidad, mantiene tamaño de página constante y deduplica por handle. La primera llamada de prueba de búsqueda pidió un único objeto para examinar exclusivamente su esquema. La muestra persistida contiene 150 identificadores únicos. Las respuestas HTTP se procesaron en memoria y nunca se guardaron completas. En caso de error, el informe indica ejecución incompleta y conserva únicamente los registros válidos ya sanitizados.

## Modelo y normalización

| Campo | Origen y tratamiento |
|---|---|
| Título | dc.title, texto NFC y espacios normalizados |
| Autores / asesores | dc.contributor.author / dc.contributor.advisor, listas sin valores repetidos |
| Resumen | dc.description.abstract, texto sanitizado |
| Palabras clave | dc.subject, lista sin repetidos |
| Año | dc.date.issued, año extraído de fecha ISO válida en forma |
| Idioma | dc.language.iso en minúsculas; se conserva código de origen |
| Carrera | nombre de comunidad institucional confirmada por UUID |
| Tipo | dc.type, conserva URI vocabulario o valor original |
| Identificador y enlace | handle UNAP 20.500.14082, resolutor hdl.handle.net; se admite fallback a dc.identifier.uri de ese dominio/prefijo |
| Procedencia | institución, nombre/UUID de comunidad, URL REST, política y marca temporal UTC |
| Licencias | dc.rights.uri de la obra si existe y licencia institucional de metadatos por separado |

La pertenencia institucional se comprobó mediante alcance de la consulta y prefijo de handle de UNAP en los 150 registros. La carrera se deriva de esa comunidad y puede incluir trabajos vinculados a ella; no es una certificación adicional por expediente individual. Se descartaron los campos no autorizados, incluidos DNI, pasaportes, correos y otros identificadores. La limpieza de los textos permitidos elimina patrones explícitos de identidad/correo y números de ocho dígitos. Esta regla conservadora podría eliminar números legítimos; no reemplaza una auditoría semántica de datos personales.

## Calidad de la muestra

| Indicador | Resultado |
|---|---:|
| Límite solicitado | 150 |
| Registros entregados | 150 |
| Registros válidos únicos | 150 |
| Duplicados | 0 |
| Inválidos | 0 |
| Errores de ejecución | 0 |
| Páginas | 3 |
| Cobertura sobre total informado | 150/231 (64.94 %) |
| Periodo observado | 2010–2026 |
| Idioma spa | 150 |
| Tipo COAR c_7a1f | 149 |
| Tipo info:eu-repo/semantics/article | 1 |

| Campo | Presentes | Faltantes |
|---|---:|---:|
| Título | 150 | 0 |
| Autores | 150 | 0 |
| Asesores | 150 | 0 |
| Resumen | 150 | 0 |
| Palabras clave | 150 | 0 |
| Año | 150 | 0 |
| Idioma | 150 | 0 |
| Carrera (alcance verificado) | 150 | 0 |
| Tipo | 150 | 0 |
| Identificador persistente | 150 | 0 |
| Enlace original resoluble por handle | 150 | 0 |
| Licencia individual | 139 | 11 (7.33 %) |

Presencia de campos no acredita su precisión semántica. Tampoco se visitó cada enlace individual. La clasificación de los tipos conserva los códigos originales sin inventar descripciones. La muestra toma las primeras páginas según el orden por defecto de la fuente y no es una muestra aleatoria.

El control posterior verificó longitud, unicidad, correspondencia entre handle y enlace, esquema permitido, UUID de alcance y ausencia de coincidencias de los tres patrones de privacidad en los campos textuales de la muestra. No aparecieron textos con marcas de redacción. No se realizó una auditoría manual de los 150 resúmenes. Los registros normalizados ocupan 414603 bytes.

## Pruebas efectivamente ejecutadas

**8/8 unitarias aprobadas** con `python -m unittest discover -s tests -v` (0.006 s en la ejecución conjunta).

- Normalización, campos faltantes, licencia separada y privacidad de fixtures sintéticos.
- Rechazo de identificador extranjero sin respaldo o título vacío, y fallback de URI.
- Conteo de duplicados, inválidos y ausencias, rechazo de alcance incorrecto.
- Error de conectividad explícito, límites y paginación con 100 fixtures.

El proceso real terminó con código 0 y `completed: true`. Se verificaron los artefactos locales y la regla de exclusión Git. Las pruebas de frontend, algoritmos académicos, rendimiento de grafos y accesibilidad quedan fuera de esta fase.

## Inventario final

```text
NEXO CIENCIA/
├── .git/                       (preexistente)
├── .gitignore
├── README.md
├── data/
│   ├── README.md
│   └── local/                  (ignorado)
│       └── audit-20261222T041938409156Z/
│           ├── quality.json
│           └── records.jsonl
├── docs/
│   ├── architecture/ARQUITECTURA.md
│   ├── design/
│   │   ├── PROPUESTA.md
│   │   ├── wireframes-escritorio.svg
│   │   └── wireframes-movil.svg
│   ├── research/
│   │   ├── AUDITORIA-PROMPT-001.md
│   │   ├── BENCHMARK.md
│   │   ├── REUTILIZACION.md
│   │   └── PROMPT-001-VALIDACION-DATOS.md
│   └── testing/EVALUACION.md
├── scripts/import_unap.py
└── tests/test_import_unap.py
```

Creaciones: .gitignore, data/README.md, importador, suite de pruebas, este informe y los dos resultados locales. Modificación: README.md para enlazar el resultado y actualizar estado. Se conservaron los seis documentos previos y ambos SVG. Los caches Python generados por la ejecución quedan ignorados. No se crearon directorios de aplicación vacíos, frontend, autenticación, motor de recomendaciones, despliegue ni repositorio remoto.

## Problemas y decisiones para revisión

- La conectividad inicial requiere acceso HTTPS en el entorno donde se reproduzca. El UUID proporcionado es comunidad; su endpoint de colección devolvió 404. Ambos problemas quedaron resueltos en la prueba real.
- Once licencias de obras faltan; no se imputan. La licencia de metadatos y las condiciones de acceso por documento son independientes. La aprobación de la política de distribución y de la licencia del código queda pendiente.
- Revisar representación y mapeo de tipos, idiomas y programas, condiciones de acceso, cobertura por escuela, precisión de textos sanitizados y calidad de datos antes de ampliar.
- Aprobar diseño y arquitectura, tecnología de frontend y renderer, motor académico y persistencia definitiva. Aceptar provisionalmente el piloto no equivale a aprobar esas decisiones.

Se detiene la fase al entregar esta auditoría y el piloto.

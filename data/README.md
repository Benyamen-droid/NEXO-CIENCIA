# Datos de NEXO CIENCIA

## Catálogo de siete universidades

Al iniciar, la API reconstruye SQLite con los archivos locales que estén disponibles. El buscador y el Atlas consultan esa misma muestra, sin descargar tesis ni sincronizar los repositorios en tiempo real.

| Archivo relativo a la raíz del proyecto | Cobertura de la muestra del 28/12/2026 |
| --- | --- |
| `data/local/university/records.jsonl` y `scope.json` | 609 registros de 40 escuelas o programas de la UNA Puno, incluidos los 150 del piloto |
| `data/local/repositories/alicia.jsonl` | 360 registros de [ALICIA](https://alicia.concytec.gob.pe/), 60 por universidad de UNSA, UNSAAC, UNI, UNMSM, UNCP y UNT |

Cada línea del archivo externo contiene `university_id`, `oai_id`, `alicia_id`, `title`, `authors`, `year`, `keywords` y, si se conoce, `document_type`. La API comprueba el dominio OAI y los prefijos del identificador permanente y de ALICIA contra `apps/api/app/universities.py`. Rechaza los identificadores repetidos aunque cambie el dominio del repositorio. Cada ficha externa conserva el enlace permanente y un enlace al catálogo nacional. La muestra externa no indica escuela ni licencias. Se omiten esos campos en el cómputo de conexiones entre escuelas.

Sin el archivo de ALICIA, el catálogo se limita a la UNA Puno. Si falta la muestra ampliada de Puno, se usa la del piloto como base. Definir `NEXO_SOURCE` selecciona exclusivamente el archivo de la UNA Puno indicado. Al trasladar el proyecto, conserva la estructura de `data/local` y los archivos auxiliares de cada muestra. El contenido de esa carpeta está excluido de Git y no debe copiarse al directorio público de la web.

## Muestra de la UNA Puno

El catálogo universitario local se obtiene con `python -m scripts.import_university --per-school 12`. Se conserva la muestra original de Sistemas y se incorporan muestras de las comunidades académicas del repositorio oficial. `data/local/university/scope.json` registra las coberturas y límites, y `repository-links.json` conserva la auditoría de enlaces. La cobertura es una muestra de las escuelas y programas con registros disponibles, no un censo completo del repositorio.

Los resultados del piloto se guardan exclusivamente en `data/local/`, excluido de Git. Fuente institucional UNA Puno, licencia de metadatos [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), atribución mediante handle y enlace al registro original, según la [política institucional](https://repositorio.unap.edu.pe/bitstreams/4b5f752d-2bb0-4a71-9357-fab85611268d/download). Las licencias individuales de las obras se conservan por separado si están presentes. La licencia del código está pendiente.

Desde la raíz, ejecutar `python scripts/import_unap.py --limit 150`. Requiere Python 3.11 o posterior y acceso HTTPS. Cada ejecución genera un directorio de auditoría único con `quality.json` y, si existen registros válidos, `records.jsonl`. No se descargan bitstreams ni se guardan payloads crudos. Los resultados incompletos se identifican en el informe de calidad y deben utilizarse como muestra, no como corpus completo.

Para actualizar los enlaces de una muestra existente, ejecutar `python -m scripts.audit_unap_links data/local/audit-20261222T041938409156Z/records.jsonl`. El archivo local `repository-links.json` registra el UUID de DSpace, las comprobaciones HTTP y la coincidencia del título bibliográfico. La API utiliza esta resolución común y conserva el handle como identificador de cada investigación. La muestra original permanece disponible para auditoría.

## Revisión para una futura publicación

La política institucional permite reutilizar los metadatos bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) y exige identificar su procedencia mediante el identificador original. La reutilización comercial del corpus requiere obtener autorización o una licencia compatible de los titulares, y revisar por separado las licencias de las obras, los derechos de los autores y las obligaciones sobre las adaptaciones. Se conserva la atribución y el enlace institucional. La licencia del código todavía debe definirse. [Política de metadatos de la UNA Puno, sección 5](https://repositorio.unap.edu.pe/bitstreams/4b5f752d-2bb0-4a71-9357-fab85611268d/download).

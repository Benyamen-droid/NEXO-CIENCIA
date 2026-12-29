# Núcleo académico implementado — PROMPT 003

El [módulo Python](../../apps/api/app/algorithms.py) implementa búsquedas y relaciones temáticas sin depender de FastAPI, SQLite ni React. Está separado del [modelo](../../apps/api/app/models.py), [persistencia](../../apps/api/app/repository.py) y [rutas](../../apps/api/app/main.py). Las pruebas ejercitan funciones puras y el contrato HTTP.

## Clasificación y búsqueda

1. NFD + casefold y eliminación de marcas diacríticas para equiparar «ingeniería» e «ingenieria»; forma original conservada en la ficha. Tokenización alfanumérica en español. Palabras de parada se omiten en consulta y similitud cuando hay otros términos.
2. Diccionario de postings por término a {ID:peso}. Peso por campo título 4, palabras clave 3, autor 2 y etiqueta de área 2, frecuencia acotada a 3 por campo. Consulta AND de términos mediante intersección de IDs y suma ponderada. Desempate por año descendente e ID estable; orden reciente o antiguo disponible. Los filtros se aplican sobre categoría y año real; fechas desconocidas quedan fuera del rango requerido.
3. Trie implementado como nodos con hijos hash y frecuencia terminal. Insertar cada término del índice; buscar prefijo del último token, recorrer descendientes, ordenar por frecuencia y devolver hasta ocho sugerencias. Autocompletar produce términos normalizados y no sustituye el título original.
4. Categorías multi-etiqueta por expresiones regulares transparentes aplicadas a títulos y palabras clave, seis reglas en CATEGORIES. Se muestran solo categorías con registros. No son escuelas distintas ni clasificación institucional oficial. La coincidencia por términos puede dar falsos positivos y registros sin categoría; no se obliga a todos a pertenecer a un área.

## Recomendaciones

Se calculan vectores dispersos título + palabras clave, TF logarítmico (1+ln(freq)), IDF suavizado ln((N+1)/(df+1))+1, normalización L2 y coseno. Se recorre el corpus local y se calcula producto escalar sobre términos comunes. Se seleccionan hasta cinco documentos con puntuación ≥0.12, orden por puntuación e ID. Se explica mediante hasta cinco términos con mayor contribución al coseno. Es una relación de similitud temática y no cita, autoría o influencia científica. Un documento con cobertura escasa puede devolver cero candidatos; ese estado se informa.

No se utilizan resúmenes, asesores ni nombres de autores para generar similitud. Los datos de resumen se conservan en la fuente privada de 001, pero la proyección y las respuestas de API contienen null mientras falta revisión.

| Operación | Tiempo esperado | Espacio |
|---|---|---|
| Normalizar/tokenizar | O(longitud) | O(longitud) |
| Construcción del índice y frecuencias | O(T), T ocurrencias de términos | O(P+V), P pares término/documento, V vocabulario |
| Intersección AND y ranking | O(suma postings + K log K), K candidatos finales (más visitas por filtros) | O(suma postings/candidatos) |
| Trie insert | O(L), longitud del término | O(suma longitudes únicas) total |
| Autocompletar | O(L+S+M log M), S nodos visitados, M coincidencias antes del límite | O(S+M) |
| TF-IDF inicial | O(T+V) | O(P) |
| Similitud por documento | O(N × intersección dispersa + C log C), C candidatos sobre umbral | O(C + contribuciones) |

Las complejidades usan comportamiento esperado de tablas hash. El corpus es de 150; para una escala mayor evaluar postings para candidatos y heap top-k O(C log k), caché de versión y pruebas de rendimiento antes de ampliar. Las estructuras de grafos del diseño anterior se mantienen para Atlas posterior y no se conectan todavía al flujo de producto.

## SQLite y biblioteca

En el arranque, la API lee el JSONL validado original, verifica alcance, prefijo handle, unicidad y licencia institucional, proyecta campos necesarios y escribe una base SQLite local derivada con PK por ID e índice por año, transaccional. Lee esa proyección para construir el índice en memoria. No persistir respuesta fuente completa ni resúmenes. Requiere el archivo local del piloto; si falta, falla el arranque. SQLite no es el buscador en esta fase.

La biblioteca guarda identificadores persistentes y colecciones en localStorage con clave versionada, fuera del backend. Una investigación puede pertenecer a varias colecciones. Quitar de biblioteca elimina pertenencias; eliminar colección conserva las investigaciones guardadas. Al recargar se resuelven los IDs contra el catálogo. La persistencia depende del navegador/origen y no se sincroniza. Compartir copia el permalink del repositorio original, utilizable aunque el producto siga local.

**Actualización 004:** la estructura del grafo ponderado y su integración provisional se documentan en [IMPLEMENTACION-004.md](IMPLEMENTACION-004.md). Se reutilizan el coseno y la normalización descritos arriba.

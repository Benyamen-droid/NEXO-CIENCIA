# Atlas interdisciplinario y similitud temática v2

**Estado histórico:** esta variante fue experimentada y retirada por decisión del usuario. El producto vuelve al Atlas de investigación y a la similitud TF-IDF anterior. Las mediciones siguientes corresponden al experimento.

## Cálculo de afinidad

Se mantiene el índice invertido de búsqueda y el grafo ponderado existente. Para similitud se incorporan términos individuales y secuencias de dos términos de títulos y palabras clave, extraídas por campo. Se omiten años y vocabulario institucional repetido, se reduce el peso de términos metodológicos genéricos (factor 0,35), y se da mayor importancia a las palabras clave (frecuencia ponderada 1,8) y a las frases (factor 1,15). Los vectores siguen normalizados y el peso de una arista corresponde al coseno.

Se exige evidencia de una frase compartida, al menos dos términos sustantivos o un término sustantivo presente en las palabras clave de ambos documentos. El umbral final es 0,10 y se mantiene la selección simétrica de hasta cinco candidatos por documento. La reducción del umbral compensa parcialmente la mayor exigencia de evidencia y el uso de vectores con frases. La similitud es lexical explicable; el uso de modelos semánticos y una evaluación humana de relevancia quedan pendientes.

## Mediciones sobre el mismo catálogo local

| Indicador | Versión anterior | Versión 2 |
| --- | ---: | ---: |
| Investigaciones | 609 | 609 |
| Aristas únicas | 1678 | 1251 |
| Aristas entre escuelas o programas | 760 | 463 |
| Documentos aislados | 29 | 74 |
| Aristas explicadas por una sola característica | 66 | 13 |

La reducción de conexiones y el aumento de aislados reflejan el criterio más conservador. Estas métricas describen el comportamiento del algoritmo; medir precisión temática requiere anotaciones de relevancia realizadas por estudiantes o docentes. En el caso de la investigación con identificador `hdl:20.500.14082/8416`, se descartan coincidencias explicadas solo por «conflictos» y se resaltan frases como «desempeno laboral» y «relaciones publicas».

## Mapa de escuelas

Se agregan las aristas existentes por los UUID de sus escuelas o programas. Cada par de escuelas cuenta únicamente investigaciones conectadas por el grafo actual. Las mismas relaciones se agrupan por seis áreas académicas oficiales del catálogo y se muestran como un mapa de enlaces cuyo grosor corresponde al conteo. La selección de un área o escuela filtra los pares disponibles y permite ver las investigaciones, sus términos compartidos y calcular rutas.

El catálogo proyecta 40 escuelas/programas, 165 pares distintos de escuelas y 226 conexiones que también cruzan áreas académicas. BFS y Dijkstra operan sobre las mismas aristas, con costo de 1 menos similitud coseno. Las rutas guardadas mantienen los resultados históricos y se pueden recalcular/actualizar con la versión del grafo actual.

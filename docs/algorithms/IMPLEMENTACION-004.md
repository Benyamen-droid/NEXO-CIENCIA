# Atlas 004 — Grafo temático reproducible

La entrada es el catálogo público de 003, 150 documentos de Ingeniería de Sistemas UNA Puno. El grafo académico reside en `apps/api/app/graph.py`; el renderer no determina ni modifica conexiones.

## Estructuras y recorrido

- Tabla hash de documentos y tabla hash de vectores dispersos TF-IDF, del SearchEngine.
- Lista de IDs ordenados; diccionario de aristas indexado por tupla canónica (menor ID, mayor ID), sin bucles ni duplicados.
- Listas de adyacencia por ID con referencias a aristas no dirigidas, ordenadas por peso descendente y desempate por ID.
- Cada arista guarda los extremos, peso de coseno (redondeado a cuatro decimales al publicar) y hasta cinco términos explicativos.
- Para cada documento se conservan sus cinco mejores candidatos de similitud coseno ≥ 0.12, usando el motor de 003. Se toma la unión simétrica; el grado de un nodo puede superar cinco si otros lo han elegido. La UI local muestra hasta cinco vecinos de la adyacencia ordenada, mientras el grafo incluye todas las aristas y aislados.
- BFS podrá recorrer estas listas con visitados y cola; Dijkstra podrá priorizar costes no negativos, por ejemplo 1 − similitud o su transformación justificada. El criterio definitivo de coste y UX se decidirán en 005.

## Agrupación y distribución

Las seis reglas existentes se evalúan con la normalización NFD/casefold y eliminación de diacríticos. El mayor número de coincidencias en título y palabras clave asigna el color principal; los empates conservan el orden declarado de CATEGORIES. Cuando el máximo es cero, se asigna "other". La proyección completa conserva las categorías múltiples para la ficha y Descubrir.

Los grupos se ordenan por tamaño descendente e ID. Se divide recursivamente el rectángulo en el eje más largo, buscando un corte de suma de tamaños próximo a la mitad. La proporción usa el recuento, con separación visual de 16 unidades entre regiones. Dentro de cada área se inicia una cuadrícula ordenada de IDs y se aplican 80 iteraciones deterministas de repulsión a corta distancia y atracción ponderada por aristas intragrupo. Las posiciones se acotan a las regiones. No hay semillas aleatorias. El plano no es una inferencia geográfica ni un embedding calibrado.

El producto escalar ordena los términos compartidos antes de sumar, para reproducibilidad numérica entre procesos. La coordenada Z resulta de grado × 8, permitiendo una lectura alternativa 3D. Un aislado conserva su posición y grado cero. Los tamaños en pantalla son acotados y se enfatizan al seleccionar. La clasificación automática no pretende representar una taxonomía institucional. Las distancias intergrupo se establecen por diseño de la partición; la similitud exacta se comunica mediante pesos y términos, no por distancia gráfica.

## Complejidad

Sea N el número de documentos, T ocurrencias de términos, P pares término/documento, D el tamaño máximo de un vector disperso, k=5, E aristas y G grupos.

| Etapa | Tiempo | Espacio adicional |
|---|---|---|
| Índice y TF-IDF de 003 | O(T + P) | O(P + vocabulario) |
| Comparaciones de coseno | O(N²D log D + N² log N), con ordenamiento de candidatos por cada documento | O(N + D) temporal por documento, además de vectores |
| Unión simétrica | O(Nk) esperada + O(E log E) orden global | O(N + E), E ≤ Nk |
| Adyacencia ordenada | O(N + E + suma grado(v) log grado(v)) | O(N + E) |
| Clasificación por reglas | Proporcional al texto y seis patrones | O(N + G) |
| Partición recursiva | O(G³) cota conservadora con sumas recalculadas | O(G²) cota por listas temporales |
| Relaxación regional (80 pasos) | O(80 × (suma tamaños² + E)) | O(N + E) |
| Selección local cliente | O(E + grado log grado) | O(grado) |

Las tablas hash tienen acceso esperado constante. Para miles de documentos, se recomienda candidatos por índice invertido de términos compartidos, selección top-k con heap, precomputación por versión del catálogo, cálculo de coordenadas en worker/backend, vistas por teselas o subconjuntos, reducción de etiquetas por colisión y prueba con GPU de destino. La implementación de 150 documentos prioriza reproducibilidad y claridad algorítmica. El motor de búsqueda anterior y el importador siguen siendo fuente de verdad.


## Continuidad 004-B

El explorador consulta las mismas aristas y utiliza una estructura de estados por IDs, conjuntos de expansión y fijados y una asignación radial discreta de posiciones. El modelo de exploración se define en features/explorer/exploration.ts y sus pruebas comprueban pesos originales, deduplicación, posiciones, contracción y persistencia. La experiencia visual permanece pendiente de revisión. [Informe 004-B](../research/PROMPT-004-B-EXPLORADOR-CONOCIMIENTO.md).

# PROMPT 002 — Diseño del núcleo de algoritmos

Objetivo académico: demostrar implementación propia, comportamiento observable, complejidad y límites de estructuras de datos que permiten explorar el corpus UNA Puno. El dominio produce relaciones y resultados serializables independientes de HTTP, React, layouts y bibliotecas gráficas. Se propone Python por continuidad con el importador; si el docente exige otro lenguaje, el contrato y fixtures permanecen válidos. Esta especificación no implementa aún los algoritmos.

## Contratos y modelo

- `Document{id,title,abstract?,keywords[],year?,author_ids[],advisor_ids[],source_url,metadata_license,document_license?,provenance}`. Identificador persistente único, campos opcionales explícitos. Las identidades personales solo con respaldo verificable. El corpus opera con campos autorizados y estado de revisión.
- `Posting{doc_id,frequency,field_mask}`, `Vector{doc_id,weights: Map<Term,float>,norm,index_version}`.
- `Node{id,kind: document|person|topic|school|year,label}`. Distinto espacio de identificadores por tipo.
- `Edge{src,dst,kind: similarity|authorship|advisorship|citation, weight?, directed, evidence?, algorithm_version?, computed_at}`. Similitud es cálculo, con 0–1 para TF-IDF no negativo. Autoría y asesoría son aristas dirigidas persona→documento con rol y evidencia. Coautoría es relación derivada no dirigida entre personas verificadas, con documentos conjuntos como evidencia y peso de conteo. Cita dirigida documento citante→citado únicamente con referencia comprobada. No se generarán citas a partir de similitud, nombres o proximidad visual. Los enlaces ausentes se explican por cobertura.
- `Graph{nodes: Map<Id,Node>, adjacency: Map<Id,list<EdgeRef>>, incoming: Map<Id,list<EdgeRef>>}`. Una arista no dirigida tiene dos referencias al mismo ID. Clave única de arista incluye tipo y extremos normalizados. Los agregados se derivan por consulta y no se confunden con nodos documentales.
- `SearchRequest{query,filters,sort,cursor,limit}` → `SearchResult{documents, scores?, reasons, facets, next_cursor,index_version,total}`.
- `ExploreRequest{seed_id,relation_types,depth,max_nodes,max_edges,min_weight,direction,cursor}` → `Subgraph{nodes,edges,depth_reached,truncated,omitted_count?,frontier,index_version}`. El grafo visible no es todo el corpus.
- `LabTrace{steps,visited,frontier,operations,final_result}` usa fixtures pequeños sintéticos para explicar cada paso. Nunca se etiqueta como investigación real.

## Estructuras y operaciones

Notación: N documentos, V vértices, E aristas, T ocurrencias de términos, M vocabulario, L longitud del término, P suma de postings visitados, s términos no nulos en un vector, C candidatos, K vecinos pedidos. Complejidades esperadas con tablas hash de dispersión adecuada.

| Estructura o algoritmo | Entrada y salida | Tiempo | Espacio adicional |
|---|---|---|---|
| Tabla hash propia de encadenamiento o direccionamiento abierto | ID/clave→documento o índice; insert/get/remove, detección de duplicado | O(1) promedio; O(N) peor caso; rehash O(N) amortizado | O(N) |
| Lista de adyacencia ponderada | Nodos y aristas tipadas → vecinos salientes/entrantes por ID | Construcción O(V+E); consultar O(grado) | O(V+E) |
| BFS | Semilla, tipo, dirección, profundidad → capas y predecesor | O(V+E) en subgrafo visitado | O(V) |
| DFS iterativo | Semilla, tipo, dirección, profundidad → orden y árbol | O(V+E) recorrido no acotado; en el acotado revisar mejoras de profundidad | O(V), más exploración si revisita por menor profundidad |
| Índice invertido | Tokens por documento → término: postings con frecuencia | Construcción O(T), más ordenación de postings si necesaria; consulta O(P) con merge lineal | O(M+T) peor caso |
| Trie | Vocabulario/prefijo → sugerencias limitadas | Insertar O(L), prefijo O(L+salida + nodos visitados) | O(suma longitudes de términos) |
| TF-IDF | TF por documento + DF global → vector disperso | O(T+M) para índice y vectores | O(T+M) |
| Coseno | Dos vectores dispersos y normas precalculadas → puntuación o no disponible | O(min(s1,s2)) promedio con hash | O(1), ignorando estructuras de resultado |
| Cola de prioridad (heap binario propio) | (score,id) → top K determinista | O(C log K), peek O(1), push/pop O(log K) | O(K) |

Hash: controlar factor de carga y colisiones, conservar igualdad de claves y rehash verificable. Para el código de curso implementar la estructura si la rúbrica exige implementación de bajo nivel, y comparar con diccionario estándar como oracle. Trie almacena aristas por carácter y terminales con frecuencia; limitar sugerencias y ordenarlas con orden estable. Adyacencia mantiene vecinos tipados, orden determinista y aristas paralelas solo por semántica.

## Pipeline

1. Ingesta sanitizada conserva handle/atribuciones; deduplicación hash por ID; rechazo de valores inválidos. La muestra existente se mantiene local.
2. Tokenizar Unicode y normalizar NFC, mayúsculas/minúsculas, separadores y acentos para búsqueda con forma original conservada. Documentar stopwords españolas y otras lenguas, sin suponer un idioma universal. No indexar resúmenes pendientes de revisión. Alias de títulos y autores requieren reglas documentadas. Trie sobre vocabulario permitido.
3. Índice invertido de títulos, materias y resumen autorizado. Consultas AND/OR explícitas, facetas previas, intersección de postings ordenados y orden por score/ID. FTS5 puede actuar como índice de producción complementario y comparación, sin sustituir la prueba académica propia.
4. TF-IDF con TF = conteo por campo ponderado (propuesta título 3, materias 2, resumen 1, revisar relevancia); IDF suavizado = ln((N+1)/(df+1))+1. Vectores dispersos L2 normalizados; vector vacío devuelve similitud no disponible. Explicar contribuciones de términos compartidos, pesos y versión. Evitar recomputar todos los pares: candidatos por postings de términos no vacíos, filtrar y usar top K. Sin candidatos, mostrar motivo.
5. Construir vecinos top K, propuesta K=20 y umbral inicial 0.15 ajustable según revisión. Similitud simétrica; criterio de unión o intersección del top K de cada extremo deberá constar en la versión de grafo. Propuesta unión con presupuesto global porque conserva descubrimiento; deduplicar aristas. El grafo disperso resultante O(NK) salvo restricciones explícitas; referencias y roles verificados se almacenan separadamente.
6. BFS acotado para expansión por saltos con conjunto visitado e ID estable, corte al presupuesto de nodos/aristas y explicación de truncamiento. DFS iterativo para laboratorio, evitar desbordar pila; si se limita profundidad, registrar mejor profundidad por nodo para no perder rutas más cortas. Para repetir visualización conservar selección, layout inicial y parámetros públicos.
7. El DTO de subgrafo alimenta el adaptador visual. Las fuerzas, órbita y posición 3D dependen del layout; no constituyen evidencia bibliográfica ni métricas del motor.

### Pseudocódigo de búsqueda y expansión

```text
search(query, filters, k):
    tokens ← normalize(query)
    candidates ← intersect_or_union(index.postings(tokens))
    candidates ← restrict_to_filters(candidates)
    for doc in candidates:
        heap.push_bounded(score(tokens,doc),doc.id,k)
    return heap.sorted(), explanations, facets

neighbors(seed, filters, k):
    q ← vector[seed]
    if norm(q)=0: return unavailable
    candidates ← union(postings(term) for term in q)
    for doc in candidates minus {seed} passing filters:
        score ← dot(q,vector[doc]) / (norm(q)*norm(vector[doc]))
        heap.push_bounded(score,doc.id,k)
    return heap.sorted()

bfs(seed, types, max_depth, max_nodes, max_edges):
    queue ← [(seed,0)]; visited ← {seed}
    while queue nonempty and budgets available:
        u,d ← pop_front(queue)
        if d=max_depth: continue
        for edge in ordered_adjacency[u] matching types:
            if adding edge would exceed budgets: mark truncated; continue
            v ← edge.other_endpoint
            add edge to result
            if v not in visited: add v; queue.push((v,d+1))
    return subgraph, frontier, truncation
```

La complejidad de vecinos es O(P + suma de intersecciones de vectores + C log K), con peor caso O(N²) para recomputar todos los documentos si vocabulario muy común. Usar filtrado, cache por versión, lotes y medir densidad. Documentos sin título/materias suficientes pueden no tener vecinos; respetar cobertura.

## Estrategia de pruebas

Unitarias puras: colisiones hash, borrado y rehash, duplicados, caracteres Unicode, prefijos vacíos/inexistentes, postings e intersecciones, frecuencias, IDF exacto, vector cero, ejemplo de coseno conocido (ortogonal 0, idéntico 1), heaps con empates y K=0, grafos dirigidos/undirected, ciclo, desconexión, BFS por capas, DFS orden estable, presupuesto de aristas, tipos excluidos y límites. Fixtures sintéticos con oráculos calculados a mano. Comparar contra implementaciones estándar únicamente en pruebas. Pruebas de propiedades: idempotencia de dedup, unicidad, simetría de similitud, monotonía de expansión con límite fijo, ausencia de cita inferida, invariancia de orden ante inserción equivalente.

Integración: migraciones SQLite, índice reproducible por generación, búsqueda y grafo usando la misma selección/versionado, ausencia de PII en salida, fuente/licencia por registro, estados parciales. Laboratorio compara traza y resultado esperado y expone contadores; no prometer resultado por la ejecución del prototipo.

Rendimiento propuesto: usar corpus local autorizado y fixtures 1k/10k/50k; medir construcción, memoria pico, P50/P95 de consulta, candidatos visitados y K, expansión con 30–50 normales, máximo 150 nodos visibles y aristas acotadas (300 inicial, 600 máximo configurables), API P95 local <500 ms, seleccionar/zoom con respuesta perceptible <100 ms y 30 fps mínimo de referencia. Reportar hardware, navegador, versiones, frío/caliente, semillas y fallos. Estos objetivos son criterios iniciales y no resultados medidos.
